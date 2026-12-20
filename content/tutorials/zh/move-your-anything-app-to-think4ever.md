---
title: "操作指南：将您的 Anything 应用迁移到 Think4Ever"
seoTitle: "Anything 即将关停：如何将您的 Anything（原 Create）应用迁移到 Think4Ever"
date: '2026-12-10'
description: "Anything（原 Create）即将关停。将您的 Anything 应用迁移到 Think4Ever：导出应用、连接您自己的 Neon Postgres 数据库、通过 HTTPS 发布，然后在这里继续修改和测试。"
author: 'Sunil'
category: "迁移"
readTime: "10 分钟阅读"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">概述</h2>

<p class="mt-4">您现在可以将用 Anything（anything.com）构建的应用迁移到 Think4Ever。这是一款带有页面、自有函数和 Postgres 数据库的 Web 应用。<strong>您带来应用的导出文件，提供您自己的数据库地址，然后点击 Publish。</strong>大约一分钟后，应用就会在自己的地址上线，包含其页面、函数和记录，此后您就在这里修改它。</p>
<p class="mt-4">本指南跟随一个示例：一个社区基金的网站，包含项目、捐款和志愿者。</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>您需要：</strong>从 Anything 导出的应用（一个 ZIP 文件），以及在 Neon 上属于您自己的 Postgres 数据库。免费版就够用。Anything 将于 2027 年 1 月 4 日关闭其托管服务，并于 2027 年 3 月 4 日删除未导出的内容。</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Ever 自动完成的工作</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>识别出该应用是用 Anything 制作的，无论导出的文件放在哪里。</li>
<li>构建应用的页面和函数，并让它们像在 Anything 中那样运行在同一个地址下。</li>
<li>在构建任何内容之前，先检查您的数据库地址。</li>
<li>根据 Anything 的数据库导出，将应用的记录放入您的数据库。</li>
<li>当应用带有账户时，创建登录所需的表，以及用于登录签名的密钥。</li>
<li>为应用提供一个带 HTTPS 的地址并使其上线。</li>
<li>询问已发布的应用是否已启动、其数据库是否响应，并告知您结果。</li>
<li>每次您更新应用时，运行智能体之后编写的数据库变更。</li>
</ul>
<p class="mt-4">开始之前，请先在 <a href="/zh/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> 注册 Think4Ever。</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">哪些会迁移，哪些会留下</h2>

<p class="mt-4">应用的某些部分会随代码一起迁移。其他部分则留在 Anything 中，需要您用自己的方案取代。</p>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">应用的代码、页面和函数</td>
<td class="py-3 px-4 text-gray-800">在您的 Think4Ever 项目中。从现在起您在这里修改。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">数据库</td>
<td class="py-3 px-4 text-gray-800">在 Neon 上属于您自己的 Postgres 数据库。Anything 使用的是同一类型，因此应用可直接与之配合使用。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">记录</td>
<td class="py-3 px-4 text-gray-800">随之迁移：导出文件中的 <code>production.sql</code> 会在首次发布时放入您的数据库。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">用户账户</td>
<td class="py-3 px-4 text-gray-800">它们同样是记录，会随之迁移。用户使用原来的电子邮件和密码登录。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Anything 的内置服务（其 AI 和其他集成）</td>
<td class="py-3 px-4 text-gray-800">这些由 Anything 自己的服务器响应，Anything 关闭后即停止工作。窗口会列出您的应用所使用的服务；这里的智能体可以用您自己的服务取代它们。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">用户上传的文件</td>
<td class="py-3 px-4 text-gray-800">之前上传的文件仍保留在其链接所指向的位置。新的上传需要您自己的存储；智能体可以为您添加。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">支付</td>
<td class="py-3 px-4 text-gray-800">请在设置中输入您自己 Stripe 账户的密钥。只有在应用于此处上线之后，才释放 Anything 上的 Stripe 账户。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">移动应用</td>
<td class="py-3 px-4 text-gray-800">Publish App 会让 Web 应用上线，不会构建移动应用。</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 1 步：将应用从 Anything 中导出</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>登录 <strong>anything.com/migrate</strong>，选择 <strong>Export</strong>，然后点击 <strong>Continue to export</strong>。</li>
<li>选择您的项目并点击 <strong>Export selected</strong>。Anything 会通过电子邮件向您发送一个指向 ZIP 文件的链接，其中包含应用的代码、数据库、资源和密钥。</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>如果您只有应用的代码</strong>（<strong>Code → Download Project</strong>），请另行获取记录：在 Anything 中打开数据库查看器，点击 <strong>Export database</strong>。得到的 ZIP 包含两个文件；<code>production.sql</code> 是包含您在线应用记录的那个。第 4 步说明了在哪里添加它。</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 2 步：获取数据库</h2>

<p class="mt-4">在 Anything 内部，应用的数据库由 Anything 保管。在这里，应用使用属于您自己的 Postgres 数据库。如果您已经在 Neon 上有数据库，请取其连接字符串并继续第 3 步。如果没有，免费创建一个只需两分钟：</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>在 <a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a> 创建账户和项目。任何区域都可以；最好选择离用户最近的区域。</li>
<li>在项目页面上点击 <strong>Connect</strong>，点击 <strong>Show password</strong>，然后复制连接字符串。它形如 <code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code>。</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>请使用全新的空数据库。</strong>导出的记录会被放入尚无该应用任何表的数据库。</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 3 步：导入导出文件</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>在 Think4Ever 中点击 <strong>Create New Project</strong>。在第一个界面选择 <strong>Analyze existing code</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="带有 Analyze existing code 的 Think4Ever 起始界面" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>选择 <strong>Upload a ZIP</strong>。如果您把代码保存在 GitHub 代码仓库中，请改选 <strong>Public GitHub URL</strong> 或 <strong>Connect a repository</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="选择 Upload a ZIP、Public GitHub URL 或 Connect a repository" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>选择导出文件的 ZIP，然后点击 <strong>Import</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="已选择导出文件的 Upload your project as a ZIP" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 4 步：发布</h2>

<p class="mt-4">导出文件导入后，<strong>Publish App</strong> 窗口会自动打开。第一行说明它发现了什么：一个用 Anything 制作、带有自有函数的 React 应用，使用 PostgreSQL 数据库。其下方，窗口说明哪些内容会随之迁移，哪些不会。它只要求您提供一项内容。</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="尚未输入连接字符串的 Publish App 窗口" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>选择地址。系统已预先填入一个名称，您可以按需修改。字段下方的提示会立即说明该地址是否可用。</li>
<li>将第 2 步中的连接字符串粘贴到 <strong>Database connection string</strong>。它会直接送到您的应用运行的位置；Think4Ever 不会保存它。</li>
<li>点击 <strong>Publish</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="已填入地址和连接字符串的 Publish App 窗口" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">在构建任何内容之前，会先尝试使用该连接字符串。如果密码有误、其中仍留有占位符，或者数据库不在 Neon，窗口会立即提示，并且不会发布任何内容。</p>
<p class="mt-4">窗口会显示每个步骤。大约需要一分钟。您可以关闭窗口，发布会继续进行。</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="显示发布各步骤的 Publish App 窗口" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">如果您的 ZIP 只包含代码</h3>

<p class="mt-4">此时窗口会提示记录没有随项目一起导入。请点击 <strong>Add the database export (.sql)</strong>，并选择第 1 步中的 <code>production.sql</code> 文件。发布时它会被放入您的数据库。</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="当 ZIP 只包含代码时，Publish App 窗口要求提供数据库导出" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 5 步：您的应用已上线</h2>

<p class="mt-4">窗口会显示地址。其下方，Think4Ever 会说明向已发布的应用发出询问后得到的结果：应用有响应，其数据库也有响应。下一行说明导入了多少个表和多少条记录。</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="应用已上线，其数据库有响应" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">如果数据库没有响应，同一位置会说明原因以及需要更改的内容。</p>
<p class="mt-4">位于新地址的应用，带有其记录：</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="位于新地址的社区基金网站，带有其记录" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 6 步：修改应用</h2>

<p class="mt-4">点击 <strong>Dev Mode</strong> 按钮。右侧是应用的文件，左侧是与开发智能体的聊天，页面顶部显示应用上线的位置。</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="Dev Mode：与开发智能体的聊天和应用的文件" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">像在 Anything 中那样，用您自己的话请求修改。请在同一条消息中说明修改内容，以及您希望它上线：</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>为项目添加地点：在数据库中新增文本列 “location”，默认值为 “Riverside district”。让读取项目的函数返回它，并在首页的每张项目卡片标题下方显示为 “Location: ...”。然后更新在线应用。</p>
</blockquote>

<p class="mt-4">智能体会先展示它打算做什么。<strong>在您点击 Confirm &amp; Apply 之前，不会有任何更改。</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="计划修改的列表，带有 Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">随后它会修改代码并更新在线应用。这次修改需要在数据库中新增一列：智能体把它写成项目中的一个小型 SQL 文件，Think4Ever 在新版本上线之前，在您的数据库中运行了该文件。无需您输入或粘贴任何内容。在这个示例中，整个过程用了两分多钟。</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="开发智能体汇报修改已完成并已上线" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">位于其地址的应用，已包含这项修改：</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="在每张项目卡片上显示地点的在线应用" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">如果您请求了修改，但没有要求上线，智能体只会修改代码。之后请使用 <strong>Update the app</strong> 让它上线。</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 7 步：测试应用</h2>

<p class="mt-4">在同一个聊天中请求：</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>测试在线应用：打开首页，检查三张项目卡片都显示 “Location: Riverside district”。然后打开 /admin 页面，检查仪表盘是否显示筹款总额和最近的捐款。</p>
</blockquote>

<p class="mt-4">测试智能体会在自己的浏览器中打开您已发布的应用，像真人一样逐页点击，并汇报哪些正常、哪些有问题。发现的问题会保存为事项，您可以交给开发智能体处理。</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="测试智能体逐页点击在线应用并汇报结果" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">测试智能体针对的是已上线的应用，因此请在请求测试之前先发布修改。</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 8 步：启动、停止和更新</h2>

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
<td class="py-3 px-4 text-gray-800">再次粘贴连接字符串并点击 <strong>Publish</strong>。地址会被记住，您的记录就在您的数据库中</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">更改数据库或其他服务的密钥</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>，然后 <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> 会先询问确认。地址会在大约半分钟内停止响应。您的项目、代码以及数据库中的记录不会受到影响。</p>
<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-15.jpg" alt="Take the app offline 对话框" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">要再次启动应用，请粘贴连接字符串并点击 <strong>Publish</strong>。Think4Ever 不保存连接字符串，因此会再次向您索取；地址会被记住。</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="带有 Versions 按钮、可再次发布的 Publish App 窗口" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Production Hardening</h2>

<p class="mt-4">请在 <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Production Hardening 文档</a> 中了解其运作方式。</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">常见问题</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Anything 何时关停？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything（原 Create）将于 2027 年 1 月 4 日关闭其托管服务，并于 2027 年 3 月 4 日删除未导出的内容。请在此之前导出您的应用。</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>迁移我的 Anything 应用需要什么？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>从 Anything 导出的应用（一个 ZIP 文件）、在 Neon 上属于您自己的 Postgres 数据库（免费版就够用），以及一个 Think4Ever 账户。</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>我的记录会随应用一起迁移吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>会。Think4Ever 会根据 Anything 的数据库导出，将应用的记录放入您自己的数据库。当应用带有账户时，它还会创建登录所需的表。</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>发布一个 Anything 应用需要多长时间？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>点击 Publish 后大约一分钟。Think4Ever 会先检查您的数据库地址，构建页面和函数，为应用提供带 HTTPS 的地址，并询问已发布的应用是否已启动、其数据库是否响应。</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">将 Think4Ever 与其他 AI 应用构建工具进行比较</a></p>
</section>
