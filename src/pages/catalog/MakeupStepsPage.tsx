import type { CSSProperties } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Card } from '../../components/Card'
import { makeupGuides, skinTones } from '../../data/makeupGuides'
import type { MakeupZone } from '../../data/makeupGuides'
import { makeups } from '../../data/makeups'
import { MakeupApplicationMap } from './MakeupApplicationMap'
import { applicationPortraits } from './applicationPortraits'

const shadowAreas: Partial<Record<MakeupZone, readonly [string, string]>> = {
  'lid-crease': ['Párpado móvil', 'Pliegue'],
  smoky: ['Pliegue', 'Borde de las pestañas'],
  'lid-outer': ['Párpado móvil', 'Esquina externa'],
  bronze: ['Centro del párpado', 'Pliegue'],
}

export function MakeupStepsPage() {
  const { makeupId } = useParams()
  const [searchParams] = useSearchParams()
  const makeup = makeups.find(item => item.id === makeupId)
  const guide = makeup && makeupGuides[makeup.id]
  const toneIndex = Math.max(0, skinTones.findIndex((_, index) => String(index) === searchParams.get('tono')))
  const tone = skinTones[toneIndex]
  const portrait = applicationPortraits[tone.label]

  if (!makeup || !guide) return <>
    <h1>Guía de maquillaje no disponible</h1>
    <Link to="/catalogo">Volver al catálogo</Link>
  </>

  return <>
    <p className="eyebrow">Guía paso a paso</p>
    <h1>{makeup.nombre}</h1>
    <p>{makeup.descripcion}</p>
    <p><strong>Tono de piel:</strong> {tone.label}</p>
    <Card className="makeup-guide">
      <h2>Cómo aplicar el maquillaje</h2>
      <p>Las muestras sobre el rostro indican dónde aplicar cada producto. Los colores son aproximados y pueden variar según la luz y el acabado.</p>
      <ol>
        {guide.map(({ zone, type, names, colors, instruction }) => {
          const shade = typeof names === 'string' ? names : names[toneIndex]
          const areas = shadowAreas[zone]
          const swatches = (typeof colors === 'string' ? colors : colors[toneIndex]).split(' ')
          const shades = areas ? shade.split(' y ') : [shade]
          return (
            <li key={type} className="makeup-step">
              <h3>{type}</h3>
              <div className="makeup-step__content">
                <div>
                  {shades.map((color, index) => (
                    <p key={color} className="makeup-step__shade">
                      <span className="makeup-step__swatch" aria-hidden="true" style={{ '--product-color': swatches[index] } as CSSProperties} />
                      <span>{areas?.[index] ?? 'Tono del producto'} <strong>{color}</strong></span>
                    </p>
                  ))}
                  <p>{instruction}</p>
                </div>
                <MakeupApplicationMap zone={zone} portrait={portrait} colors={swatches} />
              </div>
            </li>
          )
        })}
      </ol>
      <p className="muted"><a href={`https://unsplash.com/photos/${portrait.photoId}`}>Fotografía de {portrait.author} en Unsplash</a></p>
    </Card>
    <p><Link to="/catalogo">Volver al catálogo</Link></p>
  </>
}
