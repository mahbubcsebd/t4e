---
title: 'Como mover seu app do Anything para a Think4Ever'
seoTitle: 'Anything está encerrando: Migre seu app para a Think4Ever'
date: '2026-12-10'
description: 'O Anything vai encerrar. Traga seu app para a Think4Ever: exporte o projeto, conecte seu banco Neon Postgres e publique com HTTPS.'
author: 'Sunil'
category: 'Migração'
readTime: '10 min de leitura'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Visão geral</h2>

<p class="mt-4">Agora você pode trazer um aplicativo criado no Anything (anything.com) para a Think4Ever. Trata-se de uma aplicação web com páginas, funções próprias e um banco de dados Postgres. <strong>Você traz a exportação do seu app, informa o endereço de um banco de dados próprio e clica em Publish.</strong> Cerca de um minuto depois, o app está no ar no seu próprio endereço, com páginas, funções e registros, e a partir daí você passa a editá-lo por aqui.</p>
<p class="mt-4">Este guia acompanha um exemplo único: o site de um fundo comunitário com projetos, doações e voluntários.</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>O que você precisa:</strong> a exportação do seu aplicativo pelo Anything (um arquivo ZIP) e um banco Postgres próprio no Neon. Uma conta gratuita já basta. O Anything desliga sua hospedagem em 4 de janeiro de 2027 e remove o que não foi exportado em 4 de março de 2027.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">O que a Think4Ever faz sozinha</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Reconhece que o app foi feito no Anything, independentemente de onde a exportação tenha colocado os arquivos.</li>
<li>Compila as páginas e funções do app e executa tudo em um único endereço, do mesmo modo como rodava no Anything.</li>
<li>Testa o endereço do seu banco de dados antes de construir qualquer coisa.</li>
<li>Insere os registros do seu app no seu banco de dados a partir da exportação de banco do Anything.</li>
<li>Cria as tabelas de login quando o aplicativo possui contas e gera a chave usada para assinar as sessões.</li>
<li>Fornece ao aplicativo um endereço com HTTPS e o coloca no ar.</li>
<li>Consulta o aplicativo publicado para confirmar se iniciou e se o banco de dados responde, informando você em seguida.</li>
<li>Executa as alterações de banco de dados escritas pelo agente posteriormente, toda vez que você atualizar o app.</li>
</ul>
<p class="mt-4">Cadastre-se na Think4Ever em <a href="/pt/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> antes de começar.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">O que migra e o que fica</h2>

<p class="mt-4">Algumas partes do aplicativo migram junto com o código. Outras permanecem no Anything, e você as substitui por soluções próprias.</p>
<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Parte do seu app</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Após a migração</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Código do app, páginas e funções</td>
<td class="py-3 px-4 text-gray-800">No seu projeto Think4Ever. Você altera tudo por aqui a partir de agora.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Banco de dados</td>
<td class="py-3 px-4 text-gray-800">Um banco Postgres próprio no Neon. O Anything usava o mesmo tipo, então o app funciona diretamente com ele.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Registros</td>
<td class="py-3 px-4 text-gray-800">Vêm junto: o arquivo <code>production.sql</code> da exportação é carregado no seu banco na primeira publicação.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Contas dos seus usuários</td>
<td class="py-3 px-4 text-gray-800">Também são registros e vêm junto. As pessoas entram com o mesmo e-mail e senha que já tinham.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Serviços integrados do Anything (IA e demais integrações)</td>
<td class="py-3 px-4 text-gray-800">São atendidos pelos servidores do próprio Anything e param quando o Anything encerrar. A janela lista quais o app utiliza; o agente aqui pode substituí-los por um serviço próprio.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Arquivos enviados pelos usuários</td>
<td class="py-3 px-4 text-gray-800">Arquivos já enviados não são movidos: ficam onde seus links apontam hoje. Novos envios exigem um armazenamento próprio; o agente pode adicionar um.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Pagamentos</td>
<td class="py-3 px-4 text-gray-800">Informe a chave secreta da sua própria conta Stripe nas configurações. Só desvincule a conta Stripe no Anything depois que o app estiver funcionando aqui.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Aplicativo móvel</td>
<td class="py-3 px-4 text-gray-800">O Publish App coloca o aplicativo web no ar. O aplicativo móvel não é compilado por ele.</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 1: Retire seu app do Anything</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Entre em <strong>anything.com/migrate</strong>, escolha <strong>Export</strong> e clique em <strong>Continue to export</strong>.</li>
<li>Selecione seu projeto e clique em <strong>Export selected</strong>. O Anything envia por e-mail um link para um arquivo ZIP único contendo código, banco de dados, arquivos estáticos e segredos do app.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Se você tiver apenas o código do app</strong> (<strong>Code → Download Project</strong>), pegue os registros separadamente: abra o visualizador de banco de dados no Anything e clique em <strong>Export database</strong>. O ZIP baixado contém dois arquivos; <code>production.sql</code> é o que guarda os registros do aplicativo em produção. A Etapa 4 mostra onde adicioná-lo.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 2: Crie um banco de dados</h2>

<p class="mt-4">Dentro do Anything, o banco do app ficava hospedado no próprio Anything. Aqui, o aplicativo usa um banco Postgres que é seu. Se você já tem um no Neon, copie a string de conexão e siga para a etapa 3. Se não tiver, criar um gratuito leva dois minutos:</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Em <a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a> crie uma conta e um projeto. Qualquer região serve; a mais próxima dos seus usuários é a melhor.</li>
<li>Na página do projeto, clique em <strong>Connect</strong>, clique em <strong>Show password</strong> e copie a string de conexão. Ela tem o formato <code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code>.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Use um banco novo e vazio.</strong> Os registros da exportação são carregados em um banco que ainda não possui tabelas do aplicativo.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 3: Importe a exportação</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Na Think4Ever, clique em <strong>Create New Project</strong>. Na primeira tela, escolha <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="Tela inicial da Think4Ever com Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Escolha <strong>Upload a ZIP</strong>. Se você mantém o código em um repositório GitHub, escolha <strong>Public GitHub URL</strong> ou <strong>Connect a repository</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="Escolha Upload a ZIP, Public GitHub URL ou Connect a repository" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Selecione o ZIP da exportação e clique em <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="Enviar seu projeto como ZIP com o arquivo exportado selecionado" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 4: Publique</h2>

<p class="mt-4">Quando a importação termina, a janela <strong>Publish App</strong> abre sozinha. A primeira linha informa o que foi detectado: um app React com funções próprias, feito no Anything, com banco PostgreSQL. Abaixo, a janela mostra o que vem junto e o que não vem. Ela pede apenas uma informação.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="Janela Publish App antes de inserir a string de conexão" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Escolha o endereço. Um nome já vem preenchido; altere se quiser. A linha abaixo do campo informa na hora se o endereço está livre.</li>
<li>Cole a string de conexão da etapa 2 em <strong>Database connection string</strong>. Ela vai diretamente para onde o app roda; a Think4Ever não a armazena.</li>
<li>Clique em <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="Janela Publish App com o endereço e a string de conexão preenchidos" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">A string de conexão é testada antes de qualquer construção. Se a senha estiver incorreta, houver algum placeholder sobrando ou o banco não for do Neon, a janela avisa imediatamente e nada é publicado.</p>
<p class="mt-4">A janela mostra cada etapa. Leva cerca de um minuto. Você pode fechar a janela; a publicação continua em andamento.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="Janela Publish App exibindo cada etapa da publicação" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Se o seu ZIP tiver apenas o código</h3>

<p class="mt-4">A janela avisará que os registros não vieram junto com o projeto. Clique em <strong>Add the database export (.sql)</strong> e selecione o arquivo <code>production.sql</code> da etapa 1. Ele será inserido no seu banco de dados na publicação.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="Janela Publish App solicitando a exportação do banco quando o ZIP contém apenas o código" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 5: Seu app está no ar</h2>

<p class="mt-4">A janela exibe o endereço. Abaixo dele, a Think4Ever mostra o que verificou ao consultar o aplicativo publicado: o aplicativo responde e o banco de dados também. A linha seguinte informa quantas tabelas e registros foram importados.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="O aplicativo está no ar e seu banco de dados responde" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Se o banco de dados não responder, o mesmo painel informa o motivo e o que ajustar.</p>
<p class="mt-4">O app em seu novo endereço, já com os seus registros:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="Site publicado do fundo comunitário no novo endereço com seus registros" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 6: Altere o app</h2>

<p class="mt-4">Clique no botão <strong>Dev Mode</strong>. Os arquivos do seu app ficam à direita, o chat com o agente desenvolvedor fica à esquerda e o topo da página mostra o endereço em que o app está no ar.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="Dev Mode com o chat do agente desenvolvedor e os arquivos do app" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Peça uma mudança com as suas próprias palavras, como fazia no Anything. Descreva a alteração e informe que deseja publicá-la na mesma mensagem:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Adicione uma localização aos projetos: uma nova coluna de texto "location" no banco de dados com o valor padrão "Riverside district". Retorne esse campo nas funções que leem projetos e exiba-o em cada cartão de projeto na página inicial, abaixo do título, como "Location: ...". Depois atualize o aplicativo no ar.</p>
</blockquote>

<p class="mt-4">O agente mostra primeiro o que pretende fazer. <strong>Nada muda até você clicar em Confirm &amp; Apply.</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="Lista de alterações planejadas com Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Depois ele altera o código e atualiza o aplicativo em produção. Essa alteração exigia uma nova coluna no banco de dados: o agente escreveu tudo em um pequeno arquivo SQL no projeto, e a Think4Ever executou esse arquivo no seu banco antes de a nova versão ir ao ar. Você não precisa digitar nem colar nada. Neste exemplo levou pouco mais de dois minutos.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="O agente desenvolvedor informa que a alteração foi concluída e está no ar" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">O app em seu endereço, já com a alteração:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="Aplicativo no ar exibindo a localização em cada cartão de projeto" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Se você pedir uma mudança sem solicitar publicação imediata, o agente altera apenas o código. Coloque no ar depois com <strong>Update the app</strong>.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 7: Teste o app</h2>

<p class="mt-4">Peça no mesmo chat:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Teste o app no ar: abra a página inicial e confira se cada um dos três cartões de projeto exibe "Location: Riverside district". Depois abra a página /admin e confirme que o painel exibe o total arrecadado e as doações recentes.</p>
</blockquote>

<p class="mt-4">O agente de testes abre o app publicado em um navegador próprio, clica pelas telas como uma pessoa faria e relata o que funciona e o que não funciona. Qualquer problema encontrado fica salvo como uma pendência que você pode passar para o agente desenvolvedor.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="O agente de testes navega pelo app no ar e relata o resultado" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">O testador atua sobre o aplicativo que está online, portanto publique uma mudança antes de pedir o teste dela.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 8: Iniciar, parar e atualizar</h2>

<p class="mt-4">Tudo fica reunido em uma única janela, <strong>Publish App</strong>. No Dev Mode ela fica no menu <strong>Run</strong>; no Design Mode, em <strong>MCP &amp; Tools</strong>.</p>
<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Você deseja</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Faça isto</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Iniciar o app (colocar no ar)</td>
<td class="py-3 px-4 text-gray-800">Clique em <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Colocar uma alteração de código no ar</td>
<td class="py-3 px-4 text-gray-800">Clique em <strong>Update the app</strong> ou peça ao agente: "update the live app"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tirar o app do ar</td>
<td class="py-3 px-4 text-gray-800">Clique em <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Iniciar novamente após pausar</td>
<td class="py-3 px-4 text-gray-800">Cole a string de conexão novamente e clique em <strong>Publish</strong>. O endereço fica salvo e os registros continuam no seu banco</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Voltar a uma versão anterior dos arquivos</td>
<td class="py-3 px-4 text-gray-800">Clique em <strong>Versions</strong> e escolha a desejada</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ver por que uma atualização não concluiu</td>
<td class="py-3 px-4 text-gray-800">A janela mostra o motivo. <strong>Show the build log</strong> abre o log completo</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Usar seu próprio domínio</td>
<td class="py-3 px-4 text-gray-800">Digite em <strong>Your own domain</strong> e clique em <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Alterar o banco de dados ou a chave de outro serviço</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong> e depois <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> pede confirmação antes. O endereço para de responder em cerca de meio minuto. Seu projeto, seu código e os registros do seu banco não são alterados.</p>
<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-15.jpg" alt="Caixa de diálogo Take the app offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Para iniciar o app novamente, cole a string de conexão e clique em <strong>Publish</strong>. A Think4Ever não guarda a string de conexão, então a solicita outra vez; o endereço permanece salvo.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="Janela Publish App com o botão Versions pronta para publicar novamente" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Production Hardening</h2>

<p class="mt-4">Veja como funciona na <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">documentação do Production Hardening</a>.</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Perguntas frequentes</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Quando o Anything será encerrado?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>O Anything (antigo Create) desliga sua hospedagem em 4 de janeiro de 2027 e remove o que não tiver sido exportado em 4 de março de 2027. Exporte seu aplicativo antes dessa data.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Do que preciso para migrar meu app do Anything?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>A exportação do seu app pelo Anything (um arquivo ZIP), um banco de dados Postgres próprio no Neon (um plano gratuito já basta) e uma conta na Think4Ever.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Meus registros vêm junto com o aplicativo?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Sim. A Think4Ever importa os registros do seu app para o seu próprio banco a partir da exportação de banco do Anything. Quando o app possui contas, ela também cria as tabelas de login.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Quanto tempo leva para publicar um app do Anything?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Cerca de um minuto após clicar em Publish. A Think4Ever testa primeiro o endereço do seu banco, compila páginas e funções, atribui um endereço com HTTPS e confirma se o app iniciou e se o banco responde.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Compare o Think4Ever com outros criadores de apps com IA</a></p>
</section>
