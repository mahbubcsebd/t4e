---
title: "Como criar uma aplicação a partir da intenção na Think4Ever"
date: '2026-10-10'
description: "Saiba como partir de um resultado de negócio e transformá-lo em um Blueprint Vivo para projetar telas, planejar e executar o app."
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Visão geral</h2>
<p>Um aplicativo que funciona ainda pode errar a necessidade do negócio. Por isso vale acordar usuários, regras de negócio e escopo de lançamento antes de construir. Na Think4Ever você começa pelo resultado de negócio, não por um prompt em branco de código. Você o descreve em linguagem natural, e a Think4Ever transforma isso em um <strong>Blueprint Vivo</strong>: um design único e conectado da sua aplicação, usado para projetar as telas, planejar a construção e executar o app.</p>

<p class="mt-4">Existem dois pontos de partida: intenção de negócio ou código existente. Ambos levam ao mesmo Blueprint Vivo. Este guia começa pela intenção.</p>

<p class="mt-4">O blueprint reúne tudo o que a equipe precisa alinhar antes de escrever código:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Especificações de requisitos, papéis de usuário, épicos e histórias de usuário</li>
<li>Fluxos de negócio e regras de negócio</li>
<li>Mapa conceitual e objetos de dados</li>
<li>Arquitetura funcional, endpoints de API e mapas de integração</li>
<li>Design da interface de usuário (UI)</li>
</ul>

<p class="mt-4">Como o código é construído a partir do blueprint, o design permanece como fonte única da verdade conforme o app evolui.</p>

<p class="mt-4">Este guia acompanha um exemplo real do começo ao fim: um aplicativo de planejamento de aposentadoria com IA que atua como um assessor financeiro profissional.</p>

<p class="mt-4"><strong>Assista primeiro:</strong> veja o fluxo completo no <a href="https://www.youtube.com/watch?v=Lq-vza9_CzI" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">vídeo Design &rarr; Código</a> de dois minutos, disponível também na página inicial da <a href="/pt/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">A jornada em resumo</h2>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-1.jpg" alt="A jornada em resumo" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Da intenção ao app em execução &middot; 6 estágios</p>

<p class="mt-4">Você refina a intenção até ela virar um Blueprint Vivo. Telas, plano de construção e aplicação em execução nascem todos desse blueprint.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 1: Descreva sua intenção</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>Escolha Design from intent.</strong> Ao começar, a Think4Ever pergunta <em>"O que você precisa compreender ou alterar?"</em> Escolha <strong>Design from intent &rarr; Design a system</strong>. Escolha <strong>Analyze existing code</strong> caso já tenha uma base de código.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-2.jpg" alt="O que você precisa compreender ou alterar?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="2">
<li><strong>Informe o objetivo de negócio.</strong> Descreva o que a aplicação deve realizar em termos de negócio. Por exemplo: <em>"Clientes podem solicitar reembolsos, gerentes analisam exceções e cada decisão permanece visível ao cliente."</em> Você também pode:
<ul class="list-disc pl-6 mt-2 space-y-1">
<li><strong>Anexar arquivos</strong> como especificações ou protótipos</li>
<li><strong>Importar do Jira e de outras ferramentas</strong></li>
<li>começar por um dos 299 modelos prontos de solução, como Central de Sessões de Teleterapia ou Sistema de Agendamento de Aulas</li>
</ul>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-3.jpg" alt="O que esta aplicação deve realizar?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="3">
<li><strong>Clique em Continue.</strong> Sua intenção segue para a ThinkBrain, a assistente de IA da Think4Ever. No exemplo: <em>"Este projeto é uma aplicação pessoal de planejamento de aposentadoria que simula a consultoria de um banqueiro de investimentos profissional, com tecnologia de IA."</em></li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-4.jpg" alt="Conversa com a ThinkBrain" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>Responda às perguntas da ThinkBrain.</strong> A ThinkBrain faz algumas perguntas no chat — por exemplo, se é uma ferramenta pessoal ou se cada usuário terá sua própria conta, se você já tem código ou especificações e qual o nível de profundidade desejado antes da codificação. Para um projeto importante, escolha descoberta completa detalhada.</li>
<li><strong>Conclua a Análise de Requisitos.</strong> Em seguida, a ThinkBrain faz perguntas direcionadas sobre o seu app. Marque as opções aplicáveis, adicione as suas em <strong>Add new item</strong> ou marque <strong>Let AI decide</strong>. Depois clique em <strong>Submit Answers</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-5.jpg" alt="Perguntas da Análise de Requisitos" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="6">
<li><strong>Revise e aprove os requisitos.</strong> A ThinkBrain gera objetivos, papéis de usuário, épicos, recursos e histórias de usuário. Revise o resumo, desmarque o que não quiser e confirme a direção clicando em <strong>Approve &amp; Build</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-6.jpg" alt="Resumo da Análise de Requisitos" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 2: Revise o Blueprint da Aplicação</h2>
<p>A ThinkBrain constrói o conceito a partir dos requisitos aprovados. Ao concluir, um resumo <strong>Concept Ready</strong> mostra o que foi criado. Para o app de aposentadoria, foram 75 itens:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/2">Parte do blueprint</th>
<th class="py-3 px-4 font-semibold text-gray-900 w-1/2">Itens</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Blocos conceituais</td>
<td class="py-3 px-4 text-gray-800">23</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Objetos de dados</td>
<td class="py-3 px-4 text-gray-800">20</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Fluxos de negócio</td>
<td class="py-3 px-4 text-gray-800">11</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Regras de negócio</td>
<td class="py-3 px-4 text-gray-800">9</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Mapeamento de integrações</td>
<td class="py-3 px-4 text-gray-800">8</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Papéis e permissões</td>
<td class="py-3 px-4 text-gray-800">4</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-7.jpg" alt="Concept Ready" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Revise cada parte nas abas no topo do projeto: <strong>Requirements</strong>, <strong>Functional Architecture</strong>, <strong>Concept</strong>, <strong>Business Flows</strong>, <strong>Roles &amp; Permissions</strong>, <strong>Business Rules</strong> e <strong>UI Designs</strong>. Os fluxos de negócio, por exemplo, mostram cada processo passo a passo, incluindo decisões, caminhos de sucesso e falha e os dados que cada etapa manipula.</p>
</section>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-8.jpg" alt="Mapa de Fluxos de Negócio" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Juntos, esses artefatos oferecem à sua equipe uma visão 360 graus da aplicação antes do desenvolvimento: intenção de negócio, especificações técnicas, aparência visual e fluxos operacionais. Altere qualquer ponto que não esteja certo antes de avançar, pedindo à ThinkBrain no chat ou editando diretamente. Ajustar o design agora evita retrabalho mais tarde.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 3: Projete as telas de UI</h2>
<ol class="list-decimal pl-6 space-y-4">
<li>No resumo <strong>Concept Ready</strong>, clique em <strong>Start UI screens creation</strong>. Você também pode seguir a lista <strong>What's next?</strong>, que acompanha seu progresso: Criar o conceito &rarr; Criar as telas de UI &rarr; Desenvolver o app &rarr; Executar o app &rarr; Melhorar e manter.</li>
<li>A ThinkBrain projeta uma tela para cada bloco conceitual e informa cada tela no chat conforme ela é gerada. O app de aposentadoria recebeu 23 telas, do Login e Assistente de Integração até Alocação de Carteira, Simulação de Cenários e Console Admin.</li>
<li>Abra a aba <strong>UI Designs</strong> para ver todas as telas. Clique em <strong>Preview Designs</strong> para navegar em um protótipo interativo completo, ou em <strong>Open</strong> em qualquer tela para inspecioná-la em detalhes.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-9.jpg" alt="Aba UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Peça à ThinkBrain quaisquer ajustes de design. Quando estiver pronto, escolha <strong>Develop the app</strong> em <strong>What's next?</strong>. O Blueprint Vivo leva o design do sistema e o comportamento por trás de cada tela para a etapa de desenvolvimento.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 4: Construa e execute o app</h2>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Escolha como construir</h3>
<p>Seu design é uma especificação completa e legível por máquinas; por isso você pode construí-lo na Think4Ever ou enviá-lo para a ferramenta de código que já utiliza:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3">Opção</th>
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3">Como funciona</th>
<th class="py-3 px-4 font-semibold text-gray-900 w-1/3">Consome</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Agentes Think4Ever</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Os agentes da Think4Ever constroem o app completo na plataforma (banco de dados, serviços e UI), executam e testam para você</td>
<td class="py-3 px-4 text-gray-800">Créditos Think4Ever</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Claude Code</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lê o design via MCP e o constrói na sua máquina</td>
<td class="py-3 px-4 text-gray-800">Seu plano Claude</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Cursor</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Conecte uma vez via MCP, e o Cursor constrói a partir do design dentro da sua IDE</td>
<td class="py-3 px-4 text-gray-800">Sua assinatura Cursor</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Codex</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Puxa o design via MCP e constrói localmente</td>
<td class="py-3 px-4 text-gray-800">Sua assinatura OpenAI</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Outras plataformas MCP também funcionam, incluindo Claude Desktop, VS Code, Windsurf, Gemini CLI, Amazon Q e Kiro. Ferramentas externas não consomem créditos da Think4Ever.</p>

<p class="mt-4"><strong>Construindo com Claude Code ou outra ferramenta MCP?</strong> O design permanece na Think4Ever. Você conecta sua ferramenta uma vez por projeto: abra <strong>MCP &amp; Tools &rarr; Claude Code</strong>, clique em <strong>Create token</strong>, execute o comando <strong>Add the server</strong> e reinicie o Claude Code. O Claude Code pode então construir o app na sua máquina ou gravar o código diretamente no seu espaço de trabalho Think4Ever, onde ele roda no servidor de aplicação e banco da Think4Ever com URL pública. Para o passo a passo completo, veja <a href="/pt/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Como fazer: Projete no Think, Programe no Claude</a>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-10.jpg" alt="Como você deseja construir?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">O restante desta etapa utiliza os <strong>Agentes Think4Ever</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Planeje a construção</h3>
<ol class="list-decimal pl-6 space-y-4">
<li>Em <strong>From Design &mdash; audit and plan</strong>, marque as fases que deseja construir agora. As fases do roteiro vêm do seu design. O app de aposentadoria tinha três: MVP; Consultoria IA, Portal do Assessor e Monitoramento; e Monetização, Documentos e Conformidade Avançada.</li>
<li>Opcionalmente, informe à Think4Ever em que focar — por exemplo, escolhas de stack tecnológica, recursos obrigatórios ou o que pular.</li>
<li>Clique em <strong>Draft plan</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-11.jpg" alt="From Design audit and plan" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>Revise o plano.</strong> Cada etapa lista páginas, APIs e dados que vai construir, qual agente executará (por exemplo, Developer ou Database) e a tela de UI implementada. Desmarque qualquer etapa indesejada e clique em <strong>Confirm and run</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-12.jpg" alt="Revisar plano" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Acompanhe a construção</h3>
<p>Os agentes executam o plano passo a passo. O progresso aparece no chat com uma contagem como <strong>22/22</strong>, e os arquivos surgem no <strong>Explorer</strong> à medida que são gravados. A lista <strong>What's next?</strong> marca <strong>Develop the app</strong> e <strong>Run the app</strong> como concluídos assim que a construção termina e o app entra no ar.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-13.jpg" alt="IDE de geração de código" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Execute e aprimore</h3>
<p>Clique em <strong>Open App</strong> para usar a aplicação em execução. O app de aposentadoria abriu com uma integração guiada em quatro passos: Sobre Você, Ativos e Dívidas, Importar e Vincular e Seus Objetivos.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-14.jpg" alt="Aplicação em execução" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Um app rodando é o resultado da construção, não a prova de que todo requisito foi atendido. Inspecione os arquivos gerados, teste os fluxos principais e execute testes funcionais e de qualidade antes de implantar em produção.</p>

<p class="mt-4">A partir daqui, use <strong>Improve &amp; maintain</strong> para relatar problemas e adicionar recursos. Altere o design primeiro, e a Think4Ever mantém o código alinhado a ele.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Dicas e perguntas frequentes</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Escreva o objetivo como um resultado.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Diga o que os usuários devem conseguir fazer e o que precisa permanecer válido, não qual framework usar. A ThinkBrain converte resultados em papéis, fluxos, regras e critérios de aceite.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Use Let AI decide quando tiver dúvida.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Na Análise de Requisitos, você pode deixar a ThinkBrain escolher em qualquer pergunta e revisar a decisão depois.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Revise antes de construir.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Cada etapa aguarda você: você aprova os requisitos, revisa o conceito, confere as telas e confirma o plano de construção. Nada é executado até você autorizar.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Projete as telas antes de codificar.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Construir tela por tela sobre uma UI planejada entrega resultados muito melhores do que deixar a ferramenta de código inventar as telas. Isso vale tanto com os agentes Think4Ever quanto com uma ferramenta externa.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Preciso já ter código ou especificações?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Não. Você pode começar com uma única frase. Se tiver especificações, protótipos ou itens do Jira, anexe-os para que a ThinkBrain fundamente o design neles.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Posso construir apenas parte do app primeiro?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Sim. Ao planejar a construção, marque apenas as fases do roteiro que deseja agora e adicione o restante depois.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Posso usar minha própria ferramenta de código?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Sim. Claude Code, Cursor, Codex e outras ferramentas MCP constroem a partir do mesmo blueprint usando a sua própria assinatura, sem consumir créditos da Think4Ever. Veja <a href="/pt/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Como fazer: Projete no Think, Programe no Claude</a>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>O código mudou fora da Think4Ever?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Solicite à Think4Ever uma nova varredura do código. Ela atualiza a estrutura do projeto e os conceitos para que o blueprint volte a refletir o código.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Já possui uma base de código?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Escolha <strong>Analyze existing code</strong> no início. A Think4Ever transforma seu projeto em um mapa visual e revisável do sistema.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600">Pronto para experimentar? Comece grátis em <a href="/pt/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline font-medium">think4ever.com</a> e escolha <strong>Design from intent</strong>.</p>
</section>
