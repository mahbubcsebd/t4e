---
title: '将您的 Emergent 应用迁移到 Think4Ever，获取 Production Hardening 报告'
seoTitle: '从 Emergent 迁移到 Think4Ever：Production Hardening'
date: '2026-12-17'
description: '导出 Emergent 应用代码并导入 Think4Ever，即可获得包含评分、有据可查的问题项和修复建议的 Production Hardening 报告。'
author: 'Sunil'
category: "迁移"
readTime: "6 分钟阅读"
hideThumbnail: true
---

<section>
<p class="mt-4">代码只需导出一次、导入一次，即可由九个评审智能体进行检查。您将获得就绪评分、每项检查的结论，以及每个问题涉及的文件。</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-summary.png" width="1511" height="636" alt="示例报告的生产就绪摘要：评分 33，等级 E，14 项未通过、20 项警告、2 项通过、3 项不适用" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">开始之前</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>一个付费套餐的 Emergent 项目。免费套餐下，Emergent 只展示文件，不提供导出。</li>
<li>一个 GitHub 账户</li>
<li>一个 Think4Ever 账户。<a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">在 think4ever.com 注册</a>。免费版 Think Free 不收平台费，包含 500 积分和一个项目，使用您自己的 AI 密钥。</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">哪些内容会迁移</h2>

<p class="mt-4">仅迁移代码：React 网页部分和 Python 服务器。获取报告无需配置 MongoDB 数据库。</p>
<p class="mt-4">数据记录、上传的文件、Emergent 的 AI 密钥和登录页面仍保留在 Emergent。</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 1 步：从 Emergent 导出代码</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>在 Emergent 中打开您的项目。</li>
<li>点击消息框左下角的 <strong>+</strong>，选择 <strong>Save to GitHub</strong>。</li>
<li>授权 Emergent 使用您的 GitHub 账户，选择或创建一个仓库，然后点击 <strong>Save</strong>。如需指定分支，请记下分支名。</li>
<li>在 GitHub 上打开该仓库。如果是<strong>公开</strong>仓库，复制其地址；如果是<strong>私有</strong>仓库，选择 <strong>Code → Download ZIP</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-save-to-github.png" width="1234" height="421" alt="Emergent 消息框的加号菜单，Save to GitHub 已标记" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Save to GitHub 位于消息框的 + 菜单中。</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 2 步：将代码导入 Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>在 Think4Ever 中新建项目。在第一个界面找到 <strong>Production hardening</strong>，选择 <strong>Harden a project</strong>。</li>
<li>选择代码来源：
<ul class="list-disc pl-6 mt-2 space-y-2">
<li>公开仓库使用 <strong>Public GitHub URL</strong>。粘贴地址并选择您保存代码的分支。</li>
<li>私有仓库使用 <strong>Upload a ZIP</strong>。选择第 1 步下载的 ZIP。</li>
</ul>
</li>
<li>点击 <strong>Import</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/think4ever-onboarding.png" width="1256" height="424" alt="Think4Ever 首屏，Production hardening 卡片已标记" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">请选择 Production hardening，而不是 Analyze existing code。</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/hardening-import-options.png" width="1512" height="684" alt="选择要加固的代码库，Upload a ZIP 和 Public GitHub URL 已标记" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">选择 ZIP 文件或公开的 GitHub 地址。</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/upload-zip.png" width="852" height="330" alt="以 ZIP 上传项目，已选择文件，Import 按钮已标记" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">使用 ZIP 时：先选择文件，再点击 Import。</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 3 步：等待评审运行</h2>

<p class="mt-4">导入后评审会自动开始。Think4Ever 首先梳理您的应用：技术栈（React、Python 和 MongoDB）、业务流程、角色、权限和数据对象。</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/building-concept.png" width="724" height="160" alt="提示信息：正在根据代码库构建概念模型，随后立即开始 Production Hardening 评审" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">随后九个评审智能体按清单逐项检查，每个领域一个：安全、配置与环境、可靠性与错误处理、数据与数据库、可观测性、性能与可扩展性、构建部署与运维、测试与质量、隐私与合规。</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/review-in-progress.png" width="1512" height="696" alt="评审进行到 44%，已完成的领域打勾，结果陆续出现在清单中" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">每个领域完成后，相应检查项随即显示。您可以关闭窗口，评审会继续运行。</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>您的 .env 值不会进入评审。</strong>评审智能体只能看到变量名。整个仓库绝不会发送给模型。</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 4 步：阅读报告</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>先看顶部摘要。其中显示评分和等级、各状态的检查项数量以及最紧急的问题。</li>
<li>使用清单上方的筛选器。先打开 <strong>Failed</strong>，再打开 <strong>Warnings</strong>。</li>
<li>打开某个检查项，可查看问题说明、涉及的文件和代码行以及建议的修复方法。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-checklist.png" width="890" height="758" alt="报告清单，带未通过、警告、通过和不适用筛选器，显示安全检查项" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">另一个应用的示例报告检查清单，筛选器位于顶部。</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">各状态的含义</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Passed（通过）</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">代码表明该项检查已满足。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Warning（警告）</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">部分满足，并标注严重程度。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Failed（未通过）</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">未满足，并标注严重程度。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Not applicable（不适用）</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">与您的应用无关，不计入评分。</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">各等级的含义</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900">等级</th><th class="py-3 px-4 font-semibold text-gray-900">评分</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top">A</td>
<td class="py-3 px-4 text-gray-800 align-top">90 及以上</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">B</td>
<td class="py-3 px-4 text-gray-800 align-top">75 至 89</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">C</td>
<td class="py-3 px-4 text-gray-800 align-top">60 至 74</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">D</td>
<td class="py-3 px-4 text-gray-800 align-top">40 至 59</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">E</td>
<td class="py-3 px-4 text-gray-800 align-top">40 以下</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">评分计算方式</h3>

<p class="mt-4">通过记 1 分，警告记 0.5 分，未通过记 0 分。评分是总分占全部计分检查项的百分比。</p>

<p class="mt-4">示例报告有 2 项通过、20 项警告、14 项未通过：(2 + 10) ÷ 36 = <strong>33</strong>。严重程度不影响评分，可用它决定先修复什么。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Emergent 应用需要重点关注的内容</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>数据库访问：</strong>凡涉及代码如何处理 MongoDB 连接字符串或密码的问题，应视为紧急。</li>
<li><strong>登录：</strong>如果您的应用使用 Emergent 的登录页面，请规划自己的登录页。安全问题项会显示页面和数据是否受到保护。</li>
<li><strong>上传与定时任务：</strong>此处的可靠性和数据问题通常意味着需要添加文件存储或将任务迁移到别处。</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 5 步：修复问题</h2>

<p class="mt-4">在打开的检查项中点击 <strong>Fix this check</strong> 修复单个问题。或点击报告底部的 <strong>Fix findings</strong>，一次最多发送 12 项，包括所有未通过项以及严重和高级别警告。</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-this-check.png" width="754" height="630" alt="打开的检查项，显示问题、证据、建议，Fix this check 按钮已标记" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">打开的检查项：问题、证据、建议和 Fix this check。</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-findings.png" width="1512" height="42" alt="报告底部栏显示可修复问题数量，Fix findings 按钮已标记" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Fix findings 会一并发送最重要的问题。</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">选择由谁修复</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900"></th><th class="py-3 px-4 font-semibold text-gray-900">Think4Ever 智能体（DEV 模式）</th><th class="py-3 px-4 font-semibold text-gray-900">通过 MCP 使用您自己的编码工具</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>您需要做什么</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">阅读计划的更改，然后点击 <strong>Confirm &amp; Apply</strong> 或 <strong>Reject</strong>。</td>
<td class="py-3 px-4 text-gray-800 align-top">将修复请求复制到 Claude Code、Cursor、Codex 或其他 MCP 工具。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>代码在哪里更改</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">您的 Think4Ever 工作区</td>
<td class="py-3 px-4 text-gray-800 align-top">您的本地副本</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>费用</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Think4Ever 积分</td>
<td class="py-3 px-4 text-gray-800 align-top">您自己的订阅，不消耗积分</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>下次评审之前</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">无需操作</td>
<td class="py-3 px-4 text-gray-800 align-top">请重新导入修改后的代码，否则评审仍按旧代码打分。</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/choose-fixer.png" width="787" height="811" alt="选择修复方式：Claude Code、Cursor、Codex 或 DEV 模式下的 Think4Ever 智能体" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">选择您自己的工具或 Think4Ever 智能体。</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/confirm-and-apply.png" width="502" height="811" alt="按文件列出的计划更改，带 Reject 和 Confirm and Apply 按钮" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">计划会列出每个文件。在您确认之前不会有任何更改。</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>修复不会自动出现在 Emergent 中。</strong>智能体不会替您提交。要保存修复，请在 <strong>Version Control</strong> 窗口提交并推送。如果您还在 Emergent 中继续开发，再次使用 Save to GitHub 之前，请先在那里从 GitHub 拉取最新版本，以免两份代码冲突。</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 6 步：重新运行并导出报告</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>点击 <strong>Run again</strong>。新的评审会显示修复是否有效。</li>
<li>在历史记录中将新评分与之前的运行进行比较。</li>
<li>重复第 5 步和第 6 步，直到结果令您满意。</li>
<li>点击 <strong>PDF</strong> 导出并分享报告。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/run-again-pdf.png" width="766" height="290" alt="报告顶部，箭头指向 Run again，PDF 按钮已标记" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Run again 和 PDF 位于报告右上角。</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 7 步：发布应用</h2>

<p class="mt-4">你的应用还没有上线。打开 <strong>Publish App</strong>（在 Dev Mode 中位于 <strong>Run</strong> 菜单，在 Design Mode 中位于 <strong>MCP &amp; Tools</strong> 下），选择一个地址，然后点击 <strong>Publish</strong>。这需要一到两分钟，应用将通过 HTTPS 运行。如果你的应用使用 Supabase，请在同一窗口中连接。你保留的每个项目每月使用 90 积分；Think Free 包含一个免费项目。</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">须知</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>评审只读取代码。</strong>它不会构建、运行或测试您的应用，也看不到您的数据库设置。超过 400 KB 的文件不会读取。</li>
<li><strong>这不是 SOC 2 认证。</strong>它是已检查内容的证明。SEC-03、SEC-09、PRIV-01 和 PRIV-02 涵盖 SOC 2 与 GDPR 审查会检视的控制项。</li>
<li><strong>它不能替代安全扫描或渗透测试。</strong>请与报告配合使用。</li>
<li><strong>支持自动化。</strong>使用具有 <code>agents:submit</code> 权限范围的令牌调用 <code>POST /v1/projects/{id}/hardening/run</code>。读取结果需要 <code>projects:read</code>。</li>
</ul>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">问题</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>一次评审需要多长时间？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>取决于您的代码。示例报告处理 86 个文件用时 3 分 45 秒。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>应该多久运行一次？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>每轮修复之后以及每次发布之前。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>使用 Emergent 免费套餐可以吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>不可以。Save to GitHub 需要 Emergent 付费套餐。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>我的数据记录和上传文件会迁移吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>不会。只导入代码。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever 与 Emergent 有关联吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>没有。</p>
</div>
</details>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">延伸阅读</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><a href="https://think4ever.com/docs/production_hardening/" class="text-blue-600 hover:underline">Production Hardening 文档</a></li>
<li><a href="/tutorials/add-co-developers-and-collaborators/" class="text-blue-600 hover:underline">如何向项目添加协同开发者和协作者</a></li>
<li><a href="/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">如何在 Think4Ever 中从意图构建应用</a></li>
<li><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">将 Think4Ever 与其他 AI 应用构建工具进行比较</a></li>
</ul>

</section>
