---
title: "Spec Drift: a falha silenciosa do código agêntico"
description: "Contexto não garante conformidade: por que agentes de código precisam do design e como a Gap Analysis alinha o código à intenção."
date: "23 de novembro de 2026"
readTime: "6 min de leitura"
category: "Produto"
author: "Sunil Kishen"
image: "/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Dar a um agente de código contexto detalhado — até mesmo um design completo — não significa que ele construirá a aplicação que você pretendia. Ele construirá algo que funciona, enquanto se desvia silenciosamente da especificação. Chamamos isso de desvio de especificação (spec drift), e não será o agente quem vai avisar você.</p>
<p class="mt-4">Criamos o think4ever Gap Analysis, nosso recurso mais recente, para capturar esse problema. Veja o que ele encontrou em um projeto real.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">O que encontramos</h2>
<p>Conectamos um projeto real de cliente ao Claude Code por meio do servidor Think MCP. Todo o design estava disponível para leitura do agente: mais de 100 telas, 34 fluxos de negócio, 92 regras de negócio, 26 perfis e 126 objetos de dados. O Claude Code leu tudo e construiu o app fase por fase.</p>
<p class="mt-4">Em seguida, medimos o código em relação ao design. A primeira análise de uma fase encontrou 72% do design no código. A primeira análise da fase seguinte encontrou 8%.</p>
<p class="mt-4">Não era um prompt fraco nem uma especificação incompleta. O agente tinha tudo. As lacunas são do tipo que parecem prontas, mas não estão:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Telas e campos ausentes, enquanto as telas principais funcionavam.</li>
<li>Fluxos que paravam no caminho feliz, sem construir exceções, aprovações e etapas posteriores.</li>
<li>Regras de negócio não aplicadas, mesmo estando no design que o agente leu.</li>
<li>Funções com os nomes corretos e corpos vazios, que parecem concluídas em um resumo.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Por que isso acontece</h2>
<p>Essa não é uma falha de uma ferramenta específica. É como os agentes de código atuais funcionam:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Eles otimizam para "está rodando".</strong> Compiladores, testes e o navegador dizem ao agente que o código funciona. Nada diz a ele que o código está completo.</li>
<li><strong>O contexto se perde, então o código se desvia da especificação.</strong> Um design real é grande. Ao longo de uma sessão longa, partes dele saem da memória de trabalho do agente, e suposições plausíveis preenchem as lacunas. A perda de contexto é a causa; o desvio de especificação é o resultado.</li>
<li><strong>"Pronto" é autodeclarado.</strong> O próprio agente decide quando parar e avalia o próprio trabalho.</li>
</ul>
<p class="mt-4">Velocidade e contexto não significam conformidade. O desvio de especificação é silencioso: sem uma verificação independente em relação ao design, a distância entre "está rodando" e "é o que planejamos" permanece invisível até os usuários encontrarem.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">O design é a estrutura de controle</h2>
<p>Esse é o argumento mais forte para projetar primeiro. Sem um design, a codificação agêntica é improvisada: o agente inventa telas, dados e fluxos conforme avança, e ninguém consegue dizer o que falta porque nada define o que deveria existir.</p>
<p class="mt-4">Com um design na think4ever, "pronto" passa a ter definição. Mas apenas entregar o design ao agente dá apenas contexto. Uma estrutura de controle também precisa de um ciclo de feedback que meça o código em relação ao design e devolva as lacunas. É exatamente isso que a Gap Analysis acrescenta.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Apresentando a think4ever Gap Analysis</h2>
<p>Gap Analysis é o nosso mais novo recurso na think4ever. Ele mostra o que foi construído e o que ainda falta: compara seu design na think4ever com o código do seu projeto e atribui um percentual a cada parte dele.</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Cada parte do design recebe uma pontuação:</strong> telas até o nível de cada campo e botão, fluxos de negócio passo a passo, objetos de dados, regras de negócio, endpoints de API, perfis e muito mais. Vermelho indica em grande parte ausente; laranja, parcialmente construído; verde, construído.</li>
<li><strong>Toda pontuação traz um motivo:</strong> o que foi encontrado, o que está faltando e o próprio trecho de código com a lacuna sinalizada.</li>
<li><strong>Achados viram tarefas:</strong> "Criar tarefas a partir dos achados" coloca cada lacuna no quadro de tarefas, com uma subtarefa para cada ponto pendente.</li>
<li><strong>Funciona direto no seu agente de código:</strong> Claude Code, Cursor ou Codex podem iniciar uma análise, ler as lacunas e corrigi-las via MCP — por exemplo, "Feche as lacunas desta tarefa e verifique novamente."</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">O ciclo fechado</h2>
<p class="rounded-xl bg-[#eaf1ff] px-5 py-4 text-center text-sm font-bold text-[#1b30a7] md:text-base">Projetar &rarr; Construir &rarr; Trazer o código de volta &rarr; Gap Analysis &rarr; Tarefas &rarr; Corrigir &rarr; Verificar novamente</p>
<ol class="list-decimal pl-6 mt-6 space-y-3">
<li><strong>Projete na think4ever:</strong> conceito, fluxos, dados, regras e telas de UI.</li>
<li><strong>Construa</strong> com o Claude Code via MCP, ou com Cursor, Codex ou os agentes da think4ever.</li>
<li><strong>Traga o código de volta</strong> para a think4ever e execute a Gap Analysis em relação ao design.</li>
<li><strong>Crie a lista de tarefas</strong> a partir dos achados.</li>
<li><strong>Entregue as tarefas ao Claude Code</strong> para corrigir e depois traga o código corrigido de volta.</li>
<li><strong>Verifique novamente</strong> e repita até que as partes essenciais fiquem verdes.</li>
</ol>
<p class="mt-4">O agente de código executa o trabalho. O design decide quando está concluído.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Na prática: um projeto real passando pelo ciclo</h2>
<p>As telas abaixo vêm de um projeto real de cliente — um ERP de manufatura projetado na think4ever e codificado pelo Claude Code via MCP — percorrendo esse ciclo. Detalhes de identificação foram desfocados.</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Fase</th><th class="py-3 px-4 font-bold border-b border-gray-200">Primeira análise</th><th class="py-3 px-4 font-bold border-b border-gray-200">Após fechar lacunas</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Fase 2</td><td class="py-3 px-4">72%</td><td class="py-3 px-4">94% um dia depois</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Fase 3</td><td class="py-3 px-4">8%</td><td class="py-3 px-4">87%, depois 95% dois dias depois</td></tr>
</tbody>
</table>
</div>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg" alt="Gap Analysis na think4ever: cada análise salva por data e fase, com a pontuação de cada parte do design." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cada análise é armazenada por data e fase: a Fase 3 foi de 8% para 87% e para 95%, e a Fase 2 de 72% para 94%.</figcaption>
</figure>
<p class="mt-4">Em 95%, todos os 90 itens da fase estavam construídos. Ainda assim, a análise encontrou o que mais importa: regras de negócio. Confirmar um plano de corte não o travava conforme projetado, e a regra "sem mistura de cores em um enfesto" não tinha caminho de rejeição no código. Essas são as lacunas que passam em uma demonstração e falham em produção — e o critério próprio de "pronto" do agente não as apontou.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-2.jpg" alt="Resultado de 95% da Gap Analysis: 90 itens verificados, com as lacunas restantes de regras destacadas no resumo." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">A análise em 95%: 90 itens conferidos contra mais de 1.100 arquivos, com as lacunas restantes de regras destacadas no resumo.</figcaption>
</figure>
<p class="mt-4">Os 65 pontos em aberto restantes viraram 65 tarefas com 53 subtarefas, sem acionar um agente nem gastar créditos. As tarefas são entregues ao Claude Code para correção, o código volta e a Gap Analysis verifica novamente.</p>
<figure class="my-8">
<div class="w-full md:max-w-md mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-3.jpg" alt="Caixa de diálogo Criar tarefas a partir dos achados, transformando 65 pontos em aberto em 65 tarefas com 53 subtarefas." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Criar tarefas a partir dos achados: cada lacuna vira uma tarefa para a equipe ou para o agente de código.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">A lição principal</h2>
<p>Não peça a um agente de código para julgar se ele construiu o que você pretendia. Entregue a ele um design e meça o código em relação a esse design, todas as vezes.</p>
<p class="mt-4">Agentes de código são rápidos e capazes, e um design via MCP os torna muito melhores. Mas, mesmo com contexto completo, eles não entregam a aplicação planejada de forma confiável sozinhos. O design define o que "pronto" significa. A Gap Analysis mede isso, transforma as lacunas em tarefas e fecha o ciclo até o código estar em conformidade com o design.</p>
<p class="mt-4">Experimente a think4ever Gap Analysis no seu próprio projeto: <a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">think4ever.com/docs/gap_analysis/</a></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Saiba mais</h2>
<ul class="list-disc pl-6 space-y-2">
<li><a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Documentação da Gap Analysis</a>: como rodar uma análise, ler os resultados e fechar as lacunas</li>
<li><a href="/pt/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Tutorial: Projete no Think, Programe no Claude</a>: conecte o Claude Code ao seu design na think4ever via MCP</li>
<li><a href="https://think4ever.com/docs/mcp_claude_code/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP com Claude Code</a>: configuração e ferramentas</li>
<li><a href="/pt/blog/white-paper-think-design-redefining-the-ai-coding-harness-for-enterprise-software-development/" class="text-[#1b30a7] hover:underline font-medium">White paper: Think Design, Redefinindo a Estrutura da Codificação com IA</a>: por que o design é o guia de execução</li>
<li><a href="/pt/blog/architecture-first-agentic-development-with-think4ever/" class="text-[#1b30a7] hover:underline font-medium">Desenvolvimento agêntico orientado à arquitetura com think4ever</a></li>
<li><a href="/pt/tutorials/design-artifacts-guide/" class="text-[#1b30a7] hover:underline font-medium">Colocando o Blueprint em Prática</a>: usando artefatos de design da think4ever ao longo do SDLC</li>
</ul>
</section>
</div>
