---
title: "操作指南：在 Think 中设计，在 Claude 中编码"
date: '2026-10-07'
description: "了解如何将 Claude Code 连接到 Think4Ever 并构建您的项目。"
author: 'Sunil'
category: "开发"
readTime: "5 分钟阅读"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">概述</h2>
<p>Think4Ever 保存着您项目的设计：概念、需求、流程、UI 界面和任务。Claude Code 负责编写代码。Think MCP 服务器把两者连接起来，让 Claude Code 读取您的 Think 设计，并据此构建。</p>

<p class="mt-4">本指南将向您展示如何：</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>在大约两分钟内将 Claude Code 项目连接到 Think4Ever</li>
<li>选择代码的构建方式和构建位置</li>
<li>构建、测试，并在 Think4Ever 的公开 URL 上运行应用</li>
<li>保持 Think4Ever 与您的代码同步</li>
</ul>

<p class="mt-4">同样的步骤适用于任何支持 MCP 的编码智能体，例如 Cursor 或 OpenAI Codex。</p>

<p class="mt-4"><strong>适用对象。</strong>如果您独自开发小型项目，单独使用 Claude Code 可能就够了。当多名开发者共享一个项目，或者您需要查看并掌控其背后的业务流程时，请将 Think4Ever 与 Claude Code 搭配使用。Think4Ever 保存着项目共享的“大脑”，因此团队成员可以在各自的 Claude Code 会话中并行工作。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="各部分如何连接" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">各部分如何连接</figcaption>
</figure>

<p>Claude Code 从您的 Think4Ever 项目读取设计，并将代码写入应用运行所在的 Think4Ever 工作区。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">开始之前</h2>
<p>您需要：</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>一个 Think4Ever 账户，以及一个已建立概念（需求、流程，最好还有 UI 界面）的项目</li>
<li>在 Windows 或 macOS 上安装好的 Claude Code</li>
<li>电脑上一个用于此项目的空文件夹</li>
<li>可选：Git 或其他版本控制系统，如果您希望代码存放在自己的代码仓库中</li>
</ul>

<p class="mt-4"><strong>提示：</strong>请在开始编码之前，先在 Think4Ever 中设计 UI 界面。演示应用跳过了这一步，因此 Claude Code 自行设计了界面。如果先在 Think4Ever 中规划好界面，应用就会逐个界面对照构建，效果会好得多。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">第 1 步：将 Claude Code 连接到 Think4Ever</h2>
<p>每个项目只需连接一次，大约需要两分钟。</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>在电脑上为项目创建一个文件夹，打开终端，用 <code>cd</code> 进入该文件夹，然后启动 Claude Code。</li>
<li>在 Think4Ever 中打开您的项目，选择 <strong>MCP & Tools → Claude Code</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="MCP and Tools 菜单" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>点击 <strong>Create token</strong> 并立即复制令牌，它只显示一次。之后可在 <strong>API → Access Tokens</strong> 下管理或吊销令牌。</li>
<li>从同一页面复制 <strong>Add the server</strong> 命令。它如下所示：</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>claude mcp add think4ever \
  --transport http https://&lt;your-think4ever-cell&gt;/mcp \
  --header "Authorization: Bearer &lt;your-token&gt;"</code></pre>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-3.jpg" alt="MCP Claude Code 页面" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li>将该命令粘贴到终端，或粘贴到 Claude Code 中让它来运行。Claude Code 会确认 Think4Ever MCP 服务器已添加并已连接。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="Claude Code 终端设置" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>在同一文件夹中重启 Claude Code。新 MCP 服务器的工具只会在新会话中加载。您也可以运行 <code>/mcp</code> 来确认它们已加载。</li>
<li>检查连接。向 Claude Code 提出类似 <em>“您能看到我的 Think4Ever 项目吗？”</em> 的问题。它应当说出您的项目名称。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="使用 Claude Code 检查连接" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">如需与团队共享该设置，同一页面还提供 <code>--scope user</code>（在每个项目中均可用）和可提交到代码仓库的 <code>.mcp.json</code> 文件。切勿把令牌放进你要提交（commit）的文件。让共享文件从环境变量读取令牌，并让每个人创建自己的令牌。</p>

<p class="mt-4">连接完成后，Claude Code 即可使用 Think MCP 工具来读取和修改您的项目：</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">领域</th><th class="px-6 py-3 border border-gray-200">智能体可以做什么</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">项目</td><td class="px-6 py-4 border border-gray-200">列出、获取、创建和更新项目</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">概念</td><td class="px-6 py-4 border border-gray-200">获取当前概念，列出技术选项</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">任务</td><td class="px-6 py-4 border border-gray-200">列出任务，获取任务</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">文件</td><td class="px-6 py-4 border border-gray-200">获取文件树、搜索文件、在文件内搜索、查找并替换、删除文件</td></tr>
</tbody>
</table>
</div>

<p>如需查看所有工具，请在 Think4Ever 项目中打开 <strong>MCP & Tools → Tools & Test</strong>，然后点击 <strong>List MCP tools</strong>。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="MCP Tools 列表" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">第 2 步：选择构建方式</h2>
<p>询问 Claude Code 可以如何开发此项目，例如：<em>“我们有哪些开发选项？”</em>您不必说明是本地还是云端。Think MCP 服务器已经把这些选项告知了 Claude Code，它会为您列出。</p>

<p class="mt-4">在所有情形下，您都在 Think4Ever 中进行设计。不同的是由谁来构建代码，以及代码在哪里运行。</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">情形</th>
<th class="px-6 py-3 border border-gray-200">构建者</th>
<th class="px-6 py-3 border border-gray-200">运行位置</th>
<th class="px-6 py-3 border border-gray-200">AI 用量</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. 在 Think4Ever 中设计，在 Think4Ever 中构建</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever 智能体（Developer、Database、Security、Test Cases 等）根据您的设计编写代码</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever 云端</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever AI 积分</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. 在 Think4Ever 中设计，使用 Claude Code 在本地构建</td>
<td class="px-6 py-4 border border-gray-200">Claude Code 通过 MCP 读取设计，并在您的本地文件夹中构建应用</td>
<td class="px-6 py-4 border border-gray-200">您的电脑。应用服务器、数据库和服务（例如 Node 和 MySQL）均在本地运行</td>
<td class="px-6 py-4 border border-gray-200">您的 Claude Code 套餐</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. 在 Think4Ever 中设计，通过 Claude Code 在 Think4Ever 云端构建（推荐）</td>
<td class="px-6 py-4 border border-gray-200">Claude Code 读取设计，并将代码直接写入您的 Think4Ever 工作区</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever 云端工具：应用服务器、数据库、服务和公开 URL</td>
<td class="px-6 py-4 border border-gray-200">您的 Claude Code 套餐</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Claude Code 可能对这些情形使用自己的名称。在演示中，它分别称之为“Develop inside Think4Ever”（情形 1）、“Develop locally with me”（情形 2）和“Hybrid”（情形 3）。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="Claude Code 开发选项" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>推荐：情形 3。</strong>Claude Code 使用您自己的套餐完成编码，而 Think4Ever 把设计、托管的应用及其数据库集中保存在团队共享的同一处。</p>

<p class="mt-4">对于情形 3，Claude Code 接着会询问<strong>代码应如何在 Think4Ever 内构建</strong>。请选择 <strong>I write it into Think4Ever</strong>。随后 Claude Code 会把每个文件直接写入您的 Think4Ever 工作区。其他选项则把编码交给 Think4Ever 智能体，即情形 1，并会消耗 Think4Ever AI 积分。</p>

<p class="mt-4">如果 Claude Code 仍然在本地写入文件，请告诉它 <em>“不要在本地”</em>。它会询问是否删除本地脚手架，然后切换为写入 Think4Ever。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="选择代码的构建方式" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">第 3 步：构建、测试并运行应用</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>开始开发。</strong>告诉 Claude Code 开始构建。它会将文件写入您的 Think4Ever 项目，您可以在项目的文件资源管理器中看到文件随写入陆续出现。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="在 Think4Ever 中查看文件陆续出现" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>启动服务。</strong>告诉 Claude Code 启动服务。Think4Ever 会托管应用，并为您提供任何人都能打开的公开 URL。请将该 URL 提供给 Claude Code。</li>
<li><strong>让 Claude Code 进行测试。</strong>Claude Code 会在浏览器中打开该公开 URL，检查各个页面，并修复发现的缺陷。所有调试都在 Claude Code 中完成。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="Claude Code 测试应用" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>添加演示数据。</strong>新应用是空的。请让 Claude Code <em>“同时添加演示数据”</em>。在演示中，它添加了一个种子脚本，其中包含演示艺术家和带封面图的曲目。</li>
<li><strong>也让 Think4Ever 修复问题。</strong>Think4Ever 智能体可以发现 Claude Code 所提交代码中的问题。请从 Think4Ever 提交这些问题以便修复。此时，有两个智能体在同一个项目上工作。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="Think4Ever 与 Claude Code 协同工作" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>审阅并迭代。</strong>打开公开 URL，检查应用，并请 Claude Code 进行任何设计或功能上的更改。</li>
</ol>

<p class="mt-4"><strong>控制 Claude Code 的思考深度。</strong>在 Claude Code 中，您可以设置推理强度（例如 high、medium 或 max）。强度越高，每一步的推理越久，消耗的 token 也越多。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">提示与故障排除</h2>

<p class="mt-4"><strong>我已说明要在 Think4Ever 中构建，Claude Code 却在本地构建。</strong>Claude Code 并不总是遵循指令。它可能先在您的电脑上构建和测试，然后再推送到 Think4Ever。如果您不希望如此，请在一开始就明确说明：<em>“不要在本地运行任何内容。只在 Think4Ever 内构建和运行。”</em>如果它偏离了，请再次提醒它。</p>

<p class="mt-4"><strong>两个智能体在互相覆盖对方的代码。</strong>不要让 Claude Code 和 Think4Ever 智能体同时修改相同的文件。请等其中一个完成，或在另一个开始之前停止其中一个。</p>

<p class="mt-4"><strong>Think4Ever 中的应用没有显示我的最新更改。</strong>Claude Code 可能仍在部署，或者它在本地构建后尚未推送。请等待部署完成，然后在 Think4Ever 中再次运行应用。</p>

<p class="mt-4"><strong>移动代码后，链接仍指向本地数据库。</strong>最初为您的电脑编写的代码（数据库链接、连接字符串）必须先更新，才能在 Think4Ever 中运行。请让 Claude Code 将它们修正为适合 Think4Ever 环境。</p>

<p class="mt-4"><strong>编码之后，Think4Ever 的概念已经过时。</strong>请让 Think4Ever 重新扫描代码。它会更新项目结构和概念，使之与代码保持一致。</p>

<p class="mt-4"><strong>版本控制。</strong>您有两种选择：把代码保留在本地，并从您的电脑连接 Git 或 SVN；或者使用 Think4Ever 的版本控制。请选择适合您团队的一种。</p>

<p class="mt-4"><strong>团队协作。</strong>请为队友开放对 Think4Ever 项目的访问权限。每个人连接自己的 Claude Code 会话（第 1 步），即可并行工作，而不会破坏彼此的成果。</p>

<p class="mt-4"><strong>其他编码智能体。</strong>Cursor、OpenAI Codex 以及其他支持 MCP 的智能体，连接方式相同，并获得同样的 Think MCP 工具。</p>
</section>

</div>