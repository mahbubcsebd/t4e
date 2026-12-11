---
unlisted: true
title: 'Como mover seu app do Lovable para a Think4Ever com Production Hardening'
seoTitle: "Migre do Lovable para a Think4Ever: Production Hardening"
date: '2026-12-04'
description: 'Traga seu app do Lovable para a Think4Ever. Publique com HTTPS, com ou sem banco, funções de servidor e IA, e evolua por aqui.'
author: 'Sunil'
category: 'Migração'
readTime: '13 min de leitura'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Visão geral</h2>

<p class="mt-4">Agora você pode trazer um projeto criado com o Lovable para a Think4Ever, e a Think4Ever o hospeda para você. <strong>Você traz o código e clica em Publish. A Think4Ever configura tudo e executa seu app do nosso lado</strong>, em um endereço próprio com HTTPS. A partir daí, você continua evoluindo o app dentro da Think4Ever: peça mudanças com suas próprias palavras, como fazia no Lovable, e os agentes alteram o código e atualizam o app no ar.</p>

<p class="mt-4">Há dois caminhos para migrar um app do Lovable. Qual deles se aplica depende do que o aplicativo faz:</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Caminho A</span>
<p class="mt-3 text-lg font-bold text-gray-900">Um app sem banco de dados</p>
<p class="mt-2 text-sm text-gray-600">Não guarda dados em servidor: uma calculadora, uma ferramenta, um site, uma landing page.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Você precisa de:</strong> apenas o código. Não há conta para conectar nem nada para preencher.</p>
<p class="mt-2 text-sm text-gray-800"><strong>No ar em:</strong> cerca de um minuto.</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Caminho B</span>
<p class="mt-3 text-lg font-bold text-gray-900">Um app com banco de dados, funções de servidor ou IA</p>
<p class="mt-2 text-sm text-gray-600">Armazena dados, autentica usuários, executa funções de servidor ou usa a IA do Lovable.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Você precisa de:</strong> o código e um projeto próprio no Supabase, conectado com um clique.</p>
<p class="mt-2 text-sm text-gray-800"><strong>No ar em:</strong> cerca de um minuto. Tabelas e funções são configuradas automaticamente.</p>
</div>
</div>

<p class="mt-6">Ambos os caminhos começam da mesma maneira: você retira o código do Lovable e o traz para a Think4Ever. Essa parte é explicada uma vez. Em seguida, siga o caminho adequado ao seu app. Ambos terminam no mesmo lugar: um aplicativo no ar que você altera, testa, pausa e inicia a partir de uma única janela.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">O que a Think4Ever faz sozinha</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Reconhece que o app foi feito com Lovable, qual tipo de projeto Lovable ele é e do que precisa.</li>
<li>Instala e compila do mesmo modo como o Lovable fazia.</li>
<li>Sugere um endereço e verifica se está disponível.</li>
<li><strong>Somente Caminho B:</strong> preenche endereço e chave do seu projeto Supabase, cria as tabelas do app ali e publica suas funções de servidor. Descobre quais chaves as funções leem e pede apenas essas a você.</li>
<li><strong>Somente Caminho B:</strong> faz com que as chamadas que suas funções enviam para a IA do Lovable passem a ser respondidas pelo Claude.</li>
<li>Compila o aplicativo, atribui um endereço com HTTPS e o coloca no ar.</li>
</ul>

<p class="mt-4">Cadastre-se na Think4Ever em <a href="/pt/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> antes de começar. O plano gratuito, Think Free, não tem taxa de plataforma e inclui 500 créditos.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 1: Retire o código do Lovable</h2>

<p class="mt-4">O Lovable entrega todo o projeto via Git. Você faz isso apenas uma vez, para qualquer um dos dois caminhos.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>No Lovable, abra seu projeto. Abra o menu com o nome do projeto e escolha <strong>Settings</strong>.</li>
<li>Abra <strong>Developer</strong>, depois <strong>Git</strong>, e selecione <strong>GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Configurações do Lovable: Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Clique em <strong>Add connection</strong> e autorize o Lovable a acessar sua conta GitHub. O Lovable cria um repositório com o código do seu projeto.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Adicionar conexão com GitHub no Lovable" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Agora o repositório está na sua conta do GitHub. Você precisará do endereço dele na próxima etapa. Se preferir um arquivo, abra o repositório no GitHub e escolha <strong>Code → Download ZIP</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 2: Traga o código para a Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Na Think4Ever, clique em <strong>Create New Project</strong>. Na primeira tela, escolha <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Escolha Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Escolha a origem do código: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> para um repositório privado ou <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="Escolha a origem do código" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Cole o endereço do repositório ou selecione o ZIP e clique em <strong>Import</strong>. A importação leva alguns segundos.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="Enviar o projeto como ZIP e importar" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Quando o código entra, a janela <strong>Publish App</strong> abre sozinha. O que ela pede a seguir depende do seu app: continue pelo <strong>Caminho A</strong> se o app não armazena dados, ou pelo <strong>Caminho B</strong> se possui banco de dados, funções de servidor ou IA.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Caminho A: Um app do Lovable sem banco de dados</h2>

<p class="mt-4">Este exemplo migra uma calculadora nutricional.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Publicar</h3>

<p class="mt-4">A primeira linha da janela <strong>Publish App</strong> mostra o que foi detectado: um app React, feito no Lovable. Um nome para o endereço já vem preenchido; altere se quiser. A linha abaixo do campo informa na hora se o endereço está livre. Clique em <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="Janela Publish App com um nome para o endereço" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">A janela mostra cada etapa. Leva cerca de um minuto. Você pode fechar a janela; a publicação continua.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="Progresso da publicação passo a passo" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Seu app está no ar</h3>

<p class="mt-4">A janela exibe o endereço. <strong>Open</strong> abre o app e <strong>Copy</strong> copia o endereço.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="O app está no ar" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="Calculadora nutricional no novo endereço" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">A calculadora nutricional, migrada do Lovable, no seu novo endereço.</figcaption>
</figure>

<p class="mt-4">Seu app foi migrado. Para alterá-lo, testá-lo ou pausar e reiniciar, siga para <strong>Após a migração</strong> abaixo.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Caminho B: Um app do Lovable com banco de dados, funções de servidor e IA</h2>

<p class="mt-4">Este exemplo migra um site que lista eventos para desenvolvedores. Ele tem quatro tabelas, quatro funções de servidor, login e três funções que usam a IA do Lovable.</p>

<p class="mt-4"><strong>O que você precisa:</strong> uma conta Supabase com um projeto novo e vazio. Uma conta gratuita já basta. Você faz login uma única vez. Não há nada para copiar manualmente nem SQL para rodar.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">O que migra e o que fica</h3>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Código do app</td>
<td class="py-3 px-4 text-gray-800">No seu projeto Think4Ever. Você altera tudo por aqui a partir de agora.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tabelas, regras e login</td>
<td class="py-3 px-4 text-gray-800">Criados no seu próprio projeto Supabase, exatamente como eram antes.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Funções de servidor</td>
<td class="py-3 px-4 text-gray-800">Executam no seu próprio projeto Supabase.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">IA do Lovable</td>
<td class="py-3 px-4 text-gray-800">Responde apenas dentro do Lovable. As mesmas requisições passam a ser respondidas pelo Claude, com a sua própria chave Anthropic.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Linhas e contas de usuário no banco do Lovable</td>
<td class="py-3 px-4 text-gray-800">Permanecem lá; o novo banco começa vazio. Os usuários criam conta novamente no app migrado.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Conecte seu projeto Supabase</h3>

<p class="mt-4">A primeira linha da janela <strong>Publish App</strong> informa o que foi detectado: um app React, feito no Lovable, com Supabase. A janela também lista as funções de servidor do app e as chaves que elas leem.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Escolha o endereço.</strong> Um nome já vem preenchido; altere se quiser. A linha abaixo do campo informa na hora se o endereço está livre.</li>
<li><strong>Clique em Connect Supabase.</strong> Uma janela do Supabase será aberta. Faça login se solicitado, escolha sua organização e clique em <strong>Authorize</strong>. A janela fecha sozinha.</li>
<li><strong>Escolha o projeto Supabase para este app:</strong> o projeto novo e vazio. A janela lista os projetos dessa organização.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="Escolha o projeto Supabase do app" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Escolha a organização onde está o seu projeto. O Supabase concede acesso a uma organização por vez. Se você escolheu outra, clique em <strong>Connect again</strong> e selecione a organização correta. Você conecta o Supabase uma única vez: o próximo app só pergunta qual projeto Supabase usar.</p>

<p class="mt-4">Agora a janela exibe seu projeto Supabase. Endereço e chave são preenchidos automaticamente. Tabelas e funções de servidor são configuradas ao publicar.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Projeto Supabase conectado, funções de servidor listadas" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Informe as chaves das suas funções</h3>

<p class="mt-4">Funções de servidor costumam ler chaves de outros serviços. A Think4Ever identifica os nomes das chaves que suas funções leem, solicitando apenas essas a você. Clique em <strong>Enter the keys</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="Chaves das suas funções" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>A chave informada vai direto para o seu projeto Supabase.</strong> A Think4Ever não a armazena.</li>
<li><strong>Sua chave Anthropic</strong> é solicitada quando alguma função usa a IA do Lovable. A IA do Lovable responde somente dentro do Lovable; com a sua chave, as mesmas chamadas passam a ser atendidas pelo Claude. Suas funções não são reescritas.</li>
<li><strong>As demais chaves</strong> são aquelas que seu app já utilizava no Lovable. Neste exemplo, trata-se da chave de um serviço que lê páginas web. Informe as chaves que o app usa; uma função sem sua chave configurada não funciona até que você a insira.</li>
</ul>

<p class="mt-4">Você pode publicar primeiro e informar as chaves depois: a janela guarda a lista e indica quais chaves ainda faltam.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Publicar</h3>

<p class="mt-4">Clique em <strong>Publish</strong>. A Think4Ever cria as tabelas no seu projeto Supabase, implanta as funções, compila o aplicativo e o coloca no ar. Neste exemplo levou menos de um minuto. Você pode fechar a janela; a publicação continua.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="Publicando: tabelas e funções no seu projeto Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Seu app está no ar</h3>

<p class="mt-4">A janela mostra o endereço, o projeto Supabase e confirma que todas as funções estão implantadas.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="O app está no ar com seu projeto Supabase e funções" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Usuários fazem login no seu app? Informe o novo endereço ao Supabase.</strong> A janela mostra o que configurar em <strong>Left for you to do</strong>: no Supabase, abra <strong>Authentication → URL Configuration</strong> e preencha os dois endereços ali. Sem isso, o login redireciona as pessoas para o endereço antigo.</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="Site de eventos em seu novo endereço" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">O site de eventos, migrado do Lovable, no seu novo endereço.</figcaption>
</figure>

<p class="mt-4">No seu projeto Supabase você consegue ver o que foi configurado. As tabelas do aplicativo:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="Tabelas do aplicativo no Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">E suas funções de servidor:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="Funções de servidor do aplicativo no Supabase" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Após a migração: altere, teste e execute seu app</h2>

<p class="mt-4">Daqui em diante, todo aplicativo funciona do mesmo jeito, qualquer que tenha sido o caminho de entrada.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Altere o app</h3>

<p class="mt-4">Clique no botão <strong>Dev Mode</strong>. Os arquivos do seu app ficam à direita, o chat com o agente desenvolvedor fica à esquerda e o topo da página mostra onde o app está no ar.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="Dev Mode com o chat do agente desenvolvedor" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Peça uma alteração com suas próprias palavras, como fazia no Lovable. Informe a mudança e que deseja colocá-la no ar em uma única mensagem. Para a calculadora nutricional do Caminho A:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Adicione uma linha curta abaixo do título no cabeçalho: "Free for everyone. No sign-up needed." Depois atualize o aplicativo no ar.</p>
</blockquote>

<p class="mt-4">O agente mostra primeiro o que pretende fazer. <strong>Nada muda até você clicar em Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="O agente desenvolvedor exibe a alteração antes de aplicar" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Depois ele altera o código e atualiza o aplicativo no ar. Neste exemplo levou cerca de dois minutos.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="O agente relata que a alteração está no ar" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="Calculadora com a nova linha abaixo do título" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">O app em seu endereço, já com a alteração.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Quando uma alteração precisa do banco de dados</h3>

<p class="mt-4">Para um app do Caminho B funciona exatamente do mesmo jeito. Para o site de eventos:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Adicione um campo opcional de texto "Organizer" aos eventos: salve com o evento e exiba no cartão do evento quando estiver preenchido. Depois atualize o aplicativo no ar.</p>
</blockquote>

<p class="mt-4">Essa alteração exige uma nova coluna no banco de dados, portanto o plano traz um arquivo específico para ela. Nada muda até você clicar em <strong>Confirm &amp; Apply</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="O plano inclui uma alteração no banco de dados" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Depois ele altera o código e atualiza o aplicativo no ar. Neste exemplo levou pouco mais de um minuto.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="A alteração foi concluída e publicada" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">A Think4Ever adicionou a coluna no seu projeto Supabase durante a atualização: a tabela de eventos ganhou uma coluna a mais. <strong>Você não executa nada manualmente.</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="A tabela de eventos ganhou uma coluna adicional" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Quando uma mudança toca uma função de servidor, apenas essa função é reimplantada durante a atualização. As demais permanecem intactas. Qualquer alteração que remova dados é exibida antes e só executa após sua confirmação.</p>

<p class="mt-4">Se você pedir uma mudança sem solicitar publicação imediata, o agente altera apenas o código. Coloque no ar depois com <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Teste o app</h3>

<p class="mt-4">Peça no mesmo chat e diga o que conferir:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Teste o app no ar: confira se a linha "Free for everyone. No sign-up needed." aparece abaixo do título, depois preencha idade 35, altura 70 e peso 180 e confirme que os resultados são calculados.</p>
</blockquote>

<p class="mt-4">O agente de testes abre seu app publicado em um navegador próprio, clica pelos fluxos como um usuário real e relata o que funciona e o que não funciona. Qualquer problema encontrado é salvo como pendência para você repassar ao agente desenvolvedor.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="Relatório do agente de testes" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">O testador trabalha sobre o aplicativo que está online, então publique uma mudança antes de solicitar o teste dela. Para apps com banco de dados, ele pode ler seu banco, mas nunca alterá-lo.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Iniciar, parar e atualizar</h3>

<p class="mt-4">Tudo fica em uma única janela, <strong>Publish App</strong>. No Dev Mode ela fica no menu <strong>Run</strong>; no Design Mode, em <strong>MCP &amp; Tools</strong>.</p>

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
<td class="py-3 px-4 text-gray-800">Clique em <strong>Publish</strong>. O endereço é o mesmo e, no Caminho B, o Supabase continua conectado; não há nada para preencher de novo</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Alterar a chave de outro serviço</td>
<td class="py-3 px-4 text-gray-800">Chaves das funções de servidor: <strong>Enter the keys</strong>. Outras chaves: <strong>Settings</strong> e depois <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> pede confirmação antes. O endereço para de responder em cerca de meio minuto. Seu projeto e seu código não são afetados, e no Caminho B tampouco as tabelas, funções e dados no Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Confirmação de Take offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Para iniciar o app novamente, clique em <strong>Publish</strong>. O endereço fica salvo, assim como o projeto Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="Publicar novamente no mesmo endereço" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Entenda seu aplicativo</h3>

<p class="mt-4">A Think4Ever consegue ler o código que você trouxe e gerar o <strong>Blueprint Vivo</strong> do aplicativo: telas, fluxos de negócio, dados, perfis e regras. Abra o projeto e clique em <strong>Analyze my codebase</strong>. Veja <a href="/pt/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Como fazer: Transformar código existente em um Blueprint Vivo</a> para o passo a passo completo.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Gere um relatório de Production Hardening</h2>

<p class="mt-4">Seu app do Lovable agora está no ar na Think4Ever, e você pode alterá-lo e testá-lo de uma única janela. A última etapa antes de convidar usuários reais é verificar se o código está pronto para produção. É exatamente para isso que serve o relatório de Production Hardening.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">O que o Production Hardening faz</h3>

<p class="mt-4">Ele audita seu código em relação a uma lista de verificação de prontidão para produção com nove pilares: Segurança; Configuração e Ambiente; Confiabilidade e Tratamento de Erros; Dados e Banco de Dados; Observabilidade; Desempenho e Escalabilidade; Build, Deploy e Operações; Testes e Qualidade; e Privacidade e Conformidade. Funciona em código de qualquer origem: plataformas de vibe coding como Lovable, agentes de código ou equipes tradicionais. Você recebe três entregas:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>uma Pontuação de Prontidão para Produção e nota correspondente,</li>
<li>um parecer para cada verificação, com as evidências encontradas no código,</li>
<li>pedidos de correção que podem ser passados ao agente desenvolvedor da Think4Ever ou ao seu próprio agente de código.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Relatório do Production Hardening: pontuação de prontidão, tecnologia detectada e primeiras verificações do pilar de Segurança" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Leia mais sobre o relatório, seus pilares e verificações na <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">documentação do Production Hardening</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Inicie uma revisão</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Na tela inicial da Think4Ever, escolha <strong>Production Hardening</strong>.</li>
<li>Importe o mesmo código que trouxe anteriormente: cole a URL pública do GitHub (você pode escolher o branch) ou envie um ZIP. Use o repositório que o Lovable criou na Etapa 1. Se ele for privado, baixe-o pelo GitHub em ZIP (<strong>Code → Download ZIP</strong>) e faça o upload. Repositórios privados precisam ser importados como ZIP.</li>
<li>A Think4Ever detecta a stack tecnológica (por exemplo, app React mais Supabase em um app do Caminho B) e analisa o código para mapear fluxos de negócio, perfis e permissões e objetos de dados. A revisão começa assim que esse mapa fica pronto.</li>
<li>Um agente revisor por pilar percorre suas verificações, e você acompanha o progresso pilar por pilar. Você pode fechar a janela; a revisão continua rodando.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">O que os revisores analisam</h3>

<p class="mt-4">Cada revisor recebe o resumo conceitual, o perfil tecnológico, a árvore de arquivos do espaço de trabalho e arquivos-chave como manifestos de dependências, Dockerfile, configuração de CI, README e pontos de entrada. Ele pode solicitar mais arquivos em até três rodadas de oito. Valores em arquivos <code>.env</code> são substituídos apenas pelos nomes das variáveis, arquivos com mais de 400 KB nunca são lidos e o repositório completo nunca é enviado ao modelo.</p>

<p class="mt-4">A revisão opera apenas sobre a cópia do código no seu espaço de trabalho Think4Ever. Ela nunca se conecta ao seu computador nem ao repositório original. O resumo da execução e cada parecer, com evidências e recomendações, ficam salvos no seu projeto.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Suas chaves ficam fora da revisão.</strong> Chaves informadas para suas funções de servidor foram diretamente para o seu projeto Supabase e não são armazenadas pela Think4Ever, e quaisquer valores em arquivos <code>.env</code> são reduzidos aos seus nomes antes de qualquer envio ao modelo.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Leia o relatório</h3>

<p class="mt-4">Cada verificação termina em um de quatro status:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Status</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>O que significa</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed (Aprovado)</strong></td>
<td class="py-3 px-4 text-gray-800">O revisor encontrou evidências de que o requisito foi cumprido.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning (Aviso)</strong></td>
<td class="py-3 px-4 text-gray-800">Cumprido parcialmente. Traz uma severidade indicando a urgência da correção.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed (Reprovado)</strong></td>
<td class="py-3 px-4 text-gray-800">Não cumprido. Traz uma severidade (padrão da verificação, ajustável pelo revisor conforme o caso).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable (Não aplicável)</strong></td>
<td class="py-3 px-4 text-gray-800">A verificação não se aplica à stack detectada e é ignorada antes da execução. Uma verificação encerrada sem parecer é registrada como erro e também listada aqui.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Cada resultado explica o raciocínio e cita exatamente os arquivos e intervalos de linhas usados como base, para que você abra o código e confira o problema diretamente. Use os filtros acima da lista para exibir apenas itens reprovados, avisos, aprovados ou não aplicáveis. Comece por <strong>Failed</strong>.</p>

<p class="mt-4">O cabeçalho do relatório resume a execução: pontuação e nota, contagem por status, resumo em linguagem simples dos problemas mais urgentes, horário de início e duração, stack detectada, número de arquivos analisados e modelo e quantidade de chamadas utilizadas.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Como a pontuação é calculada</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Pontuação = 100 × (Aprovados + 0,5 × Avisos) ÷ (Aprovados + Avisos + Reprovados)</p>
</blockquote>

<p class="mt-4">O resultado é arredondado para um número inteiro. Verificações não aplicáveis ou sem parecer ficam de fora, para que um aplicativo menor não seja penalizado por recursos que não possui. A severidade não muda a pontuação; apenas define a ordem em que você corrige os problemas. Por exemplo, 25 aprovados, 6 avisos e 4 reprovados resultam em 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Corrija os achados</h3>

<p class="mt-4">Você pode corrigir tudo de uma vez ou um achado por vez:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> encaminha todas as verificações reprovadas mais os avisos de severidade crítica e alta, até 12 por vez.</li>
<li><strong>Fix this check</strong>, ao lado de qualquer resultado, encaminha apenas aquele achado específico.</li>
</ul>

<p class="mt-4">Nos dois casos, você escolhe em seguida quem fará a correção.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Opção 1: Agente desenvolvedor da Think4Ever</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>O agente lê os arquivos citados como evidência.</li>
<li>Antes de alterar qualquer coisa, ele exibe um plano: cada arquivo que vai criar, atualizar ou remover, o que cada alteração faz e quais verificações atende.</li>
<li>Clique em <strong>Confirm &amp; Apply</strong> para prosseguir ou em <strong>Reject</strong> para descartar o plano. Nada muda sem sua confirmação.</li>
</ol>

<p class="mt-4">Essa opção consome créditos da plataforma. O agente escreve diretamente nos arquivos do seu espaço de trabalho Think4Ever e executa os testes ou o linter existentes no projeto depois, se houver. Ele não cria pull request nem faz commit por você; faça commit e push pela janela Version Control (GitHub, GitLab ou Bitbucket). Depois clique em <strong>Update the app</strong> (ou peça ao agente para colocar a mudança no ar) para que as correções cheguem ao seu endereço online. Para um app do Caminho B, qualquer mudança de banco de dados prevista no plano é aplicada durante a atualização, e tudo o que possa apagar dados é exibido antes para sua confirmação.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Opção 2: Seu próprio agente de código (MCP)</h3>

<p class="mt-4">Copie o pedido de correção para o Claude Code, Cursor ou Codex. Ele contém os achados, as evidências, as correções recomendadas e as chamadas thinkMCP que sua ferramenta pode usar para obter os resultados completos e as regras de avaliação. Sua ferramenta edita a cópia local do código na sua própria assinatura, sem usar créditos da Think4Ever.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Importante:</strong> a revisão sempre audita a cópia do código no seu espaço de trabalho Think4Ever. Se você corrigir localmente, reimporte o código ou grave-o de volta pela API de arquivos antes de rodar a revisão novamente. Caso contrário, a próxima execução avaliará o código antigo.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Verifique e mantenha o reforço</h3>

<p class="mt-4">Não há etapa separada de verificação: a próxima revisão é a verificação. Clique em <strong>Run again</strong> após cada rodada de correções e antes de cada lançamento. Isso captura regressões, como um segredo que voltou ao código ou uma checagem de autorização removida. Execuções anteriores permanecem no histórico de revisões para comparar pontuações ao longo do tempo, e <strong>PDF</strong> exporta qualquer relatório para compartilhar com a equipe ou um cliente.</p>

<p class="mt-4">O Production Hardening lê o código, mas não compila, executa ou testa o app. Duas etapas o complementam:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>O agente de testes (veja Teste o app) exercita a aplicação no ar depois que as correções são publicadas.</li>
<li>Um teste de invasão antes de um grande lançamento, pois um pentest testa a aplicação em execução, algo que uma análise estática não faz.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">O que esperar em cada caminho</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>Caminho</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Em que o relatório costuma focar</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Caminho A</strong>: sem banco de dados</td>
<td class="py-3 px-4 text-gray-800">Verificações que exigem banco de dados ou servidor, como Row Level Security, são marcadas como Não aplicável e ficam fora da pontuação. O foco recai sobre configuração, build e deploy, desempenho e segurança de frontend.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Caminho B</strong>: Supabase, funções e IA</td>
<td class="py-3 px-4 text-gray-800">A lista completa entra em cena. Como o app acessa o Supabase pelo navegador, aplicam-se as verificações sobre bancos expostos ao cliente, como Row Level Security. Leia primeiro os achados de Segurança e Dados e Banco de Dados e observe com atenção como o login protege cada tabela e função de servidor.</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Dica:</strong> após corrigir achados ligados ao login, confirme se você também realizou a etapa manual em <strong>Left for you to do</strong>: configurar os dois endereços no Supabase em <strong>Authentication → URL Configuration</strong>. A revisão lê o seu código, não as configurações do painel do Supabase.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bom saber</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Não substitui a varredura de segurança da própria plataforma. Continue usando-a; o Production Hardening acrescenta os outros oito pilares e funciona em códigos de qualquer origem.</li>
<li>O relatório não é uma certificação SOC 2. Trata-se de evidência do que foi verificado e encontrado. SOC 2 é uma atestação de um auditor independente. As verificações SEC-03, SEC-09, PRIV-01 e PRIV-02 cobrem controles examinados em auditorias SOC 2, LGPD e GDPR.</li>
<li>Automatize o processo. Inicie uma execução com <code>POST /v1/projects/{id}/hardening/run</code> usando um token de acesso com o escopo <code>agents:submit</code> (ler uma revisão requer <code>projects:read</code>). Tokens podem ser restritos a projetos específicos. <code>get_hardening_checklist</code> com <code>include_instructions</code> retorna a lista de verificação e as regras de avaliação via API ou MCP.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Dicas e perguntas frequentes</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Qual caminho é o meu?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Você não precisa decidir antes. Após a importação, a janela Publish App informa o que detectou. Se mencionar Supabase ou listar funções de servidor, siga o Caminho B; caso contrário, o Caminho A.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Os dados do meu app no Lovable também migram?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Não. Tabelas, regras e login são recriados no seu próprio projeto Supabase, mas as linhas e contas de usuário do banco do Lovable permanecem lá. O novo banco começa vazio, e as pessoas se cadastram novamente no aplicativo migrado.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Por que preciso de uma chave Anthropic?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Somente se as funções do seu app usarem a IA do Lovable. Essa IA responde apenas dentro do Lovable. Com a sua própria chave Anthropic, as mesmas chamadas são respondidas pelo Claude e suas funções não precisam ser reescritas.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>A Think4Ever armazena minhas chaves?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Não. Qualquer chave informada para suas funções vai diretamente para o seu projeto Supabase. A Think4Ever não a armazena.</p>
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
<p>Coloque a alteração e o pedido para publicá-la na mesma mensagem, e o agente faz as duas coisas. Publique antes de pedir um teste: o agente de testes sempre atua sobre o app que está online.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Posso importar um repositório privado?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Sim. Escolha <strong>Connect a repository</strong> ou baixe o repositório como ZIP e escolha <strong>Upload a ZIP</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Qual endereço meu app recebe?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Um nome à sua escolha em thinkapp.ai com HTTPS, por exemplo <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>. Você também pode conectar seu próprio domínio em <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>A Think4Ever é afiliada ao Lovable?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Não. Escrevemos este guia para ajudar quem cria no Lovable a trazer seus aplicativos para a Think4Ever e continuar evoluindo-os por aqui.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Quanto custa?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Não há taxa de plataforma. O plano Think Free custa $0 e inclui 500 créditos e um projeto usando sua própria chave de IA. Se migrar mais de um app, os pacotes de créditos Think New começam em $25 por 500 créditos, com projetos ilimitados, e você paga apenas pelo que usar.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Posso continuar construindo com Claude Code ou Cursor?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Sim. Conecte-os ao seu projeto pelo Think MCP Server. Ferramentas externas rodam na sua própria assinatura e não consomem créditos da Think4Ever.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Pronto para mover seu app?</strong> Comece grátis em <a href="/pt/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, escolha <strong>Analyze existing code</strong> e traga seu projeto do Lovable.</p>
</section>
