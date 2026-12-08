import type { CSSProperties } from 'react'
import type { MakeupZone } from '../../data/makeupGuides'
import type { Portrait } from './applicationPortraits'
import './makeup-steps.css'

const marks = {
  lid:          { feature: 'eyes', dx: 0, dy: -7, width: 32, height: 9 },
  'lid-center': { feature: 'eyes', dx: 0, dy: -7, width: 13, height: 10 },
  crease:       { feature: 'eyes', dx: 0, dy: -14, width: 33, height: 4 },
  inner:        { feature: 'eyes', dx: -17, dy: 1, width: 7, height: 7 },
  outer:        { feature: 'eyes', dx: 15, dy: -7, width: 10, height: 8 },
  liner:        { feature: 'eyes', dx: 0, dy: -3, width: 35, height: 4 },
  'liner-outer': { feature: 'eyes', dx: 10, dy: -4, width: 20, height: 4 },
  lashes:       { feature: 'eyes', dx: 0, dy: -5, width: 35, height: 7 },
  cheeks:       { feature: 'cheeks', dx: 0, dy: 0, width: 41, height: 21 },
  lips:         { feature: 'lips', dx: 0, dy: 0, width: 54, height: 22 },
  'lip-center': { feature: 'lips', dx: 0, dy: 5, width: 20, height: 8 },
  'lip-outline': { feature: 'lips', dx: 0, dy: 0, width: 58, height: 25 },
} as const

const zones: Record<MakeupZone, { label: string; marks: (keyof typeof marks)[] }> = {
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

export function MakeupApplicationMap({ zone, portrait }: { zone: MakeupZone; portrait: Portrait }) {
  const { label, marks: zoneMarks } = zones[zone]
  const scale = portrait.featureScale

  return (
    <figure className="application-map">
      <div className="application-map__photo">
        <img src={`${import.meta.env.BASE_URL}images/makeup-guides/${portrait.file}`} alt=""
          width={480} height={600} loading="lazy" />
        {zoneMarks.flatMap(mark => {
          const { feature, dx, dy, width, height } = marks[mark]
          const points = feature === 'lips' ? [portrait.lips] : portrait[feature]

          return points.map(([x, y], index) => (
            <span key={`${mark}-${index}`} aria-hidden="true" className={`application-map__mark application-map__mark--${mark}`}
              style={{
                left: `${(x + (index === 0 ? -dx : dx) * scale) / 2.4}%`,
                top: `${(y + dy * scale) / 3}%`,
                width: `${width * scale / 2.4}%`,
                height: `${height * scale / 3}%`,
              } satisfies CSSProperties} />
          ))
        })}
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  )
}
