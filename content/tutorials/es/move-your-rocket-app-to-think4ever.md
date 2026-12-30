---
title: 'Cómo: Mover tu aplicación de Rocket.new a Think4Ever'
seoTitle: "Rocket.new cierra: cómo mover tu app a Think4Ever"
date: '2026-12-03'
description: 'Rocket.new cierra el 31 de diciembre de 2026. Exporta tu código de Rocket.new, publícalo en Think4Ever con HTTPS, conserva tus datos de Supabase y sigue construyendo.'
seoDescription: "Rocket.new cierra el 31 de diciembre de 2026. Exporta tu código, publícalo en Think4Ever con HTTPS, conserva tus datos de Supabase y sigue construyendo."
author: 'Sunil'
category: 'Migración'
readTime: '10 min de lectura'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Visión general</h2>

<p class="mt-4">Rocket cierra el 31 de diciembre de 2026. Ha pedido a sus usuarios que descarguen su código y sus datos antes de esa fecha y ya no vende planes nuevos (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>). No cuentes con que tu aplicación siga en línea en Rocket después del 31 de diciembre. Si creaste una aplicación en Rocket, necesita un nuevo hogar antes de esa fecha.</p>

<p class="mt-4">Think4Ever toma el código que ya tienes y lo vuelve a poner en línea, normalmente en uno o dos minutos. Nada se regenera desde cero: <strong>tú traes tu código, pulsas Publish y tu aplicación funciona en tu nueva dirección con HTTPS</strong>. Si tu aplicación guarda tus datos en Supabase, estos permanecen en tu propio proyecto de Supabase y la aplicación sigue funcionando con los mismos datos.</p>

<p class="mt-4">Una vez que tu aplicación está en línea, puedes seguir construyéndola pidiéndolo con tus propias palabras. El agente desarrollador cambia el código y actualiza la aplicación en vivo, el agente probador la revisa como lo haría un visitante, y Think4Ever puede convertir tu código en un <strong>Living Blueprint (Blueprint vivo)</strong>: un mapa de cada pantalla, flujo de negocio, regla y objeto de datos de tu aplicación.</p>

<p class="mt-4">Esta guía cubre tres caminos. Elige el que se ajuste a tu aplicación:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Camino 1: tu aplicación de Rocket no tiene base de datos.</strong> Un sitio, una tienda o una página de aterrizaje. Tú traes el código y pulsas Publish. No hay ninguna cuenta que conectar ni nada que introducir.</li>
<li><strong>Camino 2: tu aplicación de Rocket usa una base de datos de Supabase.</strong> Tú traes el código, conectas tu cuenta de Supabase con un clic y pulsas Publish. Tus datos no se mueven.</li>
<li><strong>Camino 3: no tienes código que traer, o quieres empezar de nuevo.</strong> Describe la aplicación con tus propias palabras. Think4Ever la diseña, la construye sobre Next.js y Supabase, y la pone en línea.</li>
</ul>

<p class="mt-4">Los tres caminos terminan en el mismo lugar: una aplicación en línea que puedes cambiar, probar, detener e iniciar desde una sola ventana. Esa parte se describe una sola vez, después de los tres caminos.</p>

<p class="mt-4"><strong>No esperes a la última semana.</strong> Exporta ahora tu código de Rocket, aunque lo muevas más adelante. Think4Ever no está afiliado a Rocket; escribimos esta guía para ayudar a quienes construyen en Rocket a mantener sus aplicaciones en funcionamiento.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Antes de empezar: saca tu código de Rocket</h2>

<p class="mt-4">Think4Ever importa el código de tu aplicación en cualquiera de estas dos formas:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Un ZIP</strong> descargado de tu proyecto de Rocket.</li>
<li><strong>Un repositorio de GitHub</strong>, si activó la sincronización con GitHub en Rocket. Sirven tanto los repositorios públicos como los privados.</li>
</ul>

<p class="mt-4">Usa cualquiera de las dos antes del 31 de diciembre. Si puedes, usa la sincronización con GitHub: un ZIP de Rocket puede quedar sin parte de la configuración de la base de datos, y el archivo que subes debe ser un .zip. Si falta algo, Think4Ever te dice qué es y, cuando se puede arreglar, te sugiere cómo. En Rocket, la descarga de código y la sincronización con GitHub son funciones de los planes de pago. Si estabas en el plan gratuito de Rocket y no puedes exportar, sigue el <strong>Camino 3</strong> y describe tu aplicación.</p>

<p class="mt-4">Si tu aplicación usa Supabase, no tienes que exportar nada de la base de datos. La base de datos, tus usuarios y tus archivos ya están en tu propio proyecto de Supabase, y la aplicación vuelve a conectarse a él desde Think4Ever.</p>

<p class="mt-4">Después, regístrate en Think4Ever en <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. El plan gratuito, Think Free, no tiene cuota de plataforma e incluye 500 créditos. Cada proyecto que conservas usa 90 créditos al mes. Think Free incluye un proyecto sin coste.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Camino 1: una aplicación de Rocket sin base de datos</h2>

<p class="mt-4">Para una aplicación que no guarda datos en un servidor: un sitio, una tienda o una página de aterrizaje. Este ejemplo traslada el sitio de una pastelería. De la importación a estar en línea se tarda unos minutos, y no hay ninguna cuenta que conectar.</p>

<p class="mt-4"><strong>Lo que Think4Ever hace por sí solo:</strong> reconoce la exportación de Rocket, sugiere una dirección y comprueba que esté libre, compila la aplicación, le asigna una dirección con HTTPS y la pone en línea.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Paso 1: Trae el código</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Elige Analyze existing code.</strong> Pulsa <strong>Create New Project</strong>. En la primera pantalla, elige <strong>Analyze existing code</strong>.</li>
<li><strong>Elige de dónde viene el código:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> o <strong>Connect a repository</strong> para uno privado.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="Elige de dónde viene el código" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Pega la dirección del repositorio, o elige el ZIP, y pulsa Import.</strong> La importación tarda unos segundos.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="Importar el repositorio o el ZIP" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Paso 2: Publica</h3>

<p class="mt-4">Cuando el código ha entrado, la ventana <strong>Publish App</strong> se abre sola. Ya sabe lo que encontró: una aplicación Next.js, de Rocket. Ya hay un nombre para la dirección; cámbialo si lo deseas. La línea bajo el campo indica al momento si la dirección está libre.</p>

<p class="mt-4"><strong>Other settings</strong> sirve para las claves de servicios que tu aplicación pueda usar, por ejemplo de analítica. Deja vacío un campo si tu aplicación no lo usa. Pulsa <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="Ventana Publish App con un nombre para la dirección" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">La ventana muestra cada paso. Tarda de uno a dos minutos. Puede cerrar la ventana; la publicación continúa.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="Progreso de la publicación, paso a paso" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Paso 3: Tu aplicación está en línea</h3>

<p class="mt-4">La ventana muestra la dirección. <strong>Open</strong> abre la aplicación y <strong>Copy</strong> copia la dirección.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="La aplicación está en línea" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="La pastelería en tu nueva dirección" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">La pastelería, trasladada desde Rocket, en tu nueva dirección.</figcaption>
</figure>

<p class="mt-4">Tu aplicación ya está trasladada. Para cambiarla, probarla, o detenerla e iniciarla, ve a <strong>Después de la mudanza</strong> más abajo. Si más adelante tu aplicación necesita guardar datos, por ejemplo en un formulario de contacto, pídeselo al agente desarrollador: te ofrecerá Supabase y, a partir de ahí, la aplicación funciona como en el Camino 2.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Camino 2: una aplicación de Rocket con base de datos de Supabase</h2>

<p class="mt-4">Para una aplicación creada con Rocket que guarda tus datos en Supabase. Sigue funcionando con los mismos datos desde una nueva dirección. Este ejemplo traslada un gestor de tareas.</p>

<p class="mt-4"><strong>Tus datos no se mueven.</strong> Tu base de datos, tus usuarios y tus archivos permanecen en tu propio proyecto de Supabase. La mudanza no cambia nada en él.</p>

<p class="mt-4"><strong>Lo que Think4Ever hace por sí solo:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Reconoce la exportación de Rocket y lo que la aplicación necesita.</li>
<li>Rellena la dirección y la clave de tu proyecto de Supabase. No hay nada que copiar ni SQL que ejecutar.</li>
<li>Deja las tablas y los datos existentes tal como están.</li>
<li>Compila la aplicación, le asigna una dirección con HTTPS y la pone en línea.</li>
<li>Más adelante, cuando un cambio necesita una tabla o columna nueva, la añade en tu proyecto de Supabase durante la actualización.</li>
</ul>

<p class="mt-4"><strong>Lo que necesitas:</strong> el código de tu aplicación (el ZIP de Rocket o tu repositorio de GitHub) y la cuenta de Supabase que tu aplicación ya usa. Inicia sesión en Supabase una sola vez.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Paso 1: Trae el código</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Pulsa <strong>Create New Project</strong>. En la primera pantalla, elige <strong>Analyze existing code</strong>.</li>
<li>Elige de dónde viene el código: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> o <strong>Connect a repository</strong> para uno privado.</li>
<li>Elige el archivo y pulsa <strong>Import</strong>. La importación tarda unos segundos.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="Importar el código de la aplicación" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Paso 2: Conecta Supabase y publica</h3>

<p class="mt-4">Cuando el código ha entrado, la ventana <strong>Publish App</strong> se abre sola. La primera línea indica lo que encontró: una aplicación Next.js, de Rocket, con Supabase.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Elige la dirección.</strong> Ya hay un nombre rellenado; cámbialo si lo deseas. La línea bajo el campo indica al momento si la dirección está libre.</li>
<li><strong>Pulsa Connect Supabase.</strong> Se abre una ventana de Supabase. Inicia sesión si te lo pide, elige tu organización y pulsa <strong>Authorize</strong>. La ventana se cierra sola.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Conectar Supabase desde la ventana Publish App" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Elige la organización que tiene el proyecto de tu aplicación. Supabase da acceso a una organización cada vez. Si elegiste otra, la ventana te lo indica y ofrece <strong>Connect again</strong>.</p>

<p class="mt-4">La ventana muestra ahora tu proyecto de Supabase. Su dirección y su clave ya están rellenadas, y las tablas de la aplicación se encuentran en su sitio. Si la organización tiene varios proyectos de Supabase, elige el que usa esta aplicación.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Proyecto de Supabase conectado, tablas encontradas" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong> sirve para las claves de otros servicios que tu aplicación pueda usar. Deja vacío un campo si tu aplicación no lo usa.</li>
<li><strong>Pulsa Publish.</strong> La ventana muestra cada paso. Tarda de uno a dos minutos. Puede cerrar la ventana; la publicación continúa.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Publicando la aplicación con Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Paso 3: Tu aplicación está en línea</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="El gestor de tareas está en línea" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="El gestor de tareas en tu nueva dirección" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">El gestor de tareas en tu nueva dirección, con los datos que tenía antes.</figcaption>
</figure>

<p class="mt-4">Supabase se conecta una sola vez. La siguiente aplicación que traigas solo preguntará qué proyecto de Supabase usa.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Camino 3: empezar de nuevo desde una descripción</h2>

<p class="mt-4">Este camino es para ti si construiste en Rocket y no tienes código que exportar, o si prefieres reconstruir tu aplicación desde cero. Tú describes la aplicación; Think4Ever la diseña, la escribe sobre Next.js y Supabase, configura tu base de datos y la pone en línea. Este ejemplo es una página de inscripción para una jornada de talleres de una empresa.</p>

<p class="mt-4"><strong>Lo que necesitas:</strong> una cuenta de Supabase con un proyecto. Basta con una gratuita. Inicia sesión una sola vez; no hay nada que copiar de ella ni SQL que ejecutar.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Paso 1: Describe la aplicación</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Pulsa <strong>Create New Project</strong>. En la primera pantalla, elige <strong>Design from intent</strong>.</li>
<li>Escribe con tus propias palabras lo que debe hacer la aplicación. Si estás reconstruyendo tu aplicación de Rocket, describe lo que hace: tus páginas, lo que pueden hacer los visitantes y lo que guarda.</li>
<li>En <strong>Where the app will run</strong>, elige <strong>Next.js + Supabase</strong> y pulsa <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="Describe la aplicación y elige dónde se ejecutará" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">La descripción usada en este ejemplo:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Una aplicación de inscripción para una jornada de talleres de una empresa. El visitante abre la página, ve el evento (su nombre, fecha y lugar) y se inscribe con un formulario: nombre, correo electrónico, a qué sesión asiste (mañana, tarde o ambas) y una nota breve. Bajo el formulario, todos ven la lista de inscripciones, las más recientes primero. Una segunda página, Resumen, muestra cuántas personas asisten a cada sesión y el número total de inscripciones. Nadie inicia sesión.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Paso 2: Responda unas preguntas</h3>

<p class="mt-4">El asistente lee la descripción y pregunta por lo que queda abierto. Elige una respuesta, añade la suya o marca <strong>Let AI decide</strong>. Pulsa <strong>Submit Answers</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="Preguntas del asistente" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Después muestra los requisitos a partir de los cuales construirá. Desmarca lo que no quieras y pulsa <strong>Approve &amp; Build</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Paso 3: El blueprint y los diseños de pantalla</h3>

<p class="mt-4">Think4Ever construye el blueprint de la aplicación: sus pantallas, flujos de negocio, datos, roles y reglas. Puede ver cómo se construye; en este ejemplo tardó menos de tres minutos. Cada pantalla es una tarjeta con sus textos, campos y botones.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="El blueprint de la aplicación" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Abre la pestaña <strong>UI Designs</strong> y pulsa <strong>Build UI screens</strong>.</li>
<li>Elige un tema y pulsa <strong>Create Design</strong>. Las pantallas aparecen en la pestaña a medida que se terminan.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="Diseños de pantalla en la pestaña UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong> las abre como una sola aplicación que puedes recorrer haciendo clic, en un ordenador, una tableta o un teléfono.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Paso 4: Construya la aplicación</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Pulsa el botón <strong>Dev Mode</strong>.</li>
<li>En la ventana <strong>What's next?</strong>, pulsa <strong>Develop the app</strong> y elige <strong>Think4Ever Agents</strong>. También puedes entregar el diseño a Claude Code, Cursor o Codex a través del Think MCP Server.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="Elige cómo construir la aplicación" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Pulsa <strong>Draft plan</strong>. Revisa el plan y pulsa <strong>Confirm and run</strong>.</li>
</ol>

<p class="mt-4">Los agentes escriben toda la aplicación a partir del blueprint y los diseños, paso a paso. En este ejemplo tardó ocho minutos.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Paso 5: Publica</h3>

<p class="mt-4">Cuando la aplicación está construida, la ventana <strong>Publish App</strong> se abre sola. Necesita dos cosas de ti: la dirección de tu aplicación y tu proyecto de Supabase. Pulsa <strong>Connect Supabase</strong>, inicia sesión, elige tu organización y pulsa <strong>Authorize</strong>, como en el Camino 2.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Ventana Publish App con Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pulsa <strong>Publish</strong>. Think4Ever crea las tablas de la aplicación en tu proyecto de Supabase, compila la aplicación y la pone en línea. Tarda de uno a dos minutos.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="La aplicación de inscripción a los talleres en tu dirección" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">La aplicación de inscripción a los talleres en tu dirección. Lo que los visitantes envían con el formulario se guarda en tu proyecto de Supabase.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Después de la mudanza: cambia, prueba y ejecuta tu aplicación</h2>

<p class="mt-4">A partir de aquí, todas las aplicaciones funcionan igual, sin importar el camino por el que llegaron.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Cambia la aplicación</h3>

<p class="mt-4">Pulsa el botón <strong>Dev Mode</strong>. Los archivos de tu aplicación están a la derecha, el chat con el agente desarrollador a la izquierda, y la parte superior de la página muestra dónde está en línea la aplicación.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="Dev Mode con el chat del agente desarrollador" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pide un cambio con tus propias palabras. Indica el cambio y que lo quieres en línea, en un solo mensaje:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Añade una fecha límite opcional a las tareas: un campo de fecha con la etiqueta "Due date" en el formulario de tarea nueva, que se guarda con la tarea y se muestre junto a la tarea en la lista. Después actualiza la aplicación en vivo.</p>
</blockquote>

<p class="mt-4">El agente primero muestra lo que va a hacer. <strong>Nada cambia hasta que pulsas Confirm &amp; Apply.</strong> Entonces cambia el código y actualiza la aplicación en vivo. Un cambio pequeño suele estar en línea en unos dos minutos.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="El agente desarrollador muestra el cambio antes de aplicarlo" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Cuando un cambio necesita una columna nueva en la base de datos, Think4Ever la añade en tu proyecto de Supabase durante la actualización. Tú no ejecutas nada a mano. Una actualización nunca toca las tablas ni los datos que tu aplicación ya tenía, y un cambio que eliminaría datos se te muestra primero y solo se ejecuta cuando tú dices que sí.</p>

<p class="mt-4">Si pides un cambio sin pedir que se ponga en línea, el agente solo cambia el código. Ponlo en línea más tarde con <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Prueba la aplicación</h3>

<p class="mt-4">Pídelo en el mismo chat:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Prueba la aplicación en vivo: añade una tarea con fecha límite, comprueba que aparece en la lista con su fecha límite y comprueba en la base de datos que se guardó.</p>
</blockquote>

<p class="mt-4">El agente probador abre tu aplicación publicada en un navegador propio, la usa como lo haría una persona, consulta la base de datos e informa de lo que funciona y lo que no. Un problema que encuentre se guarda como una incidencia que puede pasar al agente desarrollador.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="Informe del agente probador" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">El probador trabaja sobre la aplicación que está en línea, así que publica un cambio antes de pedir su prueba. Solo abre tu aplicación, y puede leer la base de datos pero no cambiarla.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Iniciar, detener y actualizar</h3>

<p class="mt-4">Todo está en una sola ventana, <strong>Publish App</strong>. En Dev Mode está en el menú <strong>Run</strong>; en Design Mode está en <strong>MCP &amp; Tools</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Publish App en el menú Run" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Tú quieres</strong></th>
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
<td class="py-3 px-4 text-gray-800">Pulsa <strong>Update the app</strong>, o pide al agente: "update the live app"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Detener la aplicación</td>
<td class="py-3 px-4 text-gray-800">Pulsa <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Volver a iniciarla después de detenerla</td>
<td class="py-3 px-4 text-gray-800">Pulsa <strong>Publish</strong>. La dirección es la misma y Supabase sigue conectado; no hay que volver a introducir nada</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Detener una publicación en curso</td>
<td class="py-3 px-4 text-gray-800">Pulsa <strong>Stop</strong> en la vista de progreso</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ver si la aplicación está en línea</td>
<td class="py-3 px-4 text-gray-800">Mira la parte superior de Dev Mode, o pregunte al agente: "is my app online?"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ver por qué no terminó una actualización</td>
<td class="py-3 px-4 text-gray-800">La ventana muestra el motivo. <strong>Show the build log</strong> abre el registro completo</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Usar tu propio dominio</td>
<td class="py-3 px-4 text-gray-800">Escríbelo en <strong>Your own domain</strong> y pulsa <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Cambiar una clave de otro servicio</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong> y después <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> pide confirmación primero. La dirección deja de responder en aproximadamente medio minuto. Tu proyecto, tu código y tus datos en Supabase no se tocan. Para volver a iniciar la aplicación, pulsa <strong>Publish</strong>; la dirección y el proyecto de Supabase se recuerdan.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Confirmación de Take offline" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Entiende tu aplicación</h3>

<p class="mt-4">Think4Ever puede leer el código que trajiste y construir a partir de él el <strong>Living Blueprint</strong> de la aplicación: sus pantallas, flujos de negocio, datos, roles y reglas. Abre el proyecto y pulsa <strong>Analyze my codebase</strong>. A partir del blueprint también puedes obtener el diseño de cada pantalla: abre <strong>UI Designs</strong> y pulsa <strong>Build UI screens</strong>. Consulta <a href="/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Cómo: Convertir el código existente en un Blueprint vivo</a> para un recorrido completo.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Consejos y preguntas frecuentes</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Exporta ahora.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket ha pedido a sus usuarios que descarguen su código y sus datos antes del 31 de diciembre. Saca tu código ya, aunque lo muevas más adelante.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Di "update the live app".</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Incluya el cambio y la petición de publicarlo en un solo mensaje, y el agente hará ambas cosas.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Publica antes de probar.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>El agente probador siempre trabaja sobre la aplicación que está en línea.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>¿Think4Ever está afiliado a Rocket?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Rocket anunció que cerrará el 31 de diciembre de 2026, y escribimos esta guía para ayudar a quienes construyen en Rocket a trasladar sus aplicaciones.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>¿Se mueven mis datos?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Si tu aplicación usa Supabase, tu base de datos, usuarios y archivos permanecen en tu propio proyecto de Supabase. Think4Ever conecta la aplicación a él y deja las tablas y los datos existentes tal como están.</p>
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
<p>Sí. Elige <strong>Connect a repository</strong>, o sube el ZIP que descargó de Rocket.</p>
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
<p>Un nombre de tu elección en thinkapp.ai con HTTPS, por ejemplo <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>. También puedes conectar tu propio dominio en <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>¿Y si mi aplicación de Rocket no tenía base de datos y quiero añadir una más tarde?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Pide al agente desarrollador lo que necesita, por ejemplo un formulario de contacto que guarda los mensajes. Te ofrecerá Supabase y, a partir de ahí, la aplicación funciona como en el Camino 2.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Estaba en el plan gratuito de Rocket y no puedo exportar mi código. ¿Puedo mudarme igualmente?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Sí. Sigue el Camino 3: describe lo que hace tu aplicación, y Think4Ever la diseña y la construye de nuevo sobre Next.js y Supabase.</p>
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
<p>No hay cuota de plataforma. Think Free cuesta $0 e incluye 500 créditos, un proyecto, y tú aportas tu propia clave de IA. Si trasladas más de una aplicación, los paquetes de créditos Think New empiezan en $25 por 500 créditos, con hasta 10 proyectos, y pagas solo por lo que usas. Cada proyecto que conservas usa 90 créditos al mes.</p>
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
<p>Sí. Conéctalos a tu proyecto a través del Think MCP Server. Las herramientas externas funcionan con tu propia suscripción y no consumen créditos de Think4Ever.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>¿Listo para mover tu aplicación?</strong> Empieza gratis en <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, elige <strong>Analyze existing code</strong> y trae tu aplicación de Rocket antes del 31 de diciembre.</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Preguntas frecuentes</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>¿Cuándo cierra Rocket.new y qué puedo hacer todavía?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.new cierra el 31 de diciembre de 2026. Ha pedido a sus usuarios que descarguen su código y sus datos antes de esa fecha y ya no vende planes nuevos. Hasta el 31 de diciembre todavía puedes exportar tu código; no cuentes con que tu aplicación siga en línea en Rocket después de esa fecha.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>¿Cómo saco mi código de Rocket.new?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Descarga un ZIP de tu proyecto de Rocket o usa la sincronización con GitHub e importa el repositorio, público o privado. La sincronización con GitHub es la opción más segura, porque un ZIP de Rocket puede omitir parte de la configuración de la base de datos. En Rocket, la descarga de código y la sincronización con GitHub son funciones de pago; con el plan gratuito, describe tu app (Camino 3).</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>¿Pierdo mis datos de Supabase al mudarme?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. La base de datos, tus usuarios y tus archivos ya están en tu propio proyecto de Supabase. La app se vuelve a conectar desde Think4Ever, así que tus datos no se mueven y siguen funcionando igual.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>¿Cuánto tarda la mudanza y se reconstruye mi app?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Normalmente de uno a dos minutos. No se regenera nada desde cero: tú traes tu código, pulsas Publicar y tu app funciona en tu nueva dirección con HTTPS.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Compara Think4Ever con otros creadores de apps con IA</a></p>
</section>
