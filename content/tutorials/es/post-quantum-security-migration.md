---
title: 'La NSA aconseja la transición inmediata a la criptografía poscuántica para proteger los sistemas de seguridad nacional'
seoTitle: 'Migración de seguridad poscuántica: responda al aviso de la NSA'
date: '2026-12-07'
description: 'Encuentre en su código la criptografía que un ordenador cuántico rompe, vea qué debe cambiar y para cuándo, y obtenga el código cambiado junto al original.'
author: 'Sunil'
category: 'Seguridad'
readTime: '8 min de lectura'
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">Fuente: <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">comunicado de prensa de la NSA (en inglés)</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>FORT MEADE, Md. — La NSA aconseja a los propietarios, operadores y proveedores de sistemas de seguridad nacional (NSS) que aceleren de inmediato la transición a la criptografía poscuántica (PQC). Retrasar la modernización expone información sensible, aumenta los costes y perturba sistemas críticos para la misión.</p>
<p class="mt-4">Empresas Frontier SI han colaborado con el Gobierno de EE. UU. para comunicar de forma responsable descubrimientos recientes que afectan a la seguridad de algunos sistemas criptográficos actualmente en uso. Esta amenaza, junto con las preocupaciones ya existentes sobre la computación cuántica, supone un riesgo importante para los sistemas criptográficos que protegen información sensible. Los NSS, las infraestructuras críticas y casi cualquier otra faceta de la tecnología moderna dependen de la criptografía para disponer de comunicaciones seguras y sistemas de confianza. Los adversarios ya están recopilando información cifrada para descifrarla cuando dispongan de esa capacidad.</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">Traducción no oficial del comunicado de prensa de la NSA. Think4Ever no está afiliada a la NSA ni cuenta con su respaldo.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Migración de seguridad poscuántica en Think4Ever</h2>

<p class="mt-4">Encuentre en su código la criptografía que un ordenador cuántico rompe, vea qué debe cambiar y para cuándo, y obtenga el código cambiado junto al original, con el motivo de cada cambio.</p>

<p class="mt-4">RSA, Diffie-Hellman y todos los algoritmos de curva elíptica pueden romperse con un ordenador cuántico grande, con cualquier tamaño de clave. El tráfico y los archivos que se graban hoy pueden descifrarse más adelante, y las firmas pueden falsificarse más adelante. Los estándares que los sustituyen ya están publicados (ML-KEM para el intercambio de claves, ML-DSA y SLH-DSA para las firmas), y el NIST ha fijado las fechas: los algoritmos clásicos quedan obsoletos después de 2030 y prohibidos después de 2035.</p>

<p class="mt-4">La migración lee una base de código y sus ajustes y responde a cuatro preguntas:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>¿Dónde se usa criptografía, con archivo y línea?</li>
<li>¿Qué parte rompe un ordenador cuántico y qué parte ya es débil hoy?</li>
<li>¿Qué sustituye cada uso en el lenguaje y la biblioteca que tiene?</li>
<li>¿Cómo queda el código después del cambio?</li>
</ul>

<p class="mt-4">Funciona en tres pasos. Un escaneo enumera cada referencia; el mismo código da siempre la misma lista. Después, agentes revisores leen el código alrededor de los hallazgos y anotan lo que una lista no puede mostrar: qué protege cada clave, quién está al otro lado, qué dejará de caber. Por último, cuando usted lo pide, agentes de conversión cambian el código. <strong>Su espacio de trabajo no se toca hasta que usted lo diga.</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 1: Actívela</h2>

<p class="mt-4">La migración es una capacidad opcional y está desactivada hasta que usted la activa. Abra la lista de proyectos, vaya a <strong>API Keys &amp; Usage</strong> y busque la tarjeta <strong>Additional capabilities</strong>. Active <strong>Post-Quantum Security Migration</strong>. El ajuste se guarda al momento y pertenece a su cuenta.</p>

<p class="mt-4">Desde ese momento la migración aparece en dos lugares: como un camino al crear un proyecto, y dentro de cada proyecto en <strong>MCP &amp; Tools → Quality → Migration Assessment</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="Tarjeta Additional capabilities con la migración poscuántica activada" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 2: Empiece con un proyecto nuevo</h2>

<p class="mt-4">Cree un proyecto. La pantalla de inicio pregunta qué quiere hacer; elija <strong>Migration assessment</strong>. La tarjeta nombra las migraciones que ha activado.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="Pantalla de inicio de un proyecto nuevo con el camino Migration assessment" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">A continuación, indique de dónde viene el código: un repositorio de GitHub, un archivo ZIP o su propio control de versiones. Para GitHub, pegue la dirección y la rama y pulse el botón.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="Paso de origen del código con dirección de GitHub y rama" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">No necesita hacer nada más. El código se importa, el proyecto lo lee y construye su blueprint, y entonces la evaluación de la migración arranca sola con las opciones por defecto. La ventana se abre cuando termina el escaneo y se va completando mientras trabajan los revisores.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="Evaluación de la migración iniciada sola tras la importación" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 3: O empiece en un proyecto que ya tiene</h2>

<p class="mt-4">En un proyecto que ya tiene código, abra <strong>MCP &amp; Tools</strong> y elija <strong>Migration Assessment</strong> en el grupo <strong>Quality</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="Migration Assessment en el grupo Quality de MCP and Tools" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Antes de la primera ejecución la ventana pregunta dos cosas. <strong>Policy</strong> es el conjunto de reglas contra el que se comprueba el código. Las autoridades no coinciden entre sí, así que usted elige una:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong> (por defecto): ML-KEM-768 y ML-DSA-65, intercambio de claves híbrido; AES-128 y SHA-256 siguen siendo aceptables.</li>
<li><strong>CNSA 2.0</strong>, para los sistemas de seguridad nacional de Estados Unidos: solo ML-KEM-1024 y ML-DSA-87, AES-256, SHA-384.</li>
<li><strong>Perfil europeo</strong>: un algoritmo poscuántico se usa siempre junto con uno clásico.</li>
</ul>

<p class="mt-4">La segunda es <strong>cuánto tiempo deben permanecer secretos los datos</strong>, algo que no se puede leer en el código. Si los datos seguirán siendo sensibles dentro de diez años, el tráfico grabado hoy es el riesgo principal y el intercambio de claves va primero. Si no lo sabe, deje el valor por defecto.</p>

<p class="mt-4">Pulse <strong>Start the assessment</strong>. Tarda unos minutos y no cambia nada en su código.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="Ventana previa a la primera ejecución con las dos opciones y el botón de inicio" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 4: Lea el resultado</h2>

<p class="mt-4">El lado izquierdo es el veredicto. El número es la preparación de 0 a 100 y la letra es la calificación; junto a ellos están el esfuerzo estimado y las opciones con las que se hizo la ejecución. Las fichas de colores ordenan todo lo encontrado según cómo se migra, de lo ligero a lo pesado:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum:</strong> algoritmos poscuánticos o híbridos estándar, y entornos de ejecución que ya los tienen.</li>
<li><strong>Not affected:</strong> cifrados simétricos y hashes. Se enumeran para que el inventario esté completo y no cuentan en la preparación.</li>
<li><strong>Tests &amp; docs:</strong> pruebas, ejemplos y documentación. Se mantienen aparte del código del producto.</li>
<li><strong>Waits:</strong> certificados web públicos, protocolos sin estándar terminado, hardware, código de terceros. Se encuentran y enumeran, no se cambian.</li>
<li><strong>Settings:</strong> una lista fija de curvas, un límite de versión de TLS. Una línea cambia o desaparece.</li>
<li><strong>Upgrade:</strong> una versión más nueva del entorno o la biblioteca ya tiene soporte poscuántico.</li>
<li><strong>Replace:</strong> firmas y acuerdo de claves con un equivalente estándar.</li>
<li><strong>Weak today:</strong> versiones antiguas de protocolos, hashes rotos, claves cortas, claves guardadas junto al código. Van primero, pase lo que pase con los ordenadores cuánticos.</li>
<li><strong>Redesign:</strong> cifrado de clave pública y envoltura de claves. No hay sustituto directo; cambia el diseño.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="Evaluación terminada con el veredicto a la izquierda y los módulos a la derecha" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 5: Tres vistas de los mismos hallazgos</h2>

<p class="mt-4"><strong>Quantum status</strong> muestra cuánto de lo encontrado rompe un ordenador cuántico, cuánto es débil hoy y cuánto ya es seguro.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="Tarjeta Quantum status" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What it protects</strong> ordena los mismos hallazgos por finalidad: conexiones, datos almacenados, firmas, tokens, claves y certificados, bibliotecas.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="Tarjeta What it protects" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What comes when</strong> los coloca en el calendario de la política elegida. El intercambio de claves y el cifrado van primero, porque lo que se graba hoy puede descifrarse más adelante; siguen las firmas; lo que aún no tiene estándar queda al final. Haga clic en cualquier línea de estas tarjetas y la lista de la derecha mostrará solo los hallazgos correspondientes.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when: los hallazgos frente a las fechas de la política elegida" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 6: Bibliotecas, plan y tamaños</h2>

<p class="mt-4"><strong>Libraries and tools</strong> nombra cada biblioteca criptográfica, entorno de ejecución y servidor encontrado y dice qué le da soporte poscuántico: a menudo un número de versión.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="Libraries and tools, cada una con aquello en lo que se convierte" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Migration plan</strong> ordena el trabajo: eliminar lo que es débil hoy, actualizar y liberar los ajustes, sustituir el intercambio de claves y las firmas, rediseñar el cifrado de clave pública, y actualizar pruebas y documentación. El último paso, certificados, hardware y proveedores, se decide fuera del código.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="Tarjetas What it protects y What comes when" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Las claves y firmas poscuánticas son mucho más grandes que las que sustituyen. La tabla <strong>How much larger keys and signatures become</strong> da las cifras, para poder comprobar contra ellas las columnas de base de datos, los tokens y los búferes.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="Tarjeta What comes when con las fechas de la política" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 7: Módulos y hallazgos</h2>

<p class="mt-4">El lado derecho enumera los módulos de la base de código, primero los más difíciles. Abra uno para leer las notas del revisor: qué hace el módulo con la criptografía, los riesgos encontrados en el código con archivo y línea, y el orden del trabajo.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="Un módulo abierto: riesgos con archivo y línea, y qué hacer" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">La pestaña <strong>What was found</strong> es el inventario completo. Cada entrada muestra qué es, en qué se convierte, cuántas veces aparece y dónde. Busque por nombre, filtre por grupo o módulo, o llegue aquí desde una de las tres vistas.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="What was found, filtrado por una línea del calendario" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 8: Cambie el código</h2>

<p class="mt-4">Debajo del veredicto está el botón <strong>Convert the code</strong>. La conversión resuelve primero aquello de lo que depende más de un archivo, por ejemplo el nuevo formato de clave y qué archivo lo define. Después, un agente por archivo hace los cambios, y una última pasada comprueba que los archivos cambiados sigan encajando entre sí.</p>

<p class="mt-4">La pestaña <strong>Converted code</strong> muestra el resultado. Arriba están las decisiones tomadas para todo el proyecto. A la izquierda están los archivos; a la derecha, la versión original y la cambiada una junto a otra.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="Converted code: decisiones del proyecto, archivos y comparación" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="Código original y convertido uno junto a otro" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sobre la comparación se enumera cada cambio con su motivo, y las notas de revisión dicen qué se dejó para una persona y por qué.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="Cada cambio con su motivo y las notas de revisión" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Hasta aquí su espacio de trabajo no ha cambiado. Descargue cualquiera de las dos versiones como ZIP, o pulse <strong>Use the converted code</strong> para poner los archivos cambiados en el espacio de trabajo. <strong>Put the original back</strong> lo deshace.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Paso 9: Lléveselo</h2>

<p class="mt-4">El botón <strong>PDF</strong> de la cabecera entrega toda la evaluación como informe. Debajo del plan, <strong>Take the inventory with you</strong> ofrece dos archivos: una lista de materiales criptográficos en formato CycloneDX, con archivo y línea en cada entrada, y el mismo inventario como hoja de cálculo.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="Tabla Libraries and tools, filas de tokens y entornos" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Para comprobar el código contra otra política, elíjala en <strong>Assess again with other choices</strong> y pulse <strong>Run again</strong>. Las evaluaciones anteriores quedan en la lista de abajo.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="Tabla Libraries and tools, primeras filas" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Qué cubre y qué le deja a usted</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Lee el código fuente y los ajustes del proyecto. No ve dentro de productos cerrados de terceros, módulos de hardware ni tráfico de red en vivo.</li>
<li>Los certificados web públicos siguen siendo clásicos por ahora: ninguna autoridad de certificación pública emite certificados poscuánticos para servidores web. Los certificados de su propia autoridad sí pueden migrar.</li>
<li>SAML, WebAuthn, DNSSEC y Kerberos no tienen un estándar poscuántico terminado. Se encuentran y enumeran, no se cambian.</li>
<li>Cuando un lenguaje o biblioteca no tiene soporte poscuántico publicado, el resultado es una nota, no un cambio.</li>
<li>Cuando el otro lado de un intercambio no está en el proyecto (un socio, otro equipo, un dispositivo), el código se queda y una nota dice quién tiene que migrar primero.</li>
<li>Revise el código cambiado como revisaría cualquier cambio antes de publicarlo, empezando por las notas de revisión.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Qué se comprueba</h2>

<p class="mt-4">Sesenta y cuatro comprobaciones en diez grupos:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Algoritmos de clave pública en el código:</strong> RSA, Diffie-Hellman, curvas elípticas; curva y tamaño de clave; para qué es cada uso.</li>
<li><strong>Cifrados simétricos, hashes, aleatoriedad:</strong> cifrados y hashes débiles, modos, la fuente aleatoria de las claves.</li>
<li><strong>Código poscuántico ya presente:</strong> Kyber y Dilithium previos al estándar, conjuntos de parámetros, cómo se construyen los híbridos.</li>
<li><strong>Protocolos y tokens:</strong> versiones y grupos de TLS, SSH, VPN, JWT, SAML, cifrado de correo y de archivos.</li>
<li><strong>Ajustes, infraestructura, dependencias:</strong> servidores web, bases de datos, servidores de correo, claves en la nube, contenedores, versiones de bibliotecas.</li>
<li><strong>Claves y certificados en el repositorio:</strong> archivos de claves, comandos de claves, claves escritas en el código, envoltura de claves.</li>
<li><strong>Exposición y prioridad:</strong> grabar ahora y descifrar después, falsificar después, fechas de la política elegida.</li>
<li><strong>Qué romperá el cambio:</strong> tamaños de campos y búferes, tokens en cookies, datos almacenados, otras partes, hardware.</li>
<li><strong>Capacidad de volver a cambiar:</strong> nombres de algoritmos en un solo lugar, una marca de algoritmo guardada con los datos.</li>
<li><strong>Debilidades antiguas encontradas por el camino:</strong> claves cortas, TLS antiguo, SHA-1, tokens sin firma.</li>
</ul>

<p class="mt-8 text-gray-600"><strong>¿Listo para revisar su código?</strong> Empiece gratis en <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, active <strong>Post-Quantum Security Migration</strong> y ejecute su primera evaluación.</p>
</section>
