---
title: 'Como mover seu app do Rocket.new para a Think4Ever'
seoTitle: 'Rocket.new vai fechar: Migre seu app para a Think4Ever'
date: '2026-12-03'
description: 'O Rocket.new fecha em 31 de dez de 2026. Exporte seu código, publique na Think4Ever com HTTPS, mantenha seus dados Supabase e teste por aqui.'
author: 'Sunil'
category: 'Migração'
readTime: '10 min de leitura'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Visão geral</h2>

<p class="mt-4">O Rocket.new encerrará suas atividades em 31 de dezembro de 2026. O Rocket pediu aos usuários que baixem seu código e seus dados antes dessa data e não vende mais planos novos (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>). Não conte com seu app continuar no ar no Rocket depois de 31 de dezembro. Se você construiu um app no Rocket, ele precisa de uma nova casa antes disso.</p>

<p class="mt-4">A Think4Ever recebe o código que você já possui e o coloca de volta no ar, geralmente em um a dois minutos. Nada é recriado do zero: <strong>você traz seu código, clica em Publish e seu app passa a rodar em seu novo endereço com HTTPS</strong>. Se o app guarda dados no Supabase, eles permanecem no seu próprio projeto Supabase e continuam funcionando com os mesmos dados.</p>

<p class="mt-4">Com o aplicativo no ar, você continua evoluindo o projeto pedindo em linguagem natural. O agente desenvolvedor altera o código e atualiza o aplicativo online, o agente de testes o verifica como um visitante faria, e a Think4Ever pode transformar seu código em um <strong>Blueprint Vivo</strong>: um mapa de cada tela, fluxo de negócio, regra e objeto de dados do seu app.</p>

<p class="mt-4">Este guia cobre três caminhos. Escolha o que se encaixa no seu app:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Caminho 1: Seu app do Rocket não tem banco de dados.</strong> Um site, uma vitrine ou uma landing page. Você traz o código e clica em Publish. Não há conta para conectar nem nada para preencher.</li>
<li><strong>Caminho 2: Seu app do Rocket usa um banco de dados Supabase.</strong> Você traz o código, conecta sua conta Supabase com um clique e clica em Publish. Seus dados não saem de lugar.</li>
<li><strong>Caminho 3: Você não tem código para trazer ou prefere começar do zero.</strong> Descreva o app com suas próprias palavras. A Think4Ever o projeta, constrói em Next.js e Supabase e o coloca no ar.</li>
</ul>

<p class="mt-4">Todos os três caminhos terminam no mesmo lugar: um app no ar que você altera, testa, pausa e inicia a partir de uma única janela. Essa parte é explicada uma vez, após os três caminhos.</p>

<p class="mt-4"><strong>Não espere pela última semana.</strong> Exporte seu código do Rocket agora, mesmo que vá movê-lo depois. A Think4Ever não é afiliada ao Rocket; escrevemos este guia para ajudar criadores do Rocket a manterem seus aplicativos funcionando.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Antes de começar: retire seu código do Rocket</h2>

<p class="mt-4">A Think4Ever importa o código do seu app em uma de duas formas:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Um arquivo ZIP</strong> baixado do seu projeto no Rocket.</li>
<li><strong>Um repositório GitHub</strong>, caso você tenha ativado o GitHub sync no Rocket. Repositórios públicos ou privados funcionam igualmente.</li>
</ul>

<p class="mt-4">Use uma das duas antes de 31 de dezembro. Se puder, use o GitHub sync: um ZIP do Rocket pode omitir parte da configuração do banco, e o arquivo enviado precisa estar em formato .zip. Se algo estiver faltando, a Think4Ever avisa o que é e, quando possível corrigir, sugere como. No Rocket, o download de código e o GitHub sync são recursos de planos pagos. Se você estava no plano gratuito do Rocket e não consegue exportar, siga o <strong>Caminho 3</strong> e descreva o seu app.</p>

<p class="mt-4">Se o seu app usa Supabase, você não exporta nada do banco de dados. Banco, usuários e arquivos já estão no seu próprio projeto Supabase, e o app volta a se conectar a ele a partir da Think4Ever.</p>

<p class="mt-4">Em seguida, cadastre-se na Think4Ever em <a href="/pt/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. O plano gratuito, Think Free, não cobra taxa de plataforma e inclui 500 créditos. Cada projeto que você mantém usa 90 créditos por mês. O Think Free inclui um projeto sem custo.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Caminho 1: Um app do Rocket sem banco de dados</h2>

<p class="mt-4">Para um app que não armazena dados no servidor: um site, uma vitrine, uma landing page. Este exemplo migra o site de uma confeitaria. Da importação até ficar no ar leva poucos minutos, sem nenhuma conta para conectar.</p>

<p class="mt-4"><strong>O que a Think4Ever faz sozinha:</strong> reconhece a exportação do Rocket, sugere um endereço e confirma se está livre, compila o aplicativo, atribui um endereço com HTTPS e o coloca no ar.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Etapa 1: Traga o código</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Escolha Analyze existing code.</strong> Clique em <strong>Create New Project</strong>. Na primeira tela, escolha <strong>Analyze existing code</strong>.</li>
<li><strong>Escolha a origem do código:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> ou <strong>Connect a repository</strong> para repositórios privados.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="Escolha a origem do código" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Cole o endereço do repositório ou escolha o ZIP e clique em Import.</strong> A importação leva alguns segundos.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="Importar repositório ou ZIP" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Etapa 2: Publique</h3>

<p class="mt-4">Quando o código entra, a janela <strong>Publish App</strong> abre sozinha. Ela já sabe o que detectou: um app Next.js, vindo do Rocket. Um nome para o endereço já vem preenchido; altere se quiser. A linha abaixo do campo informa na hora se o endereço está livre.</p>

<p class="mt-4"><strong>Other settings</strong> serve para chaves de serviços que seu app possa utilizar, como analytics. Deixe em branco se não usar. Clique em <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="Janela Publish App com um nome para o endereço" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">A janela mostra cada etapa. Leva de um a dois minutos. Você pode fechar a janela; a publicação continua.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="Progresso da publicação passo a passo" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Etapa 3: Seu app está no ar</h3>

<p class="mt-4">A janela exibe o endereço. <strong>Open</strong> abre o app e <strong>Copy</strong> copia o endereço.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="O app está no ar" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="Site da confeitaria no novo endereço" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">O site da confeitaria, migrado do Rocket, no seu novo endereço.</figcaption>
</figure>

<p class="mt-4">Seu app foi migrado. Para alterá-lo, testá-lo ou pausar e reiniciar, siga para <strong>Após a migração</strong> abaixo. Se o app precisar salvar dados mais tarde — como um formulário de contato —, peça ao agente desenvolvedor: ele oferecerá o Supabase, e a partir daí o app funcionará como no Caminho 2.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Caminho 2: Um app do Rocket com banco de dados Supabase</h2>

<p class="mt-4">Para um app criado no Rocket que guarda dados no Supabase. Ele continua operando com os mesmos dados em um novo endereço. Este exemplo migra um gerenciador de tarefas.</p>

<p class="mt-4"><strong>Seus dados não mudam de lugar.</strong> Seu banco, seus usuários e seus arquivos permanecem no seu próprio projeto Supabase. Nada nele é alterado pela migração.</p>

<p class="mt-4"><strong>O que a Think4Ever faz sozinha:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Reconhece a exportação do Rocket e o que o app precisa.</li>
<li>Preenche endereço e chave do seu projeto Supabase. Não há nada para copiar nem SQL para executar.</li>
<li>Mantém intactas as tabelas e os dados que já existem lá.</li>
<li>Compila o aplicativo, atribui um endereço com HTTPS e o coloca no ar.</li>
<li>Depois, quando uma mudança exigir uma nova tabela ou coluna, adiciona tudo no seu projeto Supabase durante a atualização.</li>
</ul>

<p class="mt-4"><strong>O que você precisa:</strong> o código do app (ZIP do Rocket ou repositório GitHub) e a conta Supabase que o app já utiliza. Você faz login no Supabase uma única vez.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Etapa 1: Traga o código</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Clique em <strong>Create New Project</strong>. Na primeira tela, escolha <strong>Analyze existing code</strong>.</li>
<li>Escolha a origem do código: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> ou <strong>Connect a repository</strong> para repositórios privados.</li>
<li>Selecione o arquivo e clique em <strong>Import</strong>. A importação leva alguns segundos.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="Importar o código do app" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Etapa 2: Conecte o Supabase e publique</h3>

<p class="mt-4">Quando o código entra, a janela <strong>Publish App</strong> abre sozinha. A primeira linha diz o que detectou: um app Next.js, vindo do Rocket, com Supabase.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Escolha o endereço.</strong> Um nome já vem preenchido; altere se quiser. A linha abaixo do campo informa na hora se o endereço está livre.</li>
<li><strong>Clique em Connect Supabase.</strong> Uma janela do Supabase será aberta. Entre se for solicitado, escolha sua organização e clique em <strong>Authorize</strong>. A janela fecha sozinha.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Conectar Supabase na janela Publish App" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Escolha a organização onde está o projeto do seu app. O Supabase libera acesso para uma organização por vez. Se você escolheu outra, a janela avisa e oferece <strong>Connect again</strong>.</p>

<p class="mt-4">Agora a janela mostra seu projeto Supabase. Endereço e chave são preenchidos para você, e as tabelas do app são identificadas automaticamente. Se a organização tiver vários projetos Supabase, escolha o que este app usa.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Projeto Supabase conectado, tabelas detectadas" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong> reúne chaves de outros serviços que seu app possa usar. Deixe vazio se não utilizar.</li>
<li><strong>Clique em Publish.</strong> A janela exibe cada etapa. Leva de um a dois minutos. Você pode fechar a janela; a publicação continua.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Publicando o app com Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Etapa 3: Seu app está no ar</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="O gerenciador de tarefas está no ar" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="Gerenciador de tarefas no novo endereço" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">O gerenciador de tarefas em seu novo endereço, com todos os dados que já possuía.</figcaption>
</figure>

<p class="mt-4">Você conecta o Supabase uma única vez. O próximo app que você trouxer só perguntará qual projeto Supabase ele usa.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Caminho 3: Comece do zero a partir de uma descrição</h2>

<p class="mt-4">Para criadores do Rocket que não têm código para exportar ou preferem reconstruir o app de forma limpa. Você descreve o app; a Think4Ever projeta, programa em Next.js e Supabase, configura o banco de dados e coloca no ar. Este exemplo é uma página de inscrição para um dia de workshops da empresa.</p>

<p class="mt-4"><strong>O que você precisa:</strong> uma conta Supabase com um projeto criado. Um plano gratuito basta. Você faz login uma única vez; não há nada para copiar dele nem SQL para rodar.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Etapa 1: Descreva o app</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Clique em <strong>Create New Project</strong>. Na primeira tela escolha <strong>Design from intent</strong>.</li>
<li>Escreva o que o aplicativo deve fazer com suas próprias palavras. Se estiver reconstruindo seu app do Rocket, descreva páginas, ações dos visitantes e dados salvos.</li>
<li>Em <strong>Where the app will run</strong>, escolha <strong>Next.js + Supabase</strong> e clique em <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="Descreva o app e escolha onde será executado" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">A descrição usada neste exemplo:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Um app de inscrições para o dia de workshops da empresa. O visitante abre a página, vê o evento (nome, data e local) e se inscreve em um formulário: nome, e-mail, qual sessão vai participar (manhã, tarde ou ambas) e uma breve observação. Abaixo do formulário, todos veem a lista de inscritos, com os mais recentes primeiro. Uma segunda página, Summary, mostra quantas pessoas participam de cada sessão e o total de inscritos. Ninguém faz login.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Etapa 2: Responda a algumas perguntas</h3>

<p class="mt-4">A assistente lê a descrição e pergunta sobre os pontos em aberto. Escolha uma resposta, adicione a sua própria ou marque <strong>Let AI decide</strong>. Clique em <strong>Submit Answers</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="Perguntas da assistente" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Em seguida ela mostra os requisitos que servirão de base. Desmarque o que não quiser e clique em <strong>Approve &amp; Build</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Etapa 3: O blueprint e os designs de tela</h3>

<p class="mt-4">A Think4Ever constrói o blueprint do aplicativo: telas, fluxos de negócio, dados, papéis e regras. Você acompanha a geração; neste exemplo levou menos de três minutos. Cada tela é um cartão com textos, campos e botões.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="O blueprint do app" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Abra a aba <strong>UI Designs</strong> e clique em <strong>Build UI screens</strong>.</li>
<li>Escolha um tema e clique em <strong>Create Design</strong>. As telas aparecem na aba conforme ficam prontas.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="Designs de tela na aba UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong> abre todas juntas como um aplicativo clicável em desktop, tablet ou celular.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Etapa 4: Construa o aplicativo</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Clique no botão <strong>Dev Mode</strong>.</li>
<li>Na janela <strong>What's next?</strong> clique em <strong>Develop the app</strong> e selecione <strong>Think4Ever Agents</strong>. Você também pode entregar o design ao Claude Code, Cursor ou Codex por meio do Servidor Think MCP.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="Escolha como construir o app" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Clique em <strong>Draft plan</strong>. Revise o plano e clique em <strong>Confirm and run</strong>.</li>
</ol>

<p class="mt-4">Os agentes escrevem todo o aplicativo a partir do blueprint e dos designs, passo a passo. Neste exemplo levou oito minutos.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Etapa 5: Publique</h3>

<p class="mt-4">Quando a construção termina, a janela <strong>Publish App</strong> abre sozinha. Ela precisa de duas informações: o endereço do app e seu projeto Supabase. Clique em <strong>Connect Supabase</strong>, faça login, escolha sua organização e clique em <strong>Authorize</strong>, como no Caminho 2.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Janela Publish App com Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Clique em <strong>Publish</strong>. A Think4Ever cria as tabelas do app no seu projeto Supabase, compila o aplicativo e o coloca no ar. Leva de um a dois minutos.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="App de inscrição para workshop no seu endereço" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">O app de inscrição para workshops em seu endereço. O que os visitantes enviam no formulário é salvo no seu projeto Supabase.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Após a migração: altere, teste e execute seu app</h2>

<p class="mt-4">Daqui em diante, todo app funciona do mesmo modo, qualquer que tenha sido o caminho de entrada.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Altere o app</h3>

<p class="mt-4">Clique no botão <strong>Dev Mode</strong>. Os arquivos do app ficam à direita, o chat com o agente desenvolvedor fica à esquerda e o topo da página exibe o endereço em que o app está no ar.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="Dev Mode com o chat do agente desenvolvedor" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Peça uma mudança com suas próprias palavras. Informe a alteração e que deseja publicá-la na mesma mensagem:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Adicione uma data de vencimento opcional às tarefas: um campo de data com o rótulo "Due date" no formulário de nova tarefa, salvo junto com a tarefa e exibido ao lado dela na lista. Depois atualize o aplicativo no ar.</p>
</blockquote>

<p class="mt-4">O agente mostra primeiro o que pretende fazer. <strong>Nada muda até você clicar em Confirm &amp; Apply.</strong> Em seguida ele altera o código e atualiza o aplicativo no ar. Uma pequena alteração costuma ficar online em cerca de dois minutos.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="O agente desenvolvedor exibe a alteração antes de aplicar" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Quando uma mudança exige uma nova coluna no banco de dados, a Think4Ever a adiciona no seu projeto Supabase durante a atualização. Você não executa nada manualmente. As tabelas e dados já existentes nunca são afetados por uma atualização, e qualquer alteração que remova dados é mostrada antes e só executa após sua confirmação.</p>

<p class="mt-4">Se você pedir uma mudança sem solicitar publicação imediata, o agente altera apenas o código. Coloque no ar depois com <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Teste o app</h3>

<p class="mt-4">Peça no mesmo chat:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Teste o app no ar: adicione uma tarefa com data de vencimento, confira se ela aparece na lista com a data e confirme no banco de dados se foi salva.</p>
</blockquote>

<p class="mt-4">O agente de testes abre seu aplicativo publicado em um navegador próprio, usa como uma pessoa faria, consulta o banco de dados e relata o que funciona e o que falha. Qualquer problema encontrado é salvo como pendência para você repassar ao agente desenvolvedor.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="Relatório do agente de testes" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">O testador atua sobre o aplicativo que está online, então publique uma alteração antes de pedir o teste dela. Ele abre apenas o seu app e pode ler o banco, mas não alterá-lo.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Iniciar, parar e atualizar</h3>

<p class="mt-4">Tudo fica reunido em uma única janela, <strong>Publish App</strong>. No Dev Mode ela está no menu <strong>Run</strong>; no Design Mode fica em <strong>MCP &amp; Tools</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Publish App no menu Run" class="w-full h-auto" />
</div>
</figure>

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
<td class="py-3 px-4 text-gray-800">Clique em <strong>Publish</strong>. O endereço é o mesmo e o Supabase continua conectado; não há nada para preencher de novo</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Interromper uma publicação em andamento</td>
<td class="py-3 px-4 text-gray-800">Clique em <strong>Stop</strong> na tela de progresso</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Verificar se o app está no ar</td>
<td class="py-3 px-4 text-gray-800">Veja no topo do Dev Mode ou pergunte ao agente: "is my app online?"</td>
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
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong> e depois <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> pede confirmação antes. O endereço para de responder em cerca de meio minuto. Seu projeto, seu código e seus dados no Supabase permanecem intocados. Para iniciar novamente, clique em <strong>Publish</strong>; endereço e projeto Supabase ficam salvos.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Confirmação de Take offline" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Entenda seu aplicativo</h3>

<p class="mt-4">A Think4Ever consegue ler o código que você trouxe e construir o <strong>Blueprint Vivo</strong> do aplicativo: telas, fluxos de negócio, dados, papéis e regras. Abra o projeto e clique em <strong>Analyze my codebase</strong>. A partir do blueprint você também gera os designs de cada tela: abra <strong>UI Designs</strong> e clique em <strong>Build UI screens</strong>. Veja <a href="/pt/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Como fazer: Transformar código existente em um Blueprint Vivo</a> para o passo a passo completo.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Dicas e perguntas frequentes</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Exporte agora.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>O Rocket pediu aos usuários que baixem seu código e seus dados antes de 31 de dezembro. Retire seu código agora, mesmo que faça a migração depois.</p>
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
<p>Coloque a alteração e o pedido de publicação em uma única mensagem, e o agente faz as duas coisas.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Publique antes de testar.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>O agente de testes trabalha sempre sobre o aplicativo que está online.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>A Think4Ever é afiliada ao Rocket?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Não. O Rocket anunciou que fechará em 31 de dezembro de 2026, e escrevemos este guia para ajudar seus criadores a migrar seus aplicativos.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Meus dados mudam de lugar?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Não. Se o app usa Supabase, banco de dados, usuários e arquivos permanecem no seu próprio projeto Supabase. A Think4Ever conecta o app a ele mantendo tabelas e dados como estão.</p>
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
<p>Sim. Escolha <strong>Connect a repository</strong> ou envie o ZIP baixado do Rocket.</p>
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
<p>Um nome à sua escolha em thinkapp.ai com HTTPS, por exemplo <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>. Você também pode conectar seu próprio domínio em <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>E se meu app do Rocket não tinha banco e eu quiser adicionar um depois?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Peça ao agente desenvolvedor o que você precisa — por exemplo, um formulário de contato que grave as mensagens. Ele oferecerá o Supabase, e a partir daí o app passará a funcionar como no Caminho 2.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Eu estava no plano gratuito do Rocket e não consigo exportar o código. Ainda posso migrar?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Sim. Siga o Caminho 3: descreva o que seu app faz, e a Think4Ever projeta e constrói novamente em Next.js e Supabase.</p>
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
<p>Não há taxa de plataforma. O Think Free custa $0 e inclui 500 créditos e um projeto com sua própria chave de IA. Se migrar mais de um app, pacotes de créditos Think New começam em $25 por 500 créditos, com até 10 projetos, pagando apenas pelo que usar. Cada projeto que você mantém usa 90 créditos por mês.</p>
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
<p>Sim. Conecte-os ao seu projeto pelo Servidor Think MCP. Ferramentas externas rodam na sua própria assinatura e não consomem créditos da Think4Ever.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Pronto para mover seu app?</strong> Comece grátis em <a href="/pt/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, escolha <strong>Analyze existing code</strong> e traga seu app do Rocket antes de 31 de dezembro.</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Perguntas frequentes</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Quando o Rocket.new fecha e o que ainda posso fazer?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>O Rocket.new fecha em 31 de dezembro de 2026. O Rocket pediu aos usuários que baixem seu código e seus dados antes dessa data e não vende mais planos novos. Até 31 de dezembro você ainda pode exportar seu código, mas não conte com seu app continuar no ar no Rocket depois dessa data.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Como retiro meu código do Rocket.new?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Baixe um ZIP do seu projeto no Rocket ou use o GitHub sync e importe o repositório, público ou privado. O GitHub sync é a escolha mais segura, pois um ZIP do Rocket pode deixar de fora parte da configuração do banco. No Rocket, download de código e GitHub sync pertencem a planos pagos; no plano gratuito, descreva seu app (Caminho 3).</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Perco meus dados do Supabase ao migrar?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Não. Banco, usuários e arquivos já estão no seu próprio projeto Supabase. O app se reconecta a ele a partir da Think4Ever, então seus dados não mudam de lugar e continuam funcionando normalmente.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Quanto tempo leva a migração e meu app é reconstruído do zero?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Geralmente de um a dois minutos. Nada é regenerado do zero: você traz seu código, clica em Publish e seu app passa a rodar no novo endereço com HTTPS.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Compare o Think4Ever com outros criadores de apps com IA</a></p>
</section>
