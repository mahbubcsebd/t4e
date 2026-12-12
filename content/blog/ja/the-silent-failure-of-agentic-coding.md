---
title: "仕様ドリフト：エージェント型コーディングの静かな失敗"
description: "コンテキストを与えるだけでは仕様への準拠は保証されません。コーディングエージェントのハーネスとしてなぜ事前の設計が不可欠なのか、そして新機能Gap Analysisがコードを本来の開発意図へとどのように引き戻すのかを実例とともに解説します。"
date: "2026年11月23日"
readTime: "約6分"
category: "プロダクト"
author: "Sunil Kishen"
image: "/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>コーディングエージェントに詳細なコンテキストや完全な設計書を与えても、意図した通りのアプリケーションを構築してくれるとは限りません。エージェントは一応動作するものを組み立てながら、静かに仕様から逸脱していきます。私たちはこれを「仕様ドリフト（spec drift）」と呼びます。そして、その逸脱を教えてくれるのはエージェント自身ではありません。</p>
<p class="mt-4">それを捕捉するために開発したのが、Think4Everの最新機能「Gap Analysis」です。実際のプロジェクトで何が見つかったのかをご紹介します。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">私たちが発見した実態</h2>
<p>実際の顧客プロジェクトをThink MCPサーバー経由でClaude Codeに接続しました。エージェントが参照できるよう、100以上の画面、34個のビジネスフロー、92個のビジネスルール、26個のロール、126個のデータオブジェクトという完全な設計一式が用意されていました。Claude Codeはそれを読み込み、フェーズごとにアプリを構築していきました。</p>
<p class="mt-4">その後、コードと設計を照合して計測したところ、あるフェーズの初回分析でコード内に実装されていたのは設計の72%にとどまり、次のフェーズの初回分析ではわずか8%でした。</p>
<p class="mt-4">原因はプロンプトの弱さや仕様の欠落ではありません。エージェントにはすべての情報が渡されていました。見つかったギャップは、一見完成しているように見えて実際には未完の類いのものでした。</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>主要な画面は動作している一方で、一部の画面や入力項目が欠落している。</li>
<li>フローが正常系（ハッピーパス）で止まっており、例外処理、承認、後続ステップが一切実装されていない。</li>
<li>エージェントが読んだ設計に含まれていたにもかかわらず、ビジネスルールが強制されていない。</li>
<li>関数名だけは正しいものの中身が空になっており、サマリー上は完成したように見える。</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">なぜ起きるのか</h2>
<p>これは特定ツールの欠陥ではありません。現在のコーディングエージェントの仕組みそのものに起因しています。</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>「動けばよい」を最適化目標としている。</strong> コンパイラ、テスト、ブラウザがエージェントに「コードが動作する」ことは伝えますが、「コードが仕様を網羅しているか」は誰も教えてくれません。</li>
<li><strong>コンテキストがドリフトすると、コードも仕様からドリフトする。</strong> 本番規模の設計は膨大です。長いセッションの中で一部がエージェントのワーキングメモリから抜け落ち、その空白をもっともらしい推測が埋めていきます。コンテキストドリフトが原因であり、仕様ドリフトがその帰結です。</li>
<li><strong>「完了」の判定が自己申告である。</strong> いつ止めるかを決めるのも、自分の作業を採点するのもエージェント自身です。</li>
</ul>
<p class="mt-4">開発速度とコンテキストの存在は、仕様準拠と同義ではありません。仕様ドリフトは静かに進行します。設計に対する独立した検証がなければ、「一応動く」と「意図した通りに作られた」の間にある乖離は、ユーザーが不具合を見つけるまで見えないままなのです。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">設計こそがハーネスである</h2>
<p>これこそが「最初に設計すること」の最大の根拠です。設計のないエージェント型コーディングは場当たり的になります。エージェントは進めながら画面・データ・フローを即興で作り出し、本来あるべき姿を定義するものがないため、何が欠けているのかを誰も指摘できません。</p>
<p class="mt-4">Think4Everに設計があれば、「完了」に明確な定義が生まれます。しかし設計をエージェントへ渡すだけでは、単にコンテキストを与えたにすぎません。ハーネスとして機能させるには、設計に対してコードを測定し、ギャップを差し戻すフィードバックループが必要です。それを実現するのがGap Analysisです。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Think4Ever Gap Analysisのご紹介</h2>
<p>Gap AnalysisはThink4Everの最新機能です。何が実装済みで何がまだ欠けているかを可視化します。Think4Ever上の設計とプロジェクト内のコードを比較し、あらゆる構成要素に達成率のパーセンテージを算出します。</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>設計のあらゆる要素をスコアリング：</strong> 画面は個々のフィールドやボタン単位まで、さらにビジネスフローをステップ単位で、データオブジェクト、ビジネスルール、APIエンドポイント、ロールなどを網羅的に評価します。赤は大部分が未実装、オレンジは部分実装、緑は実装済みを意味します。</li>
<li><strong>すべてのスコアに根拠を提示：</strong> 何が見つかり、何が欠けており、実際のコードのどの箇所にギャップがあるかを明示します。</li>
<li><strong>指摘事項をそのままタスク化：</strong> 「Create tasks from the findings」により、すべてのギャップが不足ポイントごとのサブタスク付きでタスクボードへ登録されます。</li>
<li><strong>お使いのコーディングエージェントからも利用可能：</strong> Claude Code、Cursor、CodexはMCP経由で分析を開始し、ギャップを読み取り、「このタスクのギャップを埋めて再チェックして」といった指示で修正を進められます。</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">クローズドループの構築</h2>
<p class="rounded-xl bg-[#eaf1ff] px-5 py-4 text-center text-sm font-bold text-[#1b30a7] md:text-base">設計 &rarr; 実装 &rarr; コードを取り込む &rarr; Gap Analysis &rarr; タスク化 &rarr; 修正 &rarr; 再チェック</p>
<ol class="list-decimal pl-6 mt-6 space-y-3">
<li><strong>Think4Everで設計する：</strong> コンセプト、フロー、データ、ルール、UI画面を定義します。</li>
<li><strong>実装する：</strong> MCP経由でClaude Codeを使うか、Cursor、Codex、またはThink4Everエージェントでコードを書きます。</li>
<li><strong>コードをThink4Everへ取り戻し</strong>、設計に照らしてGap Analysisを実行します。</li>
<li>指摘事項から<strong>タスクリストを作成する</strong>。</li>
<li><strong>タスクをClaude Codeへ渡して</strong>修正し、修正済みコードを取り込み直します。</li>
<li>重要な箇所がすべて緑（実装済み）になるまで<strong>再チェックを繰り返します</strong>。</li>
</ol>
<p class="mt-4">作業を行うのはコーディングエージェント。いつ完了したかを決めるのは設計です。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">実践事例：このサイクルを経た実際のプロジェクト</h2>
<p>以下のスクリーンショットは、Think4Everで設計しMCP経由でClaude Codeが実装した実在の製造業向けERPプロジェクトで、このサイクルを回した記録です（識別情報はぼかし処理を行っています）。</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">フェーズ</th><th class="py-3 px-4 font-bold border-b border-gray-200">初回分析</th><th class="py-3 px-4 font-bold border-b border-gray-200">ギャップ解消後</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">フェーズ2</td><td class="py-3 px-4">72%</td><td class="py-3 px-4">1日後に94%へ向上</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">フェーズ3</td><td class="py-3 px-4">8%</td><td class="py-3 px-4">87%、その2日後に95%へ到達</td></tr>
</tbody>
</table>
</div>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg" alt="Think4EverのGap Analysis：日付・フェーズごとに設計各部のスコアを履歴保持" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">すべての分析結果は日付・フェーズ別に保持されます。フェーズ3は8%から87%、さらに95%へと推移し、フェーズ2は72%から94%になりました。</figcaption>
</figure>
<p class="mt-4">95%に達した時点で、そのフェーズにある90項目のすべてがコード内に実装されていました。それでも分析は最も重要な欠落、すなわちビジネスルールを突き止めました。裁断計画（cut plan）の確定時に設計通りのロックがかからず、「1回の延反（lay）内で色を混在させない」というルールにコード上の拒否パスが存在しなかったのです。これらはデモは問題なく通りながら本番環境で障害を引き起こす種類のギャップであり、エージェント自身の「完了」感覚では決して発見されませんでした。</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-2.jpg" alt="95%のGap Analysis結果：90項目をチェックし、残りのルールギャップをサマリーで指摘" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">95%の分析結果：1,100以上のファイルに対して90項目をチェックし、残りのルールギャップがサマリーに明示されています。</figcaption>
</figure>
<p class="mt-4">残った65件の未対応ポイントは、エージェントを動かしたりクレジットを消費したりすることなく、そのまま53件のサブタスクを持つ65個のタスクへと変換されました。それらのタスクがClaude Codeへ渡されて修正され、修正コードを取り込み直して再びGap Analysisで検証します。</p>
<figure class="my-8">
<div class="w-full md:max-w-md mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-3.jpg" alt="「Create tasks from the findings」ダイアログ：65件の未対応ポイントを53サブタスク付きの65タスクへ変換" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Create tasks from the findings：あらゆるギャップがチームまたはコーディングエージェント向けのタスクになります。</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">まとめ</h2>
<p>意図した通りのアプリが作れたかどうかの判断を、コーディングエージェント自身に委ねてはいけません。最初に設計を与え、その設計に対してコードを毎回測定してください。</p>
<p class="mt-4">コーディングエージェントは高速かつ有能であり、MCP経由で設計を渡せば精度は飛躍的に高まります。それでもなお、完全なコンテキストがあっても常に意図通りのアプリケーションを出力できるわけではありません。設計が「完了」の意味を定義し、Gap Analysisがそれを測定してギャップをタスクに変え、コードが設計に完全に合致するまでループを完結させます。</p>
<p class="mt-4">ご自身のプロジェクトでThink4Ever Gap Analysisをお試しください：<a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">think4ever.com/docs/gap_analysis/</a></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">関連情報</h2>
<ul class="list-disc pl-6 space-y-2">
<li><a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Gap Analysisドキュメント</a>：分析の実行方法、結果の読み方、ギャップの解消手順</li>
<li><a href="/ja/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">チュートリアル：Thinkで設計し、Claudeでコーディングする</a>：Claude CodeをMCP経由でThink4Ever設計へ接続する方法</li>
<li><a href="https://think4ever.com/docs/mcp_claude_code/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Claude CodeでのThink MCP活用</a>：セットアップとツール解説</li>
<li><a href="/ja/blog/white-paper-think-design-redefining-the-ai-coding-harness-for-enterprise-software-development/" class="text-[#1b30a7] hover:underline font-medium">ホワイトペーパー：Think Design — エンタープライズ開発向けAIコーディングハーネスの再定義</a>：なぜ設計がハーネスになるのか</li>
<li><a href="/ja/blog/architecture-first-agentic-development-with-think4ever/" class="text-[#1b30a7] hover:underline font-medium">Think4Ever™によるアーキテクチャ主導のエージェント開発</a></li>
<li><a href="/ja/tutorials/design-artifacts-guide/" class="text-[#1b30a7] hover:underline font-medium">ブループリントを実務に活かす</a>：SDLC全体でのThink4Ever設計アーティファクト活用法</li>
</ul>
</section>
</div>
