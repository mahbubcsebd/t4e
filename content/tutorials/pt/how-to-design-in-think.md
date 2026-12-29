---
title: 'Como fazer: Projete no Think, Programe no Claude'
date: '2026-10-07'
description: 'Aprenda passo a passo como conectar o Claude Code à Think4Ever pelo Think MCP para construir, testar e publicar seu app.'
author: 'Sunil'
category: 'Desenvolvimento'
readTime: '5 min de leitura'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Visão geral</h2>
<p>A Think4Ever guarda o design do seu projeto: conceitos, requisitos, fluxos, telas de UI e tarefas. O Claude Code escreve o código. O servidor Think MCP conecta os dois, permitindo que o Claude Code leia seu design do Think e construa a partir dele.</p>

<p class="mt-4">Este guia mostra como:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Conectar um projeto do Claude Code à Think4Ever em cerca de dois minutos</li>
<li>Escolher como e onde o código será construído</li>
<li>Construir, testar e executar o aplicativo em uma URL pública da Think4Ever</li>
<li>Manter a Think4Ever e seu código sincronizados</li>
</ul>

<p class="mt-4">Os mesmos passos funcionam com qualquer agente de código que suporte MCP, como Cursor ou OpenAI Codex.</p>

<p class="mt-4"><strong>Para quem é indicado.</strong> Se você trabalha sozinho em um projeto pequeno, apenas o Claude Code pode bastar. Use a Think4Ever com o Claude Code quando vários desenvolvedores compartilham um projeto ou quando você precisa enxergar e controlar os fluxos de negócio por trás dele. A Think4Ever mantém o "cérebro" compartilhado do projeto, para que membros da equipe trabalhem em paralelo a partir de suas próprias sessões do Claude Code.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="Como as partes se conectam" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Como as partes se conectam</figcaption>
</figure>

<p>O Claude Code lê o design do seu projeto Think4Ever e grava o código no espaço de trabalho Think4Ever, onde o app é executado.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Antes de começar</h2>
<p>Você vai precisar de:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Uma conta na Think4Ever e um projeto com o conceito já definido (requisitos, fluxos e, idealmente, telas de UI)</li>
<li>Claude Code instalado no Windows ou macOS</li>
<li>Uma pasta vazia no seu computador para este projeto</li>
<li>Opcional: Git ou outro sistema de controle de versão, caso queira manter o código em seu próprio repositório</li>
</ul>

<p class="mt-4"><strong>Dica:</strong> projete as telas de UI na Think4Ever antes de começar a codificar. O aplicativo de demonstração pulou essa etapa, então o Claude Code desenhou as telas sozinho. Quando as telas são planejadas primeiro na Think4Ever, o app é construído tela por tela com base nelas e o resultado fica muito melhor.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Etapa 1: Conecte o Claude Code à Think4Ever</h2>
<p>Você conecta uma vez por projeto. Leva cerca de dois minutos.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Crie uma pasta para o projeto no computador, abra um terminal, entre nela com <code>cd</code> e inicie o Claude Code.</li>
<li>Na Think4Ever, abra seu projeto e escolha <strong>MCP & Tools → Claude Code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="Menu MCP e Tools" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Clique em <strong>Create token</strong> e copie o token imediatamente. Ele é exibido apenas uma vez. Você pode gerenciar ou revogar tokens depois em <strong>API → Access Tokens</strong>.</li>
<li>Copie o comando <strong>Add the server</strong> na mesma página. Ele tem este formato:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>claude mcp add think4ever \
  --transport http https://&lt;your-think4ever-cell&gt;/mcp \
  --header "Authorization: Bearer &lt;your-token&gt;"</code></pre>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-3.jpg" alt="Página MCP Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li>Cole o comando no seu terminal, ou no Claude Code e deixe que ele o execute. O Claude Code confirma que o servidor MCP Think4Ever foi adicionado e conectado.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="Configuração no terminal do Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>Reinicie o Claude Code na mesma pasta. Ferramentas de um novo servidor MCP só carregam em uma nova sessão. Você também pode rodar <code>/mcp</code> para confirmar que carregaram.</li>
<li>Confira a conexão. Pergunte ao Claude Code algo como <em>"Você está vendo meu projeto da Think4Ever?"</em> Ele deverá responder com o nome do seu projeto.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="Verificando a conexão com o Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Para compartilhar a configuração com a equipe, a mesma página também oferece <code>--scope user</code> (disponível em todos os projetos) e um arquivo <code>.mcp.json</code> que você pode confirmar no repositório. Nunca coloque seu token em um arquivo que você faz commit. Faça o arquivo compartilhado ler o token de uma variável de ambiente e peça que cada pessoa crie o seu próprio token.</p>

<p class="mt-4">Depois de conectado, o Claude Code pode usar as ferramentas Think MCP para ler e atualizar seu projeto:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">Área</th><th class="px-6 py-3 border border-gray-200">O que o agente pode fazer</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Projetos</td><td class="px-6 py-4 border border-gray-200">Listar, consultar, criar e atualizar projetos</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Conceito</td><td class="px-6 py-4 border border-gray-200">Obter o conceito ativo, listar opções de tecnologia</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Tarefas</td><td class="px-6 py-4 border border-gray-200">Listar tarefas, obter uma tarefa</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Arquivos</td><td class="px-6 py-4 border border-gray-200">Obter a árvore de arquivos, buscar arquivos, pesquisar dentro de arquivos, localizar e substituir, excluir arquivos</td></tr>
</tbody>
</table>
</div>

<p>Para ver todas as ferramentas, abra <strong>MCP & Tools → Tools & Test</strong> no seu projeto Think4Ever e clique em <strong>List MCP tools</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="Lista de ferramentas MCP" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Etapa 2: Escolha como construir</h2>
<p>Pergunte ao Claude Code como desenvolver este projeto — por exemplo: <em>"Quais opções de desenvolvimento temos?"</em> Você não precisa dizer local ou nuvem. O servidor Think MCP já informa ao Claude Code sobre as opções, e ele as lista para você.</p>

<p class="mt-4">Em todos os cenários você projeta na Think4Ever. O que muda é quem escreve o código e onde ele roda.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Cenário</th>
<th class="px-6 py-3 border border-gray-200">Quem constrói</th>
<th class="px-6 py-3 border border-gray-200">Onde executa</th>
<th class="px-6 py-3 border border-gray-200">Consumo de IA</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. Projetar na Think4Ever, construir na Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Os agentes da Think4Ever (Developer, Database, Security, Test Cases e outros) escrevem o código a partir do seu design</td>
<td class="px-6 py-4 border border-gray-200">Nuvem Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Créditos de IA Think4Ever</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. Projetar na Think4Ever, construir localmente com Claude Code</td>
<td class="px-6 py-4 border border-gray-200">O Claude Code lê o design via MCP e constrói o app na sua pasta local</td>
<td class="px-6 py-4 border border-gray-200">Sua máquina. Você executa servidor de aplicação, banco de dados e serviços localmente (por exemplo, Node e MySQL)</td>
<td class="px-6 py-4 border border-gray-200">Seu plano do Claude Code</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. Projetar na Think4Ever, construir na nuvem Think4Ever via Claude Code (recomendado)</td>
<td class="px-6 py-4 border border-gray-200">O Claude Code lê o design e grava o código diretamente no seu espaço de trabalho Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Ferramentas em nuvem Think4Ever: servidor de aplicação, banco de dados, serviços e uma URL pública</td>
<td class="px-6 py-4 border border-gray-200">Seu plano do Claude Code</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">O Claude Code pode usar nomes próprios para essas opções. Na demonstração, ele as chamou de "Develop inside Think4Ever" (cenário 1), "Develop locally with me" (cenário 2) e "Hybrid" (cenário 3).</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="Opções de desenvolvimento no Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Recomendado: cenário 3.</strong> O Claude Code realiza a codificação no seu próprio plano, enquanto a Think4Ever mantém o design, o aplicativo hospedado e seu banco de dados em um único espaço compartilhado pela equipe.</p>

<p class="mt-4">Para o cenário 3, o Claude Code pergunta em seguida <strong>como o código deve ser construído dentro da Think4Ever</strong>. Escolha <strong>I write it into Think4Ever</strong>. O Claude Code grava então cada arquivo diretamente no seu espaço de trabalho Think4Ever. As outras escolhas passam a codificação aos agentes Think4Ever, o que corresponde ao cenário 1 e consome créditos de IA da Think4Ever.</p>

<p class="mt-4">Se o Claude Code começar a gravar arquivos localmente mesmo assim, diga <em>"not locally"</em>. Ele pergunta se deve remover os arquivos iniciais locais e passa a gravar na Think4Ever.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="Escolhendo como o código é construído" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Etapa 3: Construa, teste e execute o aplicativo</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Inicie o desenvolvimento.</strong> Peça ao Claude Code para começar a construir. Ele grava os arquivos no seu projeto Think4Ever, e você acompanha o surgimento deles no explorador de arquivos do projeto em tempo real.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="Acompanhando arquivos surgindo na Think4Ever" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Inicie o serviço.</strong> Peça ao Claude Code para iniciar o serviço. A Think4Ever hospeda o app e gera uma URL pública que qualquer pessoa pode abrir. Compartilhe essa URL com o Claude Code.</li>
<li><strong>Deixe o Claude Code testar.</strong> O Claude Code abre a URL pública no navegador, confere as páginas e corrige os bugs encontrados. Toda a depuração acontece dentro do Claude Code.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="Claude Code testando o aplicativo" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Adicione dados de demonstração.</strong> Um app recém-criado começa vazio. Peça ao Claude Code: <em>"também adicione dados de demonstração"</em>. Na demonstração, ele adicionou um script seed com artistas e faixas fictícias acompanhadas de capas.</li>
<li><strong>Deixe a Think4Ever corrigir problemas também.</strong> O agente da Think4Ever consegue identificar falhas no código enviado pelo Claude Code. Envie-as para correção pela Think4Ever. Aqui, dois agentes colaboram no mesmo projeto.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="Think4Ever e Claude Code trabalhando juntos" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Revise e itere.</strong> Abra a URL pública, confira o aplicativo e peça ao Claude Code quaisquer ajustes de design ou funcionalidade.</li>
</ol>

<p class="mt-4"><strong>Controle o nível de raciocínio do Claude Code.</strong> No Claude Code você pode ajustar o nível de esforço (por exemplo, high, medium ou max). Maior esforço significa raciocínio mais profundo em cada etapa e maior uso de tokens.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Dicas e solução de problemas</h2>

<p class="mt-4"><strong>O Claude Code constrói localmente mesmo eu tendo pedido para construir na Think4Ever.</strong> O Claude Code nem sempre segue instruções à risca. Ele pode construir e testar na sua máquina primeiro para depois enviar à Think4Ever. Se não quiser isso, diga claramente logo no início: <em>"Não execute nada localmente. Construa e execute apenas dentro da Think4Ever."</em> Lembre-o se ele se desviar.</p>

<p class="mt-4"><strong>Dois agentes estão sobrescrevendo o código um do outro.</strong> Não deixe o Claude Code e o agente Think4Ever editarem os mesmos arquivos simultaneamente. Aguarde um terminar ou interrompa um antes de o outro começar.</p>

<p class="mt-4"><strong>O aplicativo na Think4Ever não exibe minhas alterações mais recentes.</strong> O Claude Code pode ainda estar implantando ou ter construído localmente sem enviar. Aguarde o fim da implantação e execute o aplicativo novamente na Think4Ever.</p>

<p class="mt-4"><strong>Links apontam para um banco local depois de mover o código.</strong> Códigos escritos inicialmente para sua máquina (endereços de banco, strings de conexão) precisam ser atualizados para rodar na Think4Ever. Peça ao Claude Code que os ajuste para o ambiente Think4Ever.</p>

<p class="mt-4"><strong>O conceito na Think4Ever ficou desatualizado após programar.</strong> Peça à Think4Ever uma nova varredura do código. Ela atualiza a estrutura do projeto e os conceitos automaticamente.</p>

<p class="mt-4"><strong>Controle de versão.</strong> Você tem duas escolhas: manter o código localmente e conectar Git ou SVN da sua máquina, ou usar o controle de versão integrado da Think4Ever. Escolha o que se adapta melhor à sua equipe.</p>

<p class="mt-4"><strong>Trabalho em equipe.</strong> Dê acesso aos colegas ao projeto na Think4Ever. Cada um conecta sua própria sessão do Claude Code (Etapa 1) e trabalha em paralelo sem quebrar o trabalho dos outros.</p>

<p class="mt-4"><strong>Outros agentes de código.</strong> Cursor, OpenAI Codex e demais agentes compatíveis com MCP conectam da mesma forma e recebem as mesmas ferramentas Think MCP.</p>
</section>

</div>