---
title: "操作指南：将现有代码转化为活蓝图"
date: '2026-10-10'
description: "了解 Think4Ever 如何分析您现有的代码仓库，并生成一整套与代码保持同步的设计工件。"
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">概述</h2>
<p>借助 AI 助手，开发者编写代码的速度前所未有，但往往以牺牲架构背景和业务规则为代价。人工代码评审和测试能发现一部分问题，但它们依赖的设计文档需要有人手动维护。Think4Ever 会分析您现有的代码仓库，并创建一份<strong>活蓝图（Living Blueprint）</strong>：一整套与代码保持同步的设计工件。</p>

<p class="mt-4">Think4Ever 会根据您的代码构建：</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>需求规格说明</strong></li>
<li><strong>功能架构：</strong>每一个界面和流程，端到端呈现</li>
<li><strong>应用技术架构：</strong>前端 UI、后端 API 和数据模型，每个模块都对应到其文件</li>
<li><strong>概念图：</strong>界面和构建模块的系统图，附有通俗易懂的摘要</li>
<li><strong>业务流程</strong>和<strong>业务规则</strong></li>
<li><strong>UI 设计</strong>和<strong>数据对象</strong></li>
<li><strong>Roles &amp; Permissions</strong>，以及集成图、API 端点、状态与生命周期事件、作业、环境和配置</li>
</ul>

<p class="mt-4">可用它来帮助开发者上手、在修改系统之前对其进行评审，或者将现有应用引入 Think4Ever，使后续工作始终忠于设计。</p>

<p class="mt-4">本指南以公开的 <a href="https://github.com/OpenAPITools/openapi-petstore" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">OpenAPI Petstore</a> 示例为线索，这是一个管理宠物、订单和用户的 Spring Boot API。分析现有代码是两种起点之一。另一种是从意图开始设计，详见 <a href="/zh/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">操作指南：从意图构建应用</a>。两者都会得到同样的活蓝图。</p>

<p class="mt-4"><strong>先观看视频：</strong>请观看时长两分钟的 <a href="https://www.youtube.com/watch?v=FY68DuwOf4Q" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Code &rarr; Design 视频</a>，了解完整流程，它也在 <a href="/zh/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> 首页上。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 1 步：导入您的代码</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>选择 Analyze existing code。</strong>开始项目时，Think4Ever 会问 <em>“What do you need to understand or change?”</em>请选择 <strong>Analyze existing code &rarr; Analyze a project</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-1.jpg" alt="What do you need to understand or change?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="2">
<li><strong>将 Think4Ever 指向该代码仓库。</strong>本指南从公开的 GitHub URL 导入。请输入 <strong>Repository URL</strong>，例如 <code>https://github.com/OpenAPITools/openapi-petstore.git</code>，以及 <strong>Branch</strong>，例如 <code>main</code>。</li>
<li><strong>点击 Import。</strong>Think4Ever 会将代码仓库的快照下载到您的项目文件夹，并开始绘制系统图。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-2.jpg" alt="从公开的 GitHub URL 导入" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 2 步：让 Think4Ever 分析代码</h2>
<p>Think4Ever 会逐个文件读取代码库，并随之构建概念、业务流程、数据对象和权限。顶部的进度条会显示进度，例如 <strong>0/26 files</strong>。请保持页面打开：分析完成后，概念会自动同步。</p>

<p class="mt-4">在分析过程中，<strong>Project Structure Map</strong> 会逐步填充。相关代码被归入各个领域，例如 Pet Inventory Management、Order Management 和 User Account Management。每项发现都以通俗的语言描述，按领域、角色和技术加以标记，并链接到其来源文件。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-3.jpg" alt="Project Structure Map" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">分析完成后，您就得到了这套代码库完整的应用蓝图。下一步将介绍如何浏览它。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 3 步：浏览蓝图</h2>
<p>蓝图以选项卡的形式排列在项目顶部：<strong>Requirements</strong>、<strong>Functional Architecture</strong>、<strong>Concept</strong>、<strong>Business Flows</strong>、<strong>Roles &amp; Permissions</strong>、<strong>Business Rules</strong>、<strong>UI Designs</strong> 等。对于 Petstore，Think4Ever 找到了 10 个界面、10 个业务流程、11 条业务规则、6 个数据对象和 4 种角色。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">界面和构建模块</h3>
<p><strong>Concept</strong> 选项卡是每个代码模块及其模块之间关系的系统图。先从全景视图获得整体概览，再放大任意节点逐层深入。可用它从整体上理解设计、检查其功能是否完整，并梳理依赖关系。</p>

<p class="mt-4">每个界面和模块都会显示其包含的字段、按钮和链接。Petstore 最终呈现为四个模块：API Portal &amp; Auth、Pet Management、Store &amp; Orders 和 User Management。客户旅程同样得以呈现：授权、浏览、查看宠物、下单以及管理订单。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-4.jpg" alt="Concept 选项卡系统图" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">打开任意模块即可阅读其 <strong>Summary</strong>：您可以在该界面上做什么、它在应用中的位置、谁会使用它，以及需要了解的事项。您可以复制该摘要，或重新生成。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-5.jpg" alt="Summary 弹窗" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">功能架构与技术架构</h3>
<p><strong>Functional Architecture</strong> 选项卡呈现完整的应用概念：所有界面和流程，端到端展示。您不再需要通过阅读代码来了解应用的功能。</p>

<p class="mt-4"><strong>应用技术架构</strong>涵盖整个技术栈：前端 UI、后端 API 和数据模型。组件按层级分组，例如客户端、Web/API 服务器、应用服务、数据存储、安全与授权，以及 CI/CD 与部署。每个模块都列出其所用技术，并链接到背后的具体文件、脚本和配置模块。点击某个分组，即可查看其运行时、组件、源文件和关系。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-6.jpg" alt="技术架构" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">业务流程</h3>
<p><strong>Business Flows</strong> 选项卡按从触发到结果的顺序描绘每个流程，包括成功和失败路径，以及每一步涉及的数据。点击某个流程，即可查看其描述、触发条件、参与者和编号步骤。例如 Pet Search &amp; Discovery：校验状态值、查询仓库，然后返回宠物列表或 400 错误。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-7.jpg" alt="Business Flows" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">请借助这些流程核对并补全 UX 交互、状态变化和业务逻辑，使设计完整无缺。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">业务规则</h3>
<p><strong>Business Rules</strong> 选项卡以通俗的语言和简短的表达式，列出隐藏在代码中的规则。每条规则都会显示其类型（约束、校验或自动化）、严重程度、所属的路线图阶段、涉及的对象和流程，以及<strong>违反时</strong>会发生什么。例如：“用户名是唯一的业务键”，如果用户名已存在，就会以 400 错误拒绝。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-8.jpg" alt="Business Rules" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">随着应用、业务或合规要求的变化，请在此处添加新规则，使蓝图持续记录代码为何如此运作。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">数据对象</h3>
<p><strong>Data Objects</strong> 视图展示每个实体的字段、类型和键，以及实体之间的关系，例如一只宠物属于某个类别，或者一只宠物对应多个订单。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-9.jpg" alt="Data Objects" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 4 步：放心地修改系统</h2>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">完善设计</h3>
<p>蓝图是可编辑的。在 <strong>Concept</strong> 选项卡中，打开某个模块并点击编辑，即可更改：</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>其名称和描述</li>
<li>它所属的<strong>路线图阶段</strong>，例如 Phase 2: Security &amp; Authorization</li>
<li>它的<strong>条目</strong>：界面上的字段、按钮和复选框。请使用 <strong>Add New Item</strong> 或 <strong>Remove</strong>。</li>
<li>它与其他界面的<strong>连接</strong>，以及将它们关联起来的操作。请使用 <strong>Add New Connection</strong> 或 <strong>Remove</strong>。</li>
</ul>

<p class="mt-4">然后点击 <strong>Save</strong>。您也可以在聊天中请 ThinkBrain 为您进行修改。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-10.jpg" alt="Edit Block 弹窗" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">让每次修改都忠于意图</h3>
<p>在改动代码之前，请先对照蓝图规划变更。将拟议的实现与已批准的业务规则进行比较，并借助流程、数据对象和架构，查看某项变更还会影响哪些内容。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">使用您已有的工具进行构建</h3>
<p><strong>Think MCP Server</strong> 通过模型上下文协议（Model Context Protocol）将经过评审的蓝图提供给您的编码工具，包括 Claude Code、Codex、Cursor、VS Code、Gemini CLI、Devin 和 Windsurf。无论由哪种工具或模型编写代码，它们依据的都是同一份设计。有关 Claude Code 的完整设置，请参阅 <a href="/zh/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">操作指南：在 Think 中设计，在 Claude 中编码</a>。如果希望由 Think4Ever 智能体来构建或扩展应用，请按照 <a href="/zh/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">操作指南：从意图构建应用</a> 的第 4 步操作。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-11.jpg" alt="Think MCP Server" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">清晰、一致与掌控</h3>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>清晰</strong>：每个角色都能了解整个系统如何运作</li>
<li><strong>一致</strong>：对照已批准的业务规则，检查每项变更的影响</li>
<li><strong>掌控</strong>：跨越您的编码工具、模型和环境统筹工作</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">提示与常见问题</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>分析期间请保持页面打开。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>分析完成后，概念会自动同步。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>从摘要开始。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>为了帮助他人上手，请让他们先阅读界面摘要和业务流程，然后再看架构。这比阅读代码快得多。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>检查业务规则。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Think4Ever 找到的规则往往是没有人写下来的逻辑。请与业务负责人一起审阅，并修正任何与意图不符之处。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever 会更改我的代码仓库吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>导入时会把代码仓库的快照保存到您的 Think4Ever 项目文件夹中。源代码仓库本身不会被更改。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>如果代码之后发生变化怎么办？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>请让 Think4Ever 重新扫描代码。它会更新结构和概念，使蓝图再次与代码一致。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>我可以从一个想法开始吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>可以。请选择 <strong>Design from intent</strong>。详见 <a href="/zh/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">操作指南：从意图构建应用</a>。</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600">准备好试一试了吗？请在 <a href="/zh/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline font-medium">think4ever.com</a> 免费创建您的第一份活蓝图，并选择 <strong>Analyze existing code</strong>。</p>
</section>
