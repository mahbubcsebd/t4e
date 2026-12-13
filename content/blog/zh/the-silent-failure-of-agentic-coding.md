---
title: "规范漂移：智能体编码的无声失败"
description: "上下文不等于合规：为什么编码智能体需要把设计当作自己的约束框架，以及差距分析如何让代码回到您最初的意图。"
date: "2026年11月23日"
readTime: "6 分钟阅读"
category: "产品"
author: "Sunil Kishen"
image: "/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>为编码智能体提供详尽的上下文，甚至完整的设计，并不意味着它会构建出您想要的应用。它会构建出能运行的东西，却悄悄偏离规范。我们把这称为规范漂移，而智能体并不会主动告诉您这一点。</p>
<p class="mt-4">我们打造了 think4ever 差距分析，这是我们最新的功能，用来发现这个问题。下面是它在一个真实项目上的发现。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">我们的发现</h2>
<p>我们通过 Think MCP 服务器，将一个真实的客户项目连接到 Claude Code。完整的设计都摆在智能体面前：超过 100 个界面、34 个业务流程、92 条业务规则、26 个角色和 126 个数据对象。Claude Code 读取了这些内容，并分阶段构建了应用。</p>
<p class="mt-4">然后，我们对照设计来衡量代码。对其中一个阶段的首次分析发现，设计中有 72% 体现在代码里。对下一个阶段的首次分析则只发现了 8%。</p>
<p class="mt-4">这并不是提示词不够好，也不是缺少规范。智能体拥有一切所需的信息。这些差距属于那种看起来已经完成、实际上并没有完成的类型：</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>缺少界面和字段，而主要界面却能正常运行。</li>
<li>流程只走到顺利路径就停了，异常、审批和后续步骤从未构建。</li>
<li>业务规则没有被强制落实，尽管它们就在智能体读过的设计里。</li>
<li>函数名称正确但函数体为空，在摘要中看起来已经完成。</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">为什么会这样</h2>
<p>这并非某一个工具的缺陷，而是当今编码智能体的工作方式：</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>它们为“能运行”而优化。</strong>编译器、测试和浏览器会告诉智能体代码能运行，但没有任何东西告诉它代码是否完整。</li>
<li><strong>上下文漂移，于是代码偏离规范。</strong>真实的设计规模庞大。在长时间的会话中，其中一部分会从智能体的工作记忆中消失，而看似合理的假设会填补空白。上下文漂移是原因，规范漂移是结果。</li>
<li><strong>“完成”是自行申报的。</strong>由智能体决定何时停止，并给自己的工作打分。</li>
</ul>
<p class="mt-4">速度和上下文不等于符合规范。规范漂移是无声的：如果没有对照设计的独立检查，“它能运行”与“这正是我们想要的”之间的差距会一直不可见，直到用户发现为止。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">设计就是约束框架</h2>
<p>这是“先设计”最有力的论据。没有设计，智能体编码就是临时拼凑：智能体边做边发明界面、数据和流程，而没有人能说出缺了什么，因为没有任何东西定义了应该有什么。</p>
<p class="mt-4">有了 think4ever 中的设计，“完成”就有了定义。但把设计交给智能体，只是给了它上下文。约束框架还需要一个反馈回路，对照设计衡量代码，并将差距送回去。这正是差距分析所增加的能力。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">介绍 think4ever 差距分析</h2>
<p>差距分析是我们最新的 think4ever 功能。它展示哪些已经构建、哪些仍然缺失：它将您的 think4ever 设计与项目中的代码进行对比，并为每个部分给出一个百分比。</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>设计的每个部分都会评分：</strong>细化到每个字段和按钮的界面、逐步展开的业务流程、数据对象、业务规则、API 端点、角色等等。红色表示基本缺失，橙色表示部分构建，绿色表示已构建。</li>
<li><strong>每个得分都有理由：</strong>发现了什么、缺少什么，以及代码本身，并标出差距所在。</li>
<li><strong>发现的问题变成任务：</strong>“Create tasks from the findings”会将每个差距放到任务看板上，并为每个缺失的要点创建一个子任务。</li>
<li><strong>可从您的编码智能体中使用：</strong>Claude Code、Cursor 或 Codex 可以通过 MCP 启动分析、读取差距并修复，例如“弥补此任务的差距并再次检查”。</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">闭环</h2>
<p class="rounded-xl bg-[#eaf1ff] px-5 py-4 text-center text-sm font-bold text-[#1b30a7] md:text-base">设计 &rarr; 构建 &rarr; 将代码带回 &rarr; 差距分析 &rarr; 任务 &rarr; 修复 &rarr; 再次检查</p>
<ol class="list-decimal pl-6 mt-6 space-y-3">
<li><strong>在 think4ever 中设计：</strong>概念、流程、数据、规则和 UI 界面。</li>
<li><strong>构建：</strong>通过 MCP 使用 Claude Code，或使用 Cursor、Codex，或 think4ever 智能体。</li>
<li><strong>将代码带回</strong> think4ever，并对照设计运行差距分析。</li>
<li><strong>根据发现的问题创建</strong>任务列表。</li>
<li><strong>将任务交给 Claude Code</strong> 修复，然后将修复后的代码带回。</li>
<li><strong>再次检查</strong>，并不断重复，直到重要的部分都变成绿色。</li>
</ol>
<p class="mt-4">由编码智能体完成工作，由设计决定何时算完成。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">实践：一个真实项目的完整周期</h2>
<p>以下界面来自一个真实的客户项目：一个在 think4ever 中设计、由 Claude Code 通过 MCP 编写代码的制造业 ERP，正经历这一周期。可识别的细节已做模糊处理。</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">阶段</th><th class="py-3 px-4 font-bold border-b border-gray-200">首次分析</th><th class="py-3 px-4 font-bold border-b border-gray-200">弥补差距后</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">第 2 阶段</td><td class="py-3 px-4">72%</td><td class="py-3 px-4">一天后为 94%</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">第 3 阶段</td><td class="py-3 px-4">8%</td><td class="py-3 px-4">87%，两天后为 95%</td></tr>
</tbody>
</table>
</div>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg" alt="think4ever 中的差距分析：每次分析按日期和阶段保存，并附有设计各部分的得分。" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">每次分析都会按日期和阶段保存：第 3 阶段从 8% 提升到 87%，再到 95%，第 2 阶段从 72% 提升到 94%。</figcaption>
</figure>
<p class="mt-4">达到 95% 时，该阶段的 90 个条目全部都已构建。然而分析依然发现了最重要的问题：业务规则。确认裁剪方案并没有像设计那样将其锁定，而“铺料时不得混色”这条规则在代码中没有拒绝路径。这些差距能通过演示，却会在生产中失败，而智能体自己对“完成”的判断并没有标出它们。</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-2.jpg" alt="95% 的差距分析结果：检查了 90 个条目，并在摘要中指出了其余的规则差距。" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">95% 的分析：对照 1,100 多个文件检查了 90 个条目，并在摘要中指出了其余的规则差距。</figcaption>
</figure>
<p class="mt-4">其余 65 个未解决的要点变成了 65 个任务和 53 个子任务，且无需运行智能体，也不消耗积分。这些任务交给 Claude Code 修复，代码回来后，差距分析会再次检查。</p>
<figure class="my-8">
<div class="w-full md:max-w-md mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-3.jpg" alt="Create tasks from the findings 对话框，将 65 个未解决的要点转化为 65 个任务和 53 个子任务。" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Create tasks from the findings：每个差距都变成团队或编码智能体的一项任务。</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">核心结论</h2>
<p>不要让编码智能体来判断它是否构建了您想要的东西。给它一份设计，然后每一次都对照这份设计来衡量代码。</p>
<p class="mt-4">编码智能体快速而强大，通过 MCP 提供设计会让它们表现得好得多。但即使有完整的上下文，它们也无法可靠地产出预期的应用。设计定义了“完成”的含义，差距分析对其进行衡量，把差距转化为任务，并闭合这个回路，直到代码符合设计。</p>
<p class="mt-4">在您自己的项目上试用 think4ever 差距分析：<a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">think4ever.com/docs/gap_analysis/</a></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">了解更多</h2>
<ul class="list-disc pl-6 space-y-2">
<li><a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">差距分析文档</a>：如何运行分析、阅读结果并弥补差距</li>
<li><a href="/zh/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">教程：在 Think 中设计，在 Claude 中编码</a>：通过 MCP 将 Claude Code 连接到您的 think4ever 设计</li>
<li><a href="https://think4ever.com/docs/mcp_claude_code/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP 与 Claude Code</a>：设置与工具</li>
<li><a href="/zh/blog/white-paper-think-design-redefining-the-ai-coding-harness-for-enterprise-software-development/" class="text-[#1b30a7] hover:underline font-medium">白皮书：Think Design，重新定义 AI 编码框架</a>：为什么设计就是约束框架</li>
<li><a href="/zh/blog/architecture-first-agentic-development-with-think4ever/" class="text-[#1b30a7] hover:underline font-medium">借助 think4ever 实现架构优先的智能体开发</a></li>
<li><a href="/zh/tutorials/design-artifacts-guide/" class="text-[#1b30a7] hover:underline font-medium">让蓝图发挥作用</a>：在整个 SDLC 中使用 think4ever 设计制品</li>
</ul>
</section>
</div>
