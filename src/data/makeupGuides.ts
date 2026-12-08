export const skinTones = [
  { label: 'Clara', color: '#f5d0b7' },
  { label: 'Media clara', color: '#d9a17a' },
  { label: 'Media', color: '#b77d52' },
  { label: 'Morena', color: '#875239' },
  { label: 'Profunda', color: '#543529' },
] as const

type ProductNames = string | readonly [string, string, string, string, string]

export type MakeupZone = 'lid' | 'lid-inner' | 'lid-crease' | 'smoky' | 'lid-outer' | 'bronze' |
  'liner' | 'liner-outer' | 'lashes' | 'cheeks' | 'lips' | 'lip-center' | 'lip-outline'

interface MakeupStep {
  zone: MakeupZone
  type: string
  names: ProductNames
  instruction: string
}

const step = (zone: MakeupZone, type: string, names: ProductNames, instruction: string): MakeupStep => ({
  zone, type, names, instruction,
})

export const makeupGuides: Partial<Record<string, MakeupStep[]>> = {
  'mk-cumpleanos-natural': [
    step('lid', 'Sombra de ojos', ['Beige rosado', 'Rosa arena', 'Rosa tostado', 'Rosa canela', 'Rosa cacao'],
      'Extiende una capa fina sobre el párpado móvil y difumina el borde. Deposita el color con una brocha plana y suaviza el borde con una brocha limpia.'),
    step('cheeks', 'Rubor en crema', ['Rosa pétalo', 'Rosa melocotón', 'Rosa cálido', 'Rosa frambuesa', 'Rosa profundo'],
      'Da pequeños toques en las mejillas y difumina hacia las sienes. Empieza con poco producto en el centro de la mejilla y añade otra capa si quieres más color.'),
    step('lip-center', 'Brillo labial', 'Transparente', 'Termina con una capa ligera sobre los labios. Retira el exceso del aplicador y concentra el brillo en el centro del labio inferior.'),
  ],
  'mk-cumpleanos-glam': [
    step('lid', 'Sombra de ojos brillante', ['Champán perlado', 'Champán rosado', 'Champán dorado', 'Oro miel', 'Oro cobrizo'],
      'Presiona la sombra sobre el párpado móvil y suaviza el borde hacia el pliegue. Da unos toques con la yema del dedo en el centro del párpado para resaltar el brillo.'),
    step('liner', 'Delineador de ojos', 'Marrón oscuro', 'Traza una línea junto a las pestañas superiores y alárgala en la esquina externa. Dibuja trazos cortos y únelos antes de extender la línea.'),
    step('lips', 'Labial', ['Frambuesa clara', 'Frambuesa rosada', 'Frambuesa clásica', 'Frambuesa intensa', 'Frambuesa oscura'],
      'Aplica el color desde el centro hacia las comisuras y repasa el contorno. Retira el exceso con un pañuelo y da otra pasada en el centro para reforzar el color.'),
  ],
  'mk-fiesta-natural': [
    step('lid-crease', 'Dúo de sombras mate', ['Arena y topo', 'Beige cálido y avellana', 'Caramelo y canela', 'Canela y cacao', 'Cacao y espresso'],
      'Aplica el color más claro en el párpado móvil y difumina el más oscuro en el pliegue. Con una brocha limpia, haz movimientos cortos de un lado a otro para unir los tonos.'),
    step('lashes', 'Máscara de pestañas', 'Marrón oscuro', 'Peina las pestañas superiores con una capa ligera. Retira el exceso del cepillo y separa las pestañas externas con la punta.'),
    step('lips', 'Labial nude', ['Nude rosado', 'Nude beige rosado', 'Nude caramelo', 'Nude marrón cálido', 'Nude cacao'],
      'Aplícalo en una capa fina. Ajusta el tono según el color natural de tus labios. Difumina el borde con la yema del dedo para que el color se funda con el de tus labios.'),
  ],
  'mk-fiesta-glam': [
    step('smoky', 'Dúo de sombras mate', ['Topo y gris humo', 'Avellana y gris pizarra', 'Canela y gris carbón', 'Cacao y carbón', 'Espresso y negro humo'],
      'Difumina el marrón en el pliegue y aplica el tono ahumado cerca de las pestañas. Suaviza la unión. Añade el tono oscuro con una brocha pequeña y aumenta la intensidad en capas finas.'),
    step('liner', 'Lápiz delineador', 'Negro', 'Delinea las pestañas superiores y difumina el extremo externo. Usa un pincel corto para suavizar el trazo sin llevar el negro por todo el párpado.'),
    step('lips', 'Labial', ['Ciruela rosada', 'Ciruela suave', 'Ciruela clásica', 'Ciruela vino', 'Ciruela negra'],
      'Aplica el labial y repasa el contorno con un pincel pequeño. Marca primero el arco de cupido y limpia las comisuras con un bastoncillo si lo necesitas.'),
  ],
  'mk-cena-natural': [
    step('lid', 'Sombra de ojos mate', ['Beige marfil', 'Beige arena', 'Beige miel', 'Caramelo mate', 'Cacao suave'],
      'Distribuye la sombra sobre el párpado móvil y suaviza el borde con una brocha limpia. Sacude la brocha antes de aplicar y añade cobertura en capas finas para evitar bordes marcados.'),
    step('cheeks', 'Rubor', ['Durazno suave', 'Durazno rosado', 'Albaricoque', 'Durazno tostado', 'Terracota durazno'],
      'Aplica un poco en el centro de las mejillas y difumina hacia afuera. Mírate de frente entre capas para comprobar que ambas mejillas tienen una intensidad similar.'),
    step('lips', 'Labial', ['Rosa suave', 'Rosa té', 'Rosa tostado', 'Rosa canela', 'Rosa cereza'],
      'Da pequeños toques y reparte el color por toda la boca. Difumina los bordes con un dedo limpio para conseguir un acabado suave.'),
  ],
  'mk-cena-glam': [
    step('lid-inner', 'Sombra de ojos satinada', ['Marfil', 'Champán suave', 'Beige dorado', 'Bronce suave', 'Cobre satinado'],
      'Aplica sobre el párpado móvil y da un toque adicional cerca del lagrimal. Usa un pincel pequeño para el lagrimal y concentra el brillo en el párpado móvil.'),
    step('liner-outer', 'Delineador líquido de punta fina', 'Negro', 'Traza una línea fina de la mitad del ojo hacia afuera, junto a las pestañas superiores. Apoya el codo y dibuja trazos cortos. Únelos antes de engrosar la línea.'),
    step('lip-outline', 'Perfilador y labial a juego', ['Rojo cereza', 'Rojo tomate', 'Rojo clásico', 'Rojo ladrillo', 'Rojo vino'],
      'Perfila los labios y rellénalos con el labial del mismo tono. Marca el arco de cupido y el centro del labio inferior. Une esos puntos con las comisuras antes de rellenar.'),
  ],
  'mk-casual-natural': [
    step('cheeks', 'Rubor en crema', ['Rosa suave', 'Melocotón rosado', 'Rosa cálido', 'Terracota suave', 'Frambuesa cálida'],
      'Da unos toques en las mejillas y difumina con los dedos. Presiona el producto con los dedos y difumina el borde hacia la sien.'),
    step('lashes', 'Máscara de pestañas ligera', 'Marrón oscuro', 'Aplica una capa fina desde la raíz hasta las puntas. Mueve el cepillo ligeramente de lado a lado en la raíz y llévalo hacia arriba para separar las pestañas.'),
    step('lips', 'Bálsamo labial con color', ['Rosa translúcido', 'Durazno translúcido', 'Rosa tostado', 'Mora suave', 'Ciruela translúcida'],
      'Aplica una capa y añade una segunda si quieres más intensidad. Reparte la primera capa al juntar los labios. Da otra pasada en el centro para un acabado más visible.'),
  ],
  'mk-casual-glam': [
    step('lid', 'Sombra de ojos mate', ['Beige claro', 'Beige arena', 'Beige miel', 'Caramelo', 'Cacao cálido'],
      'Difumina una capa fina sobre el párpado. Usa una brocha suave y deja más color cerca de las pestañas que en el pliegue.'),
    step('liner', 'Lápiz delineador', 'Verde oliva', 'Traza una línea junto a las pestañas superiores y refuerza la mitad externa. Deja la línea más fina hacia el lagrimal para destacar el extremo externo.'),
    step('lips', 'Labial', ['Terracota rosado', 'Terracota durazno', 'Terracota cálido', 'Terracota ladrillo', 'Terracota oscuro'],
      'Aplica el labial y suaviza el contorno con la yema del dedo. Da pequeños toques alrededor del borde y deja el centro con más color.'),
  ],
  'mk-graduacion-natural': [
    step('lid-outer', 'Dúo de sombras neutras', ['Marfil y topo claro', 'Arena y topo', 'Beige miel y canela', 'Caramelo y cacao', 'Bronce suave y espresso'],
      'Aplica el tono más claro en el párpado móvil y difumina el oscuro en la esquina externa. Usa una brocha pequeña para llevar el tono oscuro hacia el centro sin cubrir por completo el tono claro.'),
    step('cheeks', 'Rubor', ['Rosa pétalo', 'Rosa té', 'Rosa durazno', 'Rosa tostado', 'Rosa mora'],
      'Extiende el rubor sobre las mejillas en capas ligeras. Aplica una capa fina en cada mejilla antes de añadir intensidad.'),
    step('lips', 'Labial satinado', ['Rosa suave', 'Rosa palo', 'Rosa cálido', 'Rosa canela', 'Rosa vino'],
      'Reparte el color desde el centro hacia las comisuras. Usa un pincel pequeño cerca de las comisuras para mantener el borde definido.'),
  ],
  'mk-graduacion-glam': [
    step('bronze', 'Dúo de sombras bronce y marrón mate', ['Bronce claro y topo', 'Bronce rosado y avellana', 'Bronce dorado y canela', 'Bronce cobrizo y cacao', 'Bronce metálico y espresso'],
      'Difumina el marrón en el pliegue y aplica la sombra bronce en el centro del párpado móvil. Suaviza el encuentro entre los tonos con una brocha limpia y conserva el punto de luz en el centro.'),
    step('lashes', 'Máscara de pestañas', 'Negro', 'Aplica desde la raíz hasta las puntas para definir las pestañas. Retira el exceso del cepillo y usa su punta para separar las pestañas externas.'),
    step('lips', 'Labial', ['Malva rosado', 'Malva suave', 'Malva clásico', 'Malva ciruela', 'Malva vino'],
      'Aplica el labial y añade otra capa en el centro si quieres intensificar el color. Repasa las comisuras con un pincel pequeño y retira el exceso con un pañuelo.'),
  ],
}
