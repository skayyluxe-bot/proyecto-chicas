# Beauty & Fashion

Aplicación web en español que recomienda outfits y maquillaje para cumpleaños, fiestas, cenas formales, salidas casuales y graduaciones. Se puede usar sin cuenta.

## Uso

1. Inicia una consulta y elige una ocasión.
2. Si quieres, indica el estilo de ropa y la intensidad de maquillaje que prefieres.
3. Añade una referencia visual o continúa sin foto.
4. En Resultados puedes cambiar tus preferencias o empezar una nueva consulta. En Catálogo puedes buscar por nombre o descripción y filtrar por categoría.

La galería acepta archivos JPG, PNG y WebP de hasta 5 MB. En navegadores compatibles también se ofrece la cámara. Como referencia, la fotografía permanece en el navegador. Las recomendaciones se calculan con reglas y datos locales a partir de la ocasión y las preferencias. La consulta se pierde al recargar la página.

## Desarrollo

Necesitas Node.js 22.12 o superior, npm y un navegador moderno.

```sh
npm ci
npm run dev
```

Abre la dirección que indique Vite, normalmente http://localhost:5173.

## Verificación

```sh
npm run typecheck
npm run lint
npm run test -- --run
npm run build
npm run preview
```

El build genera el sitio en `dist/` y el servidor Node.js en `dist-server/`. `npm run preview` sirve el sitio estático, normalmente en http://localhost:4173. Para verificar el sitio y la función en el mismo servidor, usa `npm start`.

## Publicación en un hosting estático

1. Configura Node.js 22.12 o superior en el entorno de compilación.
2. Ejecuta `npm ci` y `npm run build`. Si el hosting compila desde Git, configura estos comandos en su panel.
3. Publica el contenido de `dist/` y habilita HTTPS. El directorio publicado debe servir `index.html` como página de inicio.
4. Prueba `/#/`, `/#/ocasion` y `/#/catalogo` en la URL pública. Las rutas usan el fragmento `#`, así que el hosting puede servir solo archivos estáticos sin reglas de reescritura. Abre Resultados desde una consulta activa.

La compilación usa rutas de recursos relativas. Puedes alojarla en la raíz de un dominio o en una subcarpeta.

## Probador virtual

En Resultados, el probador permite elegir un outfit, un maquillaje y una foto. La foto solo se envía al pulsar **Probar en mi foto** después de autorizar el envío. Las recomendaciones del catálogo siguen disponibles durante la edición y si el probador se desactiva.

### Prueba local sin clave

Compila y arranca la aplicación con la simulación del servidor. En PowerShell:

```powershell
npm.cmd run build
$env:TRY_ON_MODE = 'simulated'
npm.cmd start
```

Abre http://127.0.0.1:4174/#/. Usa una foto de prueba autorizada. El servidor valida el archivo y devuelve una ilustración del catálogo para verificar la comparación. OpenAI no recibe solicitudes en este modo.

Para comprobar el modo deshabilitado, reinicia el servidor con `TRY_ON_MODE=disabled`. Este es el modo predeterminado. Para desarrollar con recarga automática, deja el servidor en el puerto 4174 y ejecuta `npm run dev` en otra terminal. Vite redirige las solicitudes del probador al servidor local.

### Despliegue en Vercel

Vercel publica el frontend de Vite desde `dist` y ejecuta la edición en la función Node.js `/api/try-on`. La configuración está en `vercel.json`. El selector admite fotos de hasta 5 MiB. Para el envío, el navegador reduce las que superan 4 MB y conserva la original para la comparación. La función devuelve la edición como JPEG binario. Las fotos se procesan en memoria. [Vite en Vercel](https://vercel.com/docs/frameworks/frontend/vite) · [Límites de las funciones](https://vercel.com/docs/functions/limitations)

1. En Vercel, abre **Add New → Project** e importa `skayyluxe-bot/proyecto-chicas` desde GitHub. Usa la raíz del repositorio y el preset **Vite**. Mantén `main` como rama de producción.
2. En **Settings → Environment Variables**, agrega `TRY_ON_MODE=simulated` para **Preview** y `TRY_ON_MODE=disabled` para **Production**. Abre el despliegue Preview de la rama del cambio. Si ya existía, usa **Redeploy** después de guardar las variables. [Entornos de Vercel](https://vercel.com/docs/deployments/environments) · [Variables de entorno](https://vercel.com/docs/environment-variables/managing-environment-variables)
3. En el Preview, abre `/api/try-on` y verifica que responda `{"mode":"simulated"}`. Completa una consulta sin foto. Después repite con una foto autorizada y verifica que el probador solo envíe tras marcar el consentimiento y pulsar el botón, que muestre la comparación y que la ilustración aparezca identificada como simulada. Comprueba el look completo y la opción de solo maquillaje.
4. Para la prueba real, mantén protegido el Preview con **Vercel Authentication**. Restringe las variables al Preview de la rama de prueba, guarda `OPENAI_API_KEY` como variable sensible, cambia `TRY_ON_MODE` a `openai` y vuelve a desplegar. Usa una foto autorizada. Revisa el parecido, la aplicación del look, el tiempo y el uso reportado en los registros de la función y en el panel de OpenAI. Retira la clave de Preview cuando termines. [Deployment Protection](https://vercel.com/docs/deployment-protection) · [Controles de datos de OpenAI](https://developers.openai.com/api/docs/guides/your-data)
5. Integra la rama en `main` tras revisar el Preview. Para activar la IA pública, aplica primero una regla en **Firewall → Configure → New Rule** que limite los `POST` a `/api/try-on` por IP, por ejemplo 2 cada 60 segundos, con acción **429**. Publica la regla y verifica que un tercer envío desde la misma IP reciba 429. El límite interno de 10 por hora es por instancia. El firewall aplica el límite por IP y región, por lo que el conjunto de ambos controles no constituye un tope global de gasto. [WAF Rate Limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting)
6. En **Production**, configura `OPENAI_API_KEY` como variable sensible y `TRY_ON_MODE=openai`. Vuelve a desplegar `main` y confirma el flujo en el dominio definitivo. Para apagar la edición en un nuevo despliegue, cambia `TRY_ON_MODE` a `disabled` y vuelve a desplegar. Guarda la clave exclusivamente como secreto del servidor y mantenla fuera de las variables `VITE_`.

### Despliegue con servidor en Render

[Abrir el despliegue de Beauty & Fashion en Render](https://render.com/deploy?repo=https://github.com/skayyluxe-bot/proyecto-chicas)

La configuración `render.yaml` prepara un servicio web Node.js. El comando de compilación instala las dependencias y genera ambos directorios. `npm start` sirve el sitio y `/api/try-on` en el mismo dominio. Render proporciona `PORT` y la configuración escucha en `0.0.0.0`. [Documentación de Render Web Services](https://render.com/docs/web-services)

El probador queda deshabilitado si no hay configuración de modo. Para una prueba controlada sin OpenAI, usa `TRY_ON_MODE=simulated` y una imagen de prueba autorizada. Comprueba que se puede abrir la consulta sin foto y que una edición consentida devuelve la ilustración. Después, vuelve a `disabled` antes de compartir el sitio.

En **Resultados → Probador virtual**, elige **Solo maquillaje con foto facial** para tomar una foto con la cámara frontal o cargarla desde la galería. La cámara en directo requiere HTTPS o `localhost` y permiso del navegador. Elige un maquillaje recomendado y autoriza el envío para ver la comparación. La modalidad facial conserva el encuadre y pide cambiar únicamente el maquillaje.

### Activación en F7-01

Una vez integradas las fases anteriores, configura `OPENAI_API_KEY` en los secretos del servidor de pruebas y cambia allí `TRY_ON_MODE` a `openai`. Mantén la clave fuera del repositorio y de las variables `VITE_`. Con la clave ausente, el modo real permanece desactivado. Para desactivarlo manualmente, cambia a `disabled` y reinicia el servicio.

La aplicación procesa la foto en memoria y no la guarda en disco ni en registros. Al activar el modo real, OpenAI recibe la foto y las instrucciones. Según la documentación de la API, el contenido puede mantenerse en registros de supervisión hasta 30 días por defecto. Las imágenes detectadas por los controles de seguridad pueden retenerse para revisión. El aviso de autorización indica esta retención. [Controles de datos de OpenAI](https://developers.openai.com/api/docs/guides/your-data)

Cada solicitud genera una imagen JPEG de 1024 × 1536 en calidad media con GPT‑Image‑2.6 Flare. El servidor admite una edición a la vez y hasta diez por hora por proceso. El límite se reinicia al reiniciar el proceso. El registro operativo incluye duración, estado y los tokens que reporte el proveedor. Para calcular el costo, multiplica los tokens de foto de entrada, instrucciones y salida por sus respectivas tarifas. [Tarifas de GPT‑Image‑2.6 Flare](https://developers.openai.com/api/docs/models/gpt-image-2.6-flare)

#### Verificación del 1 de diciembre de 2026

El servicio publicado respondió en modo `openai`. Una solicitud con una foto sintética autorizada, el outfit **Vestido de celebración** y el maquillaje **Brillo de celebración** devolvió un JPEG real en 9,8 segundos. La comparación visual conservó el parecido, el tono de piel y la pose. Se observaron el vestido verde salvia, las sandalias, el bolso y el maquillaje seleccionado. El JavaScript publicado se revisó en busca de credenciales y referencias al proveedor. [Beauty & Fashion en Render](https://proyecto-chicas.onrender.com/)

El panel de uso de OpenAI mostró 2.830 tokens totales en el período consultado. Se reportó un gasto de US$0,05 en el panel de OpenAI, que muestra el importe redondeado. El resultado de la prueba real sirve para revisar la rama F7-01 antes de integrarla en `main`.

## Límites del MVP

- Las recomendaciones usan el catálogo local y las preferencias seleccionadas. La edición del probador es opcional.
- El archivo y las preferencias se conservan en memoria durante la consulta. Al recargar se empieza de nuevo.
- La opción de cámara depende del navegador y del dispositivo. La galería y el flujo sin foto también están disponibles.
