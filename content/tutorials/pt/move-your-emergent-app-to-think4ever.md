---
title: 'Leve seu app Emergent para o Think4Ever e receba um relatório de Production Hardening'
seoTitle: 'Do Emergent ao Think4Ever: Production Hardening'
date: '2026-12-17'
description: 'Exporte o código do seu app Emergent, importe no Think4Ever e receba um relatório de Production Hardening com pontuação, achados citados e correções.'
author: 'Sunil'
category: 'Migração'
readTime: '6 min de leitura'
hideThumbnail: true
---

<section>
<p class="mt-4">Exporte seu código uma vez, importe uma vez e deixe nove agentes revisores verificarem. Você recebe uma pontuação de prontidão, um veredito para cada verificação e os arquivos por trás de cada achado.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-summary.png" width="1511" height="636" alt="Resumo de prontidão para produção de um relatório de exemplo: pontuação 33, nota E, com 14 reprovadas, 20 alertas, 2 aprovadas e 3 não aplicáveis" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Antes de começar</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Um projeto Emergent em um plano pago. No plano gratuito, o Emergent mostra os arquivos, mas não os entrega.</li>
<li>Uma conta no GitHub</li>
<li>Uma conta no Think4Ever. <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Cadastre-se em think4ever.com</a>. O plano gratuito, Think Free, não tem taxa de plataforma e inclui 500 créditos e um projeto, usado com sua própria chave de IA.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">O que é migrado</h2>

<p class="mt-4">Apenas seu código: a parte web em React e o servidor em Python. Não é preciso configurar um banco MongoDB para receber o relatório.</p>
<p class="mt-4">Registros, arquivos enviados, a chave de IA do Emergent e a página de login do Emergent permanecem no Emergent.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passo 1: tire o código do Emergent</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>No Emergent, abra seu projeto.</li>
<li>Clique em <strong>+</strong> no canto inferior esquerdo da caixa de mensagem e escolha <strong>Save to GitHub</strong>.</li>
<li>Permita que o Emergent use sua conta do GitHub, escolha ou crie um repositório e clique em <strong>Save</strong>. Anote a branch, se for solicitada.</li>
<li>Abra o repositório no GitHub. Se for <strong>público</strong>, copie o endereço. Se for <strong>privado</strong>, escolha <strong>Code → Download ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-save-to-github.png" width="1234" height="421" alt="O menu + da caixa de mensagem do Emergent com Save to GitHub destacado" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Save to GitHub fica no menu + da caixa de mensagem.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passo 2: traga o código para o Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>No Think4Ever, crie um novo projeto. Na primeira tela, encontre <strong>Production hardening</strong> e escolha <strong>Harden a project</strong>.</li>
<li>Escolha de onde vem o código:
<ul class="list-disc pl-6 mt-2 space-y-2">
<li><strong>Public GitHub URL</strong> para um repositório público. Cole o endereço e escolha a branch em que você salvou.</li>
<li><strong>Upload a ZIP</strong> para um repositório privado. Escolha o ZIP do passo 1.</li>
</ul>
</li>
<li>Clique em <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/think4ever-onboarding.png" width="1256" height="424" alt="Primeira tela do Think4Ever com o cartão Production hardening destacado" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Escolha Production hardening, não Analyze existing code.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/hardening-import-options.png" width="1512" height="684" alt="Escolha do código a reforçar, com Upload a ZIP e Public GitHub URL destacados" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Escolha o ZIP ou o endereço público do GitHub.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/upload-zip.png" width="852" height="330" alt="Envio do projeto como ZIP, com um arquivo escolhido e o botão Import destacado" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Com um ZIP: escolha o arquivo e depois Import.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passo 3: deixe a revisão rodar</h2>

<p class="mt-4">A revisão começa sozinha após a importação. Primeiro, o Think4Ever mapeia seu app: a tecnologia (React, Python e MongoDB), fluxos de negócio, papéis, permissões e objetos de dados.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/building-concept.png" width="724" height="160" alt="Mensagem: o conceito está sendo construído a partir do seu código, e a revisão de Production Hardening começa logo em seguida" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Depois, nove agentes revisores percorrem a lista de verificação, um por área: segurança, configuração e ambiente, confiabilidade e tratamento de erros, dados e banco de dados, observabilidade, desempenho e escalabilidade, compilação, deploy e operações, testes e qualidade, e privacidade e conformidade.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/review-in-progress.png" width="1512" height="696" alt="Revisão em andamento em 44%, com áreas concluídas marcadas e resultados aparecendo na lista" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">As verificações aparecem à medida que cada área termina. Você pode fechar a janela e a revisão continua.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Os valores do seu .env ficam fora da revisão.</strong> Os revisores veem apenas os nomes das variáveis. O repositório inteiro nunca é enviado ao modelo.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passo 4: leia seu relatório</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Comece pelo resumo no topo. Ele mostra sua pontuação e nota, o número de verificações por status e os problemas mais urgentes.</li>
<li>Use os filtros acima da lista. Abra primeiro <strong>Failed</strong> e depois <strong>Warnings</strong>.</li>
<li>Abra uma verificação para ver o achado, os arquivos e linhas envolvidos e a correção recomendada.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-checklist.png" width="890" height="758" alt="Lista do relatório com filtros de reprovadas, alertas, aprovadas e não aplicáveis, mostrando as verificações de segurança" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">A lista de verificação de um relatório de exemplo de outro app, com os filtros no topo.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">O que significa cada status</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Passed (aprovada)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">O código mostra que a verificação é atendida.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Warning (alerta)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Atendida em parte, com uma severidade.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Failed (reprovada)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Não atendida, com uma severidade.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Not applicable (não aplicável)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Não se aplica ao seu app. Fica fora da pontuação.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">O que significa cada nota</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900">Nota</th><th class="py-3 px-4 font-semibold text-gray-900">Pontuação</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top">A</td>
<td class="py-3 px-4 text-gray-800 align-top">90 ou mais</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">B</td>
<td class="py-3 px-4 text-gray-800 align-top">75 a 89</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">C</td>
<td class="py-3 px-4 text-gray-800 align-top">60 a 74</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">D</td>
<td class="py-3 px-4 text-gray-800 align-top">40 a 59</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">E</td>
<td class="py-3 px-4 text-gray-800 align-top">Abaixo de 40</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Como a pontuação é calculada</h3>

<p class="mt-4">Uma verificação aprovada vale um, um alerta vale meio e uma reprovada vale zero. A pontuação é esse total como porcentagem de todas as verificações avaliadas.</p>

<p class="mt-4">O relatório de exemplo tem 2 aprovadas, 20 alertas e 14 reprovadas: (2 + 10) ÷ 36 = <strong>33</strong>. A severidade não altera a pontuação. Use-a para decidir o que corrigir primeiro.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">O que observar com atenção em um app Emergent</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Acesso ao banco de dados:</strong> trate como urgentes os achados sobre como o código lida com a string de conexão ou a senha do MongoDB.</li>
<li><strong>Login:</strong> se seu app usa a página de login do Emergent, planeje a sua própria. Os achados de segurança mostram se páginas e dados estão protegidos.</li>
<li><strong>Uploads e tarefas agendadas:</strong> aqui, achados de confiabilidade e dados costumam exigir armazenamento de arquivos ou mover o trabalho para outro lugar.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passo 5: corrija os achados</h2>

<p class="mt-4">Corrija um achado com <strong>Fix this check</strong>, dentro da verificação aberta. Ou clique em <strong>Fix findings</strong> no fim do relatório para enviar todas as reprovadas mais os alertas críticos e altos, até 12 por vez.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-this-check.png" width="754" height="630" alt="Uma verificação aberta com o achado, a evidência, a recomendação e o botão Fix this check destacado" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Uma verificação aberta: achado, evidência, recomendação e Fix this check.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-findings.png" width="1512" height="42" alt="Barra no fim do relatório com o número de achados prontos para correção e o botão Fix findings destacado" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Fix findings envia juntos os mais importantes.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Escolha quem corrige</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900"></th><th class="py-3 px-4 font-semibold text-gray-900">Agentes Think4Ever (modo DEV)</th><th class="py-3 px-4 font-semibold text-gray-900">Sua própria ferramenta de código via MCP</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>O que você faz</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Leia as mudanças planejadas e clique em <strong>Confirm &amp; Apply</strong> ou <strong>Reject</strong>.</td>
<td class="py-3 px-4 text-gray-800 align-top">Copie o pedido de correção no Claude Code, Cursor, Codex ou outra ferramenta MCP.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Onde o código muda</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">No seu workspace do Think4Ever</td>
<td class="py-3 px-4 text-gray-800 align-top">Na sua cópia local</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Custo</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Créditos do Think4Ever</td>
<td class="py-3 px-4 text-gray-800 align-top">Sua própria assinatura, sem créditos</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Antes da próxima revisão</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Nada a fazer</td>
<td class="py-3 px-4 text-gray-800 align-top">Importe o código alterado novamente, ou a revisão avaliará o código antigo.</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/choose-fixer.png" width="787" height="811" alt="Como você quer corrigir: Claude Code, Cursor, Codex ou os agentes Think4Ever no modo DEV" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Escolha sua ferramenta ou os agentes Think4Ever.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/confirm-and-apply.png" width="502" height="811" alt="Mudanças planejadas listadas arquivo por arquivo, com os botões Reject e Confirm and Apply" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">O plano lista cada arquivo. Nada muda até você confirmar.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>As correções não aparecem sozinhas no Emergent.</strong> Os agentes não fazem commit por você. Para salvá-las, faça commit e push pela janela <strong>Version Control</strong>. Se continuar desenvolvendo no Emergent, puxe lá a versão mais recente do GitHub antes de usar Save to GitHub de novo, para as duas cópias não entrarem em conflito.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passo 6: execute de novo e exporte o relatório</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Clique em <strong>Run again</strong>. A nova revisão mostra se as correções funcionaram.</li>
<li>Compare a nova pontuação com execuções anteriores no histórico.</li>
<li>Repita os passos 5 e 6 até ficar satisfeito com o resultado.</li>
<li>Clique em <strong>PDF</strong> para exportar o relatório e compartilhar.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/run-again-pdf.png" width="766" height="290" alt="Topo do relatório com uma seta para Run again e o botão PDF destacado" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Run again e PDF ficam no canto superior direito do relatório.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passo 7: Publique o app</h2>

<p class="mt-4">Seu app ainda não está online. Abra <strong>Publish App</strong> (no Dev Mode fica no menu <strong>Run</strong>; no Design Mode, em <strong>MCP &amp; Tools</strong>), escolha um endereço e clique em <strong>Publish</strong>. Leva de um a dois minutos e o app roda com HTTPS. Se o seu app usa Supabase, conecte-o na mesma janela. Cada projeto que você mantém usa 90 créditos por mês; o Think Free inclui um projeto sem custo.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bom saber</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>A revisão lê apenas o código.</strong> Ela não compila, executa nem testa seu app e não vê as configurações do seu banco de dados. Arquivos acima de 400 KB não são lidos.</li>
<li><strong>Não é uma certificação SOC 2.</strong> É uma evidência do que foi verificado. SEC-03, SEC-09, PRIV-01 e PRIV-02 cobrem controles examinados em auditorias SOC 2 e GDPR.</li>
<li><strong>Não substitui uma varredura de segurança nem um teste de invasão.</strong> Use-os junto com o relatório.</li>
<li><strong>É possível automatizar.</strong> Chame <code>POST /v1/projects/{id}/hardening/run</code> com um token que tenha o escopo <code>agents:submit</code>. Ler os resultados exige <code>projects:read</code>.</li>
</ul>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Perguntas</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Quanto tempo leva uma revisão?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Depende do seu código. O relatório de exemplo levou 3 minutos e 45 segundos para 86 arquivos.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Com que frequência devo executar?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Depois de cada rodada de correções e antes de cada lançamento.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Posso fazer isso no plano gratuito do Emergent?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Não. Save to GitHub exige um plano pago do Emergent.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Meus registros e uploads são migrados?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Não. Apenas o código é importado.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>O Think4Ever é afiliado ao Emergent?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Não.</p>
</div>
</details>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Continue lendo</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><a href="https://think4ever.com/docs/production_hardening/" class="text-blue-600 hover:underline">Documentação do Production Hardening</a></li>
<li><a href="/tutorials/add-co-developers-and-collaborators/" class="text-blue-600 hover:underline">Como adicionar codesenvolvedores e colaboradores ao seu projeto</a></li>
<li><a href="/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Como criar uma aplicação a partir da intenção no Think4Ever</a></li>
<li><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Compare o Think4Ever com outros criadores de apps com IA</a></li>
</ul>

</section>
