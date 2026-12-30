---
title: "操作指南：将您的 Rocket.new 应用迁移到 Think4Ever"
seoTitle: "Rocket.new 即将关闭：如何将您的 Rocket.new 应用迁移到 Think4Ever"
date: '2026-12-03'
description: "Rocket.new 将于 2026 年 12 月 31 日关闭。导出您的 Rocket.new 代码，通过 HTTPS 在 Think4Ever 上发布，保留您的 Supabase 数据，然后修改、测试并运行您的应用。"
author: 'Sunil'
category: "迁移"
readTime: "10 分钟阅读"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">概述</h2>

<p class="mt-4">Rocket.new 将于 2026 年 12 月 31 日关闭。它已要求用户在此日期前下载自己的代码和数据，并已停止销售新套餐（<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>）。不要指望 12 月 31 日之后您的应用还能在 Rocket 上继续在线。如果您在 Rocket 上构建了应用，就需要在那之前为它找一个新的归宿。</p>

<p class="mt-4">Think4Ever 接收您已有的代码，并让它重新上线，通常只需一到两分钟。没有任何内容是从头重新生成的：<strong>您带来代码，点击 Publish，您的应用就会在新的地址上以 HTTPS 运行</strong>。如果您的应用把数据保存在 Supabase，数据会继续留在您自己的 Supabase 项目中，并继续使用相同的数据运行。</p>

<p class="mt-4">应用上线后，您可以用通俗的语言继续构建它。开发智能体会修改代码并更新在线应用，测试智能体会像访客一样检查它，而 Think4Ever 还可以将您的代码转化为<strong>活蓝图（Living Blueprint）</strong>：一张涵盖应用中每个界面、业务流程、规则和数据对象的图。</p>

<p class="mt-4">本指南涵盖三条路径。请选择适合您应用的一条：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>路径 1：您的 Rocket 应用没有数据库。</strong>一个网站、一家网店或一个落地页。您带来代码并点击 Publish。无需连接账户，也无需输入任何内容。</li>
<li><strong>路径 2：您的 Rocket 应用使用 Supabase 数据库。</strong>您带来代码，一键连接您的 Supabase 账户，然后点击 Publish。您的数据不会迁移。</li>
<li><strong>路径 3：您没有可带来的代码，或者想要重新开始。</strong>用您自己的话描述应用。Think4Ever 会设计它，用 Next.js 和 Supabase 构建它，并使其上线。</li>
</ul>

<p class="mt-4">三条路径最终都到达同一个地方：一个已上线的应用，您可以在同一个窗口中修改、测试、停止和启动它。这部分内容在三条路径之后统一介绍。</p>

<p class="mt-4"><strong>不要等到最后一周。</strong>现在就从 Rocket 导出您的代码，即使您之后才迁移。Think4Ever 与 Rocket 没有隶属关系；我们撰写本指南，是为了帮助 Rocket 的构建者让他们的应用继续运行。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">开始之前：将您的代码从 Rocket 中导出</h2>

<p class="mt-4">Think4Ever 可以导入您应用代码的两种形式之一：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>从您的 Rocket 项目下载的 <strong>ZIP</strong>。</li>
<li><strong>GitHub 代码仓库</strong>，如果您在 Rocket 中开启了 GitHub 同步。公开或私有的代码仓库均可。</li>
</ul>

<p class="mt-4">请在 12 月 31 日之前使用其中一种方式。如有可能，请使用 GitHub 同步：来自 Rocket 的 ZIP 可能缺少部分数据库设置，并且您上传的文件必须是 .zip。如果有缺失，Think4Ever 会告诉您缺了什么，并在可以修复时建议如何修复。在 Rocket 上，代码下载和 GitHub 同步属于付费套餐功能。如果您使用的是 Rocket 的免费套餐而无法导出，请按照<strong>路径 3</strong>，改为描述您的应用。</p>

<p class="mt-4">如果您的应用使用 Supabase，您无需从数据库导出任何内容。数据库、您的用户和您的文件都已在您自己的 Supabase 项目中，应用会从 Think4Ever 重新连接到它。</p>

<p class="mt-4">然后在 <a href="/zh/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> 注册 Think4Ever。免费套餐 Think Free 没有平台费用，并包含 500 积分。你保留的每个项目每月使用 90 积分。Think Free 包含一个免费项目。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">路径 1：没有数据库的 Rocket 应用</h2>

<p class="mt-4">适用于不在服务器上保存数据的应用：网站、网店、落地页。本示例迁移一个蛋糕店网站。从导入到上线只需几分钟，无需连接任何账户。</p>

<p class="mt-4"><strong>Think4Ever 自动完成的工作：</strong>识别来自 Rocket 的导出文件，建议一个地址并检查其是否可用，构建应用，为其提供带 HTTPS 的地址并使其上线。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">第 1 步：导入代码</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>选择 Analyze existing code。</strong>点击 <strong>Create New Project</strong>。在第一个界面选择 <strong>Analyze existing code</strong>。</li>
<li><strong>选择代码的来源：</strong><strong>Upload a ZIP</strong>、<strong>Public GitHub URL</strong>；私有代码仓库请选择 <strong>Connect a repository</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="选择代码的来源" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>粘贴代码仓库的地址，或选择 ZIP，然后点击 Import。</strong>导入只需几秒钟。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="导入代码仓库或 ZIP" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">第 2 步：发布</h3>

<p class="mt-4">代码导入后，<strong>Publish App</strong> 窗口会自动打开。它已经知道发现了什么：一个来自 Rocket 的 Next.js 应用。地址的名称已预先填入；您可以按需修改。字段下方的提示会立即说明该地址是否可用。</p>

<p class="mt-4"><strong>Other settings</strong> 用于填写您的应用可能用到的服务的密钥，例如分析服务。如果您的应用不使用，请将字段留空。点击 <strong>Publish</strong>。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="带有地址名称的 Publish App 窗口" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">窗口会显示每个步骤。需要一到两分钟。您可以关闭窗口，发布会继续进行。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="发布进度，逐步显示" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">第 3 步：您的应用已上线</h3>

<p class="mt-4">窗口会显示地址。<strong>Open</strong> 会打开应用，<strong>Copy</strong> 会复制地址。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="应用已上线" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="位于新地址的蛋糕店" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">从 Rocket 迁移而来的蛋糕店，位于其新地址。</figcaption>
</figure>

<p class="mt-4">您的应用已迁移完成。如需修改、测试，或停止和启动它，请前往下方的<strong>迁移之后</strong>。如果您的应用之后需要保存数据，例如联系表单，请向开发智能体提出：它会提供 Supabase，此后应用将按路径 2 的方式运行。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">路径 2：带有 Supabase 数据库的 Rocket 应用</h2>

<p class="mt-4">适用于用 Rocket 构建、把数据保存在 Supabase 的应用。它会在新地址上继续使用相同的数据运行。本示例迁移一个任务管理器。</p>

<p class="mt-4"><strong>您的数据不会迁移。</strong>您的数据库、用户和文件都留在您自己的 Supabase 项目中。迁移不会更改其中的任何内容。</p>

<p class="mt-4"><strong>Think4Ever 自动完成的工作：</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>识别来自 Rocket 的导出文件，以及应用所需的内容。</li>
<li>填入您的 Supabase 项目的地址和密钥。无需复制任何内容，也无需运行 SQL。</li>
<li>保持现有的表和数据原样不动。</li>
<li>构建应用，为其提供带 HTTPS 的地址并使其上线。</li>
<li>之后，当某项修改需要新的表或列时，在更新期间将其添加到您的 Supabase 项目中。</li>
</ul>

<p class="mt-4"><strong>您需要：</strong>应用的代码（来自 Rocket 的 ZIP，或其 GitHub 代码仓库），以及您的应用已在使用的 Supabase 账户。您只需登录 Supabase 一次。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">第 1 步：导入代码</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>点击 <strong>Create New Project</strong>。在第一个界面选择 <strong>Analyze existing code</strong>。</li>
<li>选择代码的来源：<strong>Upload a ZIP</strong>、<strong>Public GitHub URL</strong>；私有代码仓库请选择 <strong>Connect a repository</strong>。</li>
<li>选择文件并点击 <strong>Import</strong>。导入只需几秒钟。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="导入应用的代码" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">第 2 步：连接 Supabase 并发布</h3>

<p class="mt-4">代码导入后，<strong>Publish App</strong> 窗口会自动打开。第一行说明它发现了什么：一个来自 Rocket、使用 Supabase 的 Next.js 应用。</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>选择地址。</strong>系统已预先填入一个名称，您可以按需修改。字段下方的提示会立即说明该地址是否可用。</li>
<li><strong>点击 Connect Supabase。</strong>Supabase 窗口会打开。如有提示请登录，选择您的组织并点击 <strong>Authorize</strong>。窗口会自动关闭。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="在 Publish App 窗口中连接 Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">请选择包含您应用项目的组织。Supabase 一次只授予一个组织的访问权限。如果您选择了另一个组织，窗口会提示，并提供 <strong>Connect again</strong>。</p>

<p class="mt-4">窗口现在会显示您的 Supabase 项目。其地址和密钥已为您填好，应用的表也已就位。如果该组织有多个 Supabase 项目，请选择此应用所使用的那一个。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Supabase 项目已连接，已找到表" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong> 用于填写您的应用可能用到的其他服务的密钥。如果您的应用不使用，请将字段留空。</li>
<li><strong>点击 Publish。</strong>窗口会显示每个步骤。需要一到两分钟。您可以关闭窗口，发布会继续进行。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="发布使用 Supabase 的应用" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">第 3 步：您的应用已上线</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="任务管理器已上线" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="位于新地址的任务管理器" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">任务管理器位于其新地址，带有它此前的数据。</figcaption>
</figure>

<p class="mt-4">您只需连接一次 Supabase。您下次迁移的应用只会询问它使用哪个 Supabase 项目。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">路径 3：根据描述重新开始</h2>

<p class="mt-4">适用于没有可导出代码的 Rocket 构建者，或希望干净地重建应用的人。您描述应用；Think4Ever 设计它，用 Next.js 和 Supabase 编写它，设置其数据库并使其上线。本示例是一个公司研讨日的报名页面。</p>

<p class="mt-4"><strong>您需要：</strong>一个带有项目的 Supabase 账户。免费版就够用。您只需登录一次；无需从中复制任何内容，也无需运行 SQL。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">第 1 步：描述应用</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>点击 <strong>Create New Project</strong>。在第一个界面选择 <strong>Design from intent</strong>。</li>
<li>用您自己的话写下应用应当做什么。如果您是在重建 Rocket 应用，请描述它的功能：它的页面、访客可以做什么，以及它保存什么。</li>
<li>在 <strong>Where the app will run</strong> 下选择 <strong>Next.js + Supabase</strong>，然后点击 <strong>Continue</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="描述应用并选择其运行位置" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">本示例使用的描述：</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>一个公司研讨日的报名应用。访客打开页面，看到活动信息（名称、日期和地点），并通过表单报名：姓名、电子邮件、参加哪个场次（上午、下午或全天）和一条简短备注。表单下方，所有人都能看到报名列表，最新的排在最前。第二个页面 Summary 显示每个场次有多少人参加，以及报名总数。无需登录。</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">第 2 步：回答几个问题</h3>

<p class="mt-4">助手会阅读描述，并询问其中未明确之处。请选择一个答案、添加您自己的答案，或勾选 <strong>Let AI decide</strong>。点击 <strong>Submit Answers</strong>。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="助手提出的问题" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">随后它会显示将据以构建的需求。取消勾选您不需要的内容，然后点击 <strong>Approve &amp; Build</strong>。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">第 3 步：蓝图和界面设计</h3>

<p class="mt-4">Think4Ever 会构建应用的蓝图：其界面、业务流程、数据、角色和规则。您可以观看构建过程；在这个示例中用了不到三分钟。每个界面都是一张卡片，包含其文字、字段和按钮。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="应用的蓝图" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>打开 <strong>UI Designs</strong> 选项卡，点击 <strong>Build UI screens</strong>。</li>
<li>选择主题并点击 <strong>Create Design</strong>。界面会在完成后陆续出现在该选项卡中。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="UI Designs 选项卡中的界面设计" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong> 会将它们作为一个可点击浏览的应用打开，可在桌面、平板或手机上查看。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">第 4 步：构建应用</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>点击 <strong>Dev Mode</strong> 按钮。</li>
<li>在 <strong>What's next?</strong> 窗口中点击 <strong>Develop the app</strong>，并选择 <strong>Think4Ever Agents</strong>。您也可以通过 Think MCP Server 将设计交给 Claude Code、Cursor 或 Codex。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="选择构建应用的方式" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>点击 <strong>Draft plan</strong>。浏览计划后点击 <strong>Confirm and run</strong>。</li>
</ol>

<p class="mt-4">智能体会根据蓝图和设计，逐步编写整个应用。在这个示例中用了八分钟。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">第 5 步：发布</h3>

<p class="mt-4">应用构建完成后，<strong>Publish App</strong> 窗口会自动打开。它需要您提供两样东西：应用的地址，以及您的 Supabase 项目。与路径 2 一样，点击 <strong>Connect Supabase</strong>，登录，选择您的组织，然后点击 <strong>Authorize</strong>。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="带有 Supabase 的 Publish App 窗口" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">点击 <strong>Publish</strong>。Think4Ever 会在您的 Supabase 项目中创建应用的表，构建应用并使其上线。需要一到两分钟。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="位于其地址的研讨日报名应用" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">位于其地址的研讨日报名应用。访客通过表单提交的内容会保存到您的 Supabase 项目中。</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">迁移之后：修改、测试并运行您的应用</h2>

<p class="mt-4">从这里开始，无论通过哪条路径导入，每个应用的工作方式都相同。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">修改应用</h3>

<p class="mt-4">点击 <strong>Dev Mode</strong> 按钮。右侧是应用的文件，左侧是与开发智能体的聊天，页面顶部显示应用上线的位置。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="Dev Mode：与开发智能体的聊天" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">用您自己的话请求修改。请在同一条消息中说明修改内容，以及您希望它上线：</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>为任务添加可选的截止日期：在新建任务的表单中加入标为 “Due date” 的日期字段，随任务一同保存，并显示在列表中任务的旁边。然后更新在线应用。</p>
</blockquote>

<p class="mt-4">智能体会先展示它打算做什么。<strong>在您点击 Confirm &amp; Apply 之前，不会有任何更改。</strong>随后它会修改代码并更新在线应用。小的修改通常在大约两分钟内上线。</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="开发智能体在应用之前展示修改" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">当某项修改需要在数据库中新增一列时，Think4Ever 会在更新期间将其添加到您的 Supabase 项目中。无需您手动运行任何内容。更新绝不会触碰您应用已有的表和数据，而任何会删除数据的修改，都会先展示给您，只有在您同意之后才会执行。</p>

<p class="mt-4">如果您请求了修改，但没有要求上线，智能体只会修改代码。之后请使用 <strong>Update the app</strong> 让它上线。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">测试应用</h3>

<p class="mt-4">在同一个聊天中请求：</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>测试在线应用：添加一个带截止日期的任务，检查它连同截止日期一起显示在列表中，并在数据库中检查它是否已保存。</p>
</blockquote>

<p class="mt-4">测试智能体会在自己的浏览器中打开您已发布的应用，像真人一样使用它，查看数据库，并汇报哪些正常、哪些有问题。发现的问题会保存为事项，您可以交给开发智能体处理。</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="测试智能体的报告" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">测试智能体针对的是已上线的应用，因此请在请求测试之前先发布修改。它只会打开您的应用，并且可以读取数据库，但不能更改。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">启动、停止和更新</h3>

<p class="mt-4">一切都在一个窗口里：<strong>Publish App</strong>。在 Dev Mode 中，它位于 <strong>Run</strong> 菜单；在 Design Mode 中，它位于 <strong>MCP &amp; Tools</strong> 下。</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Run 菜单中的 Publish App" class="w-full h-auto" />
</div>
</figure>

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
<td class="py-3 px-4 text-gray-800">点击 <strong>Publish</strong>。地址不变，Supabase 仍保持连接；无需再次输入任何内容</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">停止正在运行的发布</td>
<td class="py-3 px-4 text-gray-800">在进度视图中点击 <strong>Stop</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">查看应用是否在线</td>
<td class="py-3 px-4 text-gray-800">查看 Dev Mode 的顶部，或者询问智能体：“我的应用在线吗？”</td>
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
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>，然后 <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> 会先询问确认。地址会在大约半分钟内停止响应。您的项目、代码以及 Supabase 中的数据不会受到影响。要再次启动应用，请点击 <strong>Publish</strong>；地址和 Supabase 项目会被记住。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Take offline 确认" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">了解您的应用</h3>

<p class="mt-4">Think4Ever 可以读取您带来的代码，并据此构建应用的<strong>活蓝图</strong>：其界面、业务流程、数据、角色和规则。打开项目并点击 <strong>Analyze my codebase</strong>。您还可以从蓝图获得每个界面的设计：打开 <strong>UI Designs</strong> 并点击 <strong>Build UI screens</strong>。完整的演练请参阅 <a href="/zh/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">操作指南：将现有代码转化为活蓝图</a>。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">提示与常见问题</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>现在就导出。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket 已要求用户在 12 月 31 日之前下载自己的代码和数据。请现在就导出代码，即使您之后才迁移。</p>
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
<p>将修改和发布的请求放在同一条消息中，智能体会同时完成两者。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>先发布，再测试。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>测试智能体始终针对已上线的应用工作。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever 与 Rocket 有隶属关系吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>没有。Rocket 宣布将于 2026 年 12 月 31 日关闭，我们撰写本指南，是为了帮助其构建者迁移他们的应用。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>我的数据会迁移吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>不会。如果您的应用使用 Supabase，您的数据库、用户和文件都留在您自己的 Supabase 项目中。Think4Ever 会将应用连接到它，并保持现有的表和数据原样不动。</p>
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
<p>可以。请选择 <strong>Connect a repository</strong>，或上传您从 Rocket 下载的 ZIP。</p>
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
<p>您所选名称加上 thinkapp.ai 的带 HTTPS 的地址，例如 <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>。您也可以在 <strong>Your own domain</strong> 下连接您自己的域名。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>如果我的 Rocket 应用没有数据库，而我想之后再添加呢？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>请向开发智能体提出您的需求，例如一个保存留言的联系表单。它会提供 Supabase，此后应用将按路径 2 的方式运行。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>我使用的是 Rocket 的免费套餐，无法导出代码。我还能迁移吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>可以。请按照路径 3：描述您的应用功能，Think4Ever 会用 Next.js 和 Supabase 重新设计并构建它。</p>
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
<p>没有平台费用。Think Free 为 0 美元，包含 500 积分和一个项目，您需自带 AI 密钥。如果您迁移多个应用，Think New 积分包的起价为 500 积分 25 美元，最多 10 个项目，您只需为实际使用的部分付费。你保留的每个项目每月使用 90 积分。</p>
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

<p class="mt-8 text-gray-600"><strong>准备好迁移您的应用了吗？</strong>请在 <a href="/zh/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> 免费开始，选择 <strong>Analyze existing code</strong>，并在 12 月 31 日之前将您的 Rocket 应用迁移过来。</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">常见问题</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Rocket.new 何时关闭，我还能做什么？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.new 将于 2026 年 12 月 31 日关闭。它已要求用户在此日期前下载自己的代码和数据，并已停止销售新套餐。在 12 月 31 日之前，您仍然可以导出代码，但不要指望此后您的应用还能在 Rocket 上继续在线。</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>如何将代码从 Rocket.new 中导出？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>从您的 Rocket 项目下载 ZIP，或使用 GitHub 同步并导入代码仓库，公开或私有均可。GitHub 同步是更稳妥的选择，因为来自 Rocket 的 ZIP 可能缺少部分数据库设置。在 Rocket 上，代码下载和 GitHub 同步属于付费套餐功能；使用免费套餐时，请改为描述您的应用（路径 3）。</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>迁移时我会丢失 Supabase 数据吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>不会。数据库、您的用户和您的文件都已在您自己的 Supabase 项目中。应用会从 Think4Ever 重新连接到它，因此您的数据不会迁移，并继续使用相同的数据运行。</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>迁移需要多长时间？我的应用会被重新构建吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>通常一到两分钟。没有任何内容是从头重新生成的：您带来代码，点击 Publish，您的应用就会在新的地址上以 HTTPS 运行。</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">将 Think4Ever 与其他 AI 应用构建工具进行比较</a></p>
</section>
