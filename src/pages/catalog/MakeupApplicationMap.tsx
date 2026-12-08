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
  'base-forehead': { feature: 'center', dx: 0, dy: -38, width: 52, height: 26 },
  'base-nose': { feature: 'center', dx: 0, dy: 35, width: 15, height: 30 },
  'base-cheeks': { feature: 'cheeks', dx: 0, dy: 0, width: 39, height: 32 },
  'base-chin': { feature: 'lips', dx: 0, dy: 27, width: 40, height: 19 },
  'under-eyes': { feature: 'eyes', dx: -5, dy: 18, width: 38, height: 14 },
  temples: { feature: 'eyes', dx: 25, dy: -26, width: 29, height: 30 },
  cheekbones: { feature: 'cheeks', dx: 3, dy: -8, width: 47, height: 17, angle: 18 },
  'below-cheekbones': { feature: 'cheeks', dx: 6, dy: 15, width: 50, height: 16, angle: 24 },
} as const

const zones: Record<MakeupZone, { label: string; marks: (keyof typeof marks)[] }> = {
  lid: { label: 'Párpados móviles', marks: ['lid'] },
  'lid-inner': { label: 'Párpados móviles y lagrimales', marks: ['lid', 'inner'] },
  'lid-crease': { label: 'Párpados móviles y pliegues', marks: ['lid', 'crease'] },
  smoky: { label: 'Pliegues y borde de las pestañas superiores', marks: ['crease', 'liner'] },
  'lid-outer': { label: 'Párpados móviles y esquinas externas', marks: ['lid', 'outer'] },
  bronze: { label: 'Centro de los párpados móviles y pliegues', marks: ['lid-center', 'crease'] },
  liner: { label: 'Línea de las pestañas superiores', marks: ['liner'] },
  'liner-outer': { label: 'Mitad externa de las pestañas superiores', marks: ['liner-outer'] },
  lashes: { label: 'Pestañas superiores, de raíz a punta', marks: ['lashes'] },
  cheeks: { label: 'Centro de las mejillas, hacia las sienes', marks: ['cheeks'] },
  lips: { label: 'Superficie de los labios', marks: ['lips'] },
  'lip-center': { label: 'Labios, con énfasis en el centro del labio inferior', marks: ['lips', 'lip-center'] },
  'lip-outline': { label: 'Contorno e interior de los labios', marks: ['lips', 'lip-outline'] },
  foundation: { label: 'Frente, nariz, mejillas y mentón', marks: ['base-forehead', 'base-nose', 'base-cheeks', 'base-chin'] },
  concealer: { label: 'Debajo de los ojos', marks: ['under-eyes'] },
  bronzer: { label: 'Sienes y parte alta de los pómulos', marks: ['temples', 'cheekbones'] },
  contour: { label: 'Justo debajo de los pómulos', marks: ['below-cheekbones'] },
}

export function MakeupApplicationMap({ zone, portrait, colors }: { zone: MakeupZone; portrait: Portrait; colors: string[] }) {
  const { label, marks: zoneMarks } = zones[zone]
  const scale = portrait.featureScale
  const [leftEye, rightEye] = portrait.eyes
  const center = [(leftEye[0] + rightEye[0]) / 2, (leftEye[1] + rightEye[1]) / 2] as const
  const landmarks = { eyes: portrait.eyes, cheeks: portrait.cheeks, center: [center], lips: [portrait.lips] }

  return (
    <figure className="application-map">
      <div className="application-map__photo">
        <img src={`${import.meta.env.BASE_URL}images/makeup-guides/${portrait.file}`} alt=""
          width={480} height={600} loading="lazy" />
        {zoneMarks.flatMap((mark, markIndex) => {
          const shape = marks[mark]
          const { feature, dx, dy, width, height } = shape
          const color = colors[markIndex] ?? colors[0]
          const angle = 'angle' in shape ? shape.angle : 0

          return landmarks[feature].map(([x, y], index) => (
            <span key={`${mark}-${index}`} aria-hidden="true" className={`application-map__mark application-map__mark--${mark}`}
              style={{
                left: `${(x + (index === 0 ? -dx : dx) * scale) / 2.4}%`,
                top: `${(y + dy * scale) / 3}%`,
                width: `${width * scale / 2.4}%`,
                height: `${height * scale / 3}%`,
                '--product-color': color,
                '--angle': `${index === 0 ? angle : -angle}deg`,
              } as CSSProperties} />
          ))
        })}
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  )
}
