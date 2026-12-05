import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '..', 'dist');
const baseHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(baseHtmlPath)) {
  throw new Error(`Missing built dist/index.html at ${baseHtmlPath}`);
}

const templateHtml = fs.readFileSync(baseHtmlPath, 'utf8');

const SHARED_NAV = `
<header>
  <nav aria-label="Navegación principal">
    <a href="/">Academis</a>
    <a href="/#capturas">Capturas</a>
    <a href="/#funcionalidades">Módulos</a>
    <a href="/#precios">Planes</a>
    <a href="/acerca">Acerca de Academis</a>
    <a href="/manual">Manual</a>
    <a href="/#contacto">Contacto</a>
  </nav>
</header>`.trim();

const SHARED_FOOTER = `
<footer>
  <p>Academis — Plataforma de Gestión Escolar en Colombia.</p>
  <p>Contacto: <a href="mailto:contacto@academis.com.co">contacto@academis.com.co</a> | Teléfono: <a href="tel:+573216297467">+57 321 629 7467</a> | <a href="https://wa.me/573216297467">WhatsApp 321 629 7467</a></p>
  <nav aria-label="Enlaces legales y de información">
    <a href="/acerca">Acerca de</a>
    <a href="/manual">Manual de Usuario</a>
    <a href="/#contacto">Contacto</a>
    <a href="/privacidad">Política de Privacidad (Ley 1581)</a>
    <a href="/terminos">Términos y Condiciones</a>
    <a href="/llms.txt">llms.txt</a>
  </nav>
</footer>`.trim();

const HOME_BODY = `
${SHARED_NAV}
<main>
  <section id="inicio">
    <h1>Gestión escolar completa, app móvil y pagos en línea en un solo sistema.</h1>
    <p>Academis centraliza matrícula SIMAT, notas SIEE (Decreto 1290), boletines con QR verificable (Ley 527), observador escolar Ley 1620, PIAR (Decreto 1421) y certificados desde el celular con recaudo PSE y tarjeta.</p>
    <p><a href="/#precios">Ver Planes y Precios</a> | <a href="/#contacto">Solicitar Demostración</a> | <a href="/manual">Manual de Usuario</a></p>
  </section>

  <section id="funcionalidades">
    <h2>Módulos organizados por perfil institucional</h2>
    <article>
      <h3>Dirección Académica, Matrícula y SIMAT MEN</h3>
      <ul>
        <li>Matrícula con documento oficial o provisional (NES/PROV) e importación masiva Excel.</li>
        <li>Generador estandarizado de archivo plano SIMAT (.txt) validado por sede y año.</li>
        <li>Bloqueo granular por periodo y auditoría inmutable por usuario.</li>
      </ul>
    </article>
    <article>
      <h3>SIEE Decreto 1290 y Reportes PDF</h3>
      <ul>
        <li>Boletines Formal y Moderno con promedio, puesto y fallas calculadas automáticamente.</li>
        <li>Certificados PDF oficiales y verificación pública mediante código QR (Ley 527).</li>
      </ul>
    </article>
    <article>
      <h3>Aula Docente, Preescolar e IA Segura</h3>
      <ul>
        <li>Planillas de notas por periodo y escala cualitativa para preescolar.</li>
        <li>Control de asistencia, actas de nivelación y asistente IA de logros MEN protegido en servidor.</li>
      </ul>
    </article>
    <article>
      <h3>Orientación Escolar, Portal Familias, App Android y Pagos PSE</h3>
      <ul>
        <li>Observador Ley 1620 y matriz PIAR Decreto 1421 con reserva legal.</li>
        <li>Portal web para familias con doble validación bajo Ley 1581.</li>
        <li>App móvil Android y pasarela de pagos online PSE, tarjeta, Nequi y Daviplata en Plan Pro.</li>
      </ul>
    </article>
  </section>

  <section id="precios">
    <h2>Planes y precios en Colombia (COP)</h2>
    <table>
      <caption>Comparativa de planes institucionales de Academis</caption>
      <thead>
        <tr>
          <th>Plan</th>
          <th>Mensual</th>
          <th>Anual (-15%)</th>
          <th>Capacidad y Alcance</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Básico</td>
          <td>$89.000 COP/mes</td>
          <td>$75.000 COP/mes</td>
          <td>Hasta 250 estudiantes, 1 sede. Matrícula, grados, asignaturas, SIEE Decreto 1290 y boletines PDF estándar.</td>
        </tr>
        <tr>
          <td>Medio</td>
          <td>$189.000 COP/mes</td>
          <td>$159.000 COP/mes</td>
          <td>Estudiantes ilimitados, multisede. Todas las funciones web (SIMAT, PIAR, Ley 1620, QR, Portal Familias, IA y ARCO), sin App Móvil.</td>
        </tr>
        <tr>
          <td>Pro</td>
          <td>$299.000 COP/mes</td>
          <td>$249.000 COP/mes</td>
          <td>Todo lo del Plan Medio + App Móvil Android nativa + pasarela de pagos en línea (PSE, tarjeta, Nequi y Daviplata) para mensualidades y certificados.</td>
        </tr>
      </tbody>
    </table>
  </section>

  <section id="beneficios">
    <h2>Beneficios diseñados por rol en la institución</h2>
    <article>
      <h3>Rectoría y Secretaría</h3>
      <p>Visualiza indicadores por sede y grado, bloquea periodos vencidos, responde solicitudes móviles de certificados en un clic, exporta el archivo plano SIMAT (.txt) y audita cada cambio con trazabilidad por usuario.</p>
    </article>
    <article>
      <h3>Docentes de Aula</h3>
      <p>Registra calificaciones numéricas Decreto 1290 o cualitativas de preescolar en cuadrículas ágiles, controla asistencia diaria, documenta nivelaciones y apóyate en inteligencia artificial segura para redactar logros alineados al MEN.</p>
    </article>
    <article>
      <h3>Orientación Escolar</h3>
      <p>Centraliza planes individuales PIAR bajo Decreto 1421 de 2017 con Matriz de Ajustes Razonables y Acta de Acuerdo, atiende remisiones docentes y gestiona el Observador Escolar Ley 1620 con reserva legal en portal familiar.</p>
    </article>
    <article>
      <h3>Familias y Pagos</h3>
      <p>Los acudientes consultan rendimiento académico y asistencia desde el Portal Web o la App Android con doble validación (documento y fecha de nacimiento Ley 1581), solicitan constancias y, en el Plan Pro, pagan mensualidades y certificados por PSE, tarjeta, Nequi o Daviplata.</p>
    </article>
  </section>

  <section id="faq">
    <h2>Preguntas frecuentes sobre Academis</h2>
    <dl>
      <dt>¿Cuál es la diferencia exacta entre el Plan Básico, Medio y Pro?</dt>
      <dd>El Plan Básico cubre matrícula, grados, asignaturas, planillas de notas, SIEE Decreto 1290 y boletines PDF estándar para colegios hasta de 250 estudiantes en 1 sede. El Plan Medio desbloquea estudiantes ilimitados, multisede y todas las herramientas web (SIMAT .txt, PIAR Decreto 1421, Observador Ley 1620, remisiones, certificados QR, Portal Familias, IA de logros y canal ARCO) sin App Móvil. El Plan Pro incluye absolutamente todo lo del Plan Medio más la App Móvil nativa Android y la pasarela de pagos en línea (PSE, tarjeta, Nequi) para pagar mensualidades y certificados desde el celular.</dd>
      <dt>¿Cómo funcionan los pagos de mensualidades y certificados desde la app?</dt>
      <dd>En el Plan Pro, los padres o acudientes visualizan sus conceptos pendientes (pensión mensual o derechos de certificados) dentro de la App Android de Academis y pagan al instante mediante PSE, tarjeta débito o crédito o billeteras digitales, generando comprobante inmediato y conciliación automática para secretaría.</dd>
      <dt>¿Cumple Academis con la Ley 1581 de Habeas Data y protección de menores?</dt>
      <dd>Sí. Incorpora consentimiento de tratamiento de datos del menor al matricular, doble validación en Portal Familias, reserva legal para situaciones Tipo III y diagnósticos PIAR, bitácora de auditoría inmutable y canal radicado para solicitudes ARCO.</dd>
      <dt>¿Los boletines y certificados tienen verificación contra falsificación?</dt>
      <dd>Sí, en los planes Medio y Pro cada boletín o certificado oficial incluye un código único y código QR que valida su autenticidad contra el registro oficial de la institución bajo la Ley 527 de 1999.</dd>
    </dl>
  </section>

  <section id="contacto">
    <h2>Contacto y demostración institucional</h2>
    <p>Correo comercial: <a href="mailto:contacto@academis.com.co">contacto@academis.com.co</a></p>
    <p>WhatsApp y teléfono: <a href="tel:+573216297467">+57 321 629 7467</a> (<a href="https://wa.me/573216297467">Escribir por WhatsApp</a>)</p>
  </section>
</main>
${SHARED_FOOTER}`.trim();

const ROUTES = [
  {
    route: '/',
    outFile: path.join(distDir, 'index.html'),
    title: 'Academis | Gestión Escolar, App Móvil y Recaudo Institucional',
    description:
      'Plataforma integral para colegios en Colombia: matrícula SIMAT, notas SIEE Decreto 1290, boletines y certificados QR, PIAR, Ley 1620, App Android para familias y pasarela de pagos PSE.',
    canonical: 'https://academis.com.co/',
    mdHref: 'https://academis.com.co/index.md',
    body: HOME_BODY,
  },
  {
    route: '/acerca',
    outFile: path.join(distDir, 'acerca', 'index.html'),
    title: 'Acerca de Academis | Plataforma de Gestión Escolar en Colombia',
    description:
      'Conoce la misión, cumplimiento normativo MEN y canales oficiales de contacto de Academis para instituciones educativas en Colombia.',
    canonical: 'https://academis.com.co/acerca',
    mdHref: 'https://academis.com.co/acerca.md',
    body: `${SHARED_NAV}
<main>
  <article>
    <h1>Acerca de Academis</h1>
    <p>Academis es una plataforma colombiana de gestión escolar y evaluación académica diseñada para instituciones educativas de preescolar, básica y media.</p>
    <h2>Normativa y Seguridad</h2>
    <p>Integra SIEE Decreto 1290, exportación plana SIMAT (.txt), Observador Ley 1620, PIAR Decreto 1421, verificación documental QR (Ley 527) y cumplimiento de Habeas Data (Ley 1581).</p>
    <h2>Contacto Institucional Directo</h2>
    <p>Correo: <a href="mailto:contacto@academis.com.co">contacto@academis.com.co</a> | WhatsApp: <a href="https://wa.me/573216297467">+57 321 629 7467</a></p>
  </article>
</main>
${SHARED_FOOTER}`,
  },
  {
    route: '/manual',
    outFile: path.join(distDir, 'manual', 'index.html'),
    title: 'Manual de Usuario Institucional | Academis',
    description:
      'Guía operativa paso a paso para directivos, secretaría, docentes, orientación escolar y familias en Academis.',
    canonical: 'https://academis.com.co/manual',
    mdHref: 'https://academis.com.co/manual.md',
    body: `${SHARED_NAV}
<main>
  <article>
    <h1>Manual de Usuario Institucional</h1>
    <p>Guía práctica paso a paso para Directivos, Secretaría, Docentes, Orientación Escolar y Familias sobre cada módulo de Academis.</p>
    <ul>
      <li>1. Acceso, seguridad por rol y descarga de App Android (Plan Pro).</li>
      <li>2. Matrícula estudiantil, importación Excel y archivo plano SIMAT MEN.</li>
      <li>3. Configuración de SIEE Decreto 1290, años lectivos y bloqueo de periodos.</li>
      <li>4. Ingreso de notas, asistente IA de logros MEN y actas de nivelación.</li>
      <li>5. Boletines PDF y certificados con código QR verificable (Ley 527).</li>
      <li>6. PIAR (Decreto 1421), remisiones y Observador Ley 1620.</li>
      <li>7. App Móvil y pasarela de pagos PSE para mensualidades y certificados (Plan Pro).</li>
    </ul>
  </article>
</main>
${SHARED_FOOTER}`,
  },
  {
    route: '/privacidad',
    outFile: path.join(distDir, 'privacidad', 'index.html'),
    title: 'Política de Privacidad y Habeas Data (Ley 1581) | Academis',
    description:
      'Política de tratamiento de datos personales, protección de menores y derechos ARCO en la plataforma escolar Academis.',
    canonical: 'https://academis.com.co/privacidad',
    mdHref: 'https://academis.com.co/privacidad.md',
    body: `${SHARED_NAV}
<main>
  <article>
    <h1>Política de Privacidad y Habeas Data (Ley 1581 de 2012)</h1>
    <p>En Academis aplicamos los principios de la Ley Estatutaria 1581 de 2012, el Decreto 1377 de 2013 y la Ley 1098 de 2006 para la protección integral de los datos personales tratados por cada institución educativa.</p>
    <h2>Derechos ARCO y Protección de Menores</h2>
    <p>Los datos de menores, convivencia Tipo II/III y PIAR cuentan con reserva clínica y autorización previa. Solicitudes de soporte o privacidad: <a href="mailto:contacto@academis.com.co">contacto@academis.com.co</a>.</p>
  </article>
</main>
${SHARED_FOOTER}`,
  },
  {
    route: '/terminos',
    outFile: path.join(distDir, 'terminos', 'index.html'),
    title: 'Términos y Condiciones del Servicio | Academis',
    description:
      'Condiciones generales de uso, alcance de planes Básico, Medio y Pro, pasarela PSE y validez documental QR de Academis.',
    canonical: 'https://academis.com.co/terminos',
    mdHref: 'https://academis.com.co/terminos.md',
    body: `${SHARED_NAV}
<main>
  <article>
    <h1>Términos y Condiciones del Servicio</h1>
    <p>El acceso y contratación de Academis en sus planes Básico, Medio o Pro se rige por las condiciones aplicables a instituciones educativas y usuarios autorizados.</p>
    <h2>Planes, Pagos PSE y Documentos QR</h2>
    <p>Los certificados y boletines con código QR se validan bajo la Ley 527 de 1999. Consultas: <a href="mailto:contacto@academis.com.co">contacto@academis.com.co</a> | <a href="tel:+573216297467">+57 321 629 7467</a>.</p>
  </article>
</main>
${SHARED_FOOTER}`,
  },
];

for (const page of ROUTES) {
  let html = templateHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${page.title}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${page.description}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/,
    `<link rel="canonical" href="${page.canonical}" />`
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+type="text\/markdown"\s+href="[\s\S]*?"\s+title="[^"]*"\s*\/>/,
    `<link rel="alternate" type="text/markdown" href="${page.mdHref}" title="Versión Markdown" />`
  );
  html = html.replace('<div id="root"></div>', `<div id="root">\n${page.body}\n</div>`);

  fs.mkdirSync(path.dirname(page.outFile), { recursive: true });
  fs.writeFileSync(page.outFile, html, 'utf8');
  console.log(`Prerendered ${page.route} -> ${path.relative(distDir, page.outFile)}`);
}
