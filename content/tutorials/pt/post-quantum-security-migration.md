---
title: 'NSA recomenda transição imediata para criptografia pós-quântica'
seoTitle: 'Migração de Segurança Pós-Quântica: Alerta PQC da NSA'
date: '2026-12-07'
description: 'Encontre a criptografia no seu código que um computador quântico quebra, veja o que precisa mudar e até quando, e compare lado a lado.'
author: 'Sunil'
category: 'Segurança'
readTime: '8 min de leitura'
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">Fonte: <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Comunicado de imprensa da NSA: NSA Advises Immediate Transition to Post-Quantum Cryptography</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>FORT MEADE, Md. — A NSA recomenda que proprietários, operadores e fornecedores de National Security Systems (NSS) acelerem imediatamente a transição para a criptografia pós-quântica (PQC). Adiar a modernização expõe informações sensíveis, eleva custos e compromete sistemas críticos de missão.</p>
<p class="mt-4">Empresas de Frontier SI colaboraram com o governo dos EUA para divulgar de forma responsável descobertas recentes que afetam a segurança de alguns sistemas criptográficos atualmente em uso. Essa ameaça, somada às preocupações já existentes com a computação quântica, representa um risco significativo aos sistemas criptográficos que protegem dados sensíveis. Os NSS, a infraestrutura crítica e praticamente todos os demais aspectos da tecnologia moderna dependem da criptografia para comunicações seguras e sistemas confiáveis. Adversários já estão coletando informações criptografadas para descriptografá-las assim que essa capacidade estiver disponível.</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">O texto acima é citado do comunicado de imprensa da NSA. A Think4Ever não é afiliada nem endossada pela NSA.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Migração de Segurança Pós-Quântica na Think4Ever</h2>

<p class="mt-4">Encontre no seu código a criptografia que um computador quântico consegue quebrar, veja o que precisa mudar e até qual prazo, e obtenha o código alterado lado a lado com o original, acompanhado do motivo de cada mudança.</p>

<p class="mt-4">RSA, Diffie-Hellman e todo algoritmo de curvas elípticas podem ser quebrados por um computador quântico de grande porte, em qualquer tamanho de chave. Tráfego e arquivos gravados hoje podem ser decifrados depois, e assinaturas podem ser falsificadas no futuro. Os padrões substitutos já estão publicados (ML-KEM para troca de chaves, ML-DSA e SLH-DSA para assinaturas), e o NIST definiu as datas: algoritmos clássicos ficam obsoletos após 2030 e proibidos após 2035.</p>

<p class="mt-4">A migração lê uma base de código e suas configurações e responde a quatro perguntas:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Onde a criptografia é usada, com arquivo e linha?</li>
<li>Qual parte dela um computador quântico quebra e qual já é fraca hoje?</li>
<li>O que substitui cada uso na linguagem e biblioteca que você utiliza?</li>
<li>Como o código fica depois da alteração?</li>
</ul>

<p class="mt-4">Funciona em três etapas. Uma varredura lista todas as referências; o mesmo código gera sempre a mesma lista. Em seguida, agentes revisores leem o código ao redor dos achados e registram o que uma lista simples não mostra: o que cada chave protege, quem está do outro lado e o que deixará de caber. Por fim, sob sua solicitação, agentes de conversão alteram o código. <strong>Seu espaço de trabalho não é alterado até você autorizar.</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 1: Ative o recurso</h2>

<p class="mt-4">A migração é uma capacidade opcional e fica desligada até que você a ative. Abra a lista de projetos, acesse <strong>API Keys &amp; Usage</strong> e localize o cartão <strong>Additional capabilities</strong>. Ligue <strong>Post-Quantum Security Migration</strong>. A configuração é salva na hora e pertence à sua conta.</p>

<p class="mt-4">A partir desse momento, a migração aparece em dois lugares: como um caminho ao criar um projeto e dentro de todo projeto em <strong>MCP &amp; Tools → Quality → Migration Assessment</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="Cartão Additional capabilities com Post-Quantum Security Migration ativado" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 2: Comece com um novo projeto</h2>

<p class="mt-4">Crie um projeto. A tela inicial pergunta o que você deseja fazer; escolha <strong>Migration assessment</strong>. O cartão exibe os nomes das migrações que você ativou.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="Tela inicial de um novo projeto com o caminho Migration assessment" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Em seguida, informe de onde vem o código: um repositório GitHub, um arquivo ZIP ou seu próprio controle de versão. Para GitHub, cole o endereço e o branch e clique no botão.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="Etapa de origem do código com endereço GitHub e branch" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Não é preciso fazer mais nada. O código é importado, o projeto o lê e constrói seu blueprint, e então a avaliação de migração começa sozinha com as opções padrão. A janela abre ao concluir a varredura e vai sendo preenchida enquanto os revisores trabalham.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="Avaliação de migração iniciada automaticamente após a importação" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 3: Ou comece em um projeto que você já tem</h2>

<p class="mt-4">Em um projeto que já possui código, abra <strong>MCP &amp; Tools</strong> e escolha <strong>Migration Assessment</strong> no grupo <strong>Quality</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="Migration Assessment no grupo Quality de MCP e Tools" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Antes da primeira execução, a janela pergunta duas coisas. <strong>Policy</strong> é o conjunto de regras contra o qual o código é verificado. As autoridades não adotam exatamente os mesmos critérios, então você escolhe uma política:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong> (padrão): ML-KEM-768 e ML-DSA-65, troca de chaves híbrida, AES-128 e SHA-256 permanecem aceitos.</li>
<li><strong>CNSA 2.0</strong>, para sistemas de segurança nacional dos Estados Unidos: apenas ML-KEM-1024 e ML-DSA-87, AES-256 e SHA-384.</li>
<li><strong>Perfil europeu</strong>: um algoritmo pós-quântico é sempre usado em conjunto com um algoritmo clássico.</li>
</ul>

<p class="mt-4">A segunda escolha é <strong>por quanto tempo os dados devem permanecer secretos</strong>, informação que não pode ser inferida pelo código. Se os dados ainda forem sensíveis daqui a dez anos, tráfego gravado hoje é o risco principal e a troca de chaves tem prioridade. Se não souber, mantenha o padrão.</p>

<p class="mt-4">Clique em <strong>Start the assessment</strong>. Leva alguns minutos e não altera nada no seu código.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="Janela antes da primeira execução com as duas escolhas e o botão iniciar" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 4: Leia o resultado</h2>

<p class="mt-4">O lado esquerdo exibe o veredicto. O número é o índice de prontidão de 0 a 100 e a letra é a nota; ao lado ficam o esforço estimado e as opções usadas na execução. Os blocos coloridos organizam tudo o que foi encontrado conforme a facilidade da migração, do mais leve ao mais complexo:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum:</strong> algoritmos pós-quânticos ou híbridos padrão e runtimes que já contam com eles.</li>
<li><strong>Not affected:</strong> cifras simétricas e hashes. São listados para manter o inventário completo e não contam na pontuação de prontidão.</li>
<li><strong>Tests &amp; docs:</strong> testes, exemplos e documentação. Mantidos separados do código de produto.</li>
<li><strong>Waits:</strong> certificados web públicos, protocolos sem padrão finalizado, hardware e código de terceiros. Encontrados e listados, sem alteração.</li>
<li><strong>Settings:</strong> lista fixa de curvas, limite de versão de TLS. Uma linha muda ou é removida.</li>
<li><strong>Upgrade:</strong> uma versão mais recente do runtime ou biblioteca já traz suporte pós-quântico.</li>
<li><strong>Replace:</strong> assinaturas e acordo de chaves com substituto padrão equivalente.</li>
<li><strong>Weak today:</strong> versões antigas de protocolo, hashes quebrados, chaves curtas, chaves guardadas no código. Estes vêm primeiro independentemente da computação quântica.</li>
<li><strong>Redesign:</strong> criptografia de chave pública e encapsulamento de chave. Não há substituição direta; o design muda.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="Avaliação concluída com o veredicto à esquerda e os módulos à direita" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 5: Três visões dos mesmos achados</h2>

<p class="mt-4"><strong>Quantum status</strong> mostra quanto do que foi encontrado é quebrado por um computador quântico, quanto já está fraco hoje e quanto já é seguro.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="Cartão Quantum status" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What it protects</strong> organiza os mesmos achados por finalidade: conexões, dados armazenados, assinaturas, tokens, chaves e certificados, bibliotecas.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="Cartão What it protects" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What comes when</strong> distribui tudo no calendário da política escolhida. Troca de chaves e criptografia vêm primeiro, porque o que for gravado hoje pode ser decifrado depois; assinaturas vêm em seguida; o que ainda não tem padrão fica por último. Clique em qualquer linha nesses cartões para filtrar a lista à direita apenas pelos achados correspondentes.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when: os achados no calendário da política escolhida" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 6: Bibliotecas, plano e tamanhos</h2>

<p class="mt-4"><strong>Libraries and tools</strong> nomeia cada biblioteca criptográfica, runtime e servidor encontrado e explica o que garante suporte pós-quântico — muitas vezes um número de versão.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="Bibliotecas e ferramentas, cada uma com sua equivalência" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Migration plan</strong> ordena o trabalho: remover o que já é fraco hoje, atualizar e flexibilizar configurações, substituir troca de chaves e assinaturas, reprojetar criptografia de chave pública e atualizar testes e documentação. A última etapa — certificados, hardware e fornecedores — é decidida fora do código.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="Cartões What it protects e What comes when" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Chaves e assinaturas pós-quânticas são bem maiores que as atuais. A tabela <strong>How much larger keys and signatures become</strong> informa os números exatos, para que colunas de banco de dados, tokens e buffers possam ser conferidos com eles.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="Cartão What comes when com as datas da política" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 7: Módulos e achados</h2>

<p class="mt-4">O lado direito lista os módulos da base de código, com os mais difíceis primeiro. Abra qualquer um para ler as notas do revisor: o que o módulo faz com criptografia, os riscos encontrados no código com arquivo e linha e a ordem das ações.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="Um módulo aberto: riscos com arquivo e linha e o que fazer" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">A aba <strong>What was found</strong> é o inventário completo. Cada entrada mostra o que é, no que se transforma, quantas vezes ocorre e onde. Pesquise por nome, filtre por grupo ou módulo, ou venha para cá diretamente de uma das três visões.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="What was found filtrado para uma linha do calendário" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 8: Altere o código</h2>

<p class="mt-4">Abaixo do veredicto fica o botão <strong>Convert the code</strong>. A conversão define primeiro o que depende de mais de um arquivo — por exemplo, o novo formato de chave e qual arquivo o define. Depois, um agente por arquivo realiza as alterações, e uma revisão final verifica se os arquivos alterados continuam encaixando entre si.</p>

<p class="mt-4">A aba <strong>Converted code</strong> mostra o resultado. No topo ficam as decisões tomadas para todo o projeto. À esquerda ficam os arquivos; à direita, a versão original e a alterada lado a lado.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="Converted code: decisões para todo o projeto, arquivos e comparação" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="Código original e convertido lado a lado" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Acima da comparação, cada mudança vem listada com seu motivo, e as notas de revisão explicam o que ficou para uma pessoa decidir e por quê.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="Cada mudança com seu motivo e notas de revisão" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Até aqui seu espaço de trabalho não foi alterado. Baixe qualquer uma das versões em ZIP ou clique em <strong>Use the converted code</strong> para aplicar os arquivos alterados ao espaço de trabalho. <strong>Put the original back</strong> desfaz a substituição.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Etapa 9: Leve o inventário com você</h2>

<p class="mt-4">O botão <strong>PDF</strong> no cabeçalho gera toda a avaliação como relatório. Abaixo do plano, <strong>Take the inventory with you</strong> oferece dois arquivos: uma lista de materiais criptográficos (CBOM) no formato CycloneDX, com arquivo e linha de cada entrada, e o mesmo inventário em planilha.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="Tabela de bibliotecas e ferramentas, linhas de token e runtime" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Para conferir o código contra outra política, selecione-a em <strong>Assess again with other choices</strong> e clique em <strong>Run again</strong>. Avaliações anteriores ficam salvas na lista ao final.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="Tabela de bibliotecas e ferramentas, primeiras linhas" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">O que cobre e o que deixa com você</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Lê o código-fonte e as configurações do projeto. Não enxerga dentro de produtos fechados de terceiros, módulos de hardware ou tráfego de rede ao vivo.</li>
<li>Certificados web públicos continuam clássicos por enquanto: nenhuma autoridade certificadora pública emite certificados pós-quânticos para servidores web. Certificados da sua própria autoridade interna já podem migrar.</li>
<li>SAML, WebAuthn, DNSSEC e Kerberos ainda não têm padrão pós-quântico finalizado. São detectados e listados, sem alteração.</li>
<li>Quando uma linguagem ou biblioteca ainda não lançou suporte pós-quântico, o resultado traz uma nota em vez de alterar o código.</li>
<li>Quando a outra ponta de uma troca não está no projeto (um parceiro, outra equipe, um dispositivo), o código é mantido e uma nota indica quem precisa migrar primeiro.</li>
<li>Revise o código alterado como revisaria qualquer mudança antes de ir para produção, começando pelas notas de revisão.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">O que é verificado</h2>

<p class="mt-4">Sessenta e quatro verificações em dez grupos:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Algoritmos de chave pública no código:</strong> RSA, Diffie-Hellman, curvas elípticas; curva e tamanho da chave; finalidade de cada uso.</li>
<li><strong>Cifras simétricas, hashes e aleatoriedade:</strong> cifras e hashes fracos, modos de operação, origem da aleatoriedade das chaves.</li>
<li><strong>Código pós-quântico já presente:</strong> implementações pré-padrão Kyber e Dilithium, conjuntos de parâmetros e construção de esquemas híbridos.</li>
<li><strong>Protocolos e tokens:</strong> versões e grupos TLS, SSH, VPN, JWT, SAML, criptografia de e-mail e de arquivos.</li>
<li><strong>Configurações, infraestrutura e dependências:</strong> servidores web, bancos de dados, servidores de e-mail, chaves em nuvem, contêineres e versões de bibliotecas.</li>
<li><strong>Chaves e certificados no repositório:</strong> arquivos de chave, comandos de geração, chaves escritas no código e encapsulamento de chaves.</li>
<li><strong>Exposição e prioridade:</strong> risco de capturar agora para decifrar depois, falsificar depois e prazos da política selecionada.</li>
<li><strong>O que a mudança pode quebrar:</strong> tamanhos de campo e buffer, tokens em cookies, dados armazenados, terceiros e hardware.</li>
<li><strong>Capacidade de migrar novamente:</strong> nomes de algoritmos centralizados e marcador de algoritmo armazenado junto aos dados.</li>
<li><strong>Fragilidades antigas encontradas no caminho:</strong> chaves curtas, TLS antigo, SHA-1 e tokens sem assinatura.</li>
</ul>

<p class="mt-8 text-gray-600"><strong>Pronto para verificar seu código?</strong> Comece grátis em <a href="/pt/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, ative <strong>Post-Quantum Security Migration</strong> e execute sua primeira avaliação.</p>
</section>