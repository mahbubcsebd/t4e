---
title: 'Cómo: Mover tu app de Anything a Think4Ever'
seoTitle: "Anything cierra: cómo mover tu app a Think4Ever"
date: '2026-12-10'
description: 'Anything (antes Create) cierra. Trae a Think4Ever tu aplicación creada con Anything: expórtala, conecta tu propia base de datos Postgres de Neon, publica con HTTPS y sigue cambiándola y probándola aquí.'
seoDescription: "Anything (antes Create) cierra. Exporta tu app, conecta tu propia base de datos Postgres de Neon, publica con HTTPS y sigue desarrollando en Think4Ever."
author: 'Sunil'
category: 'Migration'
readTime: '10 min de lectura'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Resumen</h2>

<p class="mt-4">Ahora puedes traer a Think4Ever una aplicación que creaste con Anything (anything.com). Es una aplicación web con páginas, funciones propias y una base de datos Postgres. <strong>Tú traes la exportación de tu aplicación, indicas la dirección de una base de datos propia y pulsas Publish.</strong> Un minuto después la aplicación está en línea en tu propia dirección, con tus páginas, tus funciones y tus registros, y a partir de ahí la cambia aquí.</p>
<p class="mt-4">Esta guía sigue un ejemplo, el sitio de un fondo comunitario con proyectos, donaciones y voluntarios.</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Qué necesitas:</strong> la exportación de tu aplicación desde Anything (un archivo ZIP) y una base de datos Postgres propia en Neon. Una gratuita es suficiente. Anything apaga su alojamiento el 4 de enero de 2027 y elimina lo que no se exportó el 4 de marzo de 2027.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Lo que Think4Ever hace por sí solo</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Reconoce que la aplicación se creó con Anything, esté donde esté cada archivo en la exportación.</li>
<li>Construye las páginas y las funciones de la aplicación y las ejecuta juntas en una sola dirección, como funcionaban en Anything.</li>
<li>Comprueba la dirección de tu base de datos antes de construir nada.</li>
<li>Carga los registros de tu aplicación en tu base de datos, a partir de la exportación de la base de datos de Anything.</li>
<li>Crea las tablas del inicio de sesión cuando la aplicación tiene cuentas, y el secreto con el que se firma el inicio de sesión.</li>
<li>Da a la aplicación una dirección con HTTPS y la pone en línea.</li>
<li>Pregunta a la aplicación publicada si arrancó y si tu base de datos responde, y te lo dice.</li>
<li>Ejecuta los cambios de base de datos que el agente escriba más adelante, cada vez que actualice la aplicación.</li>
</ul>
<p class="mt-4">Regístrate en Think4Ever en <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> antes de empezar.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Qué se traslada y qué se queda</h2>

<p class="mt-4">Algunas partes de tu aplicación se trasladan con el código. Otras se quedan en Anything y tú las sustituyes por algo propio.</p>
<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Parte de tu aplicación</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Después del traslado</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">El código de la aplicación, páginas y funciones</td>
<td class="py-3 px-4 text-gray-800">En tu proyecto de Think4Ever. A partir de ahora lo cambia aquí.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">La base de datos</td>
<td class="py-3 px-4 text-gray-800">Una base de datos Postgres propia en Neon. Anything usaba el mismo tipo, así que la aplicación funciona con ella tal cual.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Los registros</td>
<td class="py-3 px-4 text-gray-800">Se trasladan: el archivo <code>production.sql</code> de la exportación se carga en tu base de datos en la primera publicación.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Cuentas de tus usuarios</td>
<td class="py-3 px-4 text-gray-800">También son registros y se trasladan. Las personas inician sesión con el correo y la contraseña que tenían.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Servicios integrados de Anything (tu IA y otras integraciones)</td>
<td class="py-3 px-4 text-gray-800">Los responden los servidores propios de Anything y dejan de funcionar cuando Anything los apaga. La ventana nombra los que usa tu aplicación; el agente de aquí puede sustituirlos por un servicio propio.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Archivos subidos por tus usuarios</td>
<td class="py-3 px-4 text-gray-800">Los archivos subidos antes se quedan donde apuntan sus enlaces. Las subidas nuevas necesitan un almacenamiento propio; el agente puede añadir uno.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Pagos</td>
<td class="py-3 px-4 text-gray-800">Introduce la clave secreta de tu propia cuenta de Stripe en los ajustes. Libere la cuenta de Stripe en Anything solo cuando la aplicación esté en vivo aquí.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">La aplicación móvil</td>
<td class="py-3 px-4 text-gray-800">Publish App pone en línea la aplicación web. No construye la aplicación móvil.</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 1: Saca tu aplicación de Anything</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Inicia sesión en <strong>anything.com/migrate</strong>, elige <strong>Export</strong> y pulsa <strong>Continue to export</strong>.</li>
<li>Selecciona tu proyecto y pulsa <strong>Export selected</strong>. Anything te envía por correo un enlace a un archivo ZIP con el código, la base de datos, los recursos y los secretos de la aplicación.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Si solo tienes el código de la aplicación</strong> (<strong>Code → Download Project</strong>), obtén los registros por separado: abre el visor de la base de datos en Anything y pulsa <strong>Export database</strong>. El ZIP que recibes contiene dos archivos; <code>production.sql</code> es el que tiene los registros de tu aplicación en vivo. El paso 4 muestra dónde añadirlo.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 2: Consiga una base de datos</h2>

<p class="mt-4">Dentro de Anything la base de datos de tu aplicación la guarda Anything. Aquí la aplicación usa una base de datos Postgres que es tuya. Si ya tienes una en Neon, toma tu cadena de conexión y pasa al paso 3. Si no, una gratuita tarda dos minutos:</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>En <a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a> crea una cuenta y un proyecto. Sirve cualquier región; la más cercana a tus usuarios es la mejor.</li>
<li>En la página del proyecto pulsa <strong>Connect</strong>, pulsa <strong>Show password</strong> y copia la cadena de conexión. Tiene este aspecto: <code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code>.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Usa una base de datos nueva y vacía.</strong> Los registros de la exportación se cargan en una base de datos que todavía no tiene tablas de la aplicación.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 3: Trae la exportación</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>En Think4Ever pulsa <strong>Create New Project</strong>. En la primera pantalla elige <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="La pantalla de inicio de Think4Ever con Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Elige <strong>Upload a ZIP</strong>. Si guardas el código en un repositorio de GitHub, elige en su lugar <strong>Public GitHub URL</strong> o <strong>Connect a repository</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="Elige Upload a ZIP, Public GitHub URL o Connect a repository" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Elige el ZIP de la exportación y pulsa <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="Upload your project as a ZIP con el archivo de la exportación elegido" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 4: Publica</h2>

<p class="mt-4">Cuando la exportación está dentro, la ventana <strong>Publish App</strong> se abre sola. La primera línea dice lo que encontró: una aplicación React con funciones propias, hecha con Anything, con una base de datos PostgreSQL. Debajo, la ventana dice qué se traslada y qué no. Pide una sola cosa.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="La ventana Publish App antes de introducir la cadena de conexión" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Elige la dirección. Ya hay un nombre rellenado; cámbialo si quieres. La línea bajo el campo dice al instante si la dirección está libre.</li>
<li>Pega la cadena de conexión del paso 2 en <strong>Database connection string</strong>. Va directamente al lugar donde se ejecuta tu aplicación; Think4Ever no la guarda.</li>
<li>Pulsa <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="La ventana Publish App con la dirección y la cadena de conexión rellenadas" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">La cadena de conexión se prueba antes de construir nada. Si la contraseña es incorrecta, todavía tiene un marcador de posición o la base de datos no está en Neon, la ventana lo dice al instante y no se publica nada.</p>
<p class="mt-4">La ventana muestra cada paso. Tarda alrededor de un minuto. Puede cerrar la ventana; la publicación continúa.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="La ventana Publish App mostrando cada paso de la publicación" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Si tu ZIP solo tiene el código</h3>

<p class="mt-4">La ventana dice entonces que los registros no vinieron con el proyecto. Pulsa <strong>Add the database export (.sql)</strong> y elige el archivo <code>production.sql</code> del paso 1. Se carga en tu base de datos cuando publica.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="La ventana Publish App pidiendo la exportación de la base de datos cuando el ZIP solo trae el código" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 5: Tu aplicación está en línea</h2>

<p class="mt-4">La ventana muestra la dirección. Debajo, Think4Ever dice lo que encontró al preguntar a la aplicación publicada: la aplicación responde, y tu base de datos también. La línea siguiente indica cuántas tablas y registros se trasladaron.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="La aplicación está en línea y tu base de datos responde" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Si la base de datos no responde, el mismo lugar dice por qué y qué cambiar.</p>
<p class="mt-4">La aplicación en tu nueva dirección, con tus registros:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="El sitio publicado del fondo comunitario en tu nueva dirección, con tus registros" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 6: Cambia la aplicación</h2>

<p class="mt-4">Pulsa el botón <strong>Dev Mode</strong>. Los archivos de tu aplicación están a la derecha, el chat con el agente desarrollador a la izquierda, y la parte superior de la página muestra dónde está en línea la aplicación.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="Dev Mode con el chat del agente desarrollador y los archivos de la aplicación" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pide un cambio con tus propias palabras, como hacía en Anything. Di el cambio y que lo quieres en línea, en un solo mensaje:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Añade una ubicación a los proyectos: una nueva columna de texto "location" en la base de datos con el valor por defecto "Riverside district". Devuélvela desde las funciones que leen proyectos y muéstrala en cada tarjeta de proyecto de la página de inicio, bajo el título, como "Location: ...". Después actualiza la aplicación en vivo.</p>
</blockquote>

<p class="mt-4">El agente primero muestra lo que va a hacer. <strong>Nada cambia hasta que pulses Confirm &amp; Apply.</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="La lista de cambios previstos, con Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Después cambia el código y actualiza la aplicación en vivo. Este cambio necesitaba una columna nueva en la base de datos: el agente la escribió como un pequeño archivo SQL en el proyecto, y Think4Ever ejecutó ese archivo en tu base de datos antes de que la nueva versión saliera en línea. No hay que escribir ni pegar nada para ello. En este ejemplo tardó algo más de dos minutos.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="El agente desarrollador informa de que el cambio está hecho y en vivo" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">La aplicación en tu dirección, con el cambio:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="La aplicación en vivo mostrando la ubicación en cada tarjeta de proyecto" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Si pide un cambio sin pedir que se ponga en línea, el agente solo cambia el código. Ponlo en línea más tarde con <strong>Update the app</strong>.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 7: Prueba la aplicación</h2>

<p class="mt-4">Pide en el mismo chat:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Prueba la aplicación en vivo: abre la página de inicio y comprueba que cada una de las tres tarjetas de proyecto muestra "Location: Riverside district". Después abre la página /admin y comprueba que el panel muestra el total recaudado y las donaciones recientes.</p>
</blockquote>

<p class="mt-4">El agente probador abre tu aplicación publicada en un navegador propio, la recorre como lo haría una persona e informa de lo que funciona y lo que no. Un problema que encuentra se guarda como una incidencia que puede pasar al agente desarrollador.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="El agente probador recorre la aplicación en vivo e informa del resultado" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">El probador trabaja sobre la aplicación que está en línea, así que publica un cambio antes de pedir la prueba.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 8: Inicia, detenga y actualice</h2>

<p class="mt-4">Todo está en una sola ventana, <strong>Publish App</strong>. En Dev Mode está en el menú <strong>Run</strong>; en Design Mode está en <strong>MCP &amp; Tools</strong>.</p>
<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Quiere</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Haz esto</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Iniciar la aplicación (ponerla en línea)</td>
<td class="py-3 px-4 text-gray-800">Pulsa <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Poner en línea un cambio del código</td>
<td class="py-3 px-4 text-gray-800">Pulsa <strong>Update the app</strong>, o pídele al agente: "actualiza la aplicación en vivo"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Detener la aplicación</td>
<td class="py-3 px-4 text-gray-800">Pulsa <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Iniciarla de nuevo tras detenerla</td>
<td class="py-3 px-4 text-gray-800">Pega de nuevo la cadena de conexión y pulsa <strong>Publish</strong>. La dirección se recuerda y tus registros están en tu base de datos</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Volver a un estado anterior de los archivos</td>
<td class="py-3 px-4 text-gray-800">Pulsa <strong>Versions</strong> y elige la que quieras</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ver por qué una actualización no terminó</td>
<td class="py-3 px-4 text-gray-800">La ventana muestra el motivo. <strong>Show the build log</strong> abre el registro completo</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Usar tu propio dominio</td>
<td class="py-3 px-4 text-gray-800">Escríbelo en <strong>Your own domain</strong> y pulsa <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Cambiar la base de datos o la clave de otro servicio</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, y después <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> pregunta primero. La dirección deja de responder en aproximadamente medio minuto. Tu proyecto, tu código y los registros de tu base de datos no se tocan.</p>
<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-15.jpg" alt="El cuadro de diálogo Take the app offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Para iniciar de nuevo la aplicación, pega la cadena de conexión y pulsa <strong>Publish</strong>. Think4Ever no guarda la cadena de conexión, así que te la pide una vez más; la dirección se recuerda.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="La ventana Publish App con el botón Versions, lista para publicar de nuevo" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Production Hardening</h2>

<p class="mt-4">Lee cómo funciona en la <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">documentación de Production Hardening</a>.</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Preguntas frecuentes</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>¿Cuándo cierra Anything?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything (antes Create) apaga su alojamiento el 4 de enero de 2027 y elimina lo que no se haya exportado el 4 de marzo de 2027. Exporta tu app antes.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>¿Qué necesito para mover mi app de Anything?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>La exportación de tu app desde Anything (un archivo ZIP), una base de datos Postgres propia en Neon (una gratuita basta) y una cuenta de Think4Ever.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>¿Mis registros se van con la app?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Sí. Think4Ever coloca los registros de tu app en tu propia base de datos a partir de la exportación de la base de datos de Anything. Si la app tiene cuentas, también crea las tablas del inicio de sesión.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>¿Cuánto tarda en publicarse una app de Anything?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Alrededor de un minuto después de pulsar Publicar. Think4Ever comprueba primero la dirección de tu base de datos, construye las páginas y las funciones, da a la app una dirección con HTTPS y pregunta a la app publicada si arrancó y si tu base de datos responde.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Compara Think4Ever con otros creadores de apps con IA</a></p>
</section>
