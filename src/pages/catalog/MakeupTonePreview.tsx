import type { CSSProperties } from 'react'
import type { Makeup } from '../../domain/types'
import './makeup-tone-preview.css'

const skinTones = [
  { label: 'Clara', color: '#f5d0b7' },
  { label: 'Media clara', color: '#d9a17a' },
  { label: 'Media', color: '#b77d52' },
  { label: 'Morena', color: '#875239' },
  { label: 'Profunda', color: '#543529' },
]

const palettes: Record<string, { shadow: string; liner: string; blush: string; lips: string }> = {
  'mk-cumpleanos-natural': { shadow: '#c8999f', liner: '#62423c', blush: '#e06890', lips: '#c47e85' },
  'mk-cumpleanos-glam': { shadow: '#e6ba84', liner: '#30212b', blush: '#d95885', lips: '#a82457' },
  'mk-fiesta-natural': { shadow: '#8e624f', liner: '#584033', blush: '#bf765b', lips: '#a97664' },
  'mk-fiesta-glam': { shadow: '#4e414d', liner: '#231b24', blush: '#ac5575', lips: '#702e51' },
  'mk-cena-natural': { shadow: '#b4957c', liner: '#60463c', blush: '#e28766', lips: '#c57581' },
  'mk-cena-glam': { shadow: '#c59e88', liner: '#302027', blush: '#ce676d', lips: '#b12436' },
  'mk-casual-natural': { shadow: '#b38d78', liner: '#51362e', blush: '#d37372', lips: '#bc7371' },
  'mk-casual-glam': { shadow: '#b08d64', liner: '#4e552d', blush: '#ce7759', lips: '#a64c36' },
  'mk-graduacion-natural': { shadow: '#af8a77', liner: '#62443a', blush: '#db8184', lips: '#c06f88' },
  'mk-graduacion-glam': { shadow: '#a6693e', liner: '#332329', blush: '#c47188', lips: '#985773' },
}

export function MakeupTonePreview({ makeup }: { makeup: Makeup }) {
  const palette = palettes[makeup.id]
  if (!palette) return null

  return (
    <details className="makeup-tone-preview">
      <summary>Comparar tonos de piel</summary>
      <p className="muted">Ilustraciones aproximadas del mismo maquillaje sobre cinco tonos de piel.</p>
      <ul className="makeup-tone-grid" aria-label={`Tonos de piel para ${makeup.nombre}`}>
        {skinTones.map(({ label, color }) => (
          <li key={label}>
            <figure>
              <div className={`makeup-face makeup-face--${makeup.intensidad}`} aria-hidden="true" style={{
                '--skin': color,
                '--shadow': palette.shadow,
                '--liner': palette.liner,
                '--blush': palette.blush,
                '--lips': palette.lips,
              } as CSSProperties}>
                <span className="makeup-face__eyes" />
                <span className="makeup-face__lips" />
              </div>
              <figcaption>{label}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </details>
  )
}
