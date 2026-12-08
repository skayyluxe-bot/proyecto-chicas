import { useEffect, useRef, useState } from 'react'
import { Button } from '../Button'

export function FaceCamera({ onCapture }: { onCapture: (file: File) => void }) {
  const video = useRef<HTMLVideoElement>(null)
  const stream = useRef<MediaStream | null>(null)
  const request = useRef(0)
  const [camera, setCamera] = useState<'closed' | 'opening' | 'open'>('closed')
  const [ready, setReady] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => () => {
    request.current += 1
    stream.current?.getTracks().forEach(track => track.stop())
  }, [])

  function closeCamera() {
    request.current += 1
    stream.current?.getTracks().forEach(track => track.stop())
    stream.current = null
    setReady(false)
    setCamera('closed')
  }

  async function openCamera() {
    const attempt = ++request.current
    setError('')
    setCamera('opening')
    try {
      const media = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false })
      if (attempt !== request.current || !video.current) {
        media.getTracks().forEach(track => track.stop())
        return
      }
      stream.current = media
      video.current.srcObject = media
      setCamera('open')
    } catch {
      if (attempt !== request.current) return
      closeCamera()
      setError('No pudimos abrir la cámara. Revisa el permiso del navegador o selecciona una foto de la galería.')
    }
  }

  function capture() {
    const frame = video.current
    if (!frame?.videoWidth || !frame.videoHeight) return
    const attempt = request.current
    const scale = Math.min(1, 1280 / Math.max(frame.videoWidth, frame.videoHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(frame.videoWidth * scale)
    canvas.height = Math.round(frame.videoHeight * scale)
    const context = canvas.getContext('2d')
    if (!context) {
      setError('No pudimos tomar la foto. Puedes usar la galería.')
      return
    }
    context.drawImage(frame, 0, 0, canvas.width, canvas.height)
    canvas.toBlob(blob => {
      if (attempt !== request.current) return
      if (!blob?.size || blob.size > 5 * 1024 * 1024) {
        setError('No pudimos guardar una foto válida. Inténtalo de nuevo o usa la galería.')
        return
      }
      closeCamera()
      onCapture(new File([blob], 'foto-facial.jpg', { type: 'image/jpeg' }))
    }, 'image/jpeg', 0.88)
  }

  if (!navigator.mediaDevices?.getUserMedia) return null

  return <div>
    {camera === 'closed' ? <Button variant="secondary" onClick={() => void openCamera()}>Abrir cámara frontal</Button> : <>
      <video ref={video} autoPlay muted playsInline aria-label="Vista en directo de la cámara frontal"
        onLoadedData={() => setReady(true)} style={{ display: 'block', width: '100%', maxHeight: 360 }} />
      <div className="actions">
        <Button onClick={capture} disabled={camera !== 'open' || !ready}>Tomar foto facial</Button>
        <Button variant="secondary" onClick={closeCamera}>Cerrar cámara</Button>
      </div>
    </>}
    {error && <p role="alert" className="field-error">{error}</p>}
  </div>
}
