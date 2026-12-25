// LA BODEGUITA — Aviso de privacidad, uso de datos y cookies
(() => {
// ▼ Completa estos datos antes de publicar
const RESPONSABLE = '[NOMBRE DEL RESPONSABLE]';
const DOMICILIO = '[DOMICILIO DEL CENTRO COMERCIAL]';
const CORREO = '[CORREO DE CONTACTO]';
const FECHA = 'diciembre de 2026';

const SECCIONES = [
  ['Responsable de tus datos', `${RESPONSABLE}, responsable del centro comercial La Bodeguita, con domicilio en ${DOMICILIO}. Contacto: ${CORREO}.`],
  ['Datos que recopilamos', 'Puedes ver el catálogo sin crear una cuenta. Si inicias sesión con Google recibimos tu nombre, correo, foto de perfil e identificador de cuenta. Si aceptas la analítica, se registran datos de navegación como páginas vistas, tipo de dispositivo y ubicación aproximada. Si nos escribes por WhatsApp, recibimos tu número y tu mensaje. No solicitamos datos sensibles.'],
  ['Para qué los usamos', 'Necesarias: verificar quién puede administrar productos, mantener la sesión, proteger el sitio y atender tus mensajes. Opcional, solo con tu consentimiento: medir las visitas para mejorar el sitio. No vendemos tus datos ni los usamos para publicidad.'],
  ['Servicios de terceros', 'Usamos Google (Firebase Authentication y Analytics, Apps Script, Hojas de cálculo, Fonts y Maps, cuando abres la ubicación), imgbb para alojar imágenes de productos, GitHub Pages como hospedaje y WhatsApp para pedidos. Estos servicios pueden tratar datos técnicos, como tu dirección IP, en servidores fuera de México y bajo sus propias políticas.'],
  ['Cookies y almacenamiento local', 'Guardamos en tu navegador tu decisión sobre las cookies, tu preferencia de modo claro u oscuro y tu sesión iniciada. Las cookies de Google Analytics se activan únicamente si las aceptas. También puedes borrarlas desde tu navegador.'],
  ['Si no aceptas', 'Puedes rechazar la analítica y seguir usando el catálogo con normalidad.'],
  ['Derechos ARCO, revocación y límites de uso', `Puedes acceder, rectificar, cancelar u oponerte al uso de tus datos, revocar tu consentimiento o limitar su uso escribiendo a ${CORREO}. Incluye tu nombre, un medio para responderte, un documento que acredite tu identidad y lo que solicitas. Responderemos en un máximo de 20 días y, si procede, lo haremos efectivo dentro de los 15 días siguientes. Si consideras que no se respetó tu derecho, puedes acudir a la Secretaría Anticorrupción y Buen Gobierno.`],
  ['Cambios a este aviso', 'Publicaremos cualquier cambio en esta misma sección, con su nueva fecha.']
];

const CLAVE = 'bodeguita_cookies';
const leer = () => { try { return localStorage.getItem(CLAVE); } catch { return null; } };

document.head.insertAdjacentHTML('beforeend', `<style>
#barraCookies{position:fixed;left:0;right:0;bottom:0;z-index:20;background:#3a2e26;color:#fff;padding:10px;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;font-size:.85rem}
#privacidad{width:min(700px,96vw);max-height:90vh}
#privacidad h3{margin:14px 0 4px;font-size:1rem}
#pie{text-align:center;padding:0 10px 140px}
</style>`);
document.body.insertAdjacentHTML('beforeend', `
<footer id="pie"><button data-a="ver">Aviso de privacidad y cookies</button></footer>
<div id="barraCookies"><span>🍪 Usamos almacenamiento necesario y, si aceptas, cookies de analítica.</span>
<button data-a="ver">Ver aviso</button><button data-a="no">Rechazar</button><button data-a="si">Aceptar</button></div>
<dialog id="privacidad"><h2>Aviso de privacidad</h2><p>La Bodeguita · Última actualización: ${FECHA}</p>
${SECCIONES.map(([t, x], i) => `<h3>${i + 1}. ${t}</h3><p>${x}</p>`).join('')}
<p><br><button data-a="si">Aceptar analítica</button> <button data-a="no">Rechazar</button> <button data-a="cerrar">Regresar</button></p></dialog>`);

const barra = document.getElementById('barraCookies');
const aviso = document.getElementById('privacidad');
barra.hidden = leer() !== null;

document.addEventListener('click', e => {
  const a = e.target.dataset?.a;
  if (!a) return;
  if (a === 'ver') return aviso.showModal();
  aviso.close();
  if (a === 'cerrar') return;
  const antes = leer();
  try { localStorage.setItem(CLAVE, a); } catch {}
  barra.hidden = true;
  if (a === 'si') dispatchEvent(new Event('cookies-aceptadas'));
  else if (antes === 'si') location.reload();
});
})();
