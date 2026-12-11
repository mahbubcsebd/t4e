---
title: "Como criamos o painel de métricas com think4ever e Cursor"
description: "Projete na think4ever, envie o briefing ao Cursor e valide contra o design. Veja como criamos nosso painel interno de métricas em dois dias."
date: "17 de novembro de 2026"
readTime: "8 min de leitura"
category: "Produto"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Toda ferramenta interna na think4ever começa como um design na think4ever e termina como código escrito por um agente de código com IA. Projetamos o sistema na think4ever e depois entregamos um briefing de construção para o agente mais adequado à tarefa: Codex, Claude ou, neste artigo, o Cursor.</p>
<p class="mt-4">Aqui está um exemplo real: o painel que nossa liderança usa para acompanhar como a think4ever está crescendo. Ele segue o mesmo padrão do nosso tutorial <a href="/pt/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Projete no Think, Programe no Codex</a>, desta vez com o Cursor escrevendo o código.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="O painel finalizado: todas as fontes de dados em um só lugar." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">O painel finalizado: todas as fontes de dados em um só lugar.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">O problema: nossos números viviam em oito lugares</h2>
<p>Nossos dados de crescimento estavam espalhados por oito ferramentas, cada uma medindo uma parte diferente do funil, com números sobrepostos e sem uma forma simples de eliminar duplicidades. A liderança queria uma visão única de como estavam a aquisição e a conversão — e onde ficava o maior atrito — desde o momento em que alguém vê um anúncio até o momento em que cria um projeto.</p>
<p class="mt-4">Por isso, decidimos construir um único painel que:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Acompanha novas contas a cada mês e o funil completo, da impressão do anúncio até a criação do projeto</li>
<li>Mostra o investimento em anúncios por plataforma e as visitas à landing page por canal</li>
<li>Coleta dados de HubSpot, Google Analytics 4, Google Tag Manager, PostHog, Microsoft Clarity, Meta, LinkedIn e Google Ads</li>
<li>Permite acesso apenas à nossa equipe, com logon único (SSO) corporativo</li>
</ul>
<p class="mt-4">Internamente, cada pessoa tem uma de três funções:</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Função</th><th class="py-3 px-4 font-bold border-b border-gray-200">Quem</th><th class="py-3 px-4 font-bold border-b border-gray-200">O que pode fazer</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">A equipe que constrói o painel</td><td class="py-3 px-4">Tudo: conectar e sincronizar fontes de dados, editar dados e preparar as métricas para a liderança</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Read</td><td class="py-3 px-4">Liderança e quem precisa dos números</td><td class="py-3 px-4">Visualizar todas as métricas</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Ads</td><td class="py-3 px-4">A equipe de marketing</td><td class="py-3 px-4">Tudo o que o perfil leitor faz, além do carregador de anúncios: enviar um anúncio uma vez e publicá-lo no Meta, LinkedIn e Google Ads</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Etapa 1: Projete na think4ever</h2>
<p>Não começamos em um editor de código. Começamos na think4ever, com Design from intent (Projetar a partir da intenção).</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>Descrever o objetivo.</strong> Anotamos as métricas desejadas, como dividi-las em seções, quem usaria o painel e o que define a entrega como concluída.</li>
<li><strong>Resolver as grandes decisões primeiro.</strong> A think4ever levantou as perguntas em aberto logo no início: com que frequência os dados atualizam, qual banco usar, como definir um usuário ativo e como conectar cada fonte de dados.</li>
<li><strong>Responder às perguntas de requisitos.</strong> Ao longo de três rodadas definimos métricas, intervalos de datas e regras de acesso. Deixamos a IA decidir apenas quando a escolha não fazia diferença.</li>
<li><strong>Aprovar o blueprint.</strong> Revisamos objetivos, funções, regras, fluxos de trabalho e decisões técnicas e clicamos em Approve &amp; Build.</li>
<li><strong>Revisar as telas.</strong> A think4ever gerou todas as nove telas, do login às notas da linha do tempo. Conferimos tudo em Preview Designs e corrigimos lacunas antes de existir qualquer código.</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="Requisitos: objetivos, funções e recursos acordados antes de qualquer código." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Requisitos: objetivos, funções e recursos acordados antes de qualquer código.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="O blueprint na think4ever: cada tela e bloco do painel." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">O blueprint na think4ever: cada tela e bloco do painel.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="As nove telas geradas, prontas para revisão." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">As nove telas geradas, prontas para revisão.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="A tela de Fontes de Dados conforme projetada na think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">A tela de Fontes de Dados conforme projetada na think4ever.</figcaption>
</figure>
<p class="mt-4">O resultado foi uma fonte única da verdade: cada métrica definida e cada tela acordada. Foi isso que tornou a etapa seguinte tão rápida.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Etapa 2: Entregar o design ao Cursor</h2>
<p>Com o design aprovado, deixamos o Cursor escrever o código. O Cursor lê o design diretamente da think4ever via MCP, para que nada se perca em especificações copiadas e coladas. Nossa <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">documentação do Think MCP</a> explica como conectar Claude, Codex e Cursor.</p>
<p class="mt-4"><strong>Conecte o Cursor uma vez.</strong> No projeto, abra MCP &amp; Tools e crie um token de acesso. Adicione o servidor da think4ever nas configurações MCP do Cursor, reinicie o Cursor e verifique se as ferramentas da think4ever carregaram. Os passos são os mesmos do nosso tutorial <a href="/pt/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Projete no Think, Programe no Codex</a>.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="A think4ever fornece o trecho de configuração para o Cursor. Seu token é exibido apenas uma vez." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">A think4ever fornece o trecho de configuração para o Cursor. Seu token é exibido apenas uma vez.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="think4ever conectada no Cursor." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever conectada no Cursor.</figcaption>
</figure>
<p class="mt-4"><strong>Copie o briefing de construção.</strong> Em UI Designs, clique em Build UI e copie o briefing. Ele instrui o agente a carregar o conceito, os requisitos técnicos e os designs de tela antes de escrever qualquer linha de código.</p>
<p class="mt-4"><strong>Comece em uma pasta vazia.</strong> Abrimos uma pasta nova no Cursor, colamos o briefing e deixamos o Cursor puxar o design.</p>
<p class="mt-4">A partir daí, o Cursor construiu uma aplicação em Node.js e Express com banco de dados MySQL e frontend em JavaScript puro. Ele integrou as fontes de dados e construiu cada tela seguindo os designs aprovados. Como a construção roda no Cursor, ela não consome créditos da think4ever.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Cursor construindo o painel a partir do design na think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor construindo o painel a partir do design na think4ever.</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">Trazendo o código de volta</h3>
<p>Para manter o design e o código sincronizados, conectamos o projeto ao GitHub pelo controle de versão da think4ever. Um push a partir do Cursor e um pull na think4ever bastaram para que ela lesse o código e mapeasse o que o Cursor construiu.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="O código do painel no GitHub." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">O código do painel no GitHub.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="A think4ever lê o código de volta e o mapeia ao design." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">A think4ever lê o código de volta e o mapeia ao design.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="Como as peças se encaixam: cada fonte chega a um único banco de dados antes de o painel lê-lo." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Como as peças se encaixam: cada fonte chega a um único banco de dados antes de o painel lê-lo.</figcaption>
</figure>
<p class="mt-4">A think4ever também verificou o código em relação às nossas próprias regras de construção. Ela sinalizou que todas as rotas de API estavam em um único arquivo de servidor em vez de pastas separadas. Para uma ferramenta interna, isso funciona bem por enquanto, e nossa revisão de reforço para produção (production hardening) indicará se vale dividir antes de crescer.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Etapa 3: Conferir em relação ao design</h2>
<p>Como o design vive na think4ever, responder se está pronto tem uma resposta objetiva. Pedimos ao Cursor que conferisse o trabalho em relação ao blueprint:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Cada tela dos designs tem sua página correspondente</li>
<li>As definições de métricas no código batem com o que foi acordado</li>
<li>As permissões por função são respeitadas: leitores não podem editar dados nem sincronizar fontes</li>
<li>Cada gráfico possui estados vazio, carregando e de erro</li>
<li>Os testes e o build passam a partir de um checkout limpo</li>
</ul>
<p class="mt-4">Quando o código se desviou, não discutimos com o agente. Pedimos a ele que recarregasse as telas e regras relevantes da think4ever e corrigisse a diferença. Quando quisemos uma mudança, fizemos primeiro no design e pedimos ao Cursor que reconstruísse a partir do briefing atualizado.</p>
<p class="mt-4">Do primeiro prompt até um painel que a equipe usa todos os dias levou dois dias, incluindo as alterações feitas pelos membros da equipe em paralelo.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Um design, vários agentes de código</h2>
<p>Esse painel não é um caso isolado. Toda ferramenta interna que construímos segue o mesmo ciclo: projetar na think4ever, construir com o agente de código com IA que melhor se encaixa na tarefa e conferir o resultado em relação ao design.</p>
<p class="mt-4">Isso nos permite escolher o agente por projeto sem mudar nossa forma de trabalhar: Cursor quando queremos ficar no editor, Codex para execuções autônomas longas e Claude para revisar uma ferramenta e encontrar falhas lógicas. Para usar o Claude Code na construção, veja nosso tutorial <a href="/pt/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Projete no Think, Programe no Claude</a>. O design, as regras e o checklist continuam os mesmos.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="Um único design na think4ever alimenta qualquer agente de código." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Um único design na think4ever alimenta qualquer agente de código.</figcaption>
</figure>
<p class="mt-4">Outras ferramentas que construímos assim incluem um aplicativo para nosso programa de construtores pioneiros e o Research Hub, que acompanha o que já fizemos e o que ainda falta.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">O que aprendemos</h2>
<p><strong>Defina métricas antes do código.</strong> A maioria dos bugs em painéis são erros de definição. Definir o que conta como usuário ativo durante os requisitos evitou muito retrabalho.</p>
<p class="mt-4"><strong>Mude o design, não apenas o prompt.</strong> Quando algo precisa mudar, atualize na think4ever e reconstrua. O design continua sendo a fonte única da verdade.</p>
<p class="mt-4"><strong>Mantenha o briefing atualizado.</strong> Copie-o novamente sempre que alterar o design ou trocar de projeto, senão o agente trabalhará sobre uma versão antiga.</p>
<p class="mt-4"><strong>Trate tokens como senhas.</strong> Mantenha-os fora do código e de capturas de tela, e revogue qualquer um que vazar.</p>
<p class="mt-4"><strong>Use cada ferramenta no que ela faz melhor.</strong> Nunca houve tantos agentes de IA. O segredo está em saber qual se encaixa em cada tarefa e conectá-los. A think4ever facilita essa conexão e impede que o contexto se perca.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Experimente você mesmo</h2>
<p>Escolha uma ferramenta interna que você vem adiando. Projete-a na think4ever, conecte seu agente de código favorito e deixe-o construir a partir do briefing. Você pode <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">começar grátis</a>, com 500 créditos.</p>
<p class="mt-4">Quer a configuração passo a passo? Veja nosso tutorial <a href="/pt/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Projete no Think, Programe no Codex</a>. Os mesmos passos funcionam para o Cursor.</p>
</section>
</div>
