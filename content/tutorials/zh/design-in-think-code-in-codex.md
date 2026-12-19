---
title: "操作指南：在 Think 中设计，在 Codex 中编码"
date: '2026-10-15'
description: "了解如何通过 MCP 将 OpenAI Codex 连接到 Think4Ever 并构建您的项目。"
category: "开发"
readTime: "5 分钟阅读"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">概述</h2>
<p>您在 Think4Ever 中设计应用，从业务意图到已批准的蓝图和 UI 界面。然后 OpenAI Codex 在您的电脑上构建应用，通过 MCP 从 Think4Ever 读取设计。在 Codex 使用您自己的 OpenAI 订阅编写和测试代码的同时，Think4Ever 始终是设计的事实来源。</p>

<p class="mt-4">本指南以一个真实的示例 <strong>AppointFlow</strong> 为线索：这是一个连接客户与服务提供方的预约系统，客户、服务提供方和管理员各有独立的仪表盘。内容涵盖：</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>从意图开始设计应用并批准蓝图</li>
<li>选择主题并生成 UI 界面</li>
<li>将 Codex 连接到 Think4Ever</li>
<li>向 Codex 提供构建说明并验证其构建结果</li>
</ul>

<p class="mt-4">同样的方法也适用于 Claude Code。请参阅<a href="/zh/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">操作指南：在 Think 中设计，在 Claude 中编码</a>。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">开始之前</h2>
<p>您需要：</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>一个 Think4Ever 账户</li>
<li>已安装 Codex，并已使用您的 OpenAI 账户登录</li>
<li>Node.js，以便 Codex 运行将其连接到 Think4Ever 的 npx 桥接程序</li>
<li>电脑上一个用于存放应用的空文件夹</li>
</ul>

<p class="mt-4">请不要让访问令牌出现在截图和源代码管理中。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">第 1 步：在 Think4Ever 中设计应用</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>选择 Design from intent。</strong>创建一个项目，然后选择 <strong>Design from intent &rarr; Design a system</strong>。在编写任何代码之前，这条路径会先将业务成果转化为可审阅的系统设计。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-1.jpg" alt="在 Think4Ever 中选择 Design from intent" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>描述业务目标。</strong>说明应用应当实现什么：用户、主要工作流、业务约束、偏好的技术栈、集成，以及成功的标准。如果重要，可附上规格说明或原型图。然后点击 <strong>Continue</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-2.jpg" alt="描述业务目标" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>解决最初的决策。</strong>Think4Ever 会标出您描述中的冲突和待定的选择，例如技术栈不匹配、ORM、支付模式和通知渠道。为每一项选择预期的选项，避免设计建立在隐含的假设之上，然后点击 <strong>Submit</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-3.jpg" alt="解决最初的决策" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>完成 Requirements Analysis 的各轮问答。</strong>每一轮都会提出更具体的问题，例如预约时段如何生成、订金如何运作，或客户能否以访客身份预约。选择匹配的选项，通过 <strong>Add new item</strong> 添加您自己的答案，或者仅当选择确实无关紧要时，才勾选 <strong>Let AI decide</strong>。每一轮结束后点击 <strong>Submit Answers</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-4.jpg" alt="Requirements Analysis 第 1 轮" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-5.jpg" alt="Requirements Analysis 第 2 轮" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li><strong>批准蓝图。</strong>审阅汇总后的目标、角色、规则、工作流和技术决策。修正任何不完整或相互矛盾之处，然后点击 <strong>Approve &amp; Build</strong>。这是从产品定义到生成设计的交接。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-6.jpg" alt="批准蓝图" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>选择主题。</strong>选择适合产品的视觉主题。点击 <strong>Full Demo</strong> 浏览某个主题，然后点击 <strong>Select Theme</strong>。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-7.jpg" alt="选择主题" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="7">
<li><strong>生成 UI。</strong>启动 UI 构建并等待其完成。界面会在完成后陆续出现。AppointFlow 共生成 21 个界面，涵盖客户、服务提供方和管理员的流程。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-8.jpg" alt="生成 UI 界面" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="8">
<li><strong>审阅界面。</strong>打开 <strong>UI Designs</strong>，查看图库以及覆盖所有主要流程的交互式 <strong>Preview Designs</strong> 原型。在开始编码之前，先在 Think4Ever 中补上缺失的界面或产品决策。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-9.jpg" alt="审阅 UI 界面" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">第 2 步：将 Codex 连接到 Think4Ever</h2>

<p>只需连接一次。此后，您电脑上的每个 Codex 会话都可以读取您的 Think4Ever 设计。</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>在您的 Think4Ever 项目中，打开 <strong>MCP &amp; Tools &rarr; Codex</strong>。</li>
<li>点击 <strong>Create token</strong> 并立即复制。它只显示一次。之后可在 <strong>API &rarr; Access Tokens</strong> 下管理或吊销令牌。</li>
<li>将生成的配置块复制到您的 Codex 配置文件 <code>~/.codex/config.toml</code> 中。Codex 通过 mcp-remote 桥接程序访问 Think4Ever 的 HTTP 服务器。该配置块如下所示，其中包含您自己的服务器地址和令牌：</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>[mcp_servers.think4ever]
command = "npx"
args = [
  "-y", "mcp-remote",
  "https://YOUR_THINK_CELL/mcp",
  "--header", "Authorization: Bearer tf_YOUR_TOKEN"
]</code></pre>
</div>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li>保存文件并重启 Codex。think4ever 工具将在新会话中加载。</li>
<li>检查连接：让 Codex 列出它的 think4ever 工具，或者说出您当前的活动项目。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-10.jpg" alt="MCP and Tools：Think4Ever 中的 Codex 面板" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">切勿将令牌提交到您的代码仓库。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">第 3 步：向 Codex 提供构建说明</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>选择 Build with Codex。</strong>在 UI Designs 中点击 <strong>Build UI</strong>。在 <strong>How do you want to build it?</strong> 中选择 <strong>Codex</strong>。Codex 使用您的 OpenAI 订阅在您的电脑上构建，因此不消耗 Think4Ever 积分。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-11.jpg" alt="在 UI Designs 中选择 Build with Codex" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>复制构建说明。</strong>Codex 面板会回顾一次性的连接步骤（附有指向 <strong>Open the connection guide</strong> 的链接），并显示针对您项目的构建说明。点击 <strong>Copy the brief</strong>。该说明会写明您的项目和概念，并要求 Codex 在编写任何代码之前，先加载当前概念、技术需求、每个概念模块和每个 UI 设计。每当您切换项目或重建概念时，都要重新复制一次。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-12.jpg" alt="从 Codex 面板复制构建说明" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>打开一个空的项目文件夹。</strong>在 Codex 中创建或选择一个空文件夹，并将其作为项目根目录打开。Codex 会把应用及其项目指令写入其中。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-13.jpg" alt="在 Codex 中打开空的项目文件夹" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>粘贴说明并发送。</strong>开始一个新任务，粘贴完整的说明并发送。在 Codex 创建任何文件之前，让它先从 Think4Ever 加载设计。该说明还会要求 Codex 在规格不明确时先询问而不是猜测，并在宣布构建完成之前，对照 Think4Ever 的加固检查清单检查自己的代码。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-14.jpg" alt="粘贴说明并发送给 Codex" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">第 4 步：构建并验证应用</h2>

<p>Codex 会搭建应用骨架、安装依赖、运行检查，并将结果与 Think4Ever 的设计进行比较。只有在命令符合您的项目和环境时，才批准每一条命令。</p>

<p class="mt-4">完成后，请检查：</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>技术栈与 Think4Ever 的技术需求一致</li>
<li>Think4Ever 中每个重要的界面都有对应的路由或应用状态</li>
<li>角色、权限、校验、错误状态和业务规则都已在代码中落实</li>
<li>布局、表单、导航和响应式行为与 UI 设计一致</li>
<li>测试和生产构建均能通过，且应用可从干净的检出环境启动</li>
</ul>

<h3 class="text-lg font-bold text-gray-900 mt-6 mb-3">实用的后续提示词</h3>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><em>“将当前应用与每个 Think UI 设计进行比较，并在修改代码之前列出剩余的差异。”</em></li>
<li><em>“运行测试和生产构建，修复失败项，然后总结所用的命令和结果。”</em></li>
<li><em>“重新加载 Think 的角色定义，并检查每个路由是否缺少权限校验。”</em></li>
</ul>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">故障排除</h2>

<p class="mt-4"><strong>Codex 看不到 think4ever 工具。</strong>修改 <code>config.toml</code> 后请重启 Codex。如果桥接程序无法启动，请检查是否已安装 Node.js 和 npx。</p>

<p class="mt-4"><strong>认证错误。</strong>在 Think4Ever 中创建新令牌，替换 <code>config.toml</code> 中的旧令牌，并重启 Codex。吊销任何已泄露的令牌。</p>

<p class="mt-4"><strong>Codex 打开了错误的设计。</strong>复制一份新的构建说明，并检查其中的项目和概念 ID。</p>

<p class="mt-4"><strong>应用偏离了设计。</strong>让 Codex 在继续编辑代码之前，重新加载相关的 Think4Ever 界面和业务规则。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">参考资料</h2>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><a href="/zh/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">操作指南：在 Think 中设计，在 Claude 中编码</a>，使用 Claude Code 的同一工作流</li>
<li><a href="https://learn.chatgpt.com/docs/extend/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">OpenAI Codex MCP 文档</a></li>
</ul>
</section>

</div>
