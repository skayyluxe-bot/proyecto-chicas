import type { CSSProperties } from 'react'
import type { MakeupZone } from '../../data/makeupGuides'
import './makeup-steps.css'

const zones: Record<MakeupZone, { label: string; marks: string[] }> = {
  lid: { label: 'Párpados móviles', marks: ['lid'] },
  'lid-inner': { label: 'Párpados móviles y lagrimales', marks: ['lid', 'inner'] },
  'lid-crease': { label: 'Párpados móviles y pliegues', marks: ['lid', 'crease'] },
  smoky: { label: 'Pliegues y borde de las pestañas superiores', marks: ['crease', 'liner'] },
  'lid-outer': { label: 'Párpados móviles y esquinas externas', marks: ['lid', 'outer'] },
  bronze: { label: 'Pliegues y centro de los párpados móviles', marks: ['crease', 'lid-center'] },
  liner: { label: 'Línea de las pestañas superiores', marks: ['liner'] },
  'liner-outer': { label: 'Mitad externa de las pestañas superiores', marks: ['liner-outer'] },
  lashes: { label: 'Pestañas superiores, de raíz a punta', marks: ['lashes'] },
  cheeks: { label: 'Centro de las mejillas, hacia las sienes', marks: ['cheeks'] },
  lips: { label: 'Superficie de los labios', marks: ['lips'] },
  'lip-center': { label: 'Labios, con énfasis en el centro del labio inferior', marks: ['lips', 'lip-center'] },
  'lip-outline': { label: 'Contorno e interior de los labios', marks: ['lips', 'lip-outline'] },
}

export function MakeupApplicationMap({ zone, skinColor }: { zone: MakeupZone; skinColor: string }) {
  const { label, marks } = zones[zone]

  return (
    <figure className="application-map">
      <div className="application-map__face" aria-hidden="true" style={{ '--skin': skinColor } as CSSProperties}>
        <span className="application-map__brows application-map__pair" />
        <span className="application-map__eyes application-map__pair" />
        <span className="application-map__nose" />
        <span className="application-map__mouth" />
        {marks.map(mark => <span className={`application-map__mark application-map__mark--${mark}`} key={mark} />)}
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  )
}
