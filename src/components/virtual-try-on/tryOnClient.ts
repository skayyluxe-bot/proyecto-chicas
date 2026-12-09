import type { Makeup, Outfit } from '../../domain/types'
import { tryOnHeaders, tryOnPath, tryOnTransferLimit } from '../../domain/tryOn'
import type { TryOnMode, TryOnResult } from '../../domain/tryOn'

const endpoint = `${import.meta.env.BASE_URL}${tryOnPath}`

export interface TryOnRequest {
  photo: File
  outfit?: Outfit
  makeup: Makeup
  mode: Exclude<TryOnMode, 'disabled'>
}

export type TryOnPreview = TryOnResult | { image: Blob; simulated: false }

async function preparePhoto(photo: File): Promise<Blob> {
  if (photo.size <= tryOnTransferLimit) return photo

  const image = await createImageBitmap(photo)
  try {
    const scale = Math.min(1, 2048 / Math.max(image.width, image.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(image.width * scale))
    canvas.height = Math.max(1, Math.round(image.height * scale))
    const context = canvas.getContext('2d', { alpha: false })
    if (!context) throw new Error('No se pudo preparar la foto.')
    context.fillStyle = '#fff'
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    const compressed = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.85))
    if (!compressed || compressed.size > tryOnTransferLimit) throw new Error('La foto sigue siendo demasiado grande.')
    return compressed
  } finally {
    image.close()
  }
}

export async function getTryOnMode(signal: AbortSignal): Promise<TryOnMode> {
  try {
    const response = await fetch(endpoint, { signal: AbortSignal.any([signal, AbortSignal.timeout(5000)]) })
    if (!response.ok) return 'disabled'
    const { mode } = await response.json() as { mode?: unknown }
    return mode === 'openai' || mode === 'simulated' ? mode : 'disabled'
  } catch {
    return 'disabled'
  }
}

export async function requestTryOn(request: TryOnRequest, signal: AbortSignal): Promise<TryOnPreview> {
  const photo = await preparePhoto(request.photo).catch(() => {
    throw new Error('No pudimos preparar esa foto. Prueba con una imagen más pequeña.')
  })
  signal.throwIfAborted()
  const response = await fetch(endpoint, {
    method: 'POST',
    signal,
    redirect: 'error',
    headers: {
      'Content-Type': photo.type,
      [tryOnHeaders.mode]: request.mode,
      [tryOnHeaders.consent]: 'true',
      ...(request.outfit
        ? { [tryOnHeaders.outfit]: request.outfit.id }
        : { [tryOnHeaders.target]: 'makeup' }),
      [tryOnHeaders.makeup]: request.makeup.id,
    },
    body: photo,
  })
  if (response.status === 413) throw new Error('La foto supera el límite de envío. Prueba con una imagen más pequeña.')
  if (response.status === 429) throw new Error('El probador alcanzó su límite de uso o ya está procesando una foto. Inténtalo más tarde.')
  if (response.status === 504) throw new Error('La edición tardó demasiado. Puedes reintentar o consultar las recomendaciones.')
  if (!response.ok) throw new Error('No pudimos editar la foto. Puedes reintentar o consultar las recomendaciones.')
  if (request.mode === 'openai' && response.headers.get('Content-Type') === 'image/jpeg') {
    const image = await response.blob()
    if (image.size) return { image, simulated: false }
    throw new Error('La edición no devolvió una imagen.')
  }
  const result = await response.json() as TryOnResult
  if (!result.imageUrl || result.simulated !== (request.mode === 'simulated')) throw new Error('La edición no devolvió una imagen.')
  return result
}
