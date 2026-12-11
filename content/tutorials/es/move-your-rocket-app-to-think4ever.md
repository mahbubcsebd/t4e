---
title: 'Cómo: Mover su aplicación de Rocket.new a Think4Ever'
seoTitle: 'Rocket.new cierra: cómo mover su app de Rocket.new a Think4Ever'
date: '2026-12-03'
description: 'Rocket.new cierra el 31 de diciembre de 2026. Exporte su código de Rocket.new, publíquelo en Think4Ever con HTTPS, conserve sus datos de Supabase y siga construyendo.'
author: 'Sunil'
category: 'Migración'
readTime: '10 min de lectura'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Visión general</h2>

<p class="mt-4">Rocket cierra el 31 de diciembre de 2026. Su creación con IA terminó el 5 de diciembre, y los sitios alojados, incluidos los que usan dominios propios, dejan de estar en línea cuando la plataforma cierre. Hasta el 31 de diciembre todavía puede exportar su código. Si creó una aplicación en Rocket, necesita un nuevo hogar antes de esa fecha.</p>

<p class="mt-4">Think4Ever toma el código que ya tiene y lo vuelve a poner en línea, normalmente en uno o dos minutos. Nada se regenera desde cero: <strong>usted trae su código, pulsa Publish y su aplicación funciona en su nueva dirección con HTTPS</strong>. Si su aplicación guarda sus datos en Supabase, estos permanecen en su propio proyecto de Supabase y la aplicación sigue funcionando con los mismos datos.</p>

<p class="mt-4">Una vez que su aplicación está en línea, puede seguir construyéndola pidiéndolo con sus propias palabras. El agente desarrollador cambia el código y actualiza la aplicación en vivo, el agente probador la revisa como lo haría un visitante, y Think4Ever puede convertir su código en un <strong>Living Blueprint (Blueprint vivo)</strong>: un mapa de cada pantalla, flujo de negocio, regla y objeto de datos de su aplicación.</p>

<p class="mt-4">Esta guía cubre tres caminos. Elija el que se ajuste a su aplicación:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Camino 1: su aplicación de Rocket no tiene base de datos.</strong> Un sitio, una tienda o una página de aterrizaje. Usted trae el código y pulsa Publish. No hay ninguna cuenta que conectar ni nada que introducir.</li>
<li><strong>Camino 2: su aplicación de Rocket usa una base de datos de Supabase.</strong> Usted trae el código, conecta su cuenta de Supabase con un clic y pulsa Publish. Sus datos no se mueven.</li>
<li><strong>Camino 3: no tiene código que traer, o quiere empezar de nuevo.</strong> Describa la aplicación con sus propias palabras. Think4Ever la diseña, la construye sobre Next.js y Supabase, y la pone en línea.</li>
</ul>

<p class="mt-4">Los tres caminos terminan en el mismo lugar: una aplicación en línea que puede cambiar, probar, detener e iniciar desde una sola ventana. Esa parte se describe una sola vez, después de los tres caminos.</p>

<p class="mt-4"><strong>No espere a la última semana.</strong> Exporte ahora su código de Rocket, aunque lo mueva más adelante. Think4Ever no está afiliado a Rocket; escribimos esta guía para ayudar a quienes construyen en Rocket a mantener sus aplicaciones en funcionamiento.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Antes de empezar: saque su código de Rocket</h2>

<p class="mt-4">Think4Ever importa el código de su aplicación en cualquiera de estas dos formas:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Un ZIP</strong> descargado de su proyecto de Rocket.</li>
<li><strong>Un repositorio de GitHub</strong>, si activó la sincronización con GitHub en Rocket. Sirven tanto los repositorios públicos como los privados.</li>
</ul>

<p class="mt-4">Ambas opciones siguen disponibles en Rocket hasta el 31 de diciembre. Si puede, use la sincronización con GitHub: un ZIP de Rocket puede quedar sin parte de la configuración de la base de datos, y el archivo que suba debe ser un .zip. Si falta algo, Think4Ever le dice qué es y, cuando se puede arreglar, le sugiere cómo. En Rocket, la descarga de código y la sincronización con GitHub son funciones de los planes de pago. Si estaba en el plan gratuito de Rocket y no puede exportar, siga el <strong>Camino 3</strong> y describa su aplicación.</p>

<p class="mt-4">Si su aplicación usa Supabase, no tiene que exportar nada de la base de datos. La base de datos, sus usuarios y sus archivos ya están en su propio proyecto de Supabase, y la aplicación vuelve a conectarse a él desde Think4Ever.</p>

<p class="mt-4">Después, regístrese en Think4Ever en <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. El plan gratuito, Think Free, no tiene cuota de plataforma e incluye 500 créditos.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Camino 1: una aplicación de Rocket sin base de datos</h2>

<p class="mt-4">Para una aplicación que no guarda datos en un servidor: un sitio, una tienda o una página de aterrizaje. Este ejemplo traslada el sitio de una pastelería. De la importación a estar en línea se tarda unos minutos, y no hay ninguna cuenta que conectar.</p>

<p class="mt-4"><strong>Lo que Think4Ever hace por sí solo:</strong> reconoce la exportación de Rocket, sugiere una dirección y comprueba que esté libre, compila la aplicación, le asigna una dirección con HTTPS y la pone en línea.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Paso 1: Traiga el código</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Elija Analyze existing code.</strong> Pulse <strong>Create New Project</strong>. En la primera pantalla, elija <strong>Analyze existing code</strong>.</li>
<li><strong>Elija de dónde viene el código:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> o <strong>Connect a repository</strong> para uno privado.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="Elija de dónde viene el código" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Pegue la dirección del repositorio, o elija el ZIP, y pulse Import.</strong> La importación tarda unos segundos.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="Importar el repositorio o el ZIP" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Paso 2: Publique</h3>

<p class="mt-4">Cuando el código ha entrado, la ventana <strong>Publish App</strong> se abre sola. Ya sabe lo que encontró: una aplicación Next.js, de Rocket. Ya hay un nombre para la dirección; cámbielo si lo desea. La línea bajo el campo indica al momento si la dirección está libre.</p>

<p class="mt-4"><strong>Other settings</strong> sirve para las claves de servicios que su aplicación pueda usar, por ejemplo de analítica. Deje vacío un campo si su aplicación no lo usa. Pulse <strong>Publish</strong>.</p>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Paso 3: Su aplicación está en línea</h3>

<p class="mt-4">La ventana muestra la dirección. <strong>Open</strong> abre la aplicación y <strong>Copy</strong> copia la dirección.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="La aplicación está en línea" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="La pastelería en su nueva dirección" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">La pastelería, trasladada desde Rocket, en su nueva dirección.</figcaption>
</figure>

<p class="mt-4">Su aplicación ya está trasladada. Para cambiarla, probarla, o detenerla e iniciarla, vaya a <strong>Después de la mudanza</strong> más abajo. Si más adelante su aplicación necesita guardar datos, por ejemplo en un formulario de contacto, pídaselo al agente desarrollador: le ofrecerá Supabase y, a partir de ahí, la aplicación funciona como en el Camino 2.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Camino 2: una aplicación de Rocket con base de datos de Supabase</h2>

<p class="mt-4">Para una aplicación creada con Rocket que guarda sus datos en Supabase. Sigue funcionando con los mismos datos desde una nueva dirección. Este ejemplo traslada un gestor de tareas.</p>

<p class="mt-4"><strong>Sus datos no se mueven.</strong> Su base de datos, sus usuarios y sus archivos permanecen en su propio proyecto de Supabase. La mudanza no cambia nada en él.</p>

<p class="mt-4"><strong>Lo que Think4Ever hace por sí solo:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Reconoce la exportación de Rocket y lo que la aplicación necesita.</li>
<li>Rellena la dirección y la clave de su proyecto de Supabase. No hay nada que copiar ni SQL que ejecutar.</li>
<li>Deja las tablas y los datos existentes tal como están.</li>
<li>Compila la aplicación, le asigna una dirección con HTTPS y la pone en línea.</li>
<li>Más adelante, cuando un cambio necesita una tabla o columna nueva, la añade en su proyecto de Supabase durante la actualización.</li>
</ul>

<p class="mt-4"><strong>Lo que necesita:</strong> el código de su aplicación (el ZIP de Rocket o su repositorio de GitHub) y la cuenta de Supabase que su aplicación ya usa. Inicia sesión en Supabase una sola vez.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Paso 1: Traiga el código</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Pulse <strong>Create New Project</strong>. En la primera pantalla, elija <strong>Analyze existing code</strong>.</li>
<li>Elija de dónde viene el código: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> o <strong>Connect a repository</strong> para uno privado.</li>
<li>Elija el archivo y pulse <strong>Import</strong>. La importación tarda unos segundos.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="Importar el código de la aplicación" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Paso 2: Conecte Supabase y publique</h3>

<p class="mt-4">Cuando el código ha entrado, la ventana <strong>Publish App</strong> se abre sola. La primera línea indica lo que encontró: una aplicación Next.js, de Rocket, con Supabase.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Elija la dirección.</strong> Ya hay un nombre rellenado; cámbielo si lo desea. La línea bajo el campo indica al momento si la dirección está libre.</li>
<li><strong>Pulse Connect Supabase.</strong> Se abre una ventana de Supabase. Inicie sesión si se lo pide, elija su organización y pulse <strong>Authorize</strong>. La ventana se cierra sola.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Conectar Supabase desde la ventana Publish App" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Elija la organización que tiene el proyecto de su aplicación. Supabase da acceso a una organización cada vez. Si eligió otra, la ventana se lo indica y ofrece <strong>Connect again</strong>.</p>

<p class="mt-4">La ventana muestra ahora su proyecto de Supabase. Su dirección y su clave ya están rellenadas, y las tablas de la aplicación se encuentran en su sitio. Si la organización tiene varios proyectos de Supabase, elija el que usa esta aplicación.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Proyecto de Supabase conectado, tablas encontradas" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong> sirve para las claves de otros servicios que su aplicación pueda usar. Deje vacío un campo si su aplicación no lo usa.</li>
<li><strong>Pulse Publish.</strong> La ventana muestra cada paso. Tarda de uno a dos minutos. Puede cerrar la ventana; la publicación continúa.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Publicando la aplicación con Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Paso 3: Su aplicación está en línea</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="El gestor de tareas está en línea" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="El gestor de tareas en su nueva dirección" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">El gestor de tareas en su nueva dirección, con los datos que tenía antes.</figcaption>
</figure>

<p class="mt-4">Supabase se conecta una sola vez. La siguiente aplicación que traiga solo preguntará qué proyecto de Supabase usa.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Camino 3: empezar de nuevo desde una descripción</h2>

<p class="mt-4">Para quienes construyen en Rocket y no tienen código que exportar, o prefieren reconstruir su aplicación desde cero. Usted describe la aplicación; Think4Ever la diseña, la escribe sobre Next.js y Supabase, configura su base de datos y la pone en línea. Este ejemplo es una página de inscripción para una jornada de talleres de una empresa.</p>

<p class="mt-4"><strong>Lo que necesita:</strong> una cuenta de Supabase con un proyecto. Basta con una gratuita. Inicia sesión una sola vez; no hay nada que copiar de ella ni SQL que ejecutar.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Paso 1: Describa la aplicación</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Pulse <strong>Create New Project</strong>. En la primera pantalla, elija <strong>Design from intent</strong>.</li>
<li>Escriba con sus propias palabras lo que debe hacer la aplicación. Si está reconstruyendo su aplicación de Rocket, describa lo que hace: sus páginas, lo que pueden hacer los visitantes y lo que guarda.</li>
<li>En <strong>Where the app will run</strong>, elija <strong>Next.js + Supabase</strong> y pulse <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="Describa la aplicación y elija dónde se ejecutará" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">La descripción usada en este ejemplo:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Una aplicación de inscripción para una jornada de talleres de una empresa. El visitante abre la página, ve el evento (su nombre, fecha y lugar) y se inscribe con un formulario: nombre, correo electrónico, a qué sesión asiste (mañana, tarde o ambas) y una nota breve. Bajo el formulario, todos ven la lista de inscripciones, las más recientes primero. Una segunda página, Resumen, muestra cuántas personas asisten a cada sesión y el número total de inscripciones. Nadie inicia sesión.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Paso 2: Responda unas preguntas</h3>

<p class="mt-4">El asistente lee la descripción y pregunta por lo que queda abierto. Elija una respuesta, añada la suya o marque <strong>Let AI decide</strong>. Pulse <strong>Submit Answers</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="Preguntas del asistente" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Después muestra los requisitos a partir de los cuales construirá. Desmarque lo que no quiera y pulse <strong>Approve &amp; Build</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Paso 3: El blueprint y los diseños de pantalla</h3>

<p class="mt-4">Think4Ever construye el blueprint de la aplicación: sus pantallas, flujos de negocio, datos, roles y reglas. Puede ver cómo se construye; en este ejemplo tardó menos de tres minutos. Cada pantalla es una tarjeta con sus textos, campos y botones.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="El blueprint de la aplicación" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Abra la pestaña <strong>UI Designs</strong> y pulse <strong>Build UI screens</strong>.</li>
<li>Elija un tema y pulse <strong>Create Design</strong>. Las pantallas aparecen en la pestaña a medida que se terminan.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="Diseños de pantalla en la pestaña UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong> las abre como una sola aplicación que puede recorrer haciendo clic, en un ordenador, una tableta o un teléfono.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Paso 4: Construya la aplicación</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Pulse el botón <strong>Dev Mode</strong>.</li>
<li>En la ventana <strong>What's next?</strong>, pulse <strong>Develop the app</strong> y elija <strong>think4ever Agents</strong>. También puede entregar el diseño a Claude Code, Cursor o Codex a través del Think MCP Server.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="Elija cómo construir la aplicación" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Pulse <strong>Draft plan</strong>. Revise el plan y pulse <strong>Confirm and run</strong>.</li>
</ol>

<p class="mt-4">Los agentes escriben toda la aplicación a partir del blueprint y los diseños, paso a paso. En este ejemplo tardó ocho minutos.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Paso 5: Publique</h3>

<p class="mt-4">Cuando la aplicación está construida, la ventana <strong>Publish App</strong> se abre sola. Necesita dos cosas de usted: la dirección de su aplicación y su proyecto de Supabase. Pulse <strong>Connect Supabase</strong>, inicie sesión, elija su organización y pulse <strong>Authorize</strong>, como en el Camino 2.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Ventana Publish App con Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pulse <strong>Publish</strong>. Think4Ever crea las tablas de la aplicación en su proyecto de Supabase, compila la aplicación y la pone en línea. Tarda de uno a dos minutos.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="La aplicación de inscripción a los talleres en su dirección" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">La aplicación de inscripción a los talleres en su dirección. Lo que los visitantes envían con el formulario se guarda en su proyecto de Supabase.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Después de la mudanza: cambie, pruebe y ejecute su aplicación</h2>

<p class="mt-4">A partir de aquí, todas las aplicaciones funcionan igual, sin importar el camino por el que llegaron.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Cambie la aplicación</h3>

<p class="mt-4">Pulse el botón <strong>Dev Mode</strong>. Los archivos de su aplicación están a la derecha, el chat con el agente desarrollador a la izquierda, y la parte superior de la página muestra dónde está en línea la aplicación.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="Dev Mode con el chat del agente desarrollador" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pida un cambio con sus propias palabras. Indique el cambio y que lo quiere en línea, en un solo mensaje:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Añade una fecha límite opcional a las tareas: un campo de fecha con la etiqueta "Due date" en el formulario de tarea nueva, que se guarde con la tarea y se muestre junto a la tarea en la lista. Después actualiza la aplicación en vivo.</p>
</blockquote>

<p class="mt-4">El agente primero muestra lo que va a hacer. <strong>Nada cambia hasta que pulse Confirm &amp; Apply.</strong> Entonces cambia el código y actualiza la aplicación en vivo. Un cambio pequeño suele estar en línea en unos dos minutos.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="El agente desarrollador muestra el cambio antes de aplicarlo" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Cuando un cambio necesita una columna nueva en la base de datos, Think4Ever la añade en su proyecto de Supabase durante la actualización. Usted no ejecuta nada a mano. Una actualización nunca toca las tablas ni los datos que su aplicación ya tenía, y un cambio que eliminaría datos se le muestra primero y solo se ejecuta cuando usted dice que sí.</p>

<p class="mt-4">Si pide un cambio sin pedir que se ponga en línea, el agente solo cambia el código. Póngalo en línea más tarde con <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pruebe la aplicación</h3>

<p class="mt-4">Pídalo en el mismo chat:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Prueba la aplicación en vivo: añade una tarea con fecha límite, comprueba que aparece en la lista con su fecha límite y comprueba en la base de datos que se guardó.</p>
</blockquote>

<p class="mt-4">El agente probador abre su aplicación publicada en un navegador propio, la usa como lo haría una persona, consulta la base de datos e informa de lo que funciona y lo que no. Un problema que encuentre se guarda como una incidencia que puede pasar al agente desarrollador.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="Informe del agente probador" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">El probador trabaja sobre la aplicación que está en línea, así que publique un cambio antes de pedir su prueba. Solo abre su aplicación, y puede leer la base de datos pero no cambiarla.</p>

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
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Usted quiere</strong></th>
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
<td class="py-3 px-4 text-gray-800">Pulse <strong>Update the app</strong>, o pida al agente: "update the live app"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Detener la aplicación</td>
<td class="py-3 px-4 text-gray-800">Pulse <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Volver a iniciarla después de detenerla</td>
<td class="py-3 px-4 text-gray-800">Pulse <strong>Publish</strong>. La dirección es la misma y Supabase sigue conectado; no hay que volver a introducir nada</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Detener una publicación en curso</td>
<td class="py-3 px-4 text-gray-800">Pulse <strong>Stop</strong> en la vista de progreso</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ver si la aplicación está en línea</td>
<td class="py-3 px-4 text-gray-800">Mire la parte superior de Dev Mode, o pregunte al agente: "is my app online?"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ver por qué no terminó una actualización</td>
<td class="py-3 px-4 text-gray-800">La ventana muestra el motivo. <strong>Show the build log</strong> abre el registro completo</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Usar su propio dominio</td>
<td class="py-3 px-4 text-gray-800">Escríbalo en <strong>Your own domain</strong> y pulse <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Cambiar una clave de otro servicio</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong> y después <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> pide confirmación primero. La dirección deja de responder en aproximadamente medio minuto. Su proyecto, su código y sus datos en Supabase no se tocan. Para volver a iniciar la aplicación, pulse <strong>Publish</strong>; la dirección y el proyecto de Supabase se recuerdan.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Confirmación de Take offline" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Entienda su aplicación</h3>

<p class="mt-4">Think4Ever puede leer el código que trajo y construir a partir de él el <strong>Living Blueprint</strong> de la aplicación: sus pantallas, flujos de negocio, datos, roles y reglas. Abra el proyecto y pulse <strong>Analyze my codebase</strong>. A partir del blueprint también puede obtener el diseño de cada pantalla: abra <strong>UI Designs</strong> y pulse <strong>Build UI screens</strong>. Consulte <a href="/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Cómo: Convertir el código existente en un Blueprint vivo</a> para un recorrido completo.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Consejos y preguntas frecuentes</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Exporte ahora.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>La creación con IA de Rocket terminó el 5 de diciembre, pero la descarga de código y la sincronización con GitHub siguen abiertas hasta el 31 de diciembre. Saque su código ya, aunque lo mueva más adelante.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Diga "update the live app".</span>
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
<span>Publique antes de probar.</span>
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
<p>No. Si su aplicación usa Supabase, su base de datos, usuarios y archivos permanecen en su propio proyecto de Supabase. Think4Ever conecta la aplicación a él y deja las tablas y los datos existentes tal como están.</p>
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
<p>Sí. Elija <strong>Connect a repository</strong>, o suba el ZIP que descargó de Rocket.</p>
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
<p>Un nombre de su elección en thinkapp.ai con HTTPS, por ejemplo <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>. También puede conectar su propio dominio en <strong>Your own domain</strong>.</p>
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
<p>Pida al agente desarrollador lo que necesita, por ejemplo un formulario de contacto que guarde los mensajes. Le ofrecerá Supabase y, a partir de ahí, la aplicación funciona como en el Camino 2.</p>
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
<p>Sí. Siga el Camino 3: describa lo que hace su aplicación, y Think4Ever la diseña y la construye de nuevo sobre Next.js y Supabase.</p>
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
<p>No hay cuota de plataforma. Think Free cuesta $0 e incluye 500 créditos, un proyecto, y usted aporta su propia clave de IA. Si traslada más de una aplicación, los paquetes de créditos Think New empiezan en $25 por 500 créditos, con proyectos ilimitados, y paga solo por lo que usa.</p>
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

<p class="mt-8 text-gray-600"><strong>¿Listo para mover su aplicación?</strong> Empiece gratis en <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, elija <strong>Analyze existing code</strong> y traiga su aplicación de Rocket antes del 31 de diciembre.</p>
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
<p>Rocket.new cierra el 31 de diciembre de 2026. Su creación con IA terminó el 5 de diciembre, y los sitios alojados, incluidos los de dominios propios, se apagan cuando la plataforma cierra. Hasta el 31 de diciembre todavía puede exportar su código.</p>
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
<p>Descargue un ZIP de su proyecto de Rocket o use la sincronización con GitHub e importe el repositorio, público o privado. La sincronización con GitHub es la opción más segura, porque un ZIP de Rocket puede omitir parte de la configuración de la base de datos. En Rocket, la descarga de código y la sincronización con GitHub son funciones de pago; con el plan gratuito, describa su app (Camino 3).</p>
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
<p>No. La base de datos, sus usuarios y sus archivos ya están en su propio proyecto de Supabase. La app se vuelve a conectar desde Think4Ever, así que sus datos no se mueven y siguen funcionando igual.</p>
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
<p>Normalmente de uno a dos minutos. No se regenera nada desde cero: usted trae su código, pulsa Publicar y su app funciona en su nueva dirección con HTTPS.</p>
</div>
</details>
</div>
</section>
