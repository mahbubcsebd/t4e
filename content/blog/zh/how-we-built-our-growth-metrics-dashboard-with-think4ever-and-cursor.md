---
title: "我们如何用 think4ever 和 Cursor 构建增长指标仪表盘"
description: "在 think4ever 中设计系统，把构建说明交给 Cursor，并对照设计检查结果。这就是我们在两天内构建内部增长指标仪表盘的过程。"
date: "2026年11月17日"
readTime: "8 分钟阅读"
category: "产品"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>think4ever 的每一个内部工具，都始于 think4ever 中的一份设计，并终于由 AI 编码智能体编写的代码。我们先在 think4ever 中设计系统，再把构建说明交给最适合这项工作的智能体：Codex、Claude，或者在这篇文章里用到的 Cursor。</p>
<p class="mt-4">这里有一个真实的例子：我们的管理团队用来查看 think4ever 增长情况的仪表盘。它遵循与我们的<a href="/zh/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">在 Think 中设计，在 Codex 中编码</a>教程相同的模式，只不过由 Cursor 来编写代码。</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="完成后的仪表盘：所有数据源集中在一处。" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">完成后的仪表盘：所有数据源集中在一处。</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">问题：我们的数据分散在八个地方</h2>
<p>我们的增长数据分散在八个工具中，每个工具衡量漏斗的不同部分，数字相互重叠，也没有简单的办法去重。管理层希望用一个视图来了解获客和转化的进展，以及最大的阻力在哪里，从有人看到广告的那一刻，到他们创建项目的那一刻。</p>
<p class="mt-4">因此，我们着手构建一个统一的仪表盘，它需要：</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>跟踪每月新增账户以及完整的漏斗，从广告展示到项目创建</li>
<li>按平台展示广告支出，按渠道展示落地页访问量</li>
<li>从 HubSpot、Google Analytics 4、Google Tag Manager、PostHog、Microsoft Clarity、Meta、LinkedIn 和 Google Ads 拉取数据</li>
<li>仅允许我们的团队通过公司单点登录进行登录</li>
</ul>
<p class="mt-4">在内部，每个人拥有三种角色之一：</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">角色</th><th class="py-3 px-4 font-bold border-b border-gray-200">对象</th><th class="py-3 px-4 font-bold border-b border-gray-200">可执行的操作</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">构建仪表盘的团队</td><td class="py-3 px-4">全部操作：连接并同步数据源、编辑数据，并为管理层准备指标</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Read</td><td class="py-3 px-4">管理层以及任何需要数据的人</td><td class="py-3 px-4">查看所有指标</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Ads</td><td class="py-3 px-4">营销团队</td><td class="py-3 px-4">读者能做的一切，外加广告上传工具：一次上传广告，即可发布到 Meta、LinkedIn 和 Google Ads</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">第 1 步：在 think4ever 中设计</h2>
<p>我们没有从代码编辑器开始，而是从 think4ever 开始，使用“从意图开始设计”。</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>描述目标。</strong>我们写下了想要的指标、如何将它们划分为不同的部分、谁会使用仪表盘，以及“完成”是什么样子。</li>
<li><strong>先敲定重大决策。</strong>think4ever 一开始就提出了待解决的问题：数据多久刷新一次、使用哪种数据库、如何定义活跃用户，以及如何连接每个数据源。</li>
<li><strong>回答需求问题。</strong>经过三轮讨论，我们明确了指标定义、日期范围和访问规则。只有在选择无关紧要的地方，我们才让 AI 来决定。</li>
<li><strong>批准蓝图。</strong>我们审阅了目标、角色、规则、工作流和技术决策，然后点击了 Approve &amp; Build。</li>
<li><strong>审阅界面。</strong>think4ever 生成了全部九个界面，从登录到时间线备注。我们在 Preview Designs 中检查它们，并在任何代码出现之前修补了缺漏。</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="需求：目标、角色和功能，在编写任何代码之前就已达成一致。" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">需求：目标、角色和功能，在编写任何代码之前就已达成一致。</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="think4ever 中的蓝图：仪表盘的每个界面和模块。" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever 中的蓝图：仪表盘的每个界面和模块。</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="生成的九个界面，可供审阅。" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">生成的九个界面，可供审阅。</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="think4ever 中设计的 Data Sources 界面。" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever 中设计的 Data Sources 界面。</figcaption>
</figure>
<p class="mt-4">成果是唯一的事实来源：每个指标都有定义，每个界面都已达成一致。这正是下一步得以加速的原因。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">第 2 步：把设计交给 Cursor</h2>
<p>设计获批后，我们让 Cursor 来编写代码。Cursor 通过 MCP 直接从 think4ever 读取设计，因此不会在复制粘贴规范的过程中丢失任何内容。我们的 <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP 文档</a>介绍了如何连接 Claude、Codex 和 Cursor。</p>
<p class="mt-4"><strong>一次性连接 Cursor。</strong>在项目中打开 MCP &amp; Tools 并创建访问令牌。将 think4ever 服务器添加到 Cursor 的 MCP 设置中，重启 Cursor，并确认 think4ever 的工具已加载。步骤与我们的<a href="/zh/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">在 Think 中设计，在 Codex 中编码</a>教程相同。</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="think4ever 会为您提供 Cursor 的设置代码片段。您的令牌只显示一次。" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever 会为您提供 Cursor 的设置代码片段。您的令牌只显示一次。</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="think4ever 已连接到 Cursor。" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever 已连接到 Cursor。</figcaption>
</figure>
<p class="mt-4"><strong>复制构建说明。</strong>在 UI Designs 中点击 Build UI 并复制说明。它会告诉智能体在编写任何代码之前，先加载概念、技术需求和界面设计。</p>
<p class="mt-4"><strong>从空文件夹开始。</strong>我们在 Cursor 中打开了一个全新的文件夹，粘贴了构建说明，并让 Cursor 拉取设计。</p>
<p class="mt-4">随后，Cursor 构建了一个使用 Node.js 和 Express、搭配 MySQL 数据库和原生 JavaScript 前端的应用。它接入了各个数据源，并依据已批准的设计构建了每个界面。构建在 Cursor 中运行，因此不消耗 think4ever 积分。</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Cursor 根据 think4ever 的设计构建仪表盘。" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor 根据 think4ever 的设计构建仪表盘。</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">将代码带回</h3>
<p>为了让设计和代码保持同步，我们通过 think4ever 的版本控制将项目连接到 GitHub。在 Cursor 中推送一次，在 think4ever 中拉取一次，think4ever 就读取了代码，并梳理出 Cursor 构建的内容。</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="GitHub 上的仪表盘代码。" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">GitHub 上的仪表盘代码。</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="think4ever 读回代码，并将其映射到设计。" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever 读回代码，并将其映射到设计。</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="各部分如何配合：所有数据源都先汇入同一个数据库，仪表盘再从中读取。" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">各部分如何配合：所有数据源都先汇入同一个数据库，仪表盘再从中读取。</figcaption>
</figure>
<p class="mt-4">think4ever 还对照我们自己的构建规则检查了代码。它指出所有 API 路由都在同一个服务器文件中，而不是分在不同的文件夹里。对于目前的内部工具来说这没有问题，我们的生产环境加固审查会告诉我们，是否应该在它继续增长之前拆分。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">第 3 步：对照设计进行检查</h2>
<p>由于设计保存在 think4ever 中，“完成了吗？”有了明确的答案。我们让 Cursor 对照蓝图检查自己的工作：</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>设计中的每个界面都有对应的页面</li>
<li>代码中的指标定义与我们商定的一致</li>
<li>角色得到强制落实：读者无法编辑数据或同步数据源</li>
<li>每个图表都有空状态、加载状态和错误状态</li>
<li>测试和构建在干净的检出环境中均能通过</li>
</ul>
<p class="mt-4">当代码偏离设计时，我们不会与智能体争论，而是让它从 think4ever 重新加载相关的界面和规则，并修补差距。当我们想要做出变更时，会先在设计中修改，再让 Cursor 根据更新后的构建说明重新构建。</p>
<p class="mt-4">从第一条提示到团队每天都在使用的仪表盘，总共耗时两天，其中包括团队成员并行进行的修改。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">一份设计，多个编码智能体</h2>
<p>这个仪表盘并不是一次性的。我们构建的每个内部工具都遵循同样的循环：在 think4ever 中设计，使用最适合这项工作的 AI 编码智能体来构建，并对照设计检查结果。</p>
<p class="mt-4">这让我们可以按项目选择智能体，而无需改变工作方式：想留在编辑器里时用 Cursor，需要长时间自主运行时用 Codex，需要审查某个工具并找出其逻辑漏洞时用 Claude。如果想改用 Claude Code 作为构建者，请参阅我们的<a href="/zh/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">在 Think 中设计，在 Claude 中编码</a>教程。设计、规则和检查清单都保持不变。</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="think4ever 中的一份设计，供给每一个编码智能体。" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever 中的一份设计，供给每一个编码智能体。</figcaption>
</figure>
<p class="mt-4">我们以这种方式构建的其他工具，包括一个面向早期构建者计划的工具，以及 Research Hub，后者用于跟踪我们已完成的工作和仍然缺失的部分。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">我们的体会</h2>
<p><strong>先定义指标，再写代码。</strong>大多数仪表盘缺陷都是定义上的缺陷。在需求阶段就敲定什么算活跃用户，为我们省去了返工。</p>
<p class="mt-4"><strong>修改设计，而不是提示词。</strong>当某些内容需要变更时，在 think4ever 中更新并重新构建。设计始终是事实来源。</p>
<p class="mt-4"><strong>让构建说明保持最新。</strong>每当您更改设计或切换项目时，都要重新复制一遍，否则智能体会依据旧版本工作。</p>
<p class="mt-4"><strong>把令牌当作密码对待。</strong>不要把它们放进代码或截图，一旦泄露就立即吊销。</p>
<p class="mt-4"><strong>让每个工具发挥所长。</strong>如今的 AI 智能体比以往任何时候都多。真正的功夫在于知道哪一个适合哪项工作，并把它们连接起来。think4ever 让这种连接变得轻松，并避免上下文丢失。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">亲自试试</h2>
<p>挑一个您一直拖着没做的内部工具。在 think4ever 中设计它，连接您最喜欢的编码智能体，让它根据构建说明进行构建。您可以<a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">免费开始</a>，并获得 500 积分。</p>
<p class="mt-4">想了解分步骤的设置？请查看我们的教程<a href="/zh/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">在 Think 中设计，在 Codex 中编码</a>。同样的步骤也适用于 Cursor。</p>
</section>
</div>
