---
title: "上下文不等于意图：活蓝图作为 AI 构建软件的系统记录"
seoTitle: "上下文不等于意图：面向 AI 构建软件的活蓝图"
description: "活的、经批准的蓝图如何与 AI 编码智能体互补，以及它为何不同于代码搜索和自动生成的代码仓库维基：面向 AI 构建软件的活文档。"
date: "2026年10月20日"
readTime: "8 分钟阅读"
category: "架构"
author: "Sunil Kishen"
image: "/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">上下文不等于意图：活蓝图作为 AI 构建软件的系统记录</h2>
<p class="text-lg font-medium text-gray-700 mb-6">活的、经批准的蓝图如何与 AI 编码智能体互补，以及它为何与代码搜索和自动生成的代码仓库维基属于不同的类别。可以把它看作 AI 构建软件的活文档</p>

<p>AI 让代码变得廉价，却没有让代码变得正确。</p>

<p class="mt-4">如今，开发者可以让 Claude Code 或 Cursor 在订单界面上添加一个折扣功能，并在一次会话中得到可运行的接口、UI 和测试。难点已经转移。问题不再是“我们能写出来吗？”，而是“这是我们约定要构建的东西吗？它与系统的其余部分契合吗？我们能证明它可以安全发布吗？”编码智能体依据其会话中的内容工作，而人们各自只看到系统的一小部分。双方都没有一份共享的、经批准的记录来说明系统应当是什么样子。</p>

<p class="mt-4">这份记录就是 Think4Ever 所说的<strong>活蓝图</strong>。本文将说明其中包含什么、交付团队中的每一种角色如何使用它、它如何接入团队已在使用的编码智能体，以及为什么它与 Sourcegraph 和 DeepWiki 等代码智能工具属于不同的类别，尽管这三者都能回答有关代码库的问题。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">什么是活蓝图</h2>
<p>每个 Think4Ever 项目都会产出同一组相互关联、可审阅的制品，无论它是从一句业务意图（<strong>从意图开始设计</strong>）出发，还是从现有的代码仓库（<strong>分析现有代码</strong>）出发。共有五大类、十三种制品：</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">类别</th>
<th class="px-6 py-3 border border-gray-200">制品</th>
<th class="px-6 py-3 border border-gray-200">它解决的问题</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">意图</td>
<td class="px-6 py-4 border border-gray-200">需求、概念图、功能架构</td>
<td class="px-6 py-4 border border-gray-200">我们在为谁构建什么？</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">行为</td>
<td class="px-6 py-4 border border-gray-200">业务流程、业务规则、角色与权限</td>
<td class="px-6 py-4 border border-gray-200">它应当如何运作，什么必须始终成立？</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">结构</td>
<td class="px-6 py-4 border border-gray-200">数据对象、集成图与 API、技术架构与图表</td>
<td class="px-6 py-4 border border-gray-200">它由什么构成，数据流向何处？</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">体验</td>
<td class="px-6 py-4 border border-gray-200">UI 设计</td>
<td class="px-6 py-4 border border-gray-200">人们将看到什么？</td>
</tr>
<tr class="bg-white hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">交付与保障</td>
<td class="px-6 py-4 border border-gray-200">需求文档、路线图与构建计划、生产就绪度报告</td>
<td class="px-6 py-4 border border-gray-200">我们交付什么，按什么顺序，是否已经就绪？</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">三个特性使它不只是文档：</p>

<ul class="list-disc pl-5 space-y-3">
<li><strong>它是经过批准的，而不仅仅是生成的。</strong>需求由 ThinkBrain 根据您的目标和回答生成，然后由人审阅、精简并批准。业务规则以通俗语言和简短表达式陈述，带有类型、严重程度以及违规时的行为。例如，“用户名是唯一的业务键”这样的规则带有表达式 <code>!exists(user, user.username)</code>，链接到注册和个人资料流程，并规定一旦违反就返回 400 拒绝。这是业务负责人可以签字、测试人员可以执行的东西。</li>
<li><strong>它是相互关联的。</strong>概念模块链接到界面、流程、数据对象和规则。修改某个模块，您就能在编写任何代码之前，看到它涉及哪些流程、规则和对象。</li>
<li><strong>它在两个方向上都是活的。</strong>从代码出发，可以为从未有过蓝图的系统还原蓝图。从意图出发，则在代码之前产出蓝图。无论哪种方式，外部代码发生变更后重新扫描，都能让蓝图重新保持同步，需求文档也可以通过一次 Rebuild，根据当前状态重新生成。</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg" alt="概念就绪摘要：一段意图为一款 AI 退休规划工具生成了 75 个蓝图条目" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">概念就绪摘要：一段意图为一款 AI 退休规划工具生成了 75 个蓝图条目。</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">一份蓝图，六种角色</h2>
<p>同样的制品服务于截然不同的人。不同之处在于他们的第一步操作。</p>

<div class="space-y-6 mt-6">
<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">开发者：“不必再向每个智能体重复解释您的产品。”</h3>
<p>开发者的痛点在于每次智能体会话的头二十分钟：重新描述数据模型、规则和界面，然后在智能体凭空发明数据结构或破坏调用方时去纠正它。借助通过 MCP 连接的蓝图，智能体会直接拉取概念、数据对象、规则和已规划的 UI，而不是去猜测。在接手现有代码仓库时，开发者会先阅读模块摘要和业务流程，然后才看代码。</p>
<p class="mt-2 text-sm text-gray-500"><strong>首先打开：</strong>概念图与摘要、数据对象、业务规则、UI 设计。<strong>成果：</strong>减少重复提示和返工，智能体不再凭空捏造数据结构，并且在他们已在使用的编辑器中更快上手。</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">架构师和技术负责人：“让您的架构在每个智能体中得到贯彻。”</h3>
<p>当十个智能体并行编写代码时，架构会一次会话一次会话地漂移，而画过一次的图到下一个迭代就已经过时。蓝图让 ERD、API 契约、集成图和具名规则成为每个智能体都读取的事实来源。在批准变更之前，先在蓝图中检查影响，每次发布前运行生产环境加固。</p>
<p class="mt-2 text-sm text-gray-500"><strong>首先打开：</strong>技术架构、数据对象、集成图、概念图。<strong>成果：</strong>架构不只是写在文档里，而是真正得到贯彻，并能更安全地重构和现代化遗留系统。</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">产品和业务经理：“批准意图，确认它已被构建。”</h3>
<p>需求会在幻灯片、工单和代码之间漂移，而且很少有办法核实所交付的内容是否与已批准的内容一致。经理们使用通俗的语言工作：目标、含成功与失败路径的流程、带严重程度的规则，以及可点击的 UI 预览。他们逐阶段批准构建计划，每条规则都可追溯到它所管辖的代码。</p>
<p class="mt-2 text-sm text-gray-500"><strong>首先打开：</strong>需求、业务流程、业务规则、UI 设计。<strong>成果：</strong>交付的内容与已批准的一致，后期意外更少。</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">QA、安全、风险与合规：“审查整个系统，而不仅仅是差异。”</h3>
<p>审查人员越来越多地被要求为无人编写文档的 AI 构建代码签字。蓝图为他们提供：失败路径可直接作为测试大纲的业务流程、以违规行为作为预期结果的规则、可逐个角色测试的角色与权限矩阵、数据流图和安全图，以及按严重程度排序发现项的就绪度报告。</p>
<p class="mt-2 text-sm text-gray-500"><strong>首先打开：</strong>业务流程、业务规则、角色与权限、就绪度报告。<strong>成果：</strong>用于评审和审计的证据，以及对非自己所写代码的可见性。</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">企业管理者：“在扩大 AI 开发规模的同时不失去掌控。”</h3>
<p>CIO、CTO 和 CFO 为 AI 工具和外包交付出资，却无法清楚了解产出是否连贯、是否安全，而系统知识被锁在人员、供应商和聊天记录里。蓝图是跨团队、供应商和智能体的统一受管记录。管理者会在每个候选发布版本上查看就绪度得分和等级，阅读概念摘要，并在预算之前而不是之后要求路线图阶段。</p>
<p class="mt-2 text-sm text-gray-500"><strong>首先打开：</strong>生产就绪度报告、需求文档、路线图阶段。<strong>成果：</strong>在掌控之下获得 AI 投资的回报，知识留在公司内部。</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">咨询与交付合作伙伴：“理解、沉淀、构建、治理。”</h3>
<p>合作伙伴在每个项目中都要重复探索，并在咨询团队和交付团队之间丢失上下文。借助蓝图，他们在第一周就能梳理出客户的现有系统，基于蓝图而不是幻灯片来商定范围，并将蓝图和重建后的规范连同代码一并交接。</p>
<p class="mt-2 text-sm text-gray-500"><strong>首先打开：</strong>功能架构、需求文档、构建计划。<strong>成果：</strong>一套可作为成果对外销售的可重复方法，知识转移给客户。</p>
</div>
</div>

<div class="mt-8 p-6 rounded-xl bg-blue-50/50 border border-blue-100">
<h3 class="text-lg font-bold text-gray-900 mb-2">一次变更，所有角色都参与其中</h3>
<p class="text-sm leading-relaxed text-gray-700">各个角色在同一次变更中相遇。一位销售运营经理批准了一条规则：任何折扣超过 15% 的订单都需要销售经理批准，并且批准记录会与订单关联。几周后，一位开发者让 Claude Code 为通过 API 下达的合作伙伴订单添加批量折扣；智能体通过 Think MCP 读取了该规则。它的方案在 API 路径上自动应用最高 25% 的折扣，因此 Think4Ever 标记了冲突，并展示其对定价 API、订单界面、审批通知和测试的影响。架构师审阅了影响，予以修正并批准。管理者和安全团队能看到记录在案的决策，发布前加固会重新运行。没有任何内容需要重新解释，也没有任何内容未经批准就上线。</p>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">蓝图如何与 Claude Code 和 Cursor 互补</h2>
<p>Think4Ever 并不试图取代编码智能体。Claude Code 回答“我该如何编写这段代码？”，Think4Ever 回答“这个系统应当是什么样子？”两者通过模型上下文协议连接，这是 <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a> 和 <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> 都用来连接外部工具和数据源的开放标准 [<a href="#source-1" aria-label="1 – Anthropic，“Connect Claude Code to tools via MCP”" class="text-blue-600 hover:underline">1</a>, <a href="#source-2" aria-label="2 – Grok Build (Cursor)，“Model Context Protocol (MCP)”" class="text-blue-600 hover:underline">2</a>]。</p>

<p class="mt-4"><strong>运作机制。</strong>您只需通过 <em>MCP &amp; Tools</em> 将智能体一次性连接到项目。随后 Think MCP 会向任何 MCP 客户端提供蓝图：Claude Code、Cursor、Codex、Windsurf 等。智能体会以结构化数据的形式读取概念、流程、规则、数据对象和界面。外部智能体使用您自己的订阅运行，不消耗 Think4Ever 积分。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm bg-white p-4">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-2.jpg" alt="Think MCP 向任何 MCP 客户端提供蓝图" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Think MCP 向任何 MCP 客户端提供蓝图。</figcaption>
</figure>

<p><strong>实践中有何变化。</strong>在一次有记录的 Claude Code 会话中，开发者让智能体在本地构建 UI。智能体没有设计任何东西：它以结构化数据的形式拉取了 21 个成品界面，包括页面标记、全局样式表和一份书面的设计契约，并在 localhost 上得到一个可导航的应用。接着被要求编写服务端方法时，它拉取了一份包含 23 个实体的 ERD 和具名业务规则，并据此编码，无需重新解释。该会话的精简模拟版见<a href="/blog/one-spec-every-agent-unifying-the-agentic-developer-ecosystem-via-think4ever-and-mcp/" class="text-[#1b30a7] hover:underline font-bold">一份规范，所有智能体：通过 Think4Ever 和 MCP 统一智能体开发者生态</a>。</p>

<h3 class="text-xl font-bold text-gray-900 mt-8 mb-4">各个工具的强项所在</h3>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">关注点</th>
<th class="px-6 py-3 border border-gray-200">Claude Code / Cursor</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever 活蓝图</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">编写、重构和测试代码</td>
<td class="px-6 py-4 border border-gray-200">主要负责</td>
<td class="px-6 py-4 border border-gray-200">提供用于构建的规范</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">对产品的记忆</td>
<td class="px-6 py-4 border border-gray-200">每次会话都是全新的上下文，外加开发者自己编写的指令文件：Claude Code 使用 <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">CLAUDE.md</a>，Cursor 使用 <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">.cursor/rules</a> [<a href="#source-3" aria-label="3 – Anthropic，“How Claude remembers your project (CLAUDE.md and auto memory)”" class="text-blue-600 hover:underline">3</a>, <a href="#source-4" aria-label="4 – Grok Build (Cursor)，“Rules”" class="text-blue-600 hover:underline">4</a>]</td>
<td class="px-6 py-4 border border-gray-200">由每个智能体和每个人共享的、持久且经过审阅的模型</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">谁可以阅读和修改</td>
<td class="px-6 py-4 border border-gray-200">开发者</td>
<td class="px-6 py-4 border border-gray-200">开发者、架构师、经理、QA、安全人员、管理者、合作伙伴</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">业务规则与验收标准</td>
<td class="px-6 py-4 border border-gray-200">提示词或代码中有什么就是什么</td>
<td class="px-6 py-4 border border-gray-200">具名的、经批准的规则，附有严重程度和违规时的行为</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">规划工作</td>
<td class="px-6 py-4 border border-gray-200">智能体按任务进行规划</td>
<td class="px-6 py-4 border border-gray-200">按路线图阶段制定构建计划，每一步都注明页面、API、数据、智能体和目标界面；在确认之前不会运行任何内容</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">发布就绪度</td>
<td class="px-6 py-4 border border-gray-200">智能体编写的测试</td>
<td class="px-6 py-4 border border-gray-200">涵盖 9 个支柱的 39 项检查，评分 A 到 E，并通过 MCP 将 Fix findings 交回您的智能体</td>
</tr>
</tbody>
</table>
</div>

<p>这一循环在两个方向上运行。加固发现的问题通过 <em>Fix findings</em> 交给 Claude Code 或 Cursor。在 Think4Ever 之外更改的代码会被重新扫描，使蓝图保持最新。团队可以保留自己偏好的编辑器、智能体和模型；当这些发生变化时，蓝图才是始终保持不变的东西。</p>

<p class="mt-4"><strong>来自指南的实用提示：</strong>对照规划好的 UI，逐个界面地构建。跳过 UI 设计的团队会让编码工具自行发明界面，效果一看便知。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">它与代码搜索和代码仓库维基有何不同</h2>
<p>Sourcegraph 和 DeepWiki 都是出色的产品，也回答了真实的问题。但有必要精确地说明它们回答的是哪些问题。</p>

<p class="mt-4"><strong>Sourcegraph</strong> 是一个企业级的代码搜索和代码智能平台。其 <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Enterprise 方案</a>涵盖“对整个代码库的搜索和导航”、<a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a>（“一个能理解有关代码库的自然语言问题的智能体代码搜索工具”）、用于“跨多个代码仓库和代码托管平台进行大规模代码变更”的 <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a>，以及一个 <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP 服务器</a>，可将 <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a>、Codex 和 <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> 等智能体连接到该实例的代码搜索，支持单租户云或自托管部署，起价为每年 16,000 美元 [<a href="#source-5" aria-label="5 – Sourcegraph，“Pricing (Enterprise plan)”" class="text-blue-600 hover:underline">5</a>&ndash;<a href="#source-8" aria-label="8 – Sourcegraph，“Sourcegraph MCP Server”" class="text-blue-600 hover:underline">8</a>]。如果问题是“这个函数在 4,000 个代码仓库中的哪些地方被调用？”或者“在所有地方修改这个 API 调用”，那么 Sourcegraph 正是为此而生。</p>

<p class="mt-4">来自 Cognition（Devin 背后的团队）的 <strong>DeepWiki</strong> 于 <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">2025 年 5 月推出</a>，旨在“免费将任何公开的 GitHub 代码仓库变成可以与之对话的最新文档”[<a href="#source-9" aria-label="9 – Cognition，“DeepWiki (announcement, May 2025)”" class="text-blue-600 hover:underline">9</a>]。根据 <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Devin 的文档</a>，它“自动生成架构图、文档以及指向源代码的链接”[<a href="#source-10" aria-label="10 – Devin Docs，“DeepWiki”" class="text-blue-600 hover:underline">10</a>]。它的 <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP 服务器</a>为智能体提供三个工具（<code>read_wiki_structure</code>、<code>read_wiki_contents</code> 和 <code>ask_question</code>），对公开代码仓库免费；私有代码仓库则需通过 Devin 账户使用 [<a href="#source-11" aria-label="11 – Devin Docs，“DeepWiki MCP”" class="text-blue-600 hover:underline">11</a>]。如果问题是“帮我快速理解这个代码仓库”，DeepWiki 很难被超越。</p>

<p class="mt-6">两者都是<strong>上下文引擎</strong>。它们读取已有的代码，并对其进行检索或总结。而活蓝图是<strong>意图的系统记录</strong>。区别体现在五个方面。</p>

<ol class="list-decimal pl-5 space-y-4 mt-6">
<li><strong>描述性与规范性。</strong>上下文引擎告诉您代码做了什么。蓝图还说明系统应当做什么，这是由对其负责的人批准的。当代码自动批准最高 25% 的合作伙伴折扣，而已批准的规则规定在没有经理签字的情况下上限为 15% 时，上下文引擎会如实地报告 25%。蓝图则会标记这一冲突。</li>
<li><strong>派生与自有。</strong>由代码生成的维基是根据代码重新生成的；它无法保存代码尚未体现的决策。蓝图制品由业务负责人、架构师和安全人员审阅、编辑并批准，在代码变化时依然保留。</li>
<li><strong>仅限存量项目与双向支持。</strong>代码智能工具需要有代码。蓝图可以从一段意图开始，在代码出现之前就诞生（在退休规划工具的示例中：23 个概念模块、20 个数据对象、11 个业务流程、9 条业务规则、8 个集成和 4 个角色），也可以从现有的代码仓库开始。两者最终都落入同一个模型。</li>
<li><strong>面向开发者与面向所有角色。</strong>搜索结果和链接到代码的维基是为工程师编写的。蓝图则把同一个系统呈现为：面向分析师的流程、面向业务负责人的规则、面向安全人员的权限矩阵、面向工程师的 ERD，以及面向管理者的就绪度等级。</li>
<li><strong>解答与治理。</strong>上下文引擎帮助您回答问题或进行变更。蓝图则增加了围绕变更的环节：执行前展示影响、智能体运行前批准的构建计划，以及发布前附带可导出证据的生产就绪关卡。</li>
</ol>

<p class="text-xs italic text-gray-500 mt-6">Sourcegraph 和 DeepWiki 两列总结了上文引用的供应商页面 [<a href="#sources" class="text-blue-600 hover:underline">5&ndash;11</a>]，核查日期为 2026年10月19日。“否”表示这些页面没有描述相应的功能。</p>

<div class="overflow-x-auto mt-4 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">维度</th>
<th class="px-6 py-3 border border-gray-200">Sourcegraph</th>
<th class="px-6 py-3 border border-gray-200">DeepWiki</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever 活蓝图</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">起点</td>
<td class="px-6 py-4 border border-gray-200">现有代码，企业级规模</td>
<td class="px-6 py-4 border border-gray-200">现有的代码仓库</td>
<td class="px-6 py-4 border border-gray-200">业务意图或现有代码</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">核心产出</td>
<td class="px-6 py-4 border border-gray-200">搜索结果、代码关系图、大规模修改</td>
<td class="px-6 py-4 border border-gray-200">生成的维基、图表、链接到源代码的问答</td>
<td class="px-6 py-4 border border-gray-200">13 种相互关联的制品：需求、流程、规则、角色、数据、架构、UI、计划、就绪度</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">事实来源</td>
<td class="px-6 py-4 border border-gray-200">代码</td>
<td class="px-6 py-4 border border-gray-200">代码</td>
<td class="px-6 py-4 border border-gray-200">已批准的意图，与代码保持同步</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">业务规则</td>
<td class="px-6 py-4 border border-gray-200">如果搜索，可在代码中找到</td>
<td class="px-6 py-4 border border-gray-200">若代码中存在则会解释</td>
<td class="px-6 py-4 border border-gray-200">一等公民，经批准，附有严重程度和违规时的行为</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">主要用户</td>
<td class="px-6 py-4 border border-gray-200">开发者、平台团队</td>
<td class="px-6 py-4 border border-gray-200">开发者</td>
<td class="px-6 py-4 border border-gray-200">每一个交付角色</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">通过 MCP 为智能体提供服务</td>
<td class="px-6 py-4 border border-gray-200">是</td>
<td class="px-6 py-4 border border-gray-200">是</td>
<td class="px-6 py-4 border border-gray-200">是</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">变更前的批准与影响</td>
<td class="px-6 py-4 border border-gray-200">否</td>
<td class="px-6 py-4 border border-gray-200">否</td>
<td class="px-6 py-4 border border-gray-200">是</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">发布就绪关卡</td>
<td class="px-6 py-4 border border-gray-200">否</td>
<td class="px-6 py-4 border border-gray-200">否</td>
<td class="px-6 py-4 border border-gray-200">39 项检查，9 个支柱，A 到 E 级</td>
</tr>
</tbody>
</table>
</div>

<p>通过 MCP 向智能体提供上下文如今已很常见，蓝图并不声称这是自己独有的。它所增加的是：智能体收到的上下文，正是业务所批准的上下文。</p>

<p class="mt-4">这些工具也可以搭配使用。企业可以用 Sourcegraph 搜索庞大的代码资产，用 DeepWiki 熟悉某个开源依赖，而把活蓝图作为其所构建和变更的产品的受管规范。搜索告诉您那里有什么。蓝图告诉您那里应该有什么，并在发布之前检查两者的差异。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">它在整个生命周期中的样子</h2>
<p>蓝图不是被束之高阁的设计阶段交付物。大多数制品在构建、测试和变更阶段仍在发挥作用。</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">时刻</th>
<th class="px-6 py-3 border border-gray-200">没有活蓝图时</th>
<th class="px-6 py-3 border border-gray-200">使用 Think4Ever 的制品时</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">项目启动</td>
<td class="px-6 py-4 border border-gray-200">需求散落在幻灯片和工单中，每个团队的理解各不相同</td>
<td class="px-6 py-4 border border-gray-200">已批准的目标、角色、史诗和用户故事，后续所有制品都由此派生</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">设计评审</td>
<td class="px-6 py-4 border border-gray-200">画过一次的图，到下一个迭代就已过时</td>
<td class="px-6 py-4 border border-gray-200">概念、流程、数据和界面一并生成，并保持关联</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">智能体会话</td>
<td class="px-6 py-4 border border-gray-200">每次会话的前半段都花在重新描述数据模型和规则上</td>
<td class="px-6 py-4 border border-gray-200">智能体通过 MCP 拉取数据结构、规则和界面，并据此构建</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">测试</td>
<td class="px-6 py-4 border border-gray-200">根据已编写的代码反推测试用例</td>
<td class="px-6 py-4 border border-gray-200">测试用例取自已批准的流程和规则违规路径</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">发布</td>
<td class="px-6 py-4 border border-gray-200">凭信心决定上线与否</td>
<td class="px-6 py-4 border border-gray-200">就绪度得分、等级和排序后的发现项，修复交给智能体</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">变更与新人上手</td>
<td class="px-6 py-4 border border-gray-200">阅读代码，询问还留下来的人</td>
<td class="px-6 py-4 border border-gray-200">阅读摘要和流程，在蓝图中检查影响，重新扫描以保持同步</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">设计制品指南中的两个示例让这一点更加具体：</p>

<div class="space-y-4">
<p><strong>从代码还原蓝图。</strong>公开的 OpenAPI Petstore 是一个没有设计文档的 Spring Boot API，它从 GitHub 导入（26 个文件）。Think4Ever 还原出 10 个界面、10 个业务流程、11 条业务规则、6 个数据对象、4 个角色和 4 个模块。诸如“会话令牌在签发一小时后过期”之类的规则以通俗语言呈现，可供业务负责人确认或修正。源代码仓库未做任何改动。</p>

<p><strong>以证据把关发布。</strong>Natter 是一款用 Lovable 构建的 React 消息应用，看起来已经完成。就绪度审查在不到六分钟内读取了 86 个文件，并给出 57 分、D 级。最主要的发现是缺少服务端授权：身份由客户端提供，因此任何用户都可以冒充任何人。该发现通过 Fix findings 交给了智能体，而不是流入生产环境。</p>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-3.jpg" alt="Natter 的生产就绪度报告：86 个文件，得分 57，D 级" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Natter 的生产就绪度报告：86 个文件，得分 57，D 级。</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">开始使用</h2>
<ol class="list-decimal pl-5 space-y-3 mt-4">
<li><strong>选择您的入口。</strong>新产品从意图开始；已有产品则让<em>分析现有代码</em>指向某个代码仓库和分支。</li>
<li><strong>审阅并批准。</strong>与负责人一起过一遍需求、流程和规则。与业务负责人一起大声读出这些规则；它们往往是最常被隐含的决策。</li>
<li><strong>连接您的智能体。</strong>将 Think MCP 一次性添加到 Claude Code、Cursor 或 Codex，并让智能体在编写代码之前，先拉取概念、数据结构和规则。</li>
<li><strong>为发布把关。</strong>运行生产环境加固，将未通过的检查交回您的智能体，并重建需求文档，使规范与所交付的内容一致。</li>
</ol>

<p class="mt-6">完整的操作指引，附带每个阶段和每种角色的截图，见<a href="/zh/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">设计制品指南</a>。</p>

<p class="mt-4 font-semibold text-gray-800">AI 智能体编写代码。活蓝图让代码保持连贯，并受到治理。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">来源</h2>
<p class="text-xs text-gray-400 mb-4">供应商页面核查日期为 2026年10月19日。</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-500">
<li id="source-1">Anthropic，“<a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Connect Claude Code to tools via MCP</a>” &mdash; <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/mcp</a></li>
<li id="source-2">Grok Build (Cursor)，“<a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Model Context Protocol (MCP)</a>” &mdash; <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/mcp</a></li>
<li id="source-3">Anthropic，“<a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">How Claude remembers your project (CLAUDE.md and auto memory)</a>” &mdash; <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/memory</a></li>
<li id="source-4">Grok Build (Cursor)，“<a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Rules</a>” &mdash; <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/rules</a></li>
<li id="source-5">Sourcegraph，“<a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Pricing (Enterprise plan)</a>” &mdash; <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/pricing</a></li>
<li id="source-6">Sourcegraph，“<a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a>” &mdash; <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/deep-search</a></li>
<li id="source-7">Sourcegraph，“<a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a>” &mdash; <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/batch-changes</a></li>
<li id="source-8">Sourcegraph，“<a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sourcegraph MCP Server</a>” &mdash; <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/api/mcp</a></li>
<li id="source-9">Cognition，“<a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki (announcement, May 2025)</a>” &mdash; <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://cognition.com/blog/deepwiki</a></li>
<li id="source-10">Devin Docs，“<a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki</a>” &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki</a></li>
<li id="source-11">Devin Docs，“<a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki MCP</a>” &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki-mcp</a></li>
<li id="source-12">Think4Ever，“<a href="/zh/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">让蓝图发挥作用（设计制品指南）</a>” &mdash; <a href="/zh/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">https://think4ever.com/tutorials/design-artifacts-guide/</a></li>
</ol>
</section>

</div>
