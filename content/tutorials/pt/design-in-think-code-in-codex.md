---
title: 'Como fazer: Projete no Think, Programe no Codex'
date: '2026-10-15'
description: 'Saiba como conectar o OpenAI Codex à Think4Ever via MCP, carregar o blueprint e construir todo o seu projeto diretamente do design.'
category: 'Desenvolvimento'
readTime: '5 min de leitura'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Visão geral</h2>
<p>Você projeta a aplicação na Think4Ever, da intenção de negócio ao blueprint aprovado e às telas de UI. Depois, o OpenAI Codex constrói o projeto no seu computador, lendo o design da Think4Ever via MCP. A Think4Ever continua sendo a fonte da verdade do design enquanto o Codex escreve e testa o código, usando a sua própria assinatura OpenAI.</p>

<p class="mt-4">Este guia acompanha um exemplo real, <strong>AppointFlow</strong>: um sistema de agendamento que conecta clientes e prestadores de serviço, com painéis separados para clientes, prestadores e administradores. Ele aborda:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Projetar o app a partir da intenção e aprovar o blueprint</li>
<li>Escolher um tema e gerar as telas de UI</li>
<li>Conectar o Codex à Think4Ever</li>
<li>Entregar um briefing de construção ao Codex e validar o que ele constrói</li>
</ul>

<p class="mt-4">A mesma abordagem funciona com o Claude Code. Veja <a href="/pt/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Como fazer: Projete no Think, Programe no Claude</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Antes de começar</h2>
<p>Você vai precisar de:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Uma conta na Think4Ever</li>
<li>Codex instalado e conectado com a sua conta OpenAI</li>
<li>Node.js, para que o Codex possa executar a ponte npx que o conecta à Think4Ever</li>
<li>Uma pasta vazia no seu computador para a aplicação</li>
</ul>

<p class="mt-4">Mantenha tokens de acesso fora de capturas de tela e fora do controle de versão.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Etapa 1: Projete o app na Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Escolha Design from intent.</strong> Crie um projeto e selecione <strong>Design from intent &rarr; Design a system</strong>. Esse caminho transforma um resultado de negócio em um design de sistema revisável antes que qualquer código seja escrito.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-1.jpg" alt="Escolha Design from intent na Think4Ever" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Descreva o objetivo de negócio.</strong> Diga o que a aplicação deve realizar: usuários, fluxos principais, restrições de negócio, stack tecnológica preferida, integrações e como é o sucesso. Anexe especificações ou protótipos se forem relevantes. Depois clique em <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-2.jpg" alt="Descreva o objetivo de negócio" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Resolva as primeiras decisões.</strong> A Think4Ever aponta conflitos e escolhas em aberto na sua descrição — como incompatibilidade de stack, o ORM, o modelo de pagamento e os canais de notificação. Escolha a opção pretendida em cada item para que o design não dependa de suposições ocultas e clique em <strong>Submit</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-3.jpg" alt="Resolva as primeiras decisões" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Percorra as rodadas de Análise de Requisitos.</strong> Cada rodada faz perguntas mais específicas — por exemplo, como os horários de reserva são gerados, como funcionam os depósitos ou se clientes podem reservar sem cadastro. Marque a opção correspondente, adicione sua própria resposta em <strong>Add new item</strong> ou marque <strong>Let AI decide</strong> apenas quando a escolha realmente não importar. Clique em <strong>Submit Answers</strong> após cada rodada.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-4.jpg" alt="Rodada 1 da Análise de Requisitos" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-5.jpg" alt="Rodada 2 da Análise de Requisitos" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li><strong>Aprove o blueprint.</strong> Revise objetivos, papéis, regras, fluxos e decisões técnicas reunidos. Corrija qualquer ponto incompleto ou contraditório e clique em <strong>Approve &amp; Build</strong>. Essa é a passagem da definição do produto para o design gerado.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-6.jpg" alt="Aprove o blueprint" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Escolha um tema.</strong> Selecione o tema visual adequado ao produto. Clique em <strong>Full Demo</strong> para explorar um tema e depois em <strong>Select Theme</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-7.jpg" alt="Escolha um tema" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="7">
<li><strong>Gere a UI.</strong> Inicie a geração da UI e aguarde a conclusão. As telas aparecem à medida que são finalizadas. O AppointFlow obteve 21 telas cobrindo os fluxos de cliente, prestador e administrador.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-8.jpg" alt="Gere as telas de UI" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="8">
<li><strong>Revise as telas.</strong> Abra <strong>UI Designs</strong> e confira a galeria e o protótipo interativo <strong>Preview Designs</strong> em todos os fluxos principais. Corrija telas ausentes ou decisões de produto na Think4Ever antes de começar a codificar.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-9.jpg" alt="Revise as telas de UI" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Etapa 2: Conecte o Codex à Think4Ever</h2>

<p>Você conecta uma única vez. Depois disso, toda sessão do Codex no seu computador consegue ler seus designs da Think4Ever.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>No seu projeto Think4Ever, abra <strong>MCP &amp; Tools &rarr; Codex</strong>.</li>
<li>Clique em <strong>Create token</strong> e copie-o imediatamente. Ele é exibido apenas uma vez. Gerencie ou revogue tokens depois em <strong>API &rarr; Access Tokens</strong>.</li>
<li>Copie o bloco de configuração gerado para o arquivo de configuração do Codex, <code>~/.codex/config.toml</code>. O Codex acessa o servidor HTTP da Think4Ever por meio da ponte mcp-remote. O bloco fica assim, com o endereço do seu servidor e seu token:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>[mcp_servers.think4ever]
command = "npx"
args = [
  "-y", "mcp-remote",
  "https://YOUR_THINK_CELL/mcp",
  "--header", "Authorization: Bearer tf_YOUR_TOKEN"
]</code></pre>
</div>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li>Salve o arquivo e reinicie o Codex. As ferramentas da Think4Ever são carregadas na nova sessão.</li>
<li>Confira a conexão: peça ao Codex para listar suas ferramentas Think4Ever ou informar o nome do seu projeto ativo.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-10.jpg" alt="MCP e Tools — painel Codex na Think4Ever" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Nunca envie o token para o repositório.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Etapa 3: Entregue o briefing de construção ao Codex</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Escolha Build with Codex.</strong> Em UI Designs, clique em <strong>Build UI</strong>. Em <strong>How do you want to build it?</strong>, selecione <strong>Codex</strong>. O Codex constrói no seu computador usando a sua assinatura OpenAI, portanto nenhum crédito da Think4Ever é consumido.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-11.jpg" alt="Escolha Build with Codex em UI Designs" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Copie o briefing.</strong> O painel do Codex recapitula a conexão única (com um link para <strong>Open the connection guide</strong>) e mostra um briefing de construção específico do projeto. Clique em <strong>Copy the brief</strong>. O briefing nomeia seu projeto e conceito e instrui o Codex a carregar o conceito ativo, requisitos técnicos, todos os blocos conceituais e cada design de UI antes de escrever código. Copie-o novamente sempre que trocar de projeto ou reconstruir o conceito.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-12.jpg" alt="Copie o briefing de construção do painel Codex" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Abra uma pasta de projeto vazia.</strong> No Codex, crie ou selecione uma pasta vazia e abra-a como raiz do projeto. O Codex grava a aplicação e as instruções do projeto ali.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-13.jpg" alt="Abra uma pasta de projeto vazia no Codex" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Cole o briefing e envie.</strong> Inicie uma nova tarefa, cole todo o briefing e envie. Deixe o Codex carregar o design da Think4Ever antes de criar qualquer arquivo. O briefing também orienta o Codex a perguntar em vez de adivinhar quando a especificação não estiver clara e a verificar o código contra a lista de hardening da Think4Ever antes de considerar a construção concluída.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-14.jpg" alt="Cole o briefing e envie para o Codex" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Etapa 4: Construa e valide o aplicativo</h2>

<p>O Codex cria a estrutura da aplicação, instala dependências, executa verificações e compara o resultado com o design da Think4Ever. Aprove cada comando somente quando fizer sentido para o seu projeto e ambiente.</p>

<p class="mt-4">Ao concluir, verifique se:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>A stack tecnológica corresponde aos requisitos técnicos na Think4Ever</li>
<li>Cada tela importante na Think4Ever possui uma rota ou estado da aplicação</li>
<li>Papéis, permissões, validações, estados de erro e regras de negócio estão aplicados no código</li>
<li>Layout, formulários, navegação e comportamento responsivo seguem os designs de UI</li>
<li>Testes e build de produção passam, e o app inicia a partir de um checkout limpo</li>
</ul>

<h3 class="text-lg font-bold text-gray-900 mt-6 mb-3">Prompts úteis de acompanhamento</h3>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><em>"Compare o app atual com cada design de UI do Think e liste as diferenças restantes antes de alterar código."</em></li>
<li><em>"Rode os testes e a compilação de produção, corrija falhas e resuma os comandos e resultados."</em></li>
<li><em>"Recarregue as definições de papéis no Think e verifique cada rota quanto à aplicação correta de permissões."</em></li>
</ul>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Solução de problemas</h2>

<p class="mt-4"><strong>O Codex não vê as ferramentas Think4Ever.</strong> Reinicie o Codex após editar <code>config.toml</code>. Se a ponte não iniciar, verifique se Node.js e npx estão instalados.</p>

<p class="mt-4"><strong>Erros de autenticação.</strong> Crie um novo token na Think4Ever, substitua o antigo em <code>config.toml</code> e reinicie o Codex. Revogue qualquer token que tenha sido exposto.</p>

<p class="mt-4"><strong>O Codex abre o design errado.</strong> Copie um novo briefing de construção e confira os IDs do projeto e do conceito.</p>

<p class="mt-4"><strong>O aplicativo se desvia do design.</strong> Peça ao Codex para recarregar as telas e regras de negócio relevantes da Think4Ever antes de editar mais código.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Referências</h2>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><a href="/pt/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Como fazer: Projete no Think, Programe no Claude</a>, o mesmo fluxo com Claude Code</li>
<li><a href="https://learn.chatgpt.com/docs/extend/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Documentação MCP do OpenAI Codex</a></li>
</ul>
</section>

</div>
