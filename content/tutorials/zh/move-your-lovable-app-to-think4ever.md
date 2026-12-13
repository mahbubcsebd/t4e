---
unlisted: true
title: "操作指南：将您的 Lovable 应用迁移到 Think4Ever 并生成 Production Hardening 报告"
seoTitle: "将 Lovable 应用迁移到 Think4Ever：Production Hardening"
date: '2026-12-04'
description: "将您的 Lovable 应用迁移到 Think4Ever。通过 HTTPS 发布，无论有无数据库、服务器函数和 AI，然后在这里继续修改。"
author: 'Sunil'
category: "迁移"
readTime: "13 分钟阅读"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">概述</h2>

<p class="mt-4">您现在可以将用 Lovable 构建的项目迁移到 Think4Ever，并由 Think4Ever 托管。<strong>您带来代码并点击 Publish。Think4Ever 会设置好一切，并在我们这边运行您的应用</strong>，使用其自己的地址并带有 HTTPS。此后您继续在 Think4Ever 内开发：像在 Lovable 中那样，用您自己的话请求修改，由智能体修改代码并更新在线应用。</p>

<p class="mt-4">迁移 Lovable 应用有两种方式。选哪一种取决于应用的功能：</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">路径 A</span>
<p class="mt-3 text-lg font-bold text-gray-900">没有数据库的应用</p>
<p class="mt-2 text-sm text-gray-600">它不在服务器上保存数据：计算器、工具、网站、落地页。</p>
<p class="mt-3 text-sm text-gray-800"><strong>您需要：</strong>只需代码。无需连接账户，也无需输入任何内容。</p>
<p class="mt-2 text-sm text-gray-800"><strong>上线用时：</strong>约一分钟。</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">路径 B</span>
<p class="mt-3 text-lg font-bold text-gray-900">带有数据库、服务器函数或 AI 的应用</p>
<p class="mt-2 text-sm text-gray-600">它保存数据、让用户登录、运行服务器函数，或使用 Lovable 的 AI。</p>
<p class="mt-3 text-sm text-gray-800"><strong>您需要：</strong>代码，以及您自己的 Supabase 项目，一键连接即可。</p>
<p class="mt-2 text-sm text-gray-800"><strong>上线用时：</strong>约一分钟。表和函数会为您设置好。</p>
</div>
</div>

<p class="mt-6">两条路径的开头相同：您把代码从 Lovable 导出，并导入到 Think4Ever。这部分只介绍一次。然后请按适合您应用的路径操作。两者最终都到达同一个地方：一个已上线的应用，您可以在同一个窗口中修改、测试、停止和启动它。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Ever 自动完成的工作</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>识别出该应用是用 Lovable 制作的、属于哪一类 Lovable 项目，以及它需要什么。</li>
<li>按照 Lovable 的方式安装并构建它。</li>
<li>建议一个地址，并检查其是否可用。</li>
<li><strong>仅路径 B：</strong>填入您的 Supabase 项目的地址和密钥，在其中创建应用的表，并部署其服务器函数。它会找出函数读取了哪些密钥，并且只向您索要这些密钥。</li>
<li><strong>仅路径 B：</strong>让您的函数发给 Lovable AI 的请求改由 Claude 来响应。</li>
<li>构建应用，为其提供带 HTTPS 的地址并使其上线。</li>
</ul>

<p class="mt-4">开始之前，请先在 <a href="/zh/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> 注册 Think4Ever。免费套餐 Think Free 没有平台费用，并包含 500 积分。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 1 步：将代码从 Lovable 中导出</h2>

<p class="mt-4">Lovable 通过 Git 交付整个项目。两条路径都需要做这一步，且只需做一次。</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>在 Lovable 中打开您的项目。打开带有项目名称的菜单，选择 <strong>Settings</strong>。</li>
<li>打开 <strong>Developer</strong>，然后打开 <strong>Git</strong>，选择 <strong>GitHub</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Lovable 设置：Developer、Git、GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>点击 <strong>Add connection</strong>，并允许 Lovable 使用您的 GitHub 账户。Lovable 会创建一个包含项目代码的代码仓库。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="在 Lovable 中向 GitHub 添加连接" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">代码仓库现在位于您的 GitHub 账户中。下一步需要用到它的地址。如果您更喜欢文件，请在 GitHub 上打开该代码仓库，选择 <strong>Code → Download ZIP</strong>。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 2 步：将代码导入 Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>在 Think4Ever 中点击 <strong>Create New Project</strong>。在第一个界面选择 <strong>Analyze existing code</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="选择 Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>选择代码的来源：<strong>Public GitHub URL</strong>；私有代码仓库请选择 <strong>Connect a repository</strong>；或者 <strong>Upload a ZIP</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="选择代码的来源" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>粘贴代码仓库的地址，或选择 ZIP，然后点击 <strong>Import</strong>。导入只需几秒钟。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="将项目作为 ZIP 上传并导入" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">代码导入后，<strong>Publish App</strong> 窗口会自动打开。接下来它要求什么，取决于您的应用：如果应用不保存数据，请继续<strong>路径 A</strong>；如果它有数据库、服务器函数或 AI，请继续<strong>路径 B</strong>。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">路径 A：没有数据库的 Lovable 应用</h2>

<p class="mt-4">本示例迁移一个营养计算器。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">发布</h3>

<p class="mt-4"><strong>Publish App</strong> 窗口的第一行说明它发现了什么：一个用 Lovable 制作的 React 应用。地址的名称已预先填入；您可以按需修改。字段下方的提示会立即说明该地址是否可用。点击 <strong>Publish</strong>。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="带有地址名称的 Publish App 窗口" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">窗口会显示每个步骤。大约需要一分钟。您可以关闭窗口，发布会继续进行。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="发布进度，逐步显示" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">您的应用已上线</h3>

<p class="mt-4">窗口会显示地址。<strong>Open</strong> 会打开应用，<strong>Copy</strong> 会复制地址。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="应用已上线" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="位于新地址的营养计算器" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">从 Lovable 迁移而来的营养计算器，位于其新地址。</figcaption>
</figure>

<p class="mt-4">您的应用已迁移完成。如需修改、测试，或停止和启动它，请前往下方的<strong>迁移之后</strong>。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">路径 B：带有数据库、服务器函数和 AI 的 Lovable 应用</h2>

<p class="mt-4">本示例迁移一个列出开发者活动的网站。它有四张表、四个服务器函数和登录功能，其中三个函数使用 Lovable 的 AI。</p>

<p class="mt-4"><strong>您需要：</strong>一个带有全新空项目的 Supabase 账户。免费版就够用。您只需登录一次。无需从中复制任何内容，也无需运行 SQL。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">哪些会迁移，哪些会留下</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>应用的组成部分</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>迁移之后</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">应用的代码</td>
<td class="py-3 px-4 text-gray-800">在您的 Think4Ever 项目中。从现在起您在这里修改。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">表、规则和登录</td>
<td class="py-3 px-4 text-gray-800">在您自己的 Supabase 项目中创建，与原来相同。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">服务器函数</td>
<td class="py-3 px-4 text-gray-800">在您自己的 Supabase 项目中运行。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lovable 的 AI</td>
<td class="py-3 px-4 text-gray-800">它只在 Lovable 内部响应。相同的请求改由 Claude 响应，使用您自己的 Anthropic 密钥。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lovable 数据库中的行和用户账户</td>
<td class="py-3 px-4 text-gray-800">它们留在原处；新数据库一开始是空的。用户需要在迁移后的应用中重新注册。</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">连接您的 Supabase 项目</h3>

<p class="mt-4"><strong>Publish App</strong> 窗口的第一行说明它发现了什么：一个用 Lovable 制作、使用 Supabase 的 React 应用。窗口还会列出应用的服务器函数以及它们读取的密钥。</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>选择地址。</strong>系统已预先填入一个名称，您可以按需修改。字段下方的提示会立即说明该地址是否可用。</li>
<li><strong>点击 Connect Supabase。</strong>Supabase 窗口会打开。如有提示请登录，选择您的组织并点击 <strong>Authorize</strong>。窗口会自动关闭。</li>
<li><strong>为此应用选择 Supabase 项目：</strong>即那个全新的空项目。窗口会列出该组织的项目。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="选择应用的 Supabase 项目" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">请选择包含您项目的组织。Supabase 一次只授予一个组织的访问权限。如果您选择了另一个组织，请点击 <strong>Connect again</strong>，并在那里选择该组织。您只需连接一次 Supabase：您下一个应用只会询问它使用哪个 Supabase 项目。</p>

<p class="mt-4">窗口现在会显示您的 Supabase 项目。其地址和密钥已为您填好。表和服务器函数会在您发布时设置好。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Supabase 项目已连接，已列出服务器函数" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">输入函数的密钥</h3>

<p class="mt-4">服务器函数经常会读取其他服务的密钥。Think4Ever 会找出您的函数所读取的密钥名称，因此只会向您索要这些密钥。点击 <strong>Enter the keys</strong>。</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="您的函数的密钥" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>您输入的密钥会直接送到您的 Supabase 项目。</strong>Think4Ever 不会保存它。</li>
<li>当某个函数使用 Lovable 的 AI 时，会要求您提供<strong>您的 Anthropic 密钥</strong>。Lovable 的 AI 只在 Lovable 内部响应；有了您的密钥，相同的请求就由 Claude 响应。您的函数无需改写。</li>
<li><strong>其他密钥</strong>是您的应用在 Lovable 中原本就有的那些。在这个示例中，是一项读取网页的服务的密钥。请输入您的应用所使用的密钥；缺少密钥的函数在您输入之前无法工作。</li>
</ul>

<p class="mt-4">您可以先发布，之后再输入密钥：窗口会保留该列表，并说明哪些密钥尚未输入。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">发布</h3>

<p class="mt-4">点击 <strong>Publish</strong>。Think4Ever 会在您的 Supabase 项目中创建表，部署函数，构建应用并使其上线。在这个示例中用了不到一分钟。您可以关闭窗口，发布会继续进行。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="发布：您的 Supabase 项目中的表和函数" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">您的应用已上线</h3>

<p class="mt-4">窗口会显示地址、Supabase 项目，以及所有函数均已就位。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="应用已上线，带有其 Supabase 项目和函数" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>用户需要登录您的应用？请把新地址告知 Supabase。</strong>窗口会在 <strong>Left for you to do</strong> 下显示需要输入的内容：在 Supabase 中打开 <strong>Authentication → URL Configuration</strong>，并在那里设置两个地址。如果不这样做，登录会把用户送回旧地址。</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="位于新地址的活动网站" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">从 Lovable 迁移而来的活动网站，位于其新地址。</figcaption>
</figure>

<p class="mt-4">在您的 Supabase 项目中，您可以看到已设置的内容。应用的表：</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="Supabase 中应用的表" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">以及它的服务器函数：</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="Supabase 中应用的服务器函数" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">迁移之后：修改、测试并运行您的应用</h2>

<p class="mt-4">从这里开始，无论通过哪条路径导入，每个应用的工作方式都相同。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">修改应用</h3>

<p class="mt-4">点击 <strong>Dev Mode</strong> 按钮。右侧是应用的文件，左侧是与开发智能体的聊天，页面顶部显示应用上线的位置。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="Dev Mode：与开发智能体的聊天" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">像在 Lovable 中那样，用您自己的话请求修改。请在同一条消息中说明修改内容，以及您希望它上线。以路径 A 的营养计算器为例：</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>在页眉的标题下方添加一行简短文字：“Free for everyone. No sign-up needed.” 然后更新在线应用。</p>
</blockquote>

<p class="mt-4">智能体会先展示它打算做什么。<strong>在您点击 Confirm &amp; Apply 之前，不会有任何更改。</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="开发智能体在应用之前展示修改" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">随后它会修改代码并更新在线应用。在这个示例中，整个过程用了大约两分钟。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="智能体汇报修改已上线" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="标题下方带有新增文字的计算器" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">位于其地址的应用，已包含这项修改。</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">当修改需要数据库时</h3>

<p class="mt-4">对于路径 B 的应用，方式相同。以活动网站为例：</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>为活动添加可选的 “Organizer” 文本：随活动一同保存，并在设置后显示在活动卡片上。然后更新在线应用。</p>
</blockquote>

<p class="mt-4">这项修改需要在数据库中新增一列，因此计划中包含一个相应的文件。在您点击 <strong>Confirm &amp; Apply</strong> 之前，不会有任何更改。</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="计划中包含一项数据库更改" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">随后它会修改代码并更新在线应用。在这个示例中，整个过程用了一分多钟。</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="修改已完成并已发布" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Think4Ever 在更新期间已在您的 Supabase 项目中添加了该列：活动表多了一列。<strong>无需您手动运行任何内容。</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="活动表多了一列" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">当某项修改涉及服务器函数时，该函数会在更新期间重新部署，其他函数保持原样。任何会删除数据的修改，都会先展示给您，只有在您同意之后才会执行。</p>

<p class="mt-4">如果您请求了修改，但没有要求上线，智能体只会修改代码。之后请使用 <strong>Update the app</strong> 让它上线。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">测试应用</h3>

<p class="mt-4">在同一个聊天中请求，并说明要检查什么：</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>测试在线应用：检查标题下方是否显示 “Free for everyone. No sign-up needed.” 这行文字，然后输入年龄 35、身高 70 和体重 180，并检查结果是否被计算出来。</p>
</blockquote>

<p class="mt-4">测试智能体会在自己的浏览器中打开您已发布的应用，像真人一样逐页点击，并汇报哪些正常、哪些有问题。发现的问题会保存为事项，您可以交给开发智能体处理。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="测试智能体的报告" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">测试智能体针对的是已上线的应用，因此请在请求测试之前先发布修改。对于带数据库的应用，它可以读取您的数据库，但不能更改。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">启动、停止和更新</h3>

<p class="mt-4">一切都在一个窗口里：<strong>Publish App</strong>。在 Dev Mode 中，它位于 <strong>Run</strong> 菜单；在 Design Mode 中，它位于 <strong>MCP &amp; Tools</strong> 下。</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>您想要</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>操作方式</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">启动应用（使其上线）</td>
<td class="py-3 px-4 text-gray-800">点击 <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">让代码的修改上线</td>
<td class="py-3 px-4 text-gray-800">点击 <strong>Update the app</strong>，或者告诉智能体：“更新在线应用”</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">停止应用</td>
<td class="py-3 px-4 text-gray-800">点击 <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">停止后再次启动</td>
<td class="py-3 px-4 text-gray-800">点击 <strong>Publish</strong>。地址不变，对于路径 B，Supabase 仍保持连接；无需再次输入任何内容</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">回到文件的早期状态</td>
<td class="py-3 px-4 text-gray-800">点击 <strong>Versions</strong> 并选择您想要的版本</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">查看更新未完成的原因</td>
<td class="py-3 px-4 text-gray-800">窗口会显示原因。<strong>Show the build log</strong> 会打开完整的日志</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">使用您自己的域名</td>
<td class="py-3 px-4 text-gray-800">在 <strong>Your own domain</strong> 下输入，然后点击 <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">更改其他服务的密钥</td>
<td class="py-3 px-4 text-gray-800">服务器函数的密钥：<strong>Enter the keys</strong>。其他密钥：<strong>Settings</strong>，然后 <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> 会先询问确认。地址会在大约半分钟内停止响应。您的项目和代码不会受到影响，对于路径 B，Supabase 中的表、函数和数据也不会受到影响。</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Take offline 确认" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">要再次启动应用，请点击 <strong>Publish</strong>。地址会被记住，Supabase 项目也会被记住。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="在同一地址重新发布" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">了解您的应用</h3>

<p class="mt-4">Think4Ever 可以读取您带来的代码，并据此构建应用的<strong>活蓝图</strong>：其界面、业务流程、数据、角色和规则。打开项目并点击 <strong>Analyze my codebase</strong>。完整的演练请参阅 <a href="/zh/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">操作指南：将现有代码转化为活蓝图</a>。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">生成 Production Hardening 报告</h2>

<p class="mt-4">您的 Lovable 应用现在已在 Think4Ever 上线，您可以在同一个窗口中修改和测试它。邀请真实用户之前的最后一步，是弄清楚代码是否已达到生产就绪。这正是 Production Hardening 报告的用途。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Production Hardening 做什么</h3>

<p class="mt-4">它会对照涵盖九大支柱的生产就绪检查清单评审您的代码：Security；Configuration &amp; Environment；Reliability &amp; Error Handling；Data &amp; Database；Observability；Performance &amp; Scalability；Build, Deploy &amp; Operations；Testing &amp; Quality；以及 Privacy &amp; Compliance。它适用于任何来源的代码：Lovable 等 Vibe 编码平台、编码智能体或传统团队。您会得到三样东西：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>一个 Production Readiness Score 和评级，</li>
<li>每项检查的结论，以及它在您代码中找到的证据，</li>
<li>可交给 Think4Ever 开发智能体或您自己的编码智能体的修复请求。</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Production Hardening 报告：就绪分数、检测到的技术和 Security 支柱的前几项检查" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">有关报告、其支柱和检查项的更多信息，请阅读 <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Production Hardening 文档</a>。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">开始评审</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>在 Think4Ever 的入门界面中，选择 <strong>Production Hardening</strong>。</li>
<li>导入您之前迁移的同一份代码：粘贴公开的 GitHub URL（可选择分支）或上传 ZIP。请使用 Lovable 在第 1 步中创建的代码仓库。如果它是私有的，请从 GitHub 将其下载为 ZIP（<strong>Code → Download ZIP</strong>）并上传。私有代码仓库必须以 ZIP 方式导入。</li>
<li>Think4Ever 会检测技术栈（例如 React 应用，路径 B 的应用还有 Supabase），并分析代码，绘制其业务流程、角色与权限以及数据对象。待该图完成后，评审才会开始。</li>
<li>每个支柱对应一个评审智能体，逐项完成其检查，您可以逐个支柱地查看进度。您可以关闭窗口，评审会继续运行。</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">评审智能体查看什么</h3>

<p class="mt-4">每个评审智能体会收到概念摘要、技术档案、工作区文件树，以及依赖清单、Dockerfile、CI 配置、README 和入口点等关键文件。它可以请求更多文件，最多三轮，每轮八个。<code>.env</code> 文件中的值只会被替换为变量名称，超过 400 KB 的文件绝不会被读取，整个代码仓库也绝不会被发送给模型。</p>

<p class="mt-4">评审只针对您 Think4Ever 工作区中的代码副本进行。它绝不会连接您的电脑或原始代码仓库。运行摘要以及每项结论，连同其证据和建议，都会随您的项目一起保存。</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>您的密钥不会进入评审。</strong>您为服务器函数输入的密钥直接送到了您的 Supabase 项目，Think4Ever 不会保存，而 <code>.env</code> 文件中的任何值，在发送给模型之前都会被缩减为其名称。</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">阅读报告</h3>

<p class="mt-4">每项检查都会得到四种状态之一：</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>状态</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>含义</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">评审智能体找到了满足该检查的证据。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">部分满足。附带严重程度，说明应在多长时间内处理。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">未满足。附带严重程度（这是该检查的默认值，评审智能体可针对具体发现调整）。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">该检查不适用于检测到的技术栈，因此在任何评审智能体运行之前就被跳过。没有得出结论而结束的检查会被记录为错误，也列在这里。</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">每项结果都会说明其推理，并引用其所依据的确切文件和行范围，让您可以打开代码，亲眼看到问题。请使用检查清单上方的筛选器，只显示失败、警告、通过或不适用的检查。请从 <strong>Failed</strong> 开始。</p>

<p class="mt-4">报告头部汇总了本次运行：分数和评级、各状态的数量、对最紧迫问题的通俗摘要、运行开始的时间和耗时、检测到的技术栈、已扫描的文件数量，以及所用的模型和模型调用次数。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">分数如何计算</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>得分 = 100 × (Passed + 0.5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">结果四舍五入为整数。Not applicable 的检查和没有结论的检查不计入，因此小型应用不会因为没有某些功能而被扣分。严重程度不会改变分数，它只决定修复的先后顺序。例如，25 项通过、6 项警告和 4 项失败，得分为 100 × (25 + 3) ÷ 35 = 80。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">修复发现的问题</h3>

<p class="mt-4">您可以一次修复全部，也可以一次修复一项发现：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> 会交出所有失败的检查，以及严重和高严重程度的警告，每次最多 12 项。</li>
<li>任意结果旁边的 <strong>Fix this check</strong> 只会交出那一项发现。</li>
</ul>

<p class="mt-4">无论哪种方式，随后您都要选择由谁来进行修复。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">选项 1：Think4Ever 的开发智能体</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>智能体会读取作为证据所引用的文件。</li>
<li>在更改任何内容之前，它会展示一份计划：它将创建、更新或删除的每个文件、每项更改的作用，以及该更改所针对的检查。</li>
<li>点击 <strong>Confirm &amp; Apply</strong> 继续，或点击 <strong>Reject</strong> 放弃该计划。在您确认之前，不会有任何更改。</li>
</ol>

<p class="mt-4">此选项使用平台积分。智能体会直接写入您 Think4Ever 工作区中的文件，并在之后运行项目现有的测试或 lint（如果有的话）。它不会为您创建拉取请求或提交；请在 Version Control 窗口（GitHub、GitLab 或 Bitbucket）中提交并推送。然后点击 <strong>Update the app</strong>（或让智能体将更改上线），使修复进入您的在线地址。对于路径 B 的应用，计划中的任何数据库更改都会在更新期间应用，任何会删除数据的操作都会先展示给您。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">选项 2：您自己的编码智能体（MCP）</h3>

<p class="mt-4">将修复请求复制到 Claude Code、Cursor 或 Codex。其中包含发现的问题、证据、推荐的修复，以及您的工具可用来获取完整结果和评分规则的 thinkMCP 调用。您的工具使用其自己的订阅编辑您代码的本地副本，因此不消耗 Think4Ever 积分。</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>重要：</strong>评审始终审核的是您 Think4Ever 工作区中的代码副本。如果您在本地修复了问题，请在再次运行评审之前重新导入代码，或通过文件 API 写回。否则，下一次运行评分的仍是旧代码。</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">验证并保持加固状态</h3>

<p class="mt-4">没有单独的验证步骤：下一次评审就是验证。每轮修复之后以及每次发布之前，请点击 <strong>Run again</strong>。这样可以发现回退，例如重新出现在代码中的密钥，或被移除的授权检查。之前的运行会保留在评审历史中，让您可以比较分数的变化，<strong>PDF</strong> 则可将任何报告导出，与您的团队或客户共享。</p>

<p class="mt-4">Production Hardening 会读取代码，但不会构建、运行或测试应用。有两样东西可作补充：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>测试智能体（参见“测试应用”）会在修复发布之后对在线应用进行测试。</li>
<li>重大发布前进行渗透测试，因为渗透测试攻击的是运行中的应用，这是静态评审做不到的。</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">各条路径的预期</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>路径</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>报告通常关注什么</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>路径 A</strong>：没有数据库</td>
<td class="py-3 px-4 text-gray-800">需要数据库或服务器的检查（例如 Row Level Security）会被标记为 Not applicable，并且不计入分数。请预期重点会放在配置、构建与部署、性能和前端安全上。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>路径 B</strong>：Supabase、函数、AI</td>
<td class="py-3 px-4 text-gray-800">完整的检查清单都会生效。您的应用从浏览器访问 Supabase，因此涉及向客户端暴露的数据库的检查（例如 Row Level Security）同样适用。请先阅读 Security 和 Data &amp; Database 的发现项，并仔细查看登录是如何保护每张表和每个服务器函数的。</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>提示：</strong>在修复与登录相关的发现项之后，请确认您也已完成 <strong>Left for you to do</strong> 下的手动步骤：在 Supabase 的 <strong>Authentication → URL Configuration</strong> 中设置两个地址。评审读取的是您的代码，而不是您的 Supabase 设置。</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">须知</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>它不会取代您所用平台自带的安全扫描。请继续使用它；Production Hardening 补充了其他八个支柱，并且适用于任何来源的代码。</li>
<li>该报告不是 SOC 2 认证。它是对所检查内容和发现的证据。SOC 2 是独立审计师出具的鉴证。检查项 SEC-03、SEC-09、PRIV-01 和 PRIV-02 涵盖了 SOC 2 和 GDPR 评审所审查的控制措施。</li>
<li>实现自动化。请使用具有 <code>agents:submit</code> 范围的访问令牌，通过 <code>POST /v1/projects/{id}/hardening/run</code> 启动运行（读取评审需要 <code>projects:read</code>）。令牌可以限定于特定项目。带有 <code>include_instructions</code> 的 <code>get_hardening_checklist</code> 会通过 API 或 MCP 返回检查清单和评分规则。</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">提示与常见问题</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>我属于哪条路径？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>您无需事先决定。导入之后，Publish App 窗口会说明它发现了什么。如果它提到 Supabase 或列出了服务器函数，请按路径 B 操作；否则按路径 A。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>我的 Lovable 应用中的数据也会迁移吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>不会。表、规则和登录会在您自己的 Supabase 项目中重新创建，但 Lovable 数据库中的行和用户账户会留在原处。新数据库一开始是空的，用户需要在迁移后的应用中重新注册。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>为什么我需要 Anthropic 密钥？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>仅当您应用的函数使用 Lovable 的 AI 时才需要。该 AI 只在 Lovable 内部响应。有了您自己的 Anthropic 密钥，相同的请求就由 Claude 响应，而您的函数无需改写。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever 会保存我的密钥吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>不会。您为函数输入的密钥会直接送到您的 Supabase 项目。Think4Ever 不会保存它。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>请说“更新在线应用”。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>将修改和发布的请求放在同一条消息中，智能体会同时完成两者。请在请求测试之前先发布：测试智能体始终针对已上线的应用工作。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>我可以导入私有代码仓库吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>可以。请选择 <strong>Connect a repository</strong>，或将代码仓库下载为 ZIP 并选择 <strong>Upload a ZIP</strong>。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>我的应用会得到什么地址？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>您所选名称加上 thinkapp.ai 的带 HTTPS 的地址，例如 <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>。您也可以在 <strong>Your own domain</strong> 下连接您自己的域名。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever 与 Lovable 有隶属关系吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>没有。我们撰写本指南，是为了帮助 Lovable 的构建者将应用迁移到 Think4Ever，并继续在这里开发。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>费用是多少？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>没有平台费用。Think Free 为 0 美元，包含 500 积分和一个项目，您需自带 AI 密钥。如果您迁移多个应用，Think New 积分包的起价为 500 积分 25 美元，项目数量不限，您只需为实际使用的部分付费。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>我可以继续使用 Claude Code 或 Cursor 构建吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>可以。通过 Think MCP Server 将它们连接到您的项目。外部工具使用您自己的订阅运行，不消耗 Think4Ever 积分。</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>准备好迁移您的应用了吗？</strong>请在 <a href="/zh/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> 免费开始，选择 <strong>Analyze existing code</strong>，并将您的 Lovable 项目迁移过来。</p>
</section>
