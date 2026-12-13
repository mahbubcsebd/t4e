---
unlisted: true
title: "操作指南：将您的 Emergent 应用迁移到 Think4Ever 并生成 Production Hardening 报告"
seoTitle: "将 Emergent 应用迁移到 Think4Ever：Production Hardening"
date: '2026-12-09'
description: "将用 Emergent 构建的应用迁移到 Think4Ever。连接您自己的 MongoDB 数据库，通过 HTTPS 发布，然后在真实用户到来之前运行 Production Hardening 评审。"
author: 'Sunil'
category: "迁移"
readTime: "11 分钟阅读"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">概述</h2>

<p class="mt-4">您现在可以将用 Emergent 构建的应用迁移到 Think4Ever。这是一款带有自有服务器和 MongoDB 数据库的 Web 应用。<strong>您带来代码，提供您自己的数据库地址，然后点击 Publish。</strong>大约一分钟后，应用就会在自己的地址上线，页面和服务器一并运行，此后您就在这里修改它。</p>

<p class="mt-4">本指南跟随一个示例：团队的任务看板。</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>您需要：</strong>存放在 GitHub 代码仓库中的应用代码（Emergent 会将其保存在那里），以及属于您自己的 MongoDB 数据库。MongoDB Atlas 的免费版就够用。</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Ever 自动完成的工作</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>识别出该应用是用 Emergent 制作的，包含其 Web 部分和服务器部分。</li>
<li>找出服务器部分实际使用的软件包，并安装它们。</li>
<li>让服务器部分与页面运行在同一个地址下，就像它在 Emergent 中那样。</li>
<li>选择数据库名称，并生成应用用于签署登录的密钥。</li>
<li>在构建任何内容之前，先检查您的数据库地址。</li>
<li>构建应用，为其提供带 HTTPS 的地址并使其上线。</li>
<li>询问已发布的应用其服务器部分是否已启动、数据库是否响应，并告知您结果。</li>
</ul>

<p class="mt-4">开始之前，请先在 <a href="/zh/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> 注册 Think4Ever。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">哪些会迁移，哪些会留下</h2>

<p class="mt-4">应用的某些部分会随代码一起迁移。其他部分则留在 Emergent 中，需要您用自己的方案取代。</p>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">应用的代码、Web 部分和服务器部分</td>
<td class="py-3 px-4 text-gray-800">在您的 Think4Ever 项目中。从现在起您在这里修改。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">数据库</td>
<td class="py-3 px-4 text-gray-800">属于您自己的 MongoDB 数据库。应用会自行在其中设置所需的内容。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergent 中的记录和上传的文件</td>
<td class="py-3 px-4 text-gray-800">它们留在原处：Emergent 不允许从外部访问其数据库。新数据库一开始是空的。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergent 的 AI 密钥</td>
<td class="py-3 px-4 text-gray-800">它只能在 Emergent 内部使用。您需要输入应用所用 AI 服务的您自己的密钥；窗口会说明是哪一个服务。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">通过 Emergent 自有页面登录</td>
<td class="py-3 px-4 text-gray-800">该页面属于 Emergent，不会迁移。请让这里的智能体添加您自己的登录功能。</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 1 步：将代码从 Emergent 中导出</h2>

<p class="mt-4">Emergent 通过 GitHub 交付整个项目。这一步只需做一次。</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>在 Emergent 中打开您的项目。点击消息框左下角的 <strong>+</strong> 按钮，选择 <strong>Save to GitHub</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="Emergent 中带有 Save to GitHub 的 + 菜单" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>允许 Emergent 使用您的 GitHub 账户，选择或创建一个代码仓库，然后点击 <strong>Save</strong>。</li>
</ol>

<p class="mt-4">代码仓库现在位于您的 GitHub 账户中。第 3 步需要用到它的地址。如果您更喜欢文件，请在 GitHub 上打开该代码仓库，选择 <strong>Code</strong>，然后选择 <strong>Download ZIP</strong>。</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong> 属于 Emergent 的付费套餐。在免费套餐中，Emergent 只会显示文件，而不会交出它们。</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 2 步：获取数据库</h2>

<p class="mt-4">在 Emergent 内部，应用的数据库由 Emergent 保管。在这里，应用使用属于您自己的 MongoDB 数据库。如果您已经有一个，请取其连接字符串并继续第 3 步。如果没有，免费创建一个只需几分钟：</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>在 <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a> 创建账户和集群，并选择 <strong>Free</strong>。MongoDB Atlas 会为您创建一个数据库用户，并仅显示一次其密码：请妥善保存。</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>打开 <strong>Network Access</strong>，点击 <strong>Add IP Address</strong>，输入 <code>0.0.0.0/0</code>，然后点击 <strong>Confirm</strong>。您的应用运行在一台没有固定地址的主机上，因此数据库必须接受来自任何位置的连接；真正起保护作用的是用户名和密码。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="MongoDB Atlas 中带有 0.0.0.0/0 的 Add IP Access List Entry" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>打开您的集群，点击 <strong>Connect</strong>，选择 <strong>Drivers</strong>，然后复制连接字符串。请将数据库用户的密码填入 <code>&lt;db_password&gt;</code> 的位置。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="使用 Drivers 连接字符串连接到集群" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 3 步：将代码导入 Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>在 Think4Ever 中点击 <strong>Create New Project</strong>。在第一个界面选择 <strong>Analyze existing code</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="选择 Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>选择代码的来源：<strong>Public GitHub URL</strong>；私有代码仓库请选择 <strong>Connect a repository</strong>；或者 <strong>Upload a ZIP</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="选择代码的来源" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>粘贴代码仓库的地址，或选择 ZIP，然后点击 <strong>Import</strong>。导入只需几秒钟。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="Upload your project as a ZIP" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 4 步：发布</h2>

<p class="mt-4">代码导入后，<strong>Publish App</strong> 窗口会自动打开。第一行说明它发现了什么：一个用 Emergent 制作、带有 Python 服务器、使用 MongoDB 的 React 应用。其下方，窗口说明哪些内容不会随之迁移。它只要求您提供一项内容。</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="尚未输入连接字符串的 Publish App 窗口" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>选择地址。系统已预先填入一个名称，您可以按需修改。字段下方的提示会立即说明该地址是否可用。</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>将第 2 步中的连接字符串粘贴到 <strong>MongoDB connection string</strong>。它会直接送到您的应用运行的位置；Think4Ever 不会保存它。</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>点击 <strong>Publish</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="已输入连接字符串的 Publish App 窗口" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">在构建任何内容之前，会先检查该连接字符串。如果其中仍留有密码占位符，或者它是 Emergent 在其自身机器内部使用的地址，窗口会立即提示，并且不会发布任何内容。</p>

<p class="mt-4">窗口会显示每个步骤。大约需要一分钟。您可以关闭窗口，发布会继续进行。</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="发布进度：准备、读取、发送、构建、上线" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 5 步：您的应用已上线</h2>

<p class="mt-4">窗口会显示地址。其下方，Think4Ever 会说明向已发布的应用发出询问后得到的结果：服务器部分有响应，其数据库也有响应。</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="应用已上线，其服务器和数据库有响应" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">如果数据库没有响应，同一位置会说明原因以及需要更改的内容，最常见的是第 2 步在 <strong>Network Access</strong> 下设置的规则，或者连接字符串中的密码。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="位于新地址的任务看板" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">位于新地址的应用。</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 6 步：修改应用</h2>

<p class="mt-4">点击 <strong>Dev Mode</strong> 按钮。右侧是应用的文件，左侧是与开发智能体的聊天，页面顶部显示应用上线的位置。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Dev Mode：与开发智能体的聊天和应用的文件" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">像在 Emergent 中那样，用您自己的话请求修改。请在同一条消息中说明修改内容，以及您希望它上线：</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>为任务添加优先级：Low、Normal 或 High。在添加任务时选择（默认为 Normal），随任务一同保存，并在列表中显示在负责人旁边。然后更新在线应用。</p>
</blockquote>

<p class="mt-4">智能体会先展示它打算做什么。<strong>在您点击 Confirm &amp; Apply 之前，不会有任何更改。</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="智能体的计划，带有 Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">随后它会修改代码并更新在线应用。这次修改涉及应用的两个部分：服务器部分现在会随每个任务保存优先级，Web 部分则负责询问并显示它。在这个示例中，整个过程用了大约两分钟。</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="智能体汇报对服务器部分和 Web 部分的更改" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="带有新优先级字段的任务看板" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">位于其地址的应用，已包含这项修改。</figcaption>
</figure>

<p class="mt-4">如果您请求了修改，但没有要求上线，智能体只会修改代码。之后请使用 <strong>Update the app</strong> 让它上线。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 7 步：测试应用</h2>

<p class="mt-4">在同一个聊天中请求：</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>测试在线应用：添加一个任务，标题为 “Call the supplier”，负责人为 “Anna”，截止日期任选，优先级为 High。检查它是否连同优先级一起出现在列表中，然后将其标记为完成，并检查它是否被计入 Done。</p>
</blockquote>

<p class="mt-4">测试智能体会在自己的浏览器中打开您已发布的应用，像真人一样逐页点击，并汇报哪些正常、哪些有问题。发现的问题会保存为事项，您可以交给开发智能体处理。</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="测试智能体逐页点击在线应用并汇报结果" class="w-full h-auto" />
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
<td class="py-3 px-4 text-gray-800">再次粘贴连接字符串并点击 <strong>Publish</strong>。地址和数据库名称会被记住，因此您的记录都在</td>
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
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="Take the app offline? 确认对话框" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">要再次启动应用，请粘贴连接字符串并点击 <strong>Publish</strong>。Think4Ever 不保存连接字符串，因此会再次向您索取；地址会被记住。</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="应用下线后的 Publish App" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 9 步：这里有哪些不同之处</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>应用的服务器部分只在响应请求期间工作。它按自己的定时器运行的作业，或它保持打开的实时连接，在这里不会运行；如果您的应用有此类内容，窗口会在发布之前告知您。</li>
<li>应用保存在其服务器磁盘上的文件在这里是临时的。需要长期保留的上传文件需要存储服务；智能体可以为您添加。</li>
<li>服务器部分在启动时读取的密钥，会在窗口中显示为单独的字段。请在发布之前输入：没有它，服务器部分可能无法启动，届时窗口会指出是哪个密钥。</li>
</ul>

<p class="mt-4">携带非常重的库（机器学习、浏览器）的服务器部分可能过大，无法在这里运行。窗口会提示这一点，并附上大小。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">第 10 步：加固您的应用以投入生产</h2>

<p class="mt-4">您的应用已经上线，并且您已经测试过。在把地址交给真实用户之前，请检查代码是否已为他们做好准备。Emergent 让您快速得到了一个可运行的应用；Production Hardening 则告诉您，要安全、可靠地运行它还需要做什么。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Production Hardening 做什么</h3>

<p class="mt-4">它会对照涵盖九大支柱的生产就绪检查清单评审您的代码：Security；Configuration &amp; Environment；Reliability &amp; Error Handling；Data &amp; Database；Observability；Performance &amp; Scalability；Build, Deploy &amp; Operations；Testing &amp; Quality；以及 Privacy &amp; Compliance。您会得到三样东西：</p>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 开始评审</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>在 Think4Ever 的入门界面中，选择 <strong>Production Hardening</strong>。</li>
<li>导入您之前迁移的同一份代码：粘贴公开的 GitHub URL（可选择分支）或上传 ZIP。如果 Emergent 为您创建的代码仓库是私有的，请从 GitHub 将其下载为 ZIP（<strong>Code → Download ZIP</strong>）并上传。私有代码仓库必须以 ZIP 方式导入。</li>
<li>Think4Ever 会检测技术栈（对于此应用，是带有 Python 服务器和 MongoDB 的 React Web 部分），并分析代码，绘制其业务流程、角色与权限以及数据对象。待该图完成后，评审才会开始。</li>
<li>每个支柱对应一个评审智能体，逐项完成其检查，您可以逐个支柱地查看进度。您可以关闭窗口，评审会继续运行。</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">评审智能体查看什么</h3>

<p class="mt-4">每个评审智能体会收到概念摘要、技术档案、工作区文件树，以及依赖清单、Dockerfile、CI 配置、README 和入口点等关键文件。它可以请求更多文件，最多三轮，每轮八个。<code>.env</code> 文件中的值只会被替换为变量名称，超过 400 KB 的文件绝不会被读取，整个代码仓库也绝不会被发送给模型。</p>

<p class="mt-4">评审只针对您 Think4Ever 工作区中的代码副本进行。它绝不会连接您的电脑或原始代码仓库。运行摘要以及每项结论，连同其证据和建议，都会随您的项目一起保存。</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>您的密钥不会进入评审。</strong>Think4Ever 绝不会保存您的 MongoDB 连接字符串，而 <code>.env</code> 文件中的任何密钥，在发送给模型之前都会被缩减为其名称。</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 阅读报告</h3>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 修复发现的问题</h3>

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

<p class="mt-4">此选项使用平台积分。智能体会直接写入您 Think4Ever 工作区中的文件，并在之后运行项目现有的测试或 lint（如果有的话）。它不会为您创建拉取请求或提交；请在 Version Control 窗口（GitHub、GitLab 或 Bitbucket）中提交并推送。然后在 <strong>Publish App</strong> 窗口中点击 <strong>Update the app</strong>（或让智能体将更改上线），使修复进入您的在线地址。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">选项 2：您自己的编码智能体（MCP）</h3>

<p class="mt-4">将修复请求复制到 Claude Code、Cursor 或 Codex。其中包含发现的问题、证据、推荐的修复，以及您的工具可用来获取完整结果和评分规则的 thinkMCP 调用。您的工具使用其自己的订阅编辑您代码的本地副本，因此不消耗 Think4Ever 积分。</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>重要：</strong>评审始终审核的是您 Think4Ever 工作区中的代码副本。如果您在本地修复了问题，请在再次运行评审之前重新导入代码，或通过文件 API 写回。否则，下一次运行评分的仍是旧代码。</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 验证并保持加固状态</h3>

<p class="mt-4">没有单独的验证步骤：下一次评审就是验证。每轮修复之后以及每次发布之前，请点击 <strong>Run again</strong>。这样可以发现回退，例如重新出现在代码中的密钥，或被移除的授权检查。之前的运行会保留在评审历史中，让您可以比较分数的变化，<strong>PDF</strong> 则可将任何报告导出，与您的团队或客户共享。</p>

<p class="mt-4">Production Hardening 会读取代码，但不会构建、运行或测试应用。有两样东西可作补充：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>测试智能体（参见“测试应用”）会在修复发布之后对在线应用进行测试。</li>
<li>重大发布前进行渗透测试，因为渗透测试攻击的是运行中的应用，这是静态评审做不到的。</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Emergent 应用中需要重点关注的地方</h3>

<p class="mt-4">阅读报告时，这次迁移的某些部分值得格外留意：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>数据库。</strong>您的 MongoDB 网络规则对 <code>0.0.0.0/0</code> 开放，因此起保护作用的是数据库的用户名和密码。对于任何涉及连接字符串或凭据处理方式的发现，都应视为紧急。</li>
<li><strong>登录。</strong>Emergent 的登录页面没有随您的应用一起迁移。如果您请开发智能体添加了您自己的登录功能，Security 的发现项会显示路由和数据是否确实受到它的保护。</li>
<li><strong>上传和后台工作。</strong>保存到服务器磁盘的文件是临时的，基于定时器的作业不会运行（第 9 步）。这些方面的 Reliability 和 Data 发现，通常意味着需要添加存储服务或转移相应的工作。</li>
</ul>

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
<span>我可以在免费套餐中迁移我的 Emergent 应用吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergent 的 <strong>Save to GitHub</strong> 属于其付费套餐。在免费套餐中，Emergent 只会显示文件，而不会交出它们，因此您无法通过 GitHub 导出代码。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>我的记录和上传的文件会随之迁移吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>不会。Emergent 不允许从外部访问其数据库，因此记录和上传的文件会留在那里。新的 MongoDB 数据库一开始是空的，应用会自行在其中设置所需的内容。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>为什么数据库接受来自 0.0.0.0/0 的连接？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>您的应用运行在一台没有固定地址的主机上，因此数据库必须接受来自任何位置的连接。真正起保护作用的是数据库的用户名和密码。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever 会保存我的连接字符串吗？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>不会。它会直接送到您的应用运行的位置。这就是当您在停止之后启动应用时，Think4Ever 会再次向您索取的原因。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>我的登录来自 Emergent。现在怎么办？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergent 的登录页面属于 Emergent，不会迁移。请让 Think4Ever 中的开发智能体添加您自己的登录功能。</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>准备好迁移您的应用了吗？</strong>请在 <a href="/zh/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> 免费开始，选择 <strong>Analyze existing code</strong>，并将您的 Emergent 项目迁移过来。</p>
</section>
