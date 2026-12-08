export const skinTones = [
  { label: 'Clara', color: '#f5d0b7' },
  { label: 'Media clara', color: '#d9a17a' },
  { label: 'Media', color: '#b77d52' },
  { label: 'Morena', color: '#875239' },
  { label: 'Profunda', color: '#543529' },
] as const

type ProductNames = string | readonly [string, string, string, string, string]

export type MakeupZone = 'lid' | 'lid-inner' | 'lid-crease' | 'smoky' | 'lid-outer' | 'bronze' |
  'liner' | 'liner-outer' | 'lashes' | 'cheeks' | 'lips' | 'lip-center' | 'lip-outline' |
  'foundation' | 'concealer' | 'bronzer' | 'contour'

interface MakeupStep {
  zone: MakeupZone
  type: string
  names: ProductNames
  colors: ProductNames
  instruction: string
}

const step = (zone: MakeupZone, type: string, names: ProductNames, colors: ProductNames, instruction: string): MakeupStep => ({
  zone, type, names, colors, instruction,
})

const complexionSteps = [
  step('foundation', 'Base ligera', ['Marfil neutro', 'Beige claro', 'Beige miel', 'Caramelo dorado', 'Cacao profundo'],
    ['#efc7ad', '#dbaa8b', '#b98158', '#915e40', '#5d3c2e'],
    'Prueba el tono en la mandíbula y elige el que se funda con tu piel al verlo con luz natural. Pon pequeñas cantidades en frente, nariz, mejillas y mentón. Difumina del centro hacia afuera en una capa fina.'),
  step('concealer', 'Corrector fluido', ['Marfil melocotón', 'Beige melocotón', 'Miel melocotón', 'Caramelo cálido', 'Cacao cálido'],
    ['#f4d4bd', '#e6b898', '#ca976f', '#a77752', '#80523e'],
    'Pon un toque debajo de cada ojo, empezando cerca del lagrimal. Difumina con pequeños toques hacia afuera y añade un poco solo donde quieras más cobertura.'),
  step('bronzer', 'Bronceador mate', ['Miel suave', 'Miel dorada', 'Canela dorada', 'Terracota cálida', 'Cobre profundo'],
    ['#c78a63', '#bf8158', '#a96940', '#9b5636', '#8b5035'],
    'Aplica una capa ligera en las sienes, cerca de la línea del cabello, y en la parte alta de los pómulos. Difumina con una brocha amplia para suavizar los bordes.'),
  step('contour', 'Contorno mate', ['Topo claro', 'Topo neutro', 'Marrón neutro', 'Marrón frío', 'Espresso neutro'],
    ['#a47968', '#956c5b', '#805444', '#694438', '#45291f'],
    'Empieza cerca de la oreja y aplica una línea corta justo debajo de cada pómulo. Detente antes del centro de la mejilla y difumina hacia arriba para que el borde quede suave.'),
]

const lookSteps: Record<string, MakeupStep[]> = {
  'mk-cumpleanos-natural': [
    step('lid', 'Sombra de ojos', ['Beige rosado', 'Rosa arena', 'Rosa tostado', 'Rosa canela', 'Rosa cacao'], ['#cba193', '#c29888', '#b5857f', '#9e7160', '#86594e'],
      'Extiende una capa fina sobre el párpado móvil y difumina el borde. Deposita el color con una brocha plana y suaviza el borde con una brocha limpia.'),
    step('cheeks', 'Rubor en crema', ['Rosa pétalo', 'Rosa melocotón', 'Rosa cálido', 'Rosa frambuesa', 'Rosa profundo'], ['#c46984', '#d0847e', '#c7656a', '#ad4267', '#9e3b60'],
      'Da pequeños toques en las mejillas y difumina hacia las sienes. Empieza con poco producto en el centro de la mejilla y añade otra capa si quieres más color.'),
    step('lip-center', 'Brillo labial', 'Transparente', 'transparent', 'Termina con una capa ligera sobre los labios. Retira el exceso del aplicador y concentra el brillo en el centro del labio inferior.'),
  ],
  'mk-cumpleanos-glam': [
    step('lid', 'Sombra de ojos brillante', ['Champán perlado', 'Champán rosado', 'Champán dorado', 'Oro miel', 'Oro cobrizo'], ['#ead1b8', '#e2b8a4', '#dbab69', '#c2944c', '#a76c42'],
      'Presiona la sombra sobre el párpado móvil y suaviza el borde hacia el pliegue. Da unos toques con la yema del dedo en el centro del párpado para resaltar el brillo.'),
    step('liner', 'Delineador de ojos', 'Marrón oscuro', '#50332d', 'Traza una línea junto a las pestañas superiores y alárgala en la esquina externa. Dibuja trazos cortos y únelos antes de extender la línea.'),
    step('lips', 'Labial', ['Frambuesa clara', 'Frambuesa rosada', 'Frambuesa clásica', 'Frambuesa intensa', 'Frambuesa oscura'], ['#c4547e', '#b93b6d', '#a52258', '#8b174f', '#741b44'],
      'Aplica el color desde el centro hacia las comisuras y repasa el contorno. Retira el exceso con un pañuelo y da otra pasada en el centro para reforzar el color.'),
  ],
  'mk-fiesta-natural': [
    step('lid-crease', 'Dúo de sombras mate', ['Arena y topo', 'Beige cálido y avellana', 'Caramelo y canela', 'Canela y cacao', 'Cacao y espresso'], ['#c4a28a #a1867a', '#c3a086 #9f7155', '#af7750 #926044', '#966348 #684431', '#674837 #392b28'],
      'Aplica el color más claro en el párpado móvil y difumina el más oscuro en el pliegue. Con una brocha limpia, haz movimientos cortos de un lado a otro para unir los tonos.'),
    step('lashes', 'Máscara de pestañas', 'Marrón oscuro', '#52362b', 'Peina las pestañas superiores con una capa ligera. Retira el exceso del cepillo y separa las pestañas externas con la punta.'),
    step('lips', 'Labial nude', ['Nude rosado', 'Nude beige rosado', 'Nude caramelo', 'Nude marrón cálido', 'Nude cacao'], ['#bc7880', '#b9857d', '#ab7358', '#87523e', '#623b32'],
      'Aplícalo en una capa fina. Ajusta el tono según el color natural de tus labios. Difumina el borde con la yema del dedo para que el color se funda con el de tus labios.'),
  ],
  'mk-fiesta-glam': [
    step('smoky', 'Dúo de sombras mate', ['Topo y gris humo', 'Avellana y gris pizarra', 'Canela y gris carbón', 'Cacao y carbón', 'Espresso y negro humo'], ['#9b817e #686169', '#a17a61 #585767', '#966342 #484149', '#68452f #3c363b', '#3b2924 #242026'],
      'Difumina el marrón en el pliegue y aplica el tono ahumado cerca de las pestañas. Suaviza la unión. Añade el tono oscuro con una brocha pequeña y aumenta la intensidad en capas finas.'),
    step('liner', 'Lápiz delineador', 'Negro', '#211b21', 'Delinea las pestañas superiores y difumina el extremo externo. Usa un pincel corto para suavizar el trazo sin llevar el negro por todo el párpado.'),
    step('lips', 'Labial', ['Ciruela rosada', 'Ciruela suave', 'Ciruela clásica', 'Ciruela vino', 'Ciruela negra'], ['#a45474', '#9a4e70', '#793555', '#702943', '#4a2537'],
      'Aplica el labial y repasa el contorno con un pincel pequeño. Marca primero el arco de cupido y limpia las comisuras con un bastoncillo si lo necesitas.'),
  ],
  'mk-cena-natural': [
    step('lid', 'Sombra de ojos mate', ['Beige marfil', 'Beige arena', 'Beige miel', 'Caramelo mate', 'Cacao suave'], ['#ddc1a7', '#c6a78a', '#b38c5b', '#9d6b4c', '#775345'],
      'Distribuye la sombra sobre el párpado móvil y suaviza el borde con una brocha limpia. Sacude la brocha antes de aplicar y añade cobertura en capas finas para evitar bordes marcados.'),
    step('cheeks', 'Rubor', ['Durazno suave', 'Durazno rosado', 'Albaricoque', 'Durazno tostado', 'Terracota durazno'], ['#e7a17e', '#df8d83', '#da8b59', '#c97b57', '#b6664e'],
      'Aplica un poco en el centro de las mejillas y difumina hacia afuera. Mírate de frente entre capas para comprobar que ambas mejillas tienen una intensidad similar.'),
    step('lips', 'Labial', ['Rosa suave', 'Rosa té', 'Rosa tostado', 'Rosa canela', 'Rosa cereza'], ['#cf8490', '#b87682', '#a86b6d', '#9b5d5e', '#ac4563'],
      'Da pequeños toques y reparte el color por toda la boca. Difumina los bordes con un dedo limpio para conseguir un acabado suave.'),
  ],
  'mk-cena-glam': [
    step('lid-inner', 'Sombra de ojos satinada', ['Marfil', 'Champán suave', 'Beige dorado', 'Bronce suave', 'Cobre satinado'], ['#eddbc5', '#e7c6a3', '#dcb780', '#b78354', '#a96a43'],
      'Aplica sobre el párpado móvil y da un toque adicional cerca del lagrimal. Usa un pincel pequeño para el lagrimal y concentra el brillo en el párpado móvil.'),
    step('liner-outer', 'Delineador líquido de punta fina', 'Negro', '#211b21', 'Traza una línea fina de la mitad del ojo hacia afuera, junto a las pestañas superiores. Apoya el codo y dibuja trazos cortos. Únelos antes de engrosar la línea.'),
    step('lip-outline', 'Perfilador y labial a juego', ['Rojo cereza', 'Rojo tomate', 'Rojo clásico', 'Rojo ladrillo', 'Rojo vino'], ['#bd2548', '#ce432f', '#b92632', '#ac3734', '#85263f'],
      'Perfila los labios y rellénalos con el labial del mismo tono. Marca el arco de cupido y el centro del labio inferior. Une esos puntos con las comisuras antes de rellenar.'),
  ],
  'mk-casual-natural': [
    step('lid', 'Sombra de ojos mate', ['Arena clara', 'Beige cálido', 'Miel suave', 'Canela suave', 'Cacao suave'],
      ['#d9b89c', '#c4a184', '#aa7a52', '#925e44', '#704935'],
      'Extiende una capa fina sobre el párpado móvil y difumínala hacia el pliegue con una brocha limpia.'),
    step('cheeks', 'Rubor en crema', ['Rosa suave', 'Melocotón rosado', 'Rosa cálido', 'Terracota suave', 'Frambuesa cálida'], ['#d7858e', '#e68d7f', '#cc6d75', '#bd735f', '#ab4e67'],
      'Da unos toques en las mejillas y difumina con los dedos. Presiona el producto con los dedos y difumina el borde hacia la sien.'),
    step('lashes', 'Máscara de pestañas ligera', 'Marrón oscuro', '#52362b', 'Aplica una capa fina desde la raíz hasta las puntas. Mueve el cepillo ligeramente de lado a lado en la raíz y llévalo hacia arriba para separar las pestañas.'),
    step('lips', 'Bálsamo labial con color', ['Rosa translúcido', 'Durazno translúcido', 'Rosa tostado', 'Mora suave', 'Ciruela translúcida'], ['#d28c9f', '#df9479', '#b7777a', '#9e607a', '#834763'],
      'Aplica una capa y añade una segunda si quieres más intensidad. Reparte la primera capa al juntar los labios. Da otra pasada en el centro para un acabado más visible.'),
  ],
  'mk-casual-glam': [
    step('lid', 'Sombra de ojos mate', ['Beige claro', 'Beige arena', 'Beige miel', 'Caramelo', 'Cacao cálido'], ['#dac1a3', '#c6a78a', '#b38c5b', '#9e6a48', '#7c523b'],
      'Difumina una capa fina sobre el párpado. Usa una brocha suave y deja más color cerca de las pestañas que en el pliegue.'),
    step('liner', 'Lápiz delineador', 'Verde oliva', '#596039', 'Traza una línea junto a las pestañas superiores y refuerza la mitad externa. Deja la línea más fina hacia el lagrimal para destacar el extremo externo.'),
    step('lips', 'Labial', ['Terracota rosado', 'Terracota durazno', 'Terracota cálido', 'Terracota ladrillo', 'Terracota oscuro'], ['#b56862', '#c77d61', '#b26847', '#a44e3d', '#8f4737'],
      'Aplica el labial y suaviza el contorno con la yema del dedo. Da pequeños toques alrededor del borde y deja el centro con más color.'),
  ],
  'mk-graduacion-natural': [
    step('lid-outer', 'Dúo de sombras neutras', ['Marfil y topo claro', 'Arena y topo', 'Beige miel y canela', 'Caramelo y cacao', 'Bronce suave y espresso'], ['#e6cdb9 #b29b92', '#c5a38c #9b8378', '#b38c5b #956244', '#9e6a48 #684432', '#a57351 #392b28'],
      'Aplica el tono más claro en el párpado móvil y difumina el oscuro en la esquina externa. Usa una brocha pequeña para llevar el tono oscuro hacia el centro sin cubrir por completo el tono claro.'),
    step('cheeks', 'Rubor', ['Rosa pétalo', 'Rosa té', 'Rosa durazno', 'Rosa tostado', 'Rosa mora'], ['#d78398', '#c2818a', '#db897e', '#bc7279', '#a65873'],
      'Extiende el rubor sobre las mejillas en capas ligeras. Aplica una capa fina en cada mejilla antes de añadir intensidad.'),
    step('lips', 'Labial satinado', ['Rosa suave', 'Rosa palo', 'Rosa cálido', 'Rosa canela', 'Rosa vino'], ['#d091a2', '#be7d91', '#b9777a', '#a86465', '#903f59'],
      'Reparte el color desde el centro hacia las comisuras. Usa un pincel pequeño cerca de las comisuras para mantener el borde definido.'),
  ],
  'mk-graduacion-glam': [
    step('bronze', 'Dúo de sombras bronce y marrón mate', ['Bronce claro y topo', 'Bronce rosado y avellana', 'Bronce dorado y canela', 'Bronce cobrizo y cacao', 'Bronce metálico y espresso'], ['#cd9c77 #a2897c', '#bb8473 #9f7155', '#b8854e #956244', '#a96d4a #684432', '#a46b4d #392b28'],
      'Difumina el marrón en el pliegue y aplica la sombra bronce en el centro del párpado móvil. Suaviza el encuentro entre los tonos con una brocha limpia y conserva el punto de luz en el centro.'),
    step('lashes', 'Máscara de pestañas', 'Negro', '#211b21', 'Aplica desde la raíz hasta las puntas para definir las pestañas. Retira el exceso del cepillo y usa su punta para separar las pestañas externas.'),
    step('lips', 'Labial', ['Malva rosado', 'Malva suave', 'Malva clásico', 'Malva ciruela', 'Malva vino'], ['#b37690', '#ae7287', '#9b617b', '#844961', '#743e56'],
      'Aplica el labial y añade otra capa en el centro si quieres intensificar el color. Repasa las comisuras con un pincel pequeño y retira el exceso con un pañuelo.'),
  ],
}

export const makeupGuides: Partial<Record<string, MakeupStep[]>> = Object.fromEntries(
  Object.entries(lookSteps).map(([id, steps]) => [id, [...complexionSteps, ...steps]]),
)
