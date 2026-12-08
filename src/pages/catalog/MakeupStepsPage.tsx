import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Card } from '../../components/Card'
import { makeupGuides, skinTones } from '../../data/makeupGuides'
import { makeups } from '../../data/makeups'

export function MakeupStepsPage() {
  const { makeupId } = useParams()
  const [searchParams] = useSearchParams()
  const makeup = makeups.find(item => item.id === makeupId)
  const guide = makeup && makeupGuides[makeup.id]
  const toneIndex = Math.max(0, skinTones.findIndex((_, index) => String(index) === searchParams.get('tono')))

  if (!makeup || !guide) return <>
    <h1>Guía de maquillaje no disponible</h1>
    <Link to="/catalogo">Volver al catálogo</Link>
  </>

  return <>
    <p className="eyebrow">Guía paso a paso</p>
    <h1>{makeup.nombre}</h1>
    <p>{makeup.descripcion}</p>
    <p><strong>Tono de piel:</strong> {skinTones[toneIndex].label}</p>
    <Card className="makeup-guide">
      <h2>Cómo aplicar el maquillaje</h2>
      <ol>
        {guide.map(({ type, names, instruction }) => (
          <li key={type}>
            <h3>{type}</h3>
            <p><strong>Color sugerido:</strong> {typeof names === 'string' ? names : names[toneIndex]}</p>
            <p>{instruction}</p>
          </li>
        ))}
      </ol>
    </Card>
    <p><Link to="/catalogo">Volver al catálogo</Link></p>
  </>
}
