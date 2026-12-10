---
unlisted: true
title: 'Cómo: Mover su aplicación de Emergent a Think4Ever y generar un informe de Production Hardening'
seoTitle: 'Cómo mover su app de Emergent a Think4Ever y generar un informe de Production Hardening'
date: '2026-12-09'
description: 'Traiga una app hecha con Emergent a Think4Ever. Conecte su propia base de datos MongoDB, publíquela con HTTPS y siga cambiándola y probándola aquí. Ejecute una revisión de Production Hardening antes de que lleguen usuarios reales.'
author: 'Sunil'
category: 'Migración'
readTime: '11 min de lectura'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Resumen</h2>

<p class="mt-4">Ahora puede traer a Think4Ever una aplicación que creó con Emergent. Es una aplicación web con un servidor propio y una base de datos MongoDB. <strong>Usted trae el código, indica la dirección de una base de datos propia y pulsa Publish.</strong> Un minuto después la aplicación está en línea en su propia dirección, con sus páginas y su servidor juntos, y a partir de ahí la cambia aquí.</p>

<p class="mt-4">Esta guía sigue un ejemplo, un tablero de tareas para un equipo.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Lo que necesita:</strong> el código de su aplicación en un repositorio de GitHub (Emergent lo guarda allí) y una base de datos MongoDB propia. Una gratuita en MongoDB Atlas es suficiente.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Lo que Think4Ever hace por sí solo</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Reconoce que la aplicación se hizo con Emergent, con su parte web y su parte de servidor.</li>
<li>Encuentra qué paquetes usa de verdad la parte de servidor e instala esos.</li>
<li>Ejecuta la parte de servidor en la misma dirección que las páginas, como se ejecutaba en Emergent.</li>
<li>Elige el nombre de la base de datos y crea el secreto con el que la aplicación firma el inicio de sesión.</li>
<li>Comprueba la dirección de su base de datos antes de compilar nada.</li>
<li>Compila la aplicación, le da una dirección con HTTPS y la pone en línea.</li>
<li>Pregunta a la aplicación publicada si su parte de servidor arrancó y si la base de datos responde, y se lo dice.</li>
</ul>

<p class="mt-4">Regístrese en Think4Ever en <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> antes de empezar.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Qué se traslada y qué se queda</h2>

<p class="mt-4">Algunas partes de su aplicación se trasladan con el código. Otras se quedan en Emergent y usted las sustituye por algo propio.</p>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">El código de la aplicación, parte web y parte de servidor</td>
<td class="py-3 px-4 text-gray-800">En su proyecto de Think4Ever. A partir de ahora lo cambia aquí.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">La base de datos</td>
<td class="py-3 px-4 text-gray-800">Una base de datos MongoDB propia. La aplicación prepara allí lo que necesita por sí sola.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Los registros y los archivos subidos que están en Emergent</td>
<td class="py-3 px-4 text-gray-800">Se quedan allí: Emergent no permite acceder a su base de datos desde fuera. La nueva base de datos empieza vacía.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">La clave de IA de Emergent</td>
<td class="py-3 px-4 text-gray-800">Solo funciona dentro de Emergent. Usted introduce una clave propia del servicio de IA que usa su aplicación; la ventana dice cuál.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">El inicio de sesión mediante la página de Emergent</td>
<td class="py-3 px-4 text-gray-800">Esa página pertenece a Emergent y no se traslada. Pida al agente de aquí que añada un inicio de sesión propio.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 1: Saque el código de Emergent</h2>

<p class="mt-4">Emergent entrega el proyecto completo a través de GitHub. Esto se hace una sola vez.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>En Emergent abra su proyecto. Pulse el botón <strong>+</strong> de la esquina inferior izquierda del cuadro de mensajes y elija <strong>Save to GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="El menú + de Emergent con Save to GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Permita que Emergent use su cuenta de GitHub, elija o cree un repositorio y pulse <strong>Save</strong>.</li>
</ol>

<p class="mt-4">El repositorio ya está en su cuenta de GitHub. Necesitará su dirección en el paso 3. Si prefiere un archivo, abra el repositorio en GitHub y elija <strong>Code</strong>, después <strong>Download ZIP</strong>.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong> forma parte de los planes de pago de Emergent. En el plan gratuito, Emergent muestra los archivos pero no los entrega.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 2: Consiga una base de datos</h2>

<p class="mt-4">Dentro de Emergent, la base de datos de su aplicación la mantiene Emergent. Aquí la aplicación usa una base de datos MongoDB que es suya. Si ya tiene una, tome su cadena de conexión y pase al paso 3. Si no, una gratuita lleva unos minutos:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>En <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a> cree una cuenta y un clúster, y elija <strong>Free</strong>. MongoDB Atlas crea un usuario de base de datos y muestra su contraseña una sola vez: guárdela.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Abra <strong>Network Access</strong>, pulse <strong>Add IP Address</strong>, escriba <code>0.0.0.0/0</code> y pulse <strong>Confirm</strong>. Su aplicación se ejecuta en un host que no tiene direcciones fijas, así que la base de datos tiene que aceptar conexiones desde cualquier lugar; el nombre de usuario y la contraseña son lo que la protege.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="Add IP Access List Entry en MongoDB Atlas con 0.0.0.0/0" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Abra su clúster, pulse <strong>Connect</strong>, elija <strong>Drivers</strong> y copie la cadena de conexión. Ponga la contraseña del usuario de la base de datos en lugar de <code>&lt;db_password&gt;</code>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Conexión al clúster con la cadena de conexión de Drivers" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 3: Traiga el código a Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>En Think4Ever pulse <strong>Create New Project</strong>. En la primera pantalla elija <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Elija Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Elija de dónde viene el código: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> si es privado, o <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="Elija de dónde viene el código" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Pegue la dirección del repositorio, o elija el ZIP, y pulse <strong>Import</strong>. La importación tarda unos segundos.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="Suba su proyecto como ZIP" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 4: Publique</h2>

<p class="mt-4">Cuando el código está dentro, la ventana <strong>Publish App</strong> se abre sola. La primera línea dice lo que encontró: una aplicación React con un servidor Python, hecha con Emergent, con MongoDB. Debajo, la ventana dice qué no se traslada. Pide una sola cosa.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="La ventana Publish App antes de introducir la cadena de conexión" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Elija la dirección. Ya hay un nombre puesto; cámbielo si quiere. La línea bajo el campo dice enseguida si la dirección está libre.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Pegue la cadena de conexión del paso 2 en <strong>MongoDB connection string</strong>. Va directamente al lugar donde se ejecuta su aplicación; Think4Ever no la guarda.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Pulse <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="La ventana Publish App con la cadena de conexión introducida" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">La cadena de conexión se revisa antes de compilar nada. Si todavía lleva el marcador de la contraseña, o es la dirección que Emergent usaba dentro de su propia máquina, la ventana lo dice enseguida y no se publica nada.</p>

<p class="mt-4">La ventana muestra cada paso. Tarda aproximadamente un minuto. Puede cerrar la ventana; la publicación continúa.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="Progreso de la publicación: preparar, leer, enviar, compilar, en línea" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 5: Su aplicación está en línea</h2>

<p class="mt-4">La ventana muestra la dirección. Debajo, Think4Ever dice lo que encontró al preguntar a la aplicación publicada: la parte de servidor responde, y su base de datos también.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="La aplicación está en línea y su servidor y su base de datos responden" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Si la base de datos no responde, el mismo lugar dice por qué y qué cambiar, casi siempre la regla del paso 2 en <strong>Network Access</strong> o la contraseña de la cadena de conexión.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="El tablero de tareas en su nueva dirección" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">La aplicación en su nueva dirección.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 6: Cambie la aplicación</h2>

<p class="mt-4">Pulse el botón <strong>Dev Mode</strong>. Los archivos de su aplicación están a la derecha, el chat con el agente desarrollador a la izquierda, y la parte superior de la página muestra dónde está en línea la aplicación.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Dev Mode con el chat del agente desarrollador y los archivos de la aplicación" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pida un cambio con sus propias palabras, como hacía en Emergent. Diga el cambio y que lo quiere en línea, en un solo mensaje:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Añade una prioridad a las tareas: Baja, Normal o Alta. Se elige al añadir una tarea (Normal por defecto), se guarda con la tarea y se muestra junto al responsable en la lista. Después actualiza la aplicación en vivo.</p>
</blockquote>

<p class="mt-4">El agente primero muestra lo que va a hacer. <strong>Nada cambia hasta que pulse Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="El plan del agente, con Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Después cambia el código y actualiza la aplicación en vivo. Este cambio tocó las dos partes de la aplicación: la parte de servidor ahora guarda la prioridad con cada tarea, y la parte web la pide y la muestra. En este ejemplo tardó unos dos minutos.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="El agente informa de los cambios en la parte de servidor y en la parte web" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="El tablero de tareas con el nuevo campo de prioridad" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">La aplicación en su dirección, con el cambio.</figcaption>
</figure>

<p class="mt-4">Si pide un cambio sin pedir que se ponga en línea, el agente solo cambia el código. Póngalo en línea más tarde con <strong>Update the app</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 7: Pruebe la aplicación</h2>

<p class="mt-4">Pida en el mismo chat:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Prueba la aplicación en vivo: añade una tarea con el título "Llamar al proveedor", responsable "Anna", cualquier fecha límite y prioridad Alta. Comprueba que aparece en la lista con su prioridad, luego márcala como hecha y comprueba que se cuenta en Hechas.</p>
</blockquote>

<p class="mt-4">El agente probador abre su aplicación publicada en un navegador propio, la recorre como lo haría una persona e informa de lo que funciona y lo que no. Un problema que encuentra se guarda como una incidencia que puede pasar al agente desarrollador.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="El agente probador recorre la aplicación en vivo e informa del resultado" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">El probador trabaja sobre la aplicación que está en línea, así que publique un cambio antes de pedir su prueba.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 8: Iniciar, detener y actualizar</h2>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Iniciarla de nuevo después de detenerla</td>
<td class="py-3 px-4 text-gray-800">Pegue de nuevo la cadena de conexión y pulse <strong>Publish</strong>. La dirección y el nombre de la base de datos se recuerdan, así que sus registros siguen ahí</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Volver a un estado anterior de los archivos</td>
<td class="py-3 px-4 text-gray-800">Pulse <strong>Versions</strong> y elija el que quiera</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Cambiar la base de datos o una clave de otro servicio</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, después <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> pregunta primero. La dirección deja de responder en unos treinta segundos. Su proyecto, su código y los registros de su base de datos no se tocan.</p>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="La confirmación Take the app offline?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Para iniciar la aplicación de nuevo, pegue la cadena de conexión y pulse <strong>Publish</strong>. Think4Ever no guarda la cadena de conexión, así que se la pide otra vez; la dirección se recuerda.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Publish App después de poner la aplicación fuera de línea" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 9: Lo que funciona de otra manera aquí</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>La parte de servidor de su aplicación funciona mientras responde a una petición. Una tarea que se ejecutaba con un temporizador propio, o una conexión en vivo que mantenía abierta, no se ejecuta aquí; la ventana lo dice antes de publicar si su aplicación tiene alguna.</li>
<li>Los archivos que su aplicación guarda en el disco de su servidor son temporales aquí. Las subidas que deben permanecer necesitan un servicio de almacenamiento; el agente puede añadir uno.</li>
<li>Una clave que la parte de servidor lee al arrancar aparece en la ventana como un campo propio. Introdúzcala antes de publicar: sin ella la parte de servidor puede no arrancar, y la ventana entonces nombra la clave.</li>
</ul>

<p class="mt-4">Una parte de servidor que lleva bibliotecas muy pesadas (aprendizaje automático, un navegador) puede ser demasiado grande para ejecutarse aquí. La ventana lo dice, con el tamaño.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 10: Prepare su app para producción</h2>

<p class="mt-4">Su app está en línea y ya la ha probado. Antes de dar la dirección a usuarios reales, compruebe si el código está listo para ellos. Emergent le dio una app funcionando con rapidez; Production Hardening le dice qué hace falta para ejecutarla de forma segura y fiable.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Qué hace Production Hardening</h3>

<p class="mt-4">Revisa su código frente a una lista de comprobación de preparación para producción que abarca nueve pilares: Seguridad; Configuración y entorno; Fiabilidad y gestión de errores; Datos y base de datos; Observabilidad; Rendimiento y escalabilidad; Compilación, despliegue y operaciones; Pruebas y calidad; y Privacidad y cumplimiento. Recibe tres cosas:</p>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 Inicie una revisión</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>En la pantalla de incorporación de Think4Ever, elija <strong>Production Hardening</strong>.</li>
<li>Importe el mismo código que trasladó antes: pegue la URL pública de GitHub (puede elegir una rama) o suba un ZIP. Si el repositorio que Emergent creó para usted es privado, descárguelo como ZIP desde GitHub (<strong>Code → Download ZIP</strong>) y suba ese archivo. Los repositorios privados deben importarse como ZIP.</li>
<li>Think4Ever detecta la pila tecnológica (en esta app, una parte web en React con un servidor en Python y MongoDB) y analiza el código para mapear sus flujos de negocio, roles y permisos, y objetos de datos. La revisión empieza cuando este mapa está listo.</li>
<li>Un agente revisor por pilar recorre sus comprobaciones, y puede seguir el avance pilar por pilar. Puede cerrar la ventana; la revisión sigue en marcha.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Qué miran los revisores</h3>

<p class="mt-4">Cada revisor recibe el resumen del concepto, el perfil tecnológico, el árbol de archivos del espacio de trabajo y archivos clave como los manifiestos de dependencias, el Dockerfile, la configuración de CI, el README y los puntos de entrada. Puede pedir más archivos, hasta tres rondas de ocho. Los valores de los archivos <code>.env</code> se sustituyen solo por los nombres de las variables, los archivos de más de 400 KB nunca se leen y el repositorio completo nunca se envía al modelo.</p>

<p class="mt-4">La revisión trabaja solo sobre la copia del código de su espacio de trabajo de Think4Ever. Nunca se conecta a su ordenador ni al repositorio original. El resumen de la ejecución y cada veredicto, con su evidencia y su recomendación, se guardan con su proyecto.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Sus secretos quedan fuera de la revisión.</strong> Think4Ever nunca guarda su cadena de conexión de MongoDB, y las claves de los archivos <code>.env</code> se reducen a sus nombres antes de enviar nada al modelo.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 Lea el informe</h3>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 Corrija los hallazgos</h3>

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

<p class="mt-4">Esta opción consume créditos de la plataforma. El agente escribe directamente en los archivos de su espacio de trabajo de Think4Ever y después ejecuta las pruebas o el lint existentes del proyecto, si los hay. No abre un pull request ni hace commit por usted; haga commit y push desde la ventana Version Control (GitHub, GitLab o Bitbucket). Después pulse <strong>Update the app</strong> en la ventana <strong>Publish App</strong> (o pida al agente que ponga el cambio en línea) para que las correcciones lleguen a su dirección en vivo.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Opción 2: su propio agente de programación (MCP)</h3>

<p class="mt-4">Copie la solicitud de corrección en Claude Code, Cursor o Codex. Contiene los hallazgos, la evidencia, las correcciones recomendadas y las llamadas a thinkMCP que su herramienta puede usar para obtener los resultados completos y las reglas de calificación. Su herramienta edita su copia local del código con su propia suscripción, así que no se consumen créditos de Think4Ever.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Importante:</strong> la revisión siempre audita la copia del código de su espacio de trabajo de Think4Ever. Si corrige cosas en local, vuelva a importar el código o escríbalo de vuelta mediante la API de archivos antes de ejecutar la revisión otra vez. Si no, la siguiente ejecución calificará el código antiguo.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 Verifique y mantenga la app reforzada</h3>

<p class="mt-4">No hay un paso de verificación aparte: la siguiente revisión es la verificación. Pulse <strong>Run again</strong> después de cada ronda de correcciones y antes de cada versión. Así se detectan regresiones, como un secreto que volvió al código o una comprobación de autorización que se eliminó. Las ejecuciones anteriores permanecen en el historial de revisiones para que pueda comparar las puntuaciones con el tiempo, y <strong>PDF</strong> exporta cualquier informe para compartirlo con su equipo o con un cliente.</p>

<p class="mt-4">Production Hardening lee el código, pero no compila, ejecuta ni prueba la app. Dos cosas lo complementan:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>El agente probador (vea Test the app) pone a prueba la app en vivo después de publicar las correcciones.</li>
<li>Una prueba de penetración antes de una versión importante, porque una prueba de penetración ataca la aplicación en ejecución, algo que una revisión estática no puede hacer.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Qué mirar con atención en una app de Emergent</h3>

<p class="mt-4">Algunas partes de este traslado merecen atención extra cuando lea el informe:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>La base de datos.</strong> Su regla de red de MongoDB está abierta a <code>0.0.0.0/0</code>, así que el usuario y la contraseña de la base de datos son lo que la protege. Trate como urgente cualquier hallazgo sobre cómo se gestionan la cadena de conexión o las credenciales.</li>
<li><strong>El inicio de sesión.</strong> La página de inicio de sesión de Emergent no se trasladó con su app. Si pidió al agente desarrollador que añadiera la suya, los hallazgos de Seguridad mostrarán si las rutas y los datos están realmente protegidos por ella.</li>
<li><strong>Cargas de archivos y trabajo en segundo plano.</strong> Los archivos guardados en el disco del servidor son temporales, y los trabajos basados en temporizadores no se ejecutan (Paso 9). Los hallazgos de Fiabilidad y Datos en estas áreas suelen significar añadir un servicio de almacenamiento o mover el trabajo.</li>
</ul>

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
<span>¿Puedo mover mi aplicación de Emergent con el plan gratuito?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p><strong>Save to GitHub</strong> de Emergent forma parte de sus planes de pago. En el plan gratuito, Emergent muestra los archivos pero no los entrega, así que no puede sacar el código a través de GitHub.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>¿Vendrán mis registros y mis archivos subidos?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Emergent no permite acceder a su base de datos desde fuera, así que los registros y los archivos subidos se quedan allí. La nueva base de datos MongoDB empieza vacía y la aplicación prepara en ella lo que necesita por sí sola.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>¿Por qué la base de datos acepta conexiones desde 0.0.0.0/0?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Su aplicación se ejecuta en un host que no tiene direcciones fijas, así que la base de datos tiene que aceptar conexiones desde cualquier lugar. El nombre de usuario y la contraseña de la base de datos son lo que la protege.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>¿Think4Ever guarda mi cadena de conexión?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Va directamente al lugar donde se ejecuta su aplicación. Por eso Think4Ever se la pide otra vez cuando inicia la aplicación después de detenerla.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mi inicio de sesión venía de Emergent. ¿Qué hago?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>La página de inicio de sesión de Emergent pertenece a Emergent y no se traslada. Pida al agente desarrollador de Think4Ever que añada un inicio de sesión propio.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>¿Listo para traer su aplicación?</strong> Empiece gratis en <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, elija <strong>Analyze existing code</strong> y traiga su proyecto de Emergent.</p>
</section>
