---
unlisted: true
title: 'Cómo: Mover su aplicación de Lovable a Think4Ever y generar un informe de Production Hardening'
seoTitle: 'Cómo mover su app de Lovable a Think4Ever y generar un informe de Production Hardening'
date: '2026-12-04'
description: 'Traiga su app de Lovable a Think4Ever. Publíquela con HTTPS, con o sin base de datos, funciones de servidor e IA, y siga cambiándola aquí.'
author: 'Sunil'
category: 'Migración'
readTime: '13 min de lectura'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Visión general</h2>

<p class="mt-4">Ahora puede traer a Think4Ever un proyecto que creó con Lovable, y Think4Ever lo aloja. <strong>Usted trae el código y pulsa Publish. Think4Ever lo configura todo y ejecuta su aplicación de nuestro lado</strong>, en su propia dirección con HTTPS. A partir de ahí sigue trabajando en ella dentro de Think4Ever: pida cambios con sus propias palabras, como lo hacía en Lovable, y los agentes cambian el código y actualizan la aplicación en vivo.</p>

<p class="mt-4">Hay dos formas de mover una aplicación de Lovable. La suya depende de lo que hace la aplicación:</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Camino A</span>
<p class="mt-3 text-lg font-bold text-gray-900">Una aplicación sin base de datos</p>
<p class="mt-2 text-sm text-gray-600">No guarda datos en un servidor: una calculadora, una herramienta, un sitio, una página de aterrizaje.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Necesita:</strong> solo el código. No hay ninguna cuenta que conectar ni nada que introducir.</p>
<p class="mt-2 text-sm text-gray-800"><strong>En línea en:</strong> alrededor de un minuto.</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Camino B</span>
<p class="mt-3 text-lg font-bold text-gray-900">Una aplicación con base de datos, funciones de servidor o IA</p>
<p class="mt-2 text-sm text-gray-600">Guarda datos, permite iniciar sesión, ejecuta funciones de servidor o usa la IA de Lovable.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Necesita:</strong> el código y un proyecto de Supabase propio, conectado con un clic.</p>
<p class="mt-2 text-sm text-gray-800"><strong>En línea en:</strong> alrededor de un minuto. Las tablas y las funciones se configuran por usted.</p>
</div>
</div>

<p class="mt-6">Los dos caminos empiezan igual: saca el código de Lovable y lo trae a Think4Ever. Esa parte se describe una sola vez. Después siga el camino que corresponda a su aplicación. Ambos terminan en el mismo lugar: una aplicación en línea que puede cambiar, probar, detener e iniciar desde una sola ventana.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Lo que Think4Ever hace por sí solo</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Reconoce que la aplicación se hizo con Lovable, qué tipo de proyecto de Lovable es y qué necesita.</li>
<li>La instala y la compila como lo hacía Lovable.</li>
<li>Sugiere una dirección y comprueba que esté libre.</li>
<li><strong>Solo Camino B:</strong> rellena la dirección y la clave de su proyecto de Supabase, crea allí las tablas de la aplicación y pone en su sitio sus funciones de servidor. Averigua qué claves leen las funciones y solo le pide esas.</li>
<li><strong>Solo Camino B:</strong> hace que las solicitudes que sus funciones envían a la IA de Lovable las responda Claude.</li>
<li>Compila la aplicación, le asigna una dirección con HTTPS y la pone en línea.</li>
</ul>

<p class="mt-4">Antes de empezar, regístrese en Think4Ever en <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. El plan gratuito, Think Free, no tiene cuota de plataforma e incluye 500 créditos.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 1: Saque el código de Lovable</h2>

<p class="mt-4">Lovable entrega el proyecto completo a través de Git. Esto se hace una sola vez, para los dos caminos.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>En Lovable abra su proyecto. Abra el menú con el nombre del proyecto y elija <strong>Settings</strong>.</li>
<li>Abra <strong>Developer</strong>, después <strong>Git</strong>, y elija <strong>GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Ajustes de Lovable: Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Pulse <strong>Add connection</strong> y permita que Lovable use su cuenta de GitHub. Lovable crea un repositorio con el código de su proyecto.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Add connection a GitHub en Lovable" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">El repositorio ya está en su cuenta de GitHub. Necesita su dirección en el paso siguiente. Si prefiere un archivo, abra el repositorio en GitHub y elija <strong>Code → Download ZIP</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 2: Traiga el código a Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>En Think4Ever pulse <strong>Create New Project</strong>. En la primera pantalla elija <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Elija Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Elija de dónde viene el código: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> para uno privado, o <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="Elija de dónde viene el código" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Pegue la dirección del repositorio, o elija el ZIP, y pulse <strong>Import</strong>. La importación tarda unos segundos.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="Subir el proyecto como ZIP e importarlo" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Cuando el código está dentro, la ventana <strong>Publish App</strong> se abre sola. Lo que pide a continuación depende de su aplicación: siga con el <strong>Camino A</strong> si su aplicación no guarda datos, o con el <strong>Camino B</strong> si tiene base de datos, funciones de servidor o IA.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Camino A: una aplicación de Lovable sin base de datos</h2>

<p class="mt-4">Este ejemplo traslada una calculadora nutricional.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Publique</h3>

<p class="mt-4">La primera línea de la ventana <strong>Publish App</strong> dice lo que encontró: una aplicación React, hecha con Lovable. Ya hay un nombre para la dirección; cámbielo si quiere. La línea bajo el campo indica al momento si la dirección está libre. Pulse <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="Ventana Publish App con un nombre para la dirección" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">La ventana muestra cada paso. Tarda alrededor de un minuto. Puede cerrar la ventana; la publicación continúa.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="Progreso de la publicación, paso a paso" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Su aplicación está en línea</h3>

<p class="mt-4">La ventana muestra la dirección. <strong>Open</strong> abre la aplicación, <strong>Copy</strong> copia la dirección.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="La aplicación está en línea" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="La calculadora nutricional en su nueva dirección" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">La calculadora nutricional, trasladada desde Lovable, en su nueva dirección.</figcaption>
</figure>

<p class="mt-4">Su aplicación está trasladada. Para cambiarla, probarla, o detenerla e iniciarla, vaya a <strong>Después del traslado</strong> más abajo.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Camino B: una aplicación de Lovable con base de datos, funciones de servidor e IA</h2>

<p class="mt-4">Este ejemplo traslada un sitio que lista eventos para desarrolladores. Tiene cuatro tablas, cuatro funciones de servidor, inicio de sesión, y tres de sus funciones usan la IA de Lovable.</p>

<p class="mt-4"><strong>Lo que necesita:</strong> una cuenta de Supabase con un proyecto nuevo y vacío. Basta con uno gratuito. Inicia sesión en él una sola vez. No hay nada que copiar de él ni SQL que ejecutar.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Qué se traslada y qué se queda</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Parte de su aplicación</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Después del traslado</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">El código de la aplicación</td>
<td class="py-3 px-4 text-gray-800">En su proyecto de Think4Ever. A partir de ahora lo cambia aquí.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tablas, reglas e inicio de sesión</td>
<td class="py-3 px-4 text-gray-800">Se crean en su propio proyecto de Supabase, igual que estaban.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Funciones de servidor</td>
<td class="py-3 px-4 text-gray-800">Se ejecutan en su propio proyecto de Supabase.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">La IA de Lovable</td>
<td class="py-3 px-4 text-gray-800">Solo responde dentro de Lovable. Las mismas solicitudes las responde Claude, con su propia clave de Anthropic.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Filas y cuentas de usuario de la base de datos de Lovable</td>
<td class="py-3 px-4 text-gray-800">Se quedan allí; la base de datos nueva empieza vacía. Las personas se registran de nuevo en la aplicación trasladada.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Conecte su proyecto de Supabase</h3>

<p class="mt-4">La primera línea de la ventana <strong>Publish App</strong> dice lo que encontró: una aplicación React, hecha con Lovable, con Supabase. La ventana también lista las funciones de servidor de la aplicación y las claves que leen.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Elija la dirección.</strong> Ya hay un nombre; cámbielo si quiere. La línea bajo el campo indica al momento si la dirección está libre.</li>
<li><strong>Pulse Connect Supabase.</strong> Se abre una ventana de Supabase. Inicie sesión si se lo pide, elija su organización y pulse <strong>Authorize</strong>. La ventana se cierra sola.</li>
<li><strong>Elija el proyecto de Supabase para esta aplicación:</strong> el nuevo y vacío. La ventana lista los proyectos de esa organización.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="Elija el proyecto de Supabase de la aplicación" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Elija la organización que tiene su proyecto. Supabase da acceso a una organización cada vez. Si eligió otra, pulse <strong>Connect again</strong> y elija allí esa organización. Supabase se conecta una sola vez: su próxima aplicación solo pregunta qué proyecto de Supabase usa.</p>

<p class="mt-4">La ventana muestra ahora su proyecto de Supabase. Su dirección y su clave se rellenan por usted. Las tablas y las funciones de servidor se configuran cuando publica.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Proyecto de Supabase conectado, funciones de servidor listadas" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Introduzca las claves de sus funciones</h3>

<p class="mt-4">Las funciones de servidor a menudo leen claves de otros servicios. Think4Ever averigua los nombres de las claves que leen sus funciones, así que solo se le piden esas. Pulse <strong>Enter the keys</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="Claves de sus funciones" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Una clave que introduce va directamente a su proyecto de Supabase.</strong> Think4Ever no la guarda.</li>
<li><strong>Su clave de Anthropic</strong> se pide cuando una función usa la IA de Lovable. La IA de Lovable solo responde dentro de Lovable; con su clave, las mismas solicitudes las responde Claude. Sus funciones no se reescriben.</li>
<li><strong>Las demás claves</strong> son las que su aplicación ya tenía en Lovable. En este ejemplo es la clave de un servicio que lee páginas web. Introduzca las que usa su aplicación; una función cuya clave falta no funciona hasta que la introduzca.</li>
</ul>

<p class="mt-4">Puede publicar primero e introducir las claves después: la ventana guarda la lista e indica qué claves faltan por introducir.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Publique</h3>

<p class="mt-4">Pulse <strong>Publish</strong>. Think4Ever crea las tablas en su proyecto de Supabase, pone las funciones en su sitio, compila la aplicación y la pone en línea. En este ejemplo tardó menos de un minuto. Puede cerrar la ventana; la publicación continúa.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="Publicando: tablas y funciones en su proyecto de Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Su aplicación está en línea</h3>

<p class="mt-4">La ventana muestra la dirección, el proyecto de Supabase y que todas las funciones están en su sitio.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="La aplicación está en línea con su proyecto de Supabase y sus funciones" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>¿Las personas inician sesión en su aplicación? Indique a Supabase la nueva dirección.</strong> La ventana muestra qué introducir en <strong>Left for you to do</strong>: en Supabase abra <strong>Authentication → URL Configuration</strong> y ponga allí las dos direcciones. Sin esto, el inicio de sesión envía a las personas a la dirección antigua.</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="El sitio de eventos en su nueva dirección" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">El sitio de eventos, trasladado desde Lovable, en su nueva dirección.</figcaption>
</figure>

<p class="mt-4">En su proyecto de Supabase puede ver lo que se configuró. Las tablas de la aplicación:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="Las tablas de la aplicación en Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Y sus funciones de servidor:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="Las funciones de servidor de la aplicación en Supabase" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Después del traslado: cambie, pruebe y ejecute su aplicación</h2>

<p class="mt-4">A partir de aquí, todas las aplicaciones funcionan igual, sea cual sea el camino por el que llegaron.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Cambie la aplicación</h3>

<p class="mt-4">Pulse el botón <strong>Dev Mode</strong>. Los archivos de su aplicación están a la derecha, el chat con el agente desarrollador a la izquierda, y la parte superior de la página muestra dónde está en línea la aplicación.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="Dev Mode con el chat del agente desarrollador" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pida un cambio con sus propias palabras, como lo hacía en Lovable. Indique el cambio y que lo quiere en línea, en un solo mensaje. Para la calculadora nutricional del Camino A:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Añade una línea corta bajo el título en la cabecera: "Free for everyone. No sign-up needed." Después actualiza la aplicación en vivo.</p>
</blockquote>

<p class="mt-4">El agente primero muestra lo que va a hacer. <strong>Nada cambia hasta que pulse Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="El agente desarrollador muestra el cambio antes de aplicarlo" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Entonces cambia el código y actualiza la aplicación en vivo. En este ejemplo tardó unos dos minutos.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="El agente informa de que el cambio está en línea" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="La calculadora con la nueva línea bajo el título" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">La aplicación en su dirección, con el cambio.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Cuando un cambio necesita la base de datos</h3>

<p class="mt-4">Para una aplicación del Camino B funciona igual. Para el sitio de eventos:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Añade a los eventos un texto opcional "Organizer": guárdalo con el evento y muéstralo en la tarjeta del evento cuando esté definido. Después actualiza la aplicación en vivo.</p>
</blockquote>

<p class="mt-4">Este cambio necesita una columna nueva en la base de datos, así que el plan incluye un archivo para ello. Nada cambia hasta que pulse <strong>Confirm &amp; Apply</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="El plan incluye un cambio en la base de datos" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Entonces cambia el código y actualiza la aplicación en vivo. En este ejemplo tardó algo más de un minuto.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="El cambio está terminado y publicado" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Think4Ever añadió la columna en su proyecto de Supabase durante la actualización: la tabla de eventos tiene una columna más. <strong>Usted no ejecuta nada a mano.</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="La tabla de eventos tiene una columna más" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Cuando un cambio afecta a una función de servidor, esa función se vuelve a poner en su sitio durante la actualización. Las demás se quedan como están. Un cambio que eliminaría datos se le muestra primero y solo se ejecuta cuando usted dice que sí.</p>

<p class="mt-4">Si pide un cambio sin pedir que se ponga en línea, el agente solo cambia el código. Póngalo en línea más tarde con <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pruebe la aplicación</h3>

<p class="mt-4">Pídalo en el mismo chat e indique qué comprobar:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Prueba la aplicación en vivo: comprueba que la línea "Free for everyone. No sign-up needed." aparece bajo el título, luego introduce edad 35, altura 70 y peso 180 y comprueba que se calculan los resultados.</p>
</blockquote>

<p class="mt-4">El agente probador abre su aplicación publicada en un navegador propio, la recorre como lo haría una persona e informa de lo que funciona y lo que no. Un problema que encuentre se guarda como una incidencia que puede pasar al agente desarrollador.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="Informe del agente probador" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">El probador trabaja sobre la aplicación que está en línea, así que publique un cambio antes de pedir su prueba. En una aplicación con base de datos, puede leer la base de datos pero no cambiarla.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Iniciar, detener y actualizar</h3>

<p class="mt-4">Todo está en una sola ventana, <strong>Publish App</strong>. En Dev Mode está en el menú <strong>Run</strong>; en Design Mode está en <strong>MCP &amp; Tools</strong>.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Quiere</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Haga esto</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Iniciar la aplicación (ponerla en línea)</td>
<td class="py-3 px-4 text-gray-800">Pulse <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Poner en línea un cambio del código</td>
<td class="py-3 px-4 text-gray-800">Pulse <strong>Update the app</strong>, o pida al agente: "actualiza la aplicación en vivo"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Detener la aplicación</td>
<td class="py-3 px-4 text-gray-800">Pulse <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Iniciarla de nuevo tras detenerla</td>
<td class="py-3 px-4 text-gray-800">Pulse <strong>Publish</strong>. La dirección es la misma y, en el Camino B, Supabase sigue conectado; no hay nada que volver a introducir</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Volver a un estado anterior de los archivos</td>
<td class="py-3 px-4 text-gray-800">Pulse <strong>Versions</strong> y elija el que quiera</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ver por qué una actualización no terminó</td>
<td class="py-3 px-4 text-gray-800">La ventana muestra el motivo. <strong>Show the build log</strong> abre el registro completo</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Usar su propio dominio</td>
<td class="py-3 px-4 text-gray-800">Escríbalo en <strong>Your own domain</strong> y pulse <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Cambiar una clave de otro servicio</td>
<td class="py-3 px-4 text-gray-800">Claves de sus funciones de servidor: <strong>Enter the keys</strong>. Otras claves: <strong>Settings</strong> y después <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> pregunta primero. La dirección deja de responder en unos treinta segundos. Su proyecto y su código no se tocan, y en el Camino B tampoco las tablas, las funciones ni los datos de Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Confirmación de Take offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Para iniciar la aplicación de nuevo pulse <strong>Publish</strong>. La dirección se recuerda, y también el proyecto de Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="Publicar de nuevo en la misma dirección" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Entienda su aplicación</h3>

<p class="mt-4">Think4Ever puede leer el código que trajo y construir a partir de él el <strong>Living Blueprint (Blueprint vivo)</strong> de la aplicación: sus pantallas, flujos de negocio, datos, roles y reglas. Abra el proyecto y pulse <strong>Analyze my codebase</strong>. Consulte <a href="/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Cómo: Convertir el código existente en un Blueprint vivo</a> para ver el recorrido completo.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Generar un informe de Production Hardening</h2>

<p class="mt-4">Su app de Lovable ya está en línea en Think4Ever, y puede cambiarla y probarla desde una sola ventana. El último paso antes de invitar a usuarios reales es averiguar si el código está listo para producción. Para eso sirve el informe de Production Hardening.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Qué hace Production Hardening</h3>

<p class="mt-4">Revisa su código frente a una lista de comprobación de preparación para producción que abarca nueve pilares: Seguridad; Configuración y entorno; Fiabilidad y gestión de errores; Datos y base de datos; Observabilidad; Rendimiento y escalabilidad; Compilación, despliegue y operaciones; Pruebas y calidad; y Privacidad y cumplimiento. Funciona con código de cualquier origen: plataformas de vibe coding como Lovable, agentes de programación o equipos convencionales. Recibe tres cosas:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>una puntuación de preparación para producción (Production Readiness Score) y una nota,</li>
<li>un veredicto para cada comprobación, con la evidencia que se encontró en su código,</li>
<li>solicitudes de corrección que puede entregar al agente desarrollador de Think4Ever o a su propio agente de programación.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="El informe de Production Hardening: puntuación de preparación, tecnología detectada y las primeras comprobaciones del pilar de Seguridad" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Encuentre más detalles sobre el informe, sus pilares y sus comprobaciones en la <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">documentación de Production Hardening</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Inicie una revisión</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>En la pantalla de incorporación de Think4Ever, elija <strong>Production Hardening</strong>.</li>
<li>Importe el mismo código que trasladó antes: pegue la URL pública de GitHub (puede elegir una rama) o suba un ZIP. Use el repositorio que Lovable creó en el Paso 1. Si es privado, descárguelo de GitHub como ZIP (<strong>Code → Download ZIP</strong>) y suba ese archivo. Los repositorios privados deben importarse como ZIP.</li>
<li>Think4Ever detecta la pila tecnológica (por ejemplo, una app React, más Supabase en una app de la Ruta B) y analiza el código para mapear sus flujos de negocio, roles y permisos, y objetos de datos. La revisión empieza cuando este mapa está listo.</li>
<li>Un agente revisor por pilar recorre sus comprobaciones, y puede seguir el avance pilar por pilar. Puede cerrar la ventana; la revisión sigue en marcha.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Qué miran los revisores</h3>

<p class="mt-4">Cada revisor recibe el resumen del concepto, el perfil tecnológico, el árbol de archivos del espacio de trabajo y archivos clave como los manifiestos de dependencias, el Dockerfile, la configuración de CI, el README y los puntos de entrada. Puede pedir más archivos, hasta tres rondas de ocho. Los valores de los archivos <code>.env</code> se sustituyen solo por los nombres de las variables, los archivos de más de 400 KB nunca se leen y el repositorio completo nunca se envía al modelo.</p>

<p class="mt-4">La revisión trabaja solo sobre la copia del código de su espacio de trabajo de Think4Ever. Nunca se conecta a su ordenador ni al repositorio original. El resumen de la ejecución y cada veredicto, con su evidencia y su recomendación, se guardan con su proyecto.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Sus claves quedan fuera de la revisión.</strong> Las claves que introdujo para sus funciones de servidor fueron directamente a su proyecto de Supabase y Think4Ever no las guarda, y los valores de los archivos <code>.env</code> se reducen a sus nombres antes de enviar nada al modelo.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Lea el informe</h3>

<p class="mt-4">Cada comprobación termina en uno de cuatro estados:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Estado</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Qué significa</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong> (superada)</td>
<td class="py-3 px-4 text-gray-800">El revisor encontró evidencia de que la comprobación se cumple.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong> (aviso)</td>
<td class="py-3 px-4 text-gray-800">Se cumple en parte. Lleva una gravedad que indica con qué urgencia tratarla.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong> (fallida)</td>
<td class="py-3 px-4 text-gray-800">No se cumple. Lleva una gravedad (un valor por defecto de la comprobación, que el revisor puede ajustar para el hallazgo concreto).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong> (no aplicable)</td>
<td class="py-3 px-4 text-gray-800">La comprobación no puede aplicarse a la pila detectada, así que se omite antes de que actúe ningún revisor. Una comprobación que termina sin veredicto se registra como error y también se lista aquí.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Cada resultado explica su razonamiento y cita los archivos y rangos de líneas exactos en los que se basa, para que pueda abrir el código y ver el problema usted mismo. Use los filtros sobre la lista para mostrar solo las comprobaciones fallidas, con aviso, superadas o no aplicables. Empiece por <strong>Failed</strong>.</p>

<p class="mt-4">El encabezado del informe resume la ejecución: puntuación y nota, recuento por estado, un resumen en lenguaje sencillo de los problemas más urgentes, cuándo empezó la ejecución y cuánto tardó, la pila detectada, el número de archivos analizados, y el modelo y el número de llamadas al modelo utilizadas.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Cómo se calcula la puntuación</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Puntuación = 100 × (Passed + 0,5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">El resultado se redondea a un número entero. Las comprobaciones no aplicables y las que no tienen veredicto se dejan fuera, de modo que una app pequeña no se penaliza por funciones que no tiene. La gravedad no cambia la puntuación; solo decide el orden en que corrige las cosas. Por ejemplo, 25 superadas, 6 avisos y 4 fallidas dan 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Corrija los hallazgos</h3>

<p class="mt-4">Puede corregirlo todo de una vez o hallazgo por hallazgo:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> entrega todas las comprobaciones fallidas más los avisos de gravedad crítica y alta, hasta 12 a la vez.</li>
<li><strong>Fix this check</strong>, junto a cualquier resultado, entrega solo ese hallazgo.</li>
</ul>

<p class="mt-4">En ambos casos, después elige quién hace la corrección.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Opción 1: el agente desarrollador de Think4Ever</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>El agente lee los archivos citados como evidencia.</li>
<li>Antes de cambiar nada, muestra un plan: cada archivo que creará, actualizará o eliminará, qué hace cada cambio y qué comprobaciones aborda.</li>
<li>Pulse <strong>Confirm &amp; Apply</strong> para seguir adelante, o <strong>Reject</strong> para descartar el plan. No cambia nada hasta que usted confirme.</li>
</ol>

<p class="mt-4">Esta opción consume créditos de la plataforma. El agente escribe directamente en los archivos de su espacio de trabajo de Think4Ever y después ejecuta las pruebas o el lint existentes del proyecto, si los hay. No abre un pull request ni hace commit por usted; haga commit y push desde la ventana Version Control (GitHub, GitLab o Bitbucket). Después pulse <strong>Update the app</strong> (o pida al agente que ponga el cambio en línea) para que las correcciones lleguen a su dirección en vivo. En una app de la Ruta B, cualquier cambio de base de datos del plan se aplica durante la actualización, y todo lo que borraría datos se le muestra antes.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Opción 2: su propio agente de programación (MCP)</h3>

<p class="mt-4">Copie la solicitud de corrección en Claude Code, Cursor o Codex. Contiene los hallazgos, la evidencia, las correcciones recomendadas y las llamadas a thinkMCP que su herramienta puede usar para obtener los resultados completos y las reglas de calificación. Su herramienta edita su copia local del código con su propia suscripción, así que no se consumen créditos de Think4Ever.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Importante:</strong> la revisión siempre audita la copia del código de su espacio de trabajo de Think4Ever. Si corrige cosas en local, vuelva a importar el código o escríbalo de vuelta mediante la API de archivos antes de ejecutar la revisión otra vez. Si no, la siguiente ejecución calificará el código antiguo.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Verifique y mantenga la app reforzada</h3>

<p class="mt-4">No hay un paso de verificación aparte: la siguiente revisión es la verificación. Pulse <strong>Run again</strong> después de cada ronda de correcciones y antes de cada versión. Así se detectan regresiones, como un secreto que volvió al código o una comprobación de autorización que se eliminó. Las ejecuciones anteriores permanecen en el historial de revisiones para que pueda comparar las puntuaciones con el tiempo, y <strong>PDF</strong> exporta cualquier informe para compartirlo con su equipo o con un cliente.</p>

<p class="mt-4">Production Hardening lee el código, pero no compila, ejecuta ni prueba la app. Dos cosas lo complementan:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>El agente probador (vea Test the app) pone a prueba la app en vivo después de publicar las correcciones.</li>
<li>Una prueba de penetración antes de una versión importante, porque una prueba de penetración ataca la aplicación en ejecución, algo que una revisión estática no puede hacer.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Qué esperar en cada ruta</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>Ruta</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>En qué suele centrarse el informe</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Ruta A</strong>: sin base de datos</td>
<td class="py-3 px-4 text-gray-800">Las comprobaciones que necesitan una base de datos o un servidor, como Row Level Security, se marcan como No aplicables y se dejan fuera de la puntuación. Espere que el foco esté en la configuración, la compilación y el despliegue, el rendimiento y la seguridad del front-end.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Ruta B</strong>: Supabase, funciones, IA</td>
<td class="py-3 px-4 text-gray-800">Entra en juego la lista completa. Su app habla con Supabase desde el navegador, así que se aplican las comprobaciones sobre la base de datos expuesta al cliente, como Row Level Security. Lea primero los hallazgos de Seguridad y de Datos y base de datos, y fíjese bien en cómo el inicio de sesión protege cada tabla y cada función de servidor.</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Consejo:</strong> después de corregir los hallazgos relacionados con el inicio de sesión, confirme que también hizo el paso manual de <strong>Left for you to do</strong>: configurar las dos direcciones en Supabase <strong>Authentication → URL Configuration</strong>. La revisión lee su código, no su configuración de Supabase.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Conviene saber</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>No sustituye el análisis de seguridad propio de su plataforma. Siga usándolo; Production Hardening añade los otros ocho pilares y funciona con código de cualquier origen.</li>
<li>El informe no es una certificación SOC 2. Es evidencia de lo que se comprobó y de lo que se encontró. SOC 2 es una atestación de un auditor independiente. Las comprobaciones SEC-03, SEC-09, PRIV-01 y PRIV-02 cubren controles que examinan las revisiones de SOC 2 y del RGPD.</li>
<li>Automatícelo. Inicie una ejecución con <code>POST /v1/projects/{id}/hardening/run</code> usando un token de acceso con el ámbito <code>agents:submit</code> (leer una revisión requiere <code>projects:read</code>). Los tokens se pueden limitar a proyectos concretos. <code>get_hardening_checklist</code> con <code>include_instructions</code> devuelve la lista de comprobación y las reglas de calificación a través de la API o de MCP.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Consejos y preguntas frecuentes</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>¿Qué camino es el mío?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No tiene que decidirlo de antemano. Después de la importación, la ventana Publish App dice lo que encontró. Si menciona Supabase o lista funciones de servidor, siga el Camino B; si no, el Camino A.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>¿Se trasladan también los datos de mi aplicación de Lovable?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Las tablas, las reglas y el inicio de sesión se crean de nuevo en su propio proyecto de Supabase, pero las filas y las cuentas de usuario de la base de datos de Lovable se quedan allí. La base de datos nueva empieza vacía, y las personas se registran de nuevo en la aplicación trasladada.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>¿Por qué necesito una clave de Anthropic?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Solo si las funciones de su aplicación usan la IA de Lovable. Esa IA solo responde dentro de Lovable. Con su propia clave de Anthropic, las mismas solicitudes las responde Claude, y sus funciones no se reescriben.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>¿Guarda Think4Ever mis claves?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Una clave que introduce para sus funciones va directamente a su proyecto de Supabase. Think4Ever no la guarda.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Diga "actualiza la aplicación en vivo".</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ponga el cambio y la petición de publicarlo en un solo mensaje, y el agente hace las dos cosas. Publique antes de pedir una prueba: el agente probador siempre trabaja sobre la aplicación que está en línea.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>¿Puedo importar un repositorio privado?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Sí. Elija <strong>Connect a repository</strong>, o descargue el repositorio como ZIP y elija <strong>Upload a ZIP</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>¿Qué dirección recibe mi aplicación?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Un nombre que usted elige en thinkapp.ai con HTTPS, por ejemplo <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>. También puede conectar su propio dominio en <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>¿Think4Ever está afiliado a Lovable?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Escribimos esta guía para ayudar a quienes construyen en Lovable a traer sus aplicaciones a Think4Ever y seguir trabajando en ellas aquí.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>¿Cuánto cuesta?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No hay cuota de plataforma. Think Free cuesta $0 e incluye 500 créditos y un proyecto, y usted trae su propia clave de IA. Si traslada más de una aplicación, los paquetes de créditos Think New empiezan en $25 por 500 créditos, con proyectos ilimitados, y solo paga lo que usa.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>¿Puedo seguir construyendo con Claude Code o Cursor?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Sí. Conéctelos a su proyecto a través del Think MCP Server. Las herramientas externas funcionan con su propia suscripción y no consumen créditos de Think4Ever.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>¿Listo para trasladar su aplicación?</strong> Empiece gratis en <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, elija <strong>Analyze existing code</strong> y traiga su proyecto de Lovable.</p>
</section>
