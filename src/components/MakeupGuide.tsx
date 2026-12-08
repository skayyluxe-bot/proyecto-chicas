import { useId, useState } from 'react'
import { makeupGuides, skinTones } from '../data/makeupGuides'

export function MakeupGuide({ makeupId }: { makeupId: string }) {
  const toneId = useId()
  const [toneIndex, setToneIndex] = useState(0)
  const guide = makeupGuides[makeupId]
  if (!guide) return null

  return (
    <details className="makeup-guide">
      <summary>Ver productos y pasos</summary>
      <label htmlFor={toneId}>Tono de piel para la guía</label>
      <select id={toneId} value={toneIndex} onChange={event => setToneIndex(Number(event.target.value))}>
        {skinTones.map(({ label }, index) => <option key={label} value={index}>{label}</option>)}
      </select>
      <p className="muted">Los nombres describen el color sugerido de cada producto.</p>
      <p><strong>Productos para este tono</strong></p>
      <ul>
        {guide.map(({ type, names }) => (
          <li key={type}>
            <strong>{type}</strong><br />
            <span>{typeof names === 'string' ? names : names[toneIndex]}</span>
          </li>
        ))}
      </ul>
      <a className="button button--secondary" href={`#/catalogo/maquillaje/${encodeURIComponent(makeupId)}?tono=${toneIndex}`}
        target="_blank" rel="noopener">
        Ver pasos detallados (pestaña nueva)
      </a>
    </details>
  )
}
