import { makeupGuides } from '../data/makeupGuides'

export function MakeupGuide({ makeupId }: { makeupId: string }) {
  const guide = makeupGuides[makeupId]
  if (!guide) return null

  return (
    <details className="makeup-guide">
      <summary>Ver productos y pasos</summary>
      <p><strong>Productos utilizados</strong></p>
      <ul>{guide.productos.map(producto => <li key={producto}>{producto}</li>)}</ul>
      <p><strong>Paso a paso</strong></p>
      <ol>{guide.pasos.map(paso => <li key={paso}>{paso}</li>)}</ol>
    </details>
  )
}
