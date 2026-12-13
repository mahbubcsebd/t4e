---
title: "NSA 建议立即过渡到后量子密码学，以保护国家安全系统"
seoTitle: "后量子安全迁移：落实 NSA 的 PQC 建议"
date: '2026-12-07'
description: "找出您代码中会被量子计算机破解的密码学用法，了解哪些必须更改、何时更改，并获得与原代码并排对照的修改后代码。"
author: 'Sunil'
category: "安全"
readTime: "8 分钟阅读"
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">来源：<a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">NSA 新闻稿：NSA 建议立即过渡到后量子密码学</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>马里兰州米德堡 — NSA 建议国家安全系统（NSS）的所有者、运营者和供应商立即加快向后量子密码学（PQC）的过渡。推迟现代化会使敏感信息暴露在风险之中，增加成本，并扰乱关键任务系统。</p>
<p class="mt-4">Frontier SI 公司已与美国政府接洽，负责任地披露了近期的发现，这些发现影响到当前使用的部分密码系统的安全。这一威胁，加上对量子计算的既有担忧，对保护敏感信息的密码系统构成了重大威胁。NSS、关键基础设施，以及现代技术的几乎所有其他方面，都依赖密码学来实现安全通信和可信系统。对手已经在收集加密信息，等能力成熟后再行解密。</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">以上文字引自 NSA 新闻稿。Think4Ever 与 NSA 没有隶属关系，也未获其背书。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Ever 中的后量子安全迁移</h2>

<p class="mt-4">找出您代码中会被量子计算机破解的密码学用法，了解哪些必须更改、何时更改，并获得与原代码并排对照的修改后代码，其中附有每项更改的理由。</p>

<p class="mt-4">RSA、Diffie-Hellman 和所有椭圆曲线算法都可以被大型量子计算机破解，无论密钥长度多大。今天被记录下来的流量和文件，日后可以被解密，签名日后也可以被伪造。取代它们的标准已经发布（用于密钥交换的 ML-KEM，用于签名的 ML-DSA 和 SLH-DSA），NIST 也已确定了日期：传统算法在 2030 年之后弃用，2035 年之后不再允许使用。</p>

<p class="mt-4">迁移会读取代码库及其设置，并回答四个问题：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>哪里使用了密码学，具体到文件和行？</li>
<li>其中哪些会被量子计算机破解，哪些在今天就已经薄弱？</li>
<li>在您所用的语言和库中，每种用法该用什么替代？</li>
<li>更改之后，代码是什么样子？</li>
</ul>

<p class="mt-4">它分三步完成。扫描会列出每一处引用，相同的代码总是得到相同的列表。随后，评审智能体会阅读发现项周围的代码，并写下列表无法呈现的内容：每个密钥保护什么、对端是谁、什么将不再适配。最后，应您的请求，转换智能体会修改代码。<strong>在您下达指示之前，不会触碰您的工作区。</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 1 步：启用该功能</h2>

<p class="mt-4">迁移是一项可选功能，在您启用之前处于关闭状态。打开项目列表，进入 <strong>API Keys &amp; Usage</strong>，找到 <strong>Additional capabilities</strong> 卡片。启用 <strong>Post-Quantum Security Migration</strong>。该设置会立即保存，并归属于您的账户。</p>

<p class="mt-4">从此刻起，迁移会出现在两个位置：创建项目时作为一条路径，以及每个项目内的 <strong>MCP &amp; Tools → Quality → Migration Assessment</strong> 下。</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="已启用 Post-Quantum Security Migration 的 Additional capabilities 卡片" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 2 步：从新项目开始</h2>

<p class="mt-4">创建一个项目。起始界面会询问您想做什么，请选择 <strong>Migration assessment</strong>。该卡片会列出您已启用的迁移。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="带有 Migration assessment 路径的新项目起始界面" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">接着说明代码的来源：GitHub 代码仓库、ZIP 文件，或您自己的版本控制。对于 GitHub，请粘贴地址和分支，然后点击按钮。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="带有 GitHub 地址和分支的代码来源步骤" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">您无需再做其他操作。代码会被导入，项目读取并构建其蓝图，然后迁移评估会以默认选项自行启动。扫描完成后窗口会打开，并随着评审智能体的工作逐步填充。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="导入后自行启动的迁移评估" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 3 步：或者在已有项目中开始</h2>

<p class="mt-4">在已有代码的项目中，打开 <strong>MCP &amp; Tools</strong>，并在 <strong>Quality</strong> 分组中选择 <strong>Migration Assessment</strong>。</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="MCP and Tools 的 Quality 分组中的 Migration Assessment" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">首次运行之前，窗口会询问两件事。<strong>Policy</strong> 是用来检查代码的规则集。各权威机构的意见并不一致，因此需要由您选择其一：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong>（默认）：ML-KEM-768 和 ML-DSA-65、混合密钥交换，AES-128 和 SHA-256 仍可接受。</li>
<li><strong>CNSA 2.0</strong>，适用于美国国家安全系统：仅限 ML-KEM-1024 和 ML-DSA-87，AES-256，SHA-384。</li>
<li><strong>European profile</strong>：后量子算法始终与传统算法配合使用。</li>
</ul>

<p class="mt-4">第二项是<strong>数据需要保密多久</strong>，这无法从代码中读出。如果数据在十年后仍然敏感，那么今天被记录下来的流量就是主要风险，应优先处理密钥交换。如果您不确定，请保留默认值。</p>

<p class="mt-4">点击 <strong>Start the assessment</strong>。它需要几分钟，并且不会更改您代码中的任何内容。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="首次运行前带有两项选择和开始按钮的窗口" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 4 步：阅读结果</h2>

<p class="mt-4">左侧是结论。数字是 0 到 100 的就绪度，字母是等级；旁边是预估的工作量，以及本次运行所采用的选项。彩色磁贴按迁移的难易程度，从轻到重对所有发现项进行分类：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum：</strong>标准的后量子或混合算法，以及已具备这些算法的运行时。</li>
<li><strong>Not affected：</strong>对称密码和哈希。列出它们是为了让清单完整，它们不计入就绪度。</li>
<li><strong>Tests &amp; docs：</strong>测试、示例和文档。与产品代码分开存放。</li>
<li><strong>Waits：</strong>公共网站证书、尚无最终标准的协议、硬件、第三方代码。已发现并列出，但不更改。</li>
<li><strong>Settings：</strong>固定的曲线列表、TLS 版本限制。改一行或删去即可。</li>
<li><strong>Upgrade：</strong>运行时或库的较新版本已经支持后量子。</li>
<li><strong>Replace：</strong>用标准的对应算法替换签名和密钥协商。</li>
<li><strong>Weak today：</strong>旧的协议版本、已被破解的哈希、过短的密钥、与代码一起保存的密钥。无论量子计算机如何发展，这些都应优先处理。</li>
<li><strong>Redesign：</strong>公钥加密和密钥封装。没有可直接替换的方案，设计需要更改。</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="已完成的评估：左侧为结论，右侧为模块" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 5 步：对同一批发现项的三种视图</h2>

<p class="mt-4"><strong>Quantum status</strong> 显示在所有发现项中，有多少会被量子计算机破解，有多少在今天就已薄弱，又有多少已经安全。</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="Quantum status 卡片" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What it protects</strong> 按用途对同一批发现项分类：连接、存储的数据、签名、令牌、密钥和证书、库。</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="What it protects 卡片" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What comes when</strong> 将它们排到所选策略的日程上。密钥交换和加密排在最前，因为今天被记录的内容日后可能被解密；其次是签名；尚无标准的排在最后。点击这些卡片中的任意一行，右侧的列表就只显示与之匹配的发现项。</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when：发现项与所选策略日期的对照" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 6 步：库、计划和尺寸</h2>

<p class="mt-4"><strong>Libraries and tools</strong> 会列出发现的每个加密库、运行时和服务器，并说明是什么使其支持后量子，通常是一个版本号。</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="Libraries and tools，每项都附有其将变成什么" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Migration plan</strong> 将工作按顺序排列：先移除今天就已薄弱的部分，升级并放开设置，替换密钥交换和签名，重新设计公钥加密，并同步更新测试和文档。最后一步，即证书、硬件和供应商，则要在代码之外决定。</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="What it protects 和 What comes when 卡片" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">后量子密钥和签名比它们所取代的大得多。表格 <strong>How much larger keys and signatures become</strong> 给出了具体数字，便于您对照检查数据库列、令牌和缓冲区。</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="带有策略日期的 What comes when 卡片" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 7 步：模块和发现项</h2>

<p class="mt-4">右侧列出代码库的各个模块，最难的排在最前。打开其中一个，即可阅读评审笔记：该模块如何使用密码学、在代码中发现的风险（具体到文件和行），以及工作的先后顺序。</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="已打开的模块：带有文件和行的风险，以及应做的事" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What was found</strong> 选项卡是完整的清单。每个条目都显示它是什么、将变成什么、出现的次数和位置。您可以按名称搜索、按分组或模块筛选，也可以从三种视图之一进入此处。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="What was found，已筛选到日程中的一行" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 8 步：更改代码</h2>

<p class="mt-4">结论下方是 <strong>Convert the code</strong> 按钮。转换会首先确定多个文件所依赖的内容，例如新的密钥格式及其由哪个文件定义。然后每个文件由一个智能体进行修改，最后再检查一遍，确保修改后的文件仍能彼此契合。</p>

<p class="mt-4"><strong>Converted code</strong> 选项卡显示结果。顶部是针对整个项目做出的决定。左侧是文件；右侧是并排显示的原版和修改后的版本。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="Converted code：针对整个项目的决定、文件和对照" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="并排显示的原代码和转换后的代码" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">对照区上方列出了每项更改及其理由，评审笔记则说明哪些内容留给人工处理，以及原因。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="每项更改及其理由，以及评审笔记" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">到目前为止，您的工作区没有任何变化。您可以将任一版本下载为 ZIP，或点击 <strong>Use the converted code</strong>，将修改后的文件放入工作区。<strong>Put the original back</strong> 可撤销该操作。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 9 步：带走结果</h2>

<p class="mt-4">页眉中的 <strong>PDF</strong> 按钮可将整个评估导出为报告。在计划下方，<strong>Take the inventory with you</strong> 提供两个文件：一份 CycloneDX 格式的密码学物料清单，每个条目都附有文件和行；以及同一份清单的电子表格。</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="Libraries and tools 表格，令牌和运行时行" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">如需对照另一种策略检查代码，请在 <strong>Assess again with other choices</strong> 下选择它，然后点击 <strong>Run again</strong>。之前的评估仍保留在底部的列表中。</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="Libraries and tools 表格，前几行" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">它涵盖什么，又留给您什么</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>它读取项目中的源代码和设置。它无法查看封闭的第三方产品、硬件模块或实时网络流量的内部。</li>
<li>公共网站证书暂时仍为传统算法：没有任何公共证书颁发机构为 Web 服务器签发后量子证书。您自己的证书颁发机构所签发的证书则可以迁移。</li>
<li>SAML、WebAuthn、DNSSEC 和 Kerberos 尚无最终的后量子标准。它们会被发现并列出，但不会更改。</li>
<li>如果某种语言或库尚无已发布的后量子支持，结果只是一条备注，而不会更改代码。</li>
<li>当交换的另一方不在项目中（合作伙伴、其他团队、设备）时，代码保持不变，并有一条备注说明谁必须先行迁移。</li>
<li>请像评审任何上线前的更改一样评审修改后的代码，并从评审笔记开始。</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">检查内容</h2>

<p class="mt-4">十个分组共六十四项检查：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>代码中的公钥算法：</strong>RSA、Diffie-Hellman、椭圆曲线；曲线和密钥长度；每种用法的用途。</li>
<li><strong>对称密码、哈希、随机性：</strong>薄弱的密码和哈希、模式、密钥的随机源。</li>
<li><strong>已有的后量子代码：</strong>标准发布之前的 Kyber 和 Dilithium、参数集、混合方案的构建方式。</li>
<li><strong>协议和令牌：</strong>TLS 版本和组、SSH、VPN、JWT、SAML、电子邮件和文件加密。</li>
<li><strong>设置、基础设施、依赖项：</strong>Web 服务器、数据库、邮件服务器、云密钥、容器、库版本。</li>
<li><strong>代码仓库中的密钥和证书：</strong>密钥文件、密钥命令、写入代码的密钥、密钥封装。</li>
<li><strong>暴露与优先级：</strong>现在记录、日后解密；日后伪造；所选策略的日期。</li>
<li><strong>更改会破坏什么：</strong>字段和缓冲区大小、Cookie 中的令牌、存储的数据、其他各方、硬件。</li>
<li><strong>再次更改的能力：</strong>算法名称集中在一处、与数据一同存储的算法标记。</li>
<li><strong>沿途遇到的旧有弱点：</strong>过短的密钥、旧版 TLS、SHA-1、没有签名的令牌。</li>
</ul>

<p class="mt-8 text-gray-600"><strong>准备好检查您的代码了吗？</strong>请在 <a href="/zh/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> 免费开始，启用 <strong>Post-Quantum Security Migration</strong>，并运行您的第一次评估。</p>
</section>
