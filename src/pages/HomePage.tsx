import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { useConsultation } from '../state/ConsultationContext'

const steps = [
  {
    image: 'outfit-casual.svg',
    title: 'Elige tu plan',
    description: 'Cumpleaños, fiestas, cenas formales, salidas casuales y graduaciones.',
  },
  {
    image: 'mk-cena-natural.jpg',
    title: 'Dale tu toque',
    description: 'Elige tu estilo de ropa y maquillaje. Puedes agregar una foto como referencia.',
  },
  {
    image: 'mk-cumpleanos-glam.jpg',
    title: 'Descubre combinaciones',
    description: 'Encuentra outfits y maquillajes pensados para tu ocasión.',
  },
]

export function HomePage() {
  const { reset } = useConsultation()
  const navigate = useNavigate()
  const imagePath = import.meta.env.BASE_URL + 'images/'

  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow">Moda &amp; belleza, a tu manera</p>
          <h1 id="home-title">Tu ocasión.<br /><em>Tu propio estilo.</em></h1>
          <p>Combina outfits y maquillaje según tu plan y tus preferencias.</p>
          <div className="actions">
            <Button onClick={() => { reset(); navigate('/ocasion') }}>Comenzar una consulta</Button>
            <Link className="button button--secondary" to="/catalogo">Explorar el catálogo</Link>
          </div>
          <p className="muted hero-note">Consulta recomendaciones sin registrarte.</p>
        </div>
        <div className="hero-banner" aria-hidden="true">
          <img
            src={imagePath + 'coastal-fashion-banner.jpg'}
            alt=""
            width={1536}
            height={1024}
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="home-guide" aria-labelledby="home-guide-title">
        <h2 id="home-guide-title">Cómo crear <em>tu look</em></h2>
        <div className="steps">
          {steps.map(({ image, title, description }) => (
            <Card key={title}>
              <img className="step-image" src={imagePath + image} alt="" loading="lazy" />
              <div className="step-copy">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </>
  )
}
