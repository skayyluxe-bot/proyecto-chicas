export const skinTones = [
  { label: 'Clara', color: '#f5d0b7' },
  { label: 'Media clara', color: '#d9a17a' },
  { label: 'Media', color: '#b77d52' },
  { label: 'Morena', color: '#875239' },
  { label: 'Profunda', color: '#543529' },
] as const

type ProductNames = string | readonly [string, string, string, string, string]

interface MakeupStep {
  type: string
  names: ProductNames
  instruction: string
}

const step = (type: string, names: ProductNames, instruction: string): MakeupStep => ({
  type, names, instruction,
})

export const makeupGuides: Partial<Record<string, MakeupStep[]>> = {
  'mk-cumpleanos-natural': [
    step('Sombra de ojos', ['Beige rosado', 'Rosa arena', 'Rosa tostado', 'Rosa canela', 'Rosa cacao'],
      'Extiende una capa fina sobre el párpado móvil y difumina el borde.'),
    step('Rubor en crema', ['Rosa pétalo', 'Rosa melocotón', 'Rosa cálido', 'Rosa frambuesa', 'Rosa profundo'],
      'Da pequeños toques en las mejillas y difumina hacia las sienes.'),
    step('Brillo labial', 'Transparente', 'Termina con una capa ligera sobre los labios.'),
  ],
  'mk-cumpleanos-glam': [
    step('Sombra de ojos brillante', ['Champán perlado', 'Champán rosado', 'Champán dorado', 'Oro miel', 'Oro cobrizo'],
      'Presiona la sombra sobre el párpado móvil y suaviza el borde hacia el pliegue.'),
    step('Delineador de ojos', 'Marrón oscuro', 'Traza una línea junto a las pestañas superiores y alárgala en la esquina externa.'),
    step('Labial', ['Frambuesa clara', 'Frambuesa rosada', 'Frambuesa clásica', 'Frambuesa intensa', 'Frambuesa oscura'],
      'Aplica el color desde el centro hacia las comisuras y repasa el contorno.'),
  ],
  'mk-fiesta-natural': [
    step('Dúo de sombras mate', ['Arena y topo', 'Beige cálido y avellana', 'Caramelo y canela', 'Canela y cacao', 'Cacao y espresso'],
      'Aplica el color más claro en el párpado móvil y difumina el más oscuro en el pliegue.'),
    step('Máscara de pestañas', 'Marrón oscuro', 'Peina las pestañas superiores con una capa ligera.'),
    step('Labial nude', ['Nude rosado', 'Nude beige rosado', 'Nude caramelo', 'Nude marrón cálido', 'Nude cacao'],
      'Aplícalo en una capa fina. Ajusta el tono según el color natural de tus labios.'),
  ],
  'mk-fiesta-glam': [
    step('Dúo de sombras mate', ['Topo y gris humo', 'Avellana y gris pizarra', 'Canela y gris carbón', 'Cacao y carbón', 'Espresso y negro humo'],
      'Difumina el marrón en el pliegue y aplica el tono ahumado cerca de las pestañas. Suaviza la unión.'),
    step('Lápiz delineador', 'Negro', 'Delinea las pestañas superiores y difumina el extremo externo.'),
    step('Labial', ['Ciruela rosada', 'Ciruela suave', 'Ciruela clásica', 'Ciruela vino', 'Ciruela negra'],
      'Aplica el labial y repasa el contorno con un pincel pequeño.'),
  ],
  'mk-cena-natural': [
    step('Sombra de ojos mate', ['Beige marfil', 'Beige arena', 'Beige miel', 'Caramelo mate', 'Cacao suave'],
      'Distribuye la sombra sobre el párpado móvil y suaviza el borde con una brocha limpia.'),
    step('Rubor', ['Durazno suave', 'Durazno rosado', 'Albaricoque', 'Durazno tostado', 'Terracota durazno'],
      'Aplica un poco en el centro de las mejillas y difumina hacia afuera.'),
    step('Labial', ['Rosa suave', 'Rosa té', 'Rosa tostado', 'Rosa canela', 'Rosa cereza'],
      'Da pequeños toques y reparte el color por toda la boca.'),
  ],
  'mk-cena-glam': [
    step('Sombra de ojos satinada', ['Marfil', 'Champán suave', 'Beige dorado', 'Bronce suave', 'Cobre satinado'],
      'Aplica sobre el párpado móvil y da un toque adicional cerca del lagrimal.'),
    step('Delineador líquido de punta fina', 'Negro', 'Traza una línea fina de la mitad del ojo hacia afuera, junto a las pestañas superiores.'),
    step('Perfilador y labial a juego', ['Rojo cereza', 'Rojo tomate', 'Rojo clásico', 'Rojo ladrillo', 'Rojo vino'],
      'Perfila los labios y rellénalos con el labial del mismo tono.'),
  ],
  'mk-casual-natural': [
    step('Rubor en crema', ['Rosa suave', 'Melocotón rosado', 'Rosa cálido', 'Terracota suave', 'Frambuesa cálida'],
      'Da unos toques en las mejillas y difumina con los dedos.'),
    step('Máscara de pestañas ligera', 'Marrón oscuro', 'Aplica una capa fina desde la raíz hasta las puntas.'),
    step('Bálsamo labial con color', ['Rosa translúcido', 'Durazno translúcido', 'Rosa tostado', 'Mora suave', 'Ciruela translúcida'],
      'Aplica una capa y añade una segunda si quieres más intensidad.'),
  ],
  'mk-casual-glam': [
    step('Sombra de ojos mate', ['Beige claro', 'Beige arena', 'Beige miel', 'Caramelo', 'Cacao cálido'],
      'Difumina una capa fina sobre el párpado.'),
    step('Lápiz delineador', 'Verde oliva', 'Traza una línea junto a las pestañas superiores y refuerza la mitad externa.'),
    step('Labial', ['Terracota rosado', 'Terracota durazno', 'Terracota cálido', 'Terracota ladrillo', 'Terracota oscuro'],
      'Aplica el labial y suaviza el contorno con la yema del dedo.'),
  ],
  'mk-graduacion-natural': [
    step('Dúo de sombras neutras', ['Marfil y topo claro', 'Arena y topo', 'Beige miel y canela', 'Caramelo y cacao', 'Bronce suave y espresso'],
      'Aplica el tono más claro en el párpado móvil y difumina el oscuro en la esquina externa.'),
    step('Rubor', ['Rosa pétalo', 'Rosa té', 'Rosa durazno', 'Rosa tostado', 'Rosa mora'],
      'Extiende el rubor sobre las mejillas en capas ligeras.'),
    step('Labial satinado', ['Rosa suave', 'Rosa palo', 'Rosa cálido', 'Rosa canela', 'Rosa vino'],
      'Reparte el color desde el centro hacia las comisuras.'),
  ],
  'mk-graduacion-glam': [
    step('Dúo de sombras bronce y marrón mate', ['Bronce claro y topo', 'Bronce rosado y avellana', 'Bronce dorado y canela', 'Bronce cobrizo y cacao', 'Bronce metálico y espresso'],
      'Difumina el marrón en el pliegue y aplica la sombra bronce en el centro del párpado móvil.'),
    step('Máscara de pestañas', 'Negro', 'Aplica desde la raíz hasta las puntas para definir las pestañas.'),
    step('Labial', ['Malva rosado', 'Malva suave', 'Malva clásico', 'Malva ciruela', 'Malva vino'],
      'Aplica el labial y añade otra capa en el centro si quieres intensificar el color.'),
  ],
}
