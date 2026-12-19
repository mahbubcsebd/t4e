---
title: "操作指南：在 Think4Ever 中根据意图构建应用"
date: '2026-10-10'
description: "了解如何从业务成果出发，让 Think4Ever 将其转化为活蓝图，用来设计界面、规划构建并运行应用。"
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">概述</h2>
<p>一个能运行的应用仍可能偏离业务需求。因此，在构建之前，先就用户、业务规则和发布范围达成一致是值得的。在 Think4Ever 中，您从业务成果出发，而不是从空白的编码提示词开始。您用通俗的语言描述它，Think4Ever 会将其转化为<strong>活蓝图（Living Blueprint）</strong>：一份相互关联的应用设计，用来设计界面、规划构建并运行应用。</p>

<p class="mt-4">有两种起点：业务意图或现有代码。两者都会得到同样的活蓝图。本指南从意图开始。</p>

<p class="mt-4">蓝图包含团队在编码之前需要达成一致的一切：</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>需求规格说明、用户角色、史诗和用户故事</li>
<li>业务流程和业务规则</li>
<li>概念图和数据对象</li>
<li>功能架构、API 端点和集成图</li>
<li>用户界面设计</li>
</ul>

<p class="mt-4">由于代码是根据蓝图构建的，因此随着应用的成长，设计始终是唯一的事实来源。</p>

<p class="mt-4">本指南从头到尾跟随一个真实的示例：一款像专业投资银行家那样工作的 AI 退休规划应用。</p>

<p class="mt-4"><strong>先观看视频：</strong>请观看时长两分钟的 <a href="https://www.youtube.com/watch?v=FY68DuwOf4Q" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Design &rarr; Code 视频</a>，了解完整流程，它也在 <a href="/zh/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> 首页上。</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">旅程概览</h2>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-1.jpg" alt="旅程概览" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">从意图到运行中的应用 &middot; 6 个阶段</p>

<p class="mt-4">您不断澄清意图，直到它成为活蓝图。界面、构建计划和运行中的应用都源自这份蓝图。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 1 步：描述您的意图</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>选择 Design from intent。</strong>开始时，Think4Ever 会问 <em>“What do you need to understand or change?”</em>请选择 <strong>Design from intent &rarr; Design a system</strong>。如果您已有代码库，请改选 <strong>Analyze existing code</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-2.jpg" alt="What do you need to understand or change?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="2">
<li><strong>陈述业务目标。</strong>用业务语言描述应用应当实现什么。例如：<em>“客户可以申请退款，经理可以审核例外情况，每项决定对客户始终可见。”</em>您还可以：
<ul class="list-disc pl-6 mt-2 space-y-1">
<li><strong>Attach files</strong>，例如规格说明或原型图</li>
<li><strong>Import from Jira &amp; other tools</strong></li>
<li>从 299 个现成的解决方案设计之一开始，例如 Teletherapy Session Hub 或 Class Scheduling System</li>
</ul>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-3.jpg" alt="What should this application accomplish?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="3">
<li><strong>点击 Continue。</strong>您的意图会发送给 Think4Ever 的 AI 助手 ThinkBrain。在示例中：<em>“这个项目是一款个人退休规划应用，由 AI 驱动，模拟专业投资银行家的建议。”</em></li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-4.jpg" alt="与 ThinkBrain 聊天" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>回答 ThinkBrain 的问题。</strong>ThinkBrain 会在聊天中提出几个问题，例如这是个人工具还是每位用户都有自己的账户，您是否已有代码或规格说明，以及编码之前要深入到什么程度。对于重要的项目，请选择完整详细的探索。</li>
<li><strong>完成 Requirements Analysis。</strong>随后 ThinkBrain 会针对您的应用提出有针对性的问题。请勾选适用的选项，通过 <strong>Add new item</strong> 添加您自己的答案，或勾选 <strong>Let AI decide</strong>。然后点击 <strong>Submit Answers</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-5.jpg" alt="Requirements Analysis 问题" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="6">
<li><strong>审阅并批准需求。</strong>ThinkBrain 会生成目标、用户角色、史诗、功能和用户故事。请审阅摘要，取消勾选您不需要的内容，然后点击 <strong>Approve &amp; Build</strong> 确认方向。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-6.jpg" alt="Requirements Analysis 摘要" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 2 步：审阅应用蓝图</h2>
<p>ThinkBrain 会根据您批准的需求构建概念。完成后，<strong>Concept Ready</strong> 摘要会显示已创建的内容。对于退休应用，共有 75 项：</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/2">蓝图的组成部分</th>
<th class="py-3 px-4 font-semibold text-gray-900 w-1/2">数量</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">概念模块</td>
<td class="py-3 px-4 text-gray-800">23</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">数据对象</td>
<td class="py-3 px-4 text-gray-800">20</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">业务流程</td>
<td class="py-3 px-4 text-gray-800">11</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">业务规则</td>
<td class="py-3 px-4 text-gray-800">9</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">集成映射</td>
<td class="py-3 px-4 text-gray-800">8</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Roles &amp; permissions</td>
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

<p class="mt-4">请在项目顶部的各选项卡中审阅每个部分：<strong>Requirements</strong>、<strong>Functional Architecture</strong>、<strong>Concept</strong>、<strong>Business Flows</strong>、<strong>Roles &amp; Permissions</strong>、<strong>Business Rules</strong> 和 <strong>UI Designs</strong>。例如，业务流程会逐步展示每个流程，包括决策、成功和失败路径，以及每一步涉及的数据。</p>
</section>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-8.jpg" alt="Business Flows 图" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">这些工件合在一起，让您的团队在开发之前对应用有 360 度的全面了解：业务意图、技术规格、外观与体验，以及运营工作流。在继续之前，请修改任何不正确之处，既可以在聊天中请 ThinkBrain 修改，也可以直接编辑。现在修正设计，可以省去日后的返工。</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 3 步：设计 UI 界面</h2>
<ol class="list-decimal pl-6 space-y-4">
<li>在 <strong>Concept Ready</strong> 摘要中，点击 <strong>Start UI screens creation</strong>。您也可以按照 <strong>What's next?</strong> 清单操作，它会跟踪您的进度：Create the concept &rarr; Create the UI screens &rarr; Develop the app &rarr; Run the app &rarr; Improve &amp; maintain。</li>
<li>ThinkBrain 为每个概念模块设计一个界面，并在聊天中随创建逐个汇报。退休应用共生成 23 个界面，从 Login 和 Onboarding Wizard 到 Portfolio Allocation、Scenario Modeling 和 Admin Console。</li>
<li>打开 <strong>UI Designs</strong> 选项卡，查看每个界面。点击 <strong>Preview Designs</strong> 可查看所有界面的交互式原型，或点击任意界面上的 <strong>Open</strong> 查看其详细内容。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-9.jpg" alt="UI Designs 选项卡" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">如需任何设计修改，请告诉 ThinkBrain。准备就绪后，请在 <strong>What's next?</strong> 中选择 <strong>Develop the app</strong>。活蓝图会将系统设计以及每个界面背后的行为带入开发阶段。</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 4 步：构建并运行应用</h2>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">选择构建方式</h3>
<p>您的设计是一份完整的、机器可读的规格说明，因此您既可以在 Think4Ever 中构建，也可以交给您已在使用的编码工具：</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3">选项</th>
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3">工作方式</th>
<th class="py-3 px-4 font-semibold text-gray-900 w-1/3">所用资源</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">think4ever Agents</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Think4Ever 智能体在平台上构建完整的应用（数据库、服务和 UI），并为您运行和测试</td>
<td class="py-3 px-4 text-gray-800">Think4Ever 积分</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Claude Code</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">通过 MCP 读取设计，并在您的电脑上构建</td>
<td class="py-3 px-4 text-gray-800">您的 Claude 套餐</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Cursor</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">通过 MCP 连接一次，Cursor 便会在您的 IDE 内根据设计进行构建</td>
<td class="py-3 px-4 text-gray-800">您的 Cursor 订阅</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Codex</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">通过 MCP 拉取设计，并在本地构建</td>
<td class="py-3 px-4 text-gray-800">您的 OpenAI 订阅</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">其他 MCP 平台同样适用，包括 Claude Desktop、VS Code、Windsurf、Gemini CLI、Amazon Q 和 Kiro。外部工具不消耗 Think4Ever 积分。</p>

<p class="mt-4"><strong>使用 Claude Code 或其他 MCP 工具构建？</strong>设计保留在 Think4Ever 中。每个项目只需连接一次您的工具：打开 <strong>MCP &amp; Tools &rarr; Claude Code</strong>，点击 <strong>Create token</strong>，运行 <strong>Add the server</strong> 命令，然后重启 Claude Code。随后 Claude Code 既可以在您的电脑上构建应用，也可以将代码直接写入您的 Think4Ever 工作区，在其中运行于 Think4Ever 的应用服务器和数据库，并带有公开 URL。完整的演练请参阅 <a href="/zh/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">操作指南：在 Think 中设计，在 Claude 中编码</a>。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-10.jpg" alt="How do you want to build it?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">本步骤的其余部分使用 <strong>think4ever Agents</strong>。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">规划构建</h3>
<ol class="list-decimal pl-6 space-y-4">
<li>在 <strong>From Design &mdash; audit and plan</strong> 中，勾选现在要构建的阶段。路线图阶段来自您的设计。退休应用有三个阶段：MVP；AI Advice, Advisor Portal &amp; Monitoring；以及 Monetization, Documents &amp; Compliance Depth。</li>
<li>您还可以告诉 Think4Ever 应侧重什么，例如技术栈的选择、必备功能，或需要跳过的内容。</li>
<li>点击 <strong>Draft plan</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-11.jpg" alt="From Design audit and plan" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>审阅计划。</strong>每个步骤都会列出它将构建的页面、API 和数据，由哪个智能体来完成（例如 Developer 或 Database），以及它所实现的 UI 界面。取消勾选您不需要的步骤，然后点击 <strong>Confirm and run</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-12.jpg" alt="审阅计划" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">观看构建过程</h3>
<p>智能体会按计划逐步工作。进度显示在聊天中，并带有 <strong>22/22</strong> 之类的计数，文件在写入时会出现在 <strong>Explorer</strong> 中。构建完成且应用运行后，<strong>What's next?</strong> 清单会将 <strong>Develop the app</strong> 和 <strong>Run the app</strong> 标记为已完成。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-13.jpg" alt="代码生成 IDE" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">运行并改进</h3>
<p>点击 <strong>Open App</strong> 即可使用运行中的应用。退休应用以引导式的四步入门流程打开：About You、Assets &amp; Debts、Import &amp; Link 和 Your Goals。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-14.jpg" alt="运行中的应用" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">应用能够运行是构建的结果，并不证明每项需求都已满足。在部署到生产之前，请检查生成的文件，试用主要流程，并进行功能和质量测试。</p>

<p class="mt-4">此后，请使用 <strong>Improve &amp; maintain</strong> 报告问题并添加功能。请先修改设计，Think4Ever 会让代码与之保持一致。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">提示与常见问题</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>将目标写成一项成果。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>说明用户应当能够做什么，以及什么必须始终成立，而不是使用哪种框架。ThinkBrain 会把成果转化为角色、工作流、规则和验收标准。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>不确定时使用 Let AI decide。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>在 Requirements Analysis 中，对任何问题您都可以让 ThinkBrain 来选择，并在事后审阅它的选择。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>构建之前先审阅。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>每个阶段都会等待您：您批准需求、审阅概念、检查界面并确认构建计划。在您下达指示之前，什么都不会运行。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>编码之前先设计界面。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>对照已规划好的 UI 逐个界面构建，比让编码工具自行发明界面效果更好。无论是由 Think4Ever 智能体还是外部工具编写代码，这一点都成立。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>我需要现有代码或规格说明吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>不需要。您可以从一句话开始。如果有规格说明、原型图或 Jira 事项，请附上，ThinkBrain 会以它们为依据来完善设计。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>我可以先只构建应用的一部分吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>可以。规划构建时，只勾选您现在想要的路线图阶段，其余的稍后再添加。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>我可以使用自己的编码工具吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>可以。Claude Code、Cursor、Codex 和其他 MCP 工具使用您自己的订阅，根据同一份蓝图构建，而不消耗 Think4Ever 积分。请参阅 <a href="/zh/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">操作指南：在 Think 中设计，在 Claude 中编码</a>。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>代码在 Think4Ever 之外被修改了？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>请让 Think4Ever 重新扫描代码。它会更新项目结构和概念，使蓝图再次与代码一致。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>已经有代码库了？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>开始时请选择 <strong>Analyze existing code</strong>。Think4Ever 会把您的项目转化为一张可视化、可评审的系统图。</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600">准备好试一试了吗？请在 <a href="/zh/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline font-medium">think4ever.com</a> 免费开始，并选择 <strong>Design from intent</strong>。</p>
</section>
