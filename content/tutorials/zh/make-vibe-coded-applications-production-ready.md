---
title: "操作指南：让 Vibe 编码的应用达到生产就绪"
date: '2026-10-15'
seoTitle: "如何让 Vibe 编码的应用达到生产就绪（检查清单）"
description: "审核 AI 构建的应用在安全、配置、可靠性、数据和部署方面的表现，并在上线前补齐缺失之处。"
category: "开发"
readTime: "6 分钟阅读"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<p class="mb-6"><a href="#step-by-step" class="text-blue-600 hover:underline font-medium">已经了解原因？直接跳到分步说明 &rarr;</a></p>

<h2 class="text-2xl font-bold text-gray-900 mb-4">为什么 Vibe 编码的应用还不适合企业使用</h2>

<p>Lovable 和 Emergent 等 AI 应用构建器可以在数小时内把一个想法变成可运行的应用。这种速度来自于构建<strong>理想路径</strong>：即每位用户行为规范、每项服务都能响应、流量始终很低的流程。企业应用则必须经受住滥用、依赖项故障和流量高峰，并且仍能让接手的工程师维护。</p>

<p class="mt-4">为了尽快让演示跑起来，Vibe 编码的应用常常走一些不属于企业系统的捷径：</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>前端直接与数据库通信。</strong>浏览器直接读写数据，仅靠数据库的行级规则保护。没有服务器层来执行业务逻辑、检查权限或校验输入。</li>
<li><strong>信任放在浏览器里。</strong>身份、角色或价格由客户端提供，因此用户可以随意更改。</li>
<li><strong>密钥和设置被硬编码。</strong>API 密钥写在代码里，配置也没有按环境加以区分。</li>
<li><strong>故障没有被处理。</strong>没有重试、回退或友好的错误提示，堆栈跟踪还会泄露给用户。</li>
<li><strong>没有人能看到发生了什么。</strong>没有结构化日志、错误跟踪或指标。</li>
<li><strong>它只为一位用户而建。</strong>当应用运行在多台服务器上时，内存中的状态会失效，列表也没有分页。</li>
<li><strong>没有通往生产的路径。</strong>没有带版本的数据库迁移、CI 流水线、备份、测试或运维手册。</li>
</ul>

<p class="mt-4">构建器自带的发布前扫描有所帮助，但它们检查的是单个平台的安全设置，并不涵盖更广泛的企业要求：配置、可靠性、数据、可观测性、性能、部署、测试和隐私。</p>

<p class="mt-4"><strong>Think4Ever Production Hardening</strong> 填补了这一空白。它会对照生产就绪检查清单审核任何代码库，无论它来自 Lovable、Emergent、编码智能体还是传统团队。您会得到一个分数、每项发现的引用证据，以及需经您批准后才会应用的修复。</p>

<p class="mt-4">延伸阅读：<a href="/zh/blog/from-prototype-to-production-think4ever-hardening/" class="text-blue-600 hover:underline">从原型到生产</a>和 <a href="/docs/production_hardening/" class="text-blue-600 hover:underline">Production Hardening 文档</a>。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Production Hardening 检查什么</h2>

<p>评审涵盖九大支柱。每个支柱都有自己的评审智能体和一组检查项。</p>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200">支柱</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">检查内容</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Vibe 编码应用中的典型缺口</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">安全</td>
<td class="p-3 border border-gray-200">11</td>
<td class="p-3 border border-gray-200">过于宽松的行级安全、没有服务器端授权、会话薄弱、密钥暴露、没有速率限制或安全标头</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">数据与数据库</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">没有带版本的迁移、连接数不受限制、缺少约束和索引、没有备份</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">可观测性</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">没有结构化日志、关联 ID、错误跟踪或指标</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">可靠性与错误处理</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">未处理的异常、泄露的堆栈跟踪、依赖项失败时没有回退</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">性能与可扩展性</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">跨实例失效的内存状态、未分页的列表、N+1 查询、请求中的慢速工作</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">构建、部署与运维</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">未固定版本的运行时、没有 CI 流水线、以 root 运行并内置密钥的容器、没有运维手册</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">配置与环境</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">硬编码的参数、未经校验的环境变量、配置漂移</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">测试与质量</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">自动化测试覆盖很少或完全没有</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">隐私与合规</td>
<td class="p-3 border border-gray-200">2</td>
<td class="p-3 border border-gray-200">个人数据未最小化或未加密、没有删除途径、敏感操作没有审计追踪</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">每个支柱都有自己的检查清单，包含 ID、检查要求和默认严重程度。其中 Security 支柱最大：</p>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-1.jpg" alt="Security 支柱检查清单（SEC-01 至 SEC-11）" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">全部九个支柱的检查清单见 <strong>Full checklist</strong> 选项卡。</p>

<p class="mt-4">每项检查会得到四种结果之一，并附有其理由，以及所依据的文件和行范围：</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Passed：</strong>满足该检查。</li>
<li><strong>Warning：</strong>部分缺口，附带严重程度。</li>
<li><strong>Failed：</strong>明确的缺口，附带严重程度。</li>
<li><strong>Not applicable：</strong>该检查不适用于您的技术栈，例如没有向客户端暴露的数据库时的行级安全。</li>
</ul>

<p class="mt-6"><strong>Production Readiness Score</strong> 是适用检查中通过项所占的比例，警告按一半计算，评级从 A 到 E：</p>

<div class="my-6 p-4 bg-gray-50 rounded-xl border border-gray-200 font-mono text-sm text-gray-800 overflow-x-auto whitespace-pre-wrap">
\text{score} = 100 \times \frac{\text{passed} + 0.5 \times
\text{warnings}}{\text{passed} + \text{warnings} + \text{failed}}
</div>

<p class="mt-4">严重程度不会改变分数，它决定修复的先后顺序。</p>

<figure class="my-8 max-w-md mx-auto">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-2.jpg" alt="生产就绪评分等级（A 至 E）" class="w-full h-auto" />
</div>
</figure>

<p class="mt-6"><strong>博客中的示例：</strong>一个用 Lovable 构建的 React 消息应用 <strong>Natter</strong>（86 个文件），在不到六分钟内完成评审，得分 <strong>57，评级 D</strong>。最紧迫的发现是用户身份完全由浏览器提供，因此任何用户都可以冒充他人。由于该应用没有数据库，只关注行级安全的扫描什么也发现不了。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-3.jpg" alt="Natter 的 Production Hardening 评审" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8" id="step-by-step"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-6">分步说明</h2>

<h3 class="text-xl font-bold text-gray-900 mb-4">第 1 步：启动一个加固项目</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>在 Think4Ever 的入门界面（<em>“What do you need to understand or change?”</em>）中，选择 <strong>Production hardening &rarr; Harden a project</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-4.jpg" alt="在入门界面选择 Production hardening" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>
<strong>通过以下三种方式之一导入代码库：</strong>
<ul class="list-disc pl-5 space-y-2 mt-2">
<li><strong>Upload a ZIP：</strong>使用本地项目，无需连接源代码管理账户</li>
<li><strong>Public GitHub URL：</strong>粘贴公开的代码仓库链接并选择分支</li>
<li><strong>Connect a repository：</strong>使用凭据授权 GitHub、GitLab、Bitbucket、Git 或 SVN 代码仓库</li>
</ul>
<p class="mt-2">对于 Lovable 或 Emergent 应用，请连接其同步到的 GitHub 代码仓库，或将代码导出为 ZIP。</p>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-5.jpg" alt="导入要加固的代码库" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">第 2 步：让 Think4Ever 绘制系统图</h3>

<p>Think4Ever 会检测技术栈，并构建项目的概念：业务流程（包含每一步的角色、界面和数据）、角色与权限，以及数据对象。各项检查都对照这张图来评分，因此评审了解的是应用本应实现什么，而不仅仅是代码的外观。评审会等待该图完成后再开始。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-6.jpg" alt="根据您的代码库构建概念" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">第 3 步：运行评审</h3>

<p>每个支柱对应一个评审智能体，逐项完成其检查。每个智能体都会读取概念摘要、文件树和关键文件，例如依赖清单、Dockerfile、CI 配置、README 和入口点，并且可以请求更多源文件。进度实时更新，运行期间您可以关闭窗口。</p>

<p class="mt-4">评审是对<strong>源代码的静态阅读</strong>。它不会构建、运行或测试您的应用。<code>.env</code> 文件中的值对评审智能体是隐藏的，它们只能看到变量名称。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-7.jpg" alt="评审您的代码库是否可投入生产" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">第 4 步：阅读报告</h3>

<p>报告头部显示分数和评级、各状态的检查数量、对最紧迫问题的通俗摘要、检测到的技术栈、已扫描的文件数量，以及所用的模型。请使用 <strong>Report Filters</strong> 显示失败、警告、通过或不适用的检查。每项结果都会引用其所依据的文件和行。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-8.jpg" alt="生产就绪分数和发现摘要" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">使用 <strong>PDF</strong> 可导出报告，供您的团队或审计人员使用。历次运行都保存在评审历史中。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-9.jpg" alt="完整评审报告和 Run again" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">第 5 步：修复发现的问题</h3>

<p>点击 <strong>Fix findings</strong> 可修复每项失败的检查，以及严重和高严重程度的警告，每次最多 12 项；或点击 <strong>Fix this check</strong> 修复单项发现。然后选择由谁来完成：</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-10.jpg" alt="点击 Fix findings" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-11.jpg" alt="选择修复发现问题的方式" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200"></th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Think4Ever 开发智能体</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">您自己的编码智能体</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">方式</td>
<td class="p-3 border border-gray-200">在 Think4Ever 内以 DEV 模式运行</td>
<td class="p-3 border border-gray-200">将修复请求复制到 Claude Code、Cursor 或 Codex</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">控制</td>
<td class="p-3 border border-gray-200">显示一份计划，列出它将创建、更改或删除的每个文件，以及每项更改修复了哪些检查。在您点击 <strong>Confirm &amp; Apply</strong> 之前，不会有任何更改</td>
<td class="p-3 border border-gray-200">您的工具按其自身的批准规则编辑您的本地副本</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">费用</td>
<td class="p-3 border border-gray-200">使用 Think4Ever 积分</td>
<td class="p-3 border border-gray-200">使用您自己的订阅，不消耗 Think4Ever 积分</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">保存结果</td>
<td class="p-3 border border-gray-200">写入工作区文件。请在 <strong>Version Control</strong> 中提交并推送</td>
<td class="p-3 border border-gray-200">重新运行评审前，请将修复后的代码重新导入 Think4Ever</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-12.jpg" alt="审阅计划的更改并 Confirm &amp; Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">面向外部工具的修复请求包含发现的问题、证据、建议，以及用于获取完整结果和评分规则的 Think MCP 调用。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">第 6 步：每次发布前重新运行</h3>

<p>每轮修复之后以及每次发布之前，请点击 <strong>Run again</strong>。新一轮运行会检验您的修复，并发现回退，例如重新出现的密钥或被移除的授权检查。您也可以通过 REST API（<code>POST /v1/projects/{id}/hardening/run</code>）或 MCP 启动运行，例如从 CI 流水线中启动。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">推荐的生产路径</h2>

<ol class="list-decimal pl-6 space-y-2 mt-4">
<li>运行构建器自带的安全扫描，例如 Lovable 的发布前检查。</li>
<li>使用 Think4Ever 在全部九个支柱上加固应用。</li>
<li>每次发布前重新运行 Think4Ever 评审。</li>
<li>重大发布前进行渗透测试。</li>
</ol>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">常见问题</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>这会取代我的构建器内置的扫描吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>不会。请继续使用它。Production Hardening 涵盖全部九个支柱，而不仅是安全，并且适用于任何来源的代码。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>这份报告是 SOC 2 认证吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>不是。它是对所检查内容和发现的证据，有助于 SOC 2 和 GDPR 评审，但并不是独立审计师出具的鉴证。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>它能取代渗透测试吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>不能。它在不运行应用的情况下阅读源代码。重大发布前请进行渗透测试。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>我的代码会怎样？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>评审只读取导入到您 Think4Ever 工作区的副本。它绝不会连接您的电脑或原始代码仓库。评审智能体看到的是摘要、文件树和有限的一部分文件，其中 <code>.env</code> 的值被隐藏。超过 400 KB 的文件绝不会被读取。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>我必须在 Think4Ever 内修复所有问题吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>不必。您可以将发现的问题发送到 Claude Code、Cursor 或 Codex，并在您自己的环境中修复，而不消耗 Think4Ever 积分。如需连接您的工具，请参阅 <a href="/zh/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">操作指南：在 Think 中设计，在 Claude 中编码</a>。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>修复之后分数会提高吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>请重新运行评审。每次运行都会连同其分数和结论一起保存，让您可以跟踪进展并发现回退。</p>
</div>
</details>
</div>
</section>

</div>
