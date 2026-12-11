---
unlisted: true
title: 'Como mover seu app do Emergent e gerar relatório de Production Hardening'
seoTitle: "Migre do Emergent para a Think4Ever: Production Hardening"
date: '2026-12-09'
description: "Traga seu app criado com Emergent para a Think4Ever. Conecte seu banco MongoDB, publique com HTTPS e rode o Production Hardening antes do lançamento."
author: 'Sunil'
category: 'Migração'
readTime: '11 min de leitura'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Visão geral</h2>

<p class="mt-4">Agora você pode trazer um aplicativo criado com o Emergent para a Think4Ever. Trata-se de uma aplicação web com servidor próprio e banco de dados MongoDB. <strong>Você traz o código, informa o endereço de um banco de dados próprio e clica em Publish.</strong> Cerca de um minuto depois, o app está no ar no seu próprio endereço, com páginas e servidor juntos, e a partir daí você passa a editá-lo por aqui.</p>

<p class="mt-4">Este guia acompanha um exemplo único: um quadro de tarefas para uma equipe.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>O que você precisa:</strong> o código do seu app em um repositório GitHub (onde o Emergent o salva) e um banco de dados MongoDB próprio. Uma instância gratuita no MongoDB Atlas já basta.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">O que a Think4Ever faz sozinha</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Reconhece que o app foi feito no Emergent, identificando a parte web e a parte de servidor.</li>
<li>Descobre quais pacotes o servidor realmente utiliza e instala exatamente esses.</li>
<li>Executa o servidor no mesmo endereço das páginas, da mesma forma que rodava no Emergent.</li>
<li>Define o nome do banco de dados e gera a chave com a qual o app assina o login.</li>
<li>Testa o endereço do seu banco de dados antes de construir qualquer coisa.</li>
<li>Compila o aplicativo, atribui um endereço com HTTPS e o coloca no ar.</li>
<li>Consulta o aplicativo publicado para confirmar se o servidor iniciou e se o banco responde, informando você em seguida.</li>
</ul>

<p class="mt-4">Cadastre-se na Think4Ever em <a href="/pt/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> antes de começar.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">O que migra e o que fica</h2>

<p class="mt-4">Algumas partes do aplicativo migram junto com o código. Outras permanecem no Emergent, e você as substitui por soluções próprias.</p>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Código do app, parte web e servidor</td>
<td class="py-3 px-4 text-gray-800">No seu projeto Think4Ever. Você altera tudo por aqui a partir de agora.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Banco de dados</td>
<td class="py-3 px-4 text-gray-800">Um banco MongoDB próprio. O aplicativo cria sozinho o que precisa ali dentro.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Registros e arquivos enviados que estão no Emergent</td>
<td class="py-3 px-4 text-gray-800">Permanecem lá: o Emergent não permite acessar seu banco por fora. O novo banco começa vazio.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Chave de IA do Emergent</td>
<td class="py-3 px-4 text-gray-800">Funciona apenas dentro do Emergent. Você informa uma chave própria do serviço de IA que seu app usa; a janela indica qual é.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Login pela página própria do Emergent</td>
<td class="py-3 px-4 text-gray-800">Essa página pertence ao Emergent e não migra. Peça ao agente aqui para adicionar um login próprio.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 1: Retire o código do Emergent</h2>

<p class="mt-4">O Emergent entrega todo o projeto pelo GitHub. Você faz isso apenas uma vez.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>No Emergent, abra seu projeto. Clique no botão <strong>+</strong> no canto inferior esquerdo da caixa de mensagens e escolha <strong>Save to GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="Menu + no Emergent com Save to GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Autorize o Emergent a acessar sua conta GitHub, escolha ou crie um repositório e clique em <strong>Save</strong>.</li>
</ol>

<p class="mt-4">Agora o repositório está na sua conta do GitHub. Você precisará do endereço dele na etapa 3. Se preferir um arquivo, abra o repositório no GitHub e escolha <strong>Code</strong> e depois <strong>Download ZIP</strong>.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong> faz parte dos planos pagos do Emergent. No plano gratuito, o Emergent exibe os arquivos, mas não permite exportá-los.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 2: Crie um banco de dados</h2>

<p class="mt-4">Dentro do Emergent, o banco de dados do seu app fica armazenado no próprio Emergent. Aqui o aplicativo usa um banco MongoDB que é seu. Se você já tiver um, copie a string de conexão e vá para a etapa 3. Caso contrário, criar um gratuito leva poucos minutos:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Em <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a> crie uma conta e um cluster, escolhendo <strong>Free</strong>. O MongoDB Atlas cria um usuário de banco para você e mostra a senha uma única vez: guarde-a.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Abra <strong>Network Access</strong>, clique em <strong>Add IP Address</strong>, informe <code>0.0.0.0/0</code> e clique em <strong>Confirm</strong>. Seu app roda em um servidor sem endereço IP fixo, então o banco precisa aceitar conexões de qualquer origem; usuário e senha são o que o protege.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="Adicionar entrada na lista de acesso IP no MongoDB Atlas com 0.0.0.0/0" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Abra seu cluster, clique em <strong>Connect</strong>, escolha <strong>Drivers</strong> e copie a string de conexão. Substitua <code>&lt;db_password&gt;</code> pela senha do usuário do banco de dados.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Conectando ao cluster com a string de conexão de Drivers" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 3: Traga o código para a Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Na Think4Ever, clique em <strong>Create New Project</strong>. Na primeira tela, escolha <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Escolha Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Escolha a origem do código: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> para repositórios privados ou <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="Escolha a origem do código" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Cole o endereço do repositório ou selecione o ZIP e clique em <strong>Import</strong>. A importação leva alguns segundos.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="Enviar seu projeto como ZIP" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 4: Publique</h2>

<p class="mt-4">Quando o código entra, a janela <strong>Publish App</strong> abre sozinha. A primeira linha diz o que foi detectado: um app React com servidor em Python, feito no Emergent, com MongoDB. Abaixo, a janela informa o que não migra junto. Ela pede apenas uma informação.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="Janela Publish App antes de inserir a string de conexão" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Escolha o endereço. Um nome já vem preenchido; altere se quiser. A linha abaixo do campo informa na hora se o endereço está livre.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Cole a string de conexão da etapa 2 em <strong>MongoDB connection string</strong>. Ela vai diretamente para onde o app roda; a Think4Ever não a armazena.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Clique em <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="Janela Publish App com a string de conexão preenchida" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">A string de conexão é verificada antes de qualquer construção. Se o placeholder da senha ainda estiver lá, ou se for o endereço interno que o Emergent usava dentro da própria máquina, a janela avisa na hora e nada é publicado.</p>

<p class="mt-4">A janela mostra cada etapa. Leva cerca de um minuto. Você pode fechar a janela; a publicação continua.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="Progresso da publicação: preparando, lendo, enviando, compilando, no ar" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 5: Seu app está no ar</h2>

<p class="mt-4">A janela exibe o endereço. Abaixo dele, a Think4Ever mostra o que verificou ao consultar o aplicativo publicado: o servidor responde e o banco de dados também.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="O app está no ar e seu servidor e banco respondem" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Se o banco de dados não responder, o mesmo painel diz o motivo e o que ajustar — na maioria das vezes, a regra de <strong>Network Access</strong> da etapa 2 ou a senha na string de conexão.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="Quadro de tarefas em seu novo endereço" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">O app em seu novo endereço.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 6: Altere o app</h2>

<p class="mt-4">Clique no botão <strong>Dev Mode</strong>. Os arquivos do seu app ficam à direita, o chat com o agente desenvolvedor fica à esquerda e o topo da página mostra o endereço onde o app está no ar.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Dev Mode com o chat do agente desenvolvedor e os arquivos do app" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Peça uma mudança com as suas próprias palavras, como fazia no Emergent. Descreva a alteração e informe que deseja publicá-la na mesma mensagem:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Adicione uma prioridade às tarefas: Baixa, Normal ou Alta. Permita escolhê-la ao adicionar uma tarefa (Normal por padrão), salve com a tarefa e exiba ao lado do responsável na lista. Depois atualize o aplicativo no ar.</p>
</blockquote>

<p class="mt-4">O agente mostra primeiro o que pretende fazer. <strong>Nada muda até você clicar em Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="Plano do agente com Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Depois ele altera o código e atualiza o aplicativo em produção. Essa alteração envolveu as duas partes do app: o servidor agora grava a prioridade com cada tarefa, e a interface web pergunta e exibe o valor. Neste exemplo levou cerca de dois minutos.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="O agente relata as alterações no servidor e na parte web" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="Quadro de tarefas com o novo campo de prioridade" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">O app em seu endereço, já com a alteração.</figcaption>
</figure>

<p class="mt-4">Se você pedir uma alteração sem solicitar que seja colocada no ar, o agente altera apenas o código. Coloque no ar depois com <strong>Update the app</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 7: Teste o app</h2>

<p class="mt-4">Peça no mesmo chat:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Teste o app no ar: adicione uma tarefa com o título "Ligar para o fornecedor", responsável "Anna", qualquer data de entrega e prioridade Alta. Confira se ela aparece na lista com sua prioridade, depois marque como concluída e confira se é contabilizada em Concluídas.</p>
</blockquote>

<p class="mt-4">O agente de testes abre seu aplicativo publicado em um navegador próprio, navega como um usuário real e relata o que funciona e o que não funciona. Qualquer falha encontrada é salva como pendência para você repassar ao agente desenvolvedor.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="O agente de testes percorre o app no ar e relata o resultado" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">O testador trabalha sobre o aplicativo que está online, então publique uma mudança antes de solicitar o teste dela.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 8: Iniciar, parar e atualizar</h2>

<p class="mt-4">Tudo fica em uma única janela, <strong>Publish App</strong>. No Dev Mode ela está no menu <strong>Run</strong>; no Design Mode fica em <strong>MCP &amp; Tools</strong>.</p>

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
<td class="py-3 px-4 text-gray-800">Cole a string de conexão novamente e clique em <strong>Publish</strong>. O endereço e o nome do banco são preservados, mantendo seus registros intactos</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Voltar a uma versão anterior dos arquivos</td>
<td class="py-3 px-4 text-gray-800">Clique em <strong>Versions</strong> e escolha a desejada</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ver por que uma atualização não concluiu</td>
<td class="py-3 px-4 text-gray-800">A janela exibe o motivo. <strong>Show the build log</strong> abre o log completo</td>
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
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="Confirmação Take the app offline?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Para iniciar o app novamente, cole a string de conexão e clique em <strong>Publish</strong>. A Think4Ever não guarda a string de conexão, então a solicita outra vez; o endereço permanece salvo.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Publish App depois que o app foi tirado do ar" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 9: O que funciona de forma diferente aqui</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>O servidor do seu app funciona enquanto responde a uma requisição. Uma tarefa agendada por temporizador próprio ou uma conexão contínua aberta não roda aqui; a janela avisa antes de publicar caso seu app possua algo assim.</li>
<li>Arquivos gravados pelo app no disco do servidor são temporários aqui. Envios de arquivo que precisem persistir exigem um serviço de armazenamento; o agente pode adicionar um.</li>
<li>Chaves que o servidor lê na inicialização aparecem na janela em um campo dedicado. Preencha antes de publicar: sem elas o servidor pode não iniciar, e a janela indicará o nome da chave.</li>
</ul>

<p class="mt-4">Um servidor com bibliotecas muito pesadas (aprendizado de máquina, navegador embutido) pode ser grande demais para rodar aqui. A janela avisa quando isso ocorre, informando o tamanho.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 10: Reforce seu app para produção</h2>

<p class="mt-4">Seu aplicativo está no ar e já foi testado. Antes de divulgar o endereço para usuários reais, confira se o código está pronto para eles. O Emergent entregou um aplicativo funcional rapidamente; o Production Hardening mostra o que é preciso para operá-lo com segurança e confiabilidade.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 O que o Production Hardening faz</h3>

<p class="mt-4">Ele analisa seu código em relação a uma lista de verificação de prontidão para produção com nove pilares: Segurança; Configuração e Ambiente; Confiabilidade e Tratamento de Erros; Dados e Banco de Dados; Observabilidade; Desempenho e Escalabilidade; Build, Deploy e Operações; Testes e Qualidade; e Privacidade e Conformidade. Você recebe três entregas:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>uma Pontuação de Prontidão para Produção e nota correspondente,</li>
<li>um parecer para cada verificação, com as evidências encontradas no seu código,</li>
<li>pedidos de correção que podem ser passados ao agente desenvolvedor da Think4Ever ou ao seu próprio agente de código.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Relatório do Production Hardening: pontuação de prontidão, tecnologia detectada e primeiras verificações do pilar de Segurança" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Leia mais sobre o relatório, seus pilares e verificações na <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">documentação do Production Hardening</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 Inicie uma revisão</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Na tela inicial da Think4Ever, escolha <strong>Production Hardening</strong>.</li>
<li>Importe o mesmo código que trouxe anteriormente: cole a URL pública do GitHub (você pode escolher o branch) ou envie um ZIP. Se o repositório criado pelo Emergent for privado, baixe-o em ZIP pelo GitHub (<strong>Code → Download ZIP</strong>) e faça o upload. Repositórios privados precisam ser importados via ZIP.</li>
<li>A Think4Ever detecta a stack tecnológica (para este app, frontend React com servidor Python e MongoDB) e analisa o código para mapear fluxos de negócio, perfis e permissões e objetos de dados. A revisão começa assim que esse mapa fica pronto.</li>
<li>Um agente revisor por pilar percorre suas verificações, e você acompanha o progresso pilar por pilar. Você pode fechar a janela; a revisão continua rodando.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">O que os revisores analisam</h3>

<p class="mt-4">Cada revisor recebe o resumo conceitual, o perfil tecnológico, a árvore de arquivos do espaço de trabalho e arquivos-chave como manifestos de dependências, Dockerfile, configuração de CI, README e pontos de entrada. Ele pode solicitar mais arquivos em até três rodadas de oito. Valores em arquivos <code>.env</code> são substituídos apenas pelos nomes das variáveis, arquivos com mais de 400 KB nunca são lidos e o repositório completo nunca é enviado ao modelo.</p>

<p class="mt-4">A revisão opera apenas sobre a cópia do código no seu espaço de trabalho Think4Ever. Ela nunca se conecta ao seu computador nem ao repositório original. O resumo da execução e cada parecer, com evidências e recomendações, ficam salvos no seu projeto.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Seus segredos ficam fora da revisão.</strong> Sua string de conexão do MongoDB nunca é armazenada pela Think4Ever, e quaisquer chaves em arquivos <code>.env</code> são reduzidas aos seus nomes antes de qualquer envio ao modelo.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 Leia o relatório</h3>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 Corrija os achados</h3>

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

<p class="mt-4">Essa opção consome créditos da plataforma. O agente escreve diretamente nos arquivos do seu espaço de trabalho Think4Ever e executa os testes ou o linter existentes no projeto depois, se houver. Ele não cria pull request nem faz commit por você; faça commit e push pela janela Version Control (GitHub, GitLab ou Bitbucket). Depois clique em <strong>Update the app</strong> na janela <strong>Publish App</strong> (ou peça ao agente para colocar a mudança no ar) para que as correções cheguem ao seu endereço online.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Opção 2: Seu próprio agente de código (MCP)</h3>

<p class="mt-4">Copie o pedido de correção para o Claude Code, Cursor ou Codex. Ele contém os achados, as evidências, as correções recomendadas e as chamadas thinkMCP que sua ferramenta pode usar para obter os resultados completos e as regras de avaliação. Sua ferramenta edita a cópia local do código na sua própria assinatura, sem usar créditos da Think4Ever.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Importante:</strong> a revisão sempre audita a cópia do código no seu espaço de trabalho Think4Ever. Se você corrigir localmente, reimporte o código ou grave-o de volta pela API de arquivos antes de rodar a revisão novamente. Caso contrário, a próxima execução avaliará o código antigo.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 Verifique e mantenha o reforço</h3>

<p class="mt-4">Não há etapa separada de verificação: a próxima revisão é a verificação. Clique em <strong>Run again</strong> após cada rodada de correções e antes de cada lançamento. Isso captura regressões, como um segredo que voltou ao código ou uma checagem de autorização removida. Execuções anteriores permanecem no histórico de revisões para comparar pontuações ao longo do tempo, e <strong>PDF</strong> exporta qualquer relatório para compartilhar com a equipe ou um cliente.</p>

<p class="mt-4">O Production Hardening lê o código, mas não compila, executa ou testa o app. Duas etapas o complementam:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>O agente de testes (veja Teste o app) exercita a aplicação no ar depois que as correções são publicadas.</li>
<li>Um teste de invasão antes de um grande lançamento, pois um pentest testa a aplicação em execução, algo que uma análise estática não faz.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">O que observar de perto em um app do Emergent</h3>

<p class="mt-4">Alguns pontos dessa migração merecem atenção redobrada ao ler o relatório:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>O banco de dados.</strong> Sua regra de rede no MongoDB está aberta para <code>0.0.0.0/0</code>, então usuário e senha são o que protegem o banco. Trate como urgente qualquer achado sobre como a string de conexão ou as credenciais são manipuladas.</li>
<li><strong>Login.</strong> A página de login do Emergent não migrou com seu app. Se você pediu ao agente desenvolvedor para criar um login próprio, os achados de Segurança mostrarão se rotas e dados estão realmente protegidos por ele.</li>
<li><strong>Uploads e tarefas em segundo plano.</strong> Arquivos salvos no disco do servidor são temporários e tarefas baseadas em temporizador não executam (Etapa 9). Achados de Confiabilidade e Dados nessas áreas costumam exigir um serviço de armazenamento ou mover esse processamento.</li>
</ul>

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
<span>Posso migrar meu app do Emergent no plano gratuito?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>O recurso <strong>Save to GitHub</strong> do Emergent faz parte dos planos pagos. No plano gratuito, o Emergent mostra os arquivos, mas não permite exportá-los, portanto não é possível retirar o código pelo GitHub.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Meus registros e arquivos enviados virão junto?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Não. O Emergent não permite acesso externo ao banco de dados, então os registros e arquivos enviados permanecem lá. O novo banco MongoDB começa vazio e o app configura sozinho o que precisa nele.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Por que o banco aceita conexões de 0.0.0.0/0?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Seu app roda em um servidor sem endereços IP fixos, portanto o banco precisa aceitar conexões de qualquer origem. O nome de usuário e a senha do banco são o que o protegem.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>A Think4Ever armazena minha string de conexão?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Não. Ela vai diretamente para o ambiente onde seu app roda. Por isso a Think4Ever pede novamente ao iniciar o app após tirá-lo do ar.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Meu login vinha do Emergent. E agora?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>A página de login do Emergent pertence ao Emergent e não migra. Peça ao agente desenvolvedor na Think4Ever para adicionar um login próprio.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>Pronto para trazer seu app?</strong> Comece grátis em <a href="/pt/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, escolha <strong>Analyze existing code</strong> e traga seu projeto do Emergent.</p>
</section>
