---
title: "Think4EverとCursorでグロース指標ダッシュボードを構築した方法"
description: "Think4Everでシステム全体の設計と仕様を確定させ、Cursorにビルド指示書を渡して設計書と照合します。社内向けグロース指標ダッシュボードをわずか2日間で構築した具体的な実践プロセスと、複数エージェント連携から得た知見を詳しくご紹介します。"
date: "2026年11月17日"
readTime: "約8分"
category: "プロダクト"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Think4Everのあらゆる社内ツールは、まずThink4Ever上で設計することから始まり、AIコーディングエージェントが書くコードとして完成します。最初にThink4Everでシステム全体を設計し、その作業に最適なエージェント（CodexやClaude、あるいは本記事で取り上げるCursor）にビルド指示書（ブリーフ）を引き継ぎます。</p>
<p class="mt-4">ここでは実際の導入例として、当社の経営陣がThink4Everの成長状況を把握するために日々利用しているダッシュボードをご紹介します。進め方はチュートリアル「<a href="/ja/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Thinkで設計し、Codexでコーディングする</a>」と同じパターンを踏襲しており、コードの実装にはCursorを使用しています。</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="完成したダッシュボード：あらゆるデータソースを1か所に集約" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">完成したダッシュボード：あらゆるデータソースを1か所に集約。</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">課題：数値データが8つのツールに分散していた</h2>
<p>当社のグロース関連データは8つの異なるツールに分散しており、それぞれがファネルの異なる段階を計測していたため数値が重複し、簡単に名寄せできない状態でした。経営陣は、誰かが広告を見てからプロジェクトを作成するまで、獲得とコンバージョンがどのように推移し、どこに最大の摩擦が生じているのかを1つの画面で把握したいと考えていました。</p>
<p class="mt-4">そこで私たちは、次の要件を満たす単一のダッシュボードを構築することにしました。</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>毎月の新規アカウント数と、広告インプレッションからプロジェクト作成までの全ファネルを追跡する</li>
<li>プラットフォーム別の広告費とチャネル別のランディングページ訪問数を表示する</li>
<li>HubSpot、Google Analytics 4、Google Tag Manager、PostHog、Microsoft Clarity、Meta、LinkedIn、Google広告からデータを取得する</li>
<li>企業のシングルサインオン（SSO）を用いて社内メンバーのみがサインインできるようにする</li>
</ul>
<p class="mt-4">システム内では、各ユーザーに次の3つのロールのいずれかを割り当てます。</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">ロール</th><th class="py-3 px-4 font-bold border-b border-gray-200">対象者</th><th class="py-3 px-4 font-bold border-b border-gray-200">できること</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">ダッシュボードを構築・運用するチーム</td><td class="py-3 px-4">すべての操作：データソースの接続・同期、データの編集、経営陣向け指標の整備</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Read</td><td class="py-3 px-4">経営陣および数値を参照する必要があるメンバー</td><td class="py-3 px-4">すべての指標の閲覧</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Ads</td><td class="py-3 px-4">マーケティングチーム</td><td class="py-3 px-4">閲覧権限のすべての操作に加え、広告ローダー機能（1回のアップロードでMeta、LinkedIn、Google広告へ同時配信）</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ステップ1：Think4Everで設計する</h2>
<p>コードエディタから始めることはしませんでした。Think4Everの「Design from intent」からスタートしました。</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>ゴールを記述する。</strong> 必要な指標、セクションの分割方法、想定利用者、そして「完了」の定義を書き出しました。</li>
<li><strong>大きな意思決定を先に固める。</strong> Think4Everは未解決の論点を最初から提示します。データの更新頻度、使用するデータベース、アクティブユーザーの定義、各データソースの接続方法などを明確にしました。</li>
<li><strong>要件に関する質問に回答する。</strong> 3回のやり取りを通じて、指標の定義、集計期間、アクセスルールを確定しました。選択の差が重要でない箇所のみAIの判断に委ねました。</li>
<li><strong>ブループリントを承認する。</strong> ゴール、ロール、ルール、ワークフロー、技術的決定事項を確認したうえで、「Approve &amp; Build」をクリックしました。</li>
<li><strong>画面デザインを確認する。</strong> Think4Everはサインイン画面からタイムラインメモまで全9画面を生成しました。それらを「Preview Designs」で確認し、コードが1行も書かれる前に不足や不整合を修正しました。</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="要件：コードを書く前に合意したゴール・ロール・機能" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">要件：コードを書く前に合意したゴール、ロール、および機能。</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="Think4Ever上のブループリント：ダッシュボードの全画面とブロック構成" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever上のブループリント：ダッシュボードのあらゆる画面とブロック。</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="レビュー可能な状態で生成された9つの画面" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">レビュー可能な状態で生成された9つの画面。</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="Think4Everで設計されたデータソース画面" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Everで設計されたData Sources画面。</figcaption>
</figure>
<p class="mt-4">こうして単一の信頼できる情報源（Single Source of Truth）ができあがり、あらゆる指標が定義され、すべての画面について合意が取れました。だからこそ次のステップを高速に進められたのです。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ステップ2：設計をCursorに引き継ぐ</h2>
<p>設計が承認された後、コードの記述はCursorに任せました。CursorはThink4EverからMCP経由で直接設計を読み取るため、仕様書のコピー＆ペーストによる情報欠落が一切起きません。Claude、Codex、Cursorの接続方法は<a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCPドキュメント</a>で解説しています。</p>
<p class="mt-4"><strong>Cursorを一度だけ接続する。</strong> プロジェクト内の「MCP &amp; Tools」を開き、アクセストークンを作成します。CursorのMCP設定にThink4Everサーバーを追加し、Cursorを再起動してThink4Everのツール群が読み込まれることを確認します。手順はチュートリアル「<a href="/ja/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Thinkで設計し、Codexでコーディングする</a>」と同じです。</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="Think4Everが提供するCursor設定用スニペット（トークンは一度のみ表示）" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Everが提供するCursorセットアップ用スニペット。トークンは一度しか表示されません。</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="Cursor内で接続完了したThink4Ever" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor内で接続されたThink4Ever。</figcaption>
</figure>
<p class="mt-4"><strong>ビルド指示書をコピーする。</strong> 「UI Designs」で「Build UI」をクリックし、指示書（ブリーフ）をコピーします。これにより、コードを書く前にコンセプト、技術要件、画面設計を読み込むようエージェントへ指示できます。</p>
<p class="mt-4"><strong>空のフォルダから始める。</strong> Cursorで新しい空フォルダを開き、指示書を貼り付けてCursorに設計データを取得させました。</p>
<p class="mt-4">そこからCursorは、MySQLデータベースとプレーンなJavaScriptフロントエンドを備えたNode.jsおよびExpressアプリを構築しました。各データソースを接続し、承認済みの設計に沿って全画面を実装しました。ビルド処理はCursor側で実行されるため、Think4Everのクレジットは一切消費されません。</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Think4Everの設計からダッシュボードを構築するCursor" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Everの設計をもとにダッシュボードを構築するCursor。</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">コードをThink4Everへ取り戻す</h3>
<p>設計とコードの整合性を維持するため、Think4Everのバージョン管理（Version Control）を通じてプロジェクトをGitHubに接続しました。Cursorから1回プッシュし、Think4Everで1回プルするだけで、Think4Everがコードを読み込み、Cursorが構築した内容をマッピングしました。</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="GitHub上のダッシュボードコード" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">GitHub上にホストされたダッシュボードのコード。</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="コードを再読み込みして設計へマッピングするThink4Ever" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">コードを取り込み直し、設計へマッピングするThink4Ever。</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="全体構成：各ソースデータが単一データベースに格納された後にダッシュボードが参照する流れ" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">各要素のつながり：ダッシュボードが参照する前に、あらゆるソースが1つのデータベースに集約されます。</figcaption>
</figure>
<p class="mt-4">さらにThink4Everは、当社独自のビルドルールに照らしてコードをチェックしました。APIルートがフォルダ分けされず単一のサーバーファイルにまとめられている点が指摘されましたが、社内ツールとしては現時点で許容範囲であり、規模拡大前に分割すべきかは本番環境ハードニングレビューで判断することになります。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ステップ3：設計と照合して検証する</h2>
<p>設計がThink4Ever内に存在するため、「完了したか？」という問いには明確な答えが得られます。私たちはCursorに対し、ブループリントに照らして成果物を検証するよう依頼しました。</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>設計内のすべての画面に対応するページが存在するか</li>
<li>コード内の指標定義が合意したものと一致しているか</li>
<li>ロール制御が徹底されているか（閲覧者はデータの編集やソース同期ができないこと）</li>
<li>すべてのチャートにデータなし（empty）、読み込み中（loading）、エラー状態があるか</li>
<li>クリーンなチェックアウト環境でテストとビルドが成功するか</li>
</ul>
<p class="mt-4">コードに逸脱（ドリフト）が見つかった場合でも、エージェントと口論する必要はありませんでした。該当する画面定義とルールをThink4Everから再読み込みしてギャップを修正するよう指示するだけです。仕様を変更したい場合も、まず設計側を更新してから、最新の指示書をもとにCursorへ再構築させました。</p>
<p class="mt-4">最初のプロンプトから、チームメンバーが並行して加えた修正も含め、チームが毎日利用するダッシュボードが完成するまでにかかった期間はわずか2日間でした。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">1つの設計、多数のコーディングエージェント</h2>
<p>このダッシュボードは単発の成功例ではありません。私たちが構築する社内ツールはすべて同じループに従います。Think4Everで設計し、タスクに最も適したAIコーディングエージェントで実装し、設計と照合して検証するという流れです。</p>
<p class="mt-4">これにより、作業手順を変えることなくプロジェクトごとにエージェントを選び分けることができます。エディタ上で作業を進めたいときはCursor、長時間の自律実行にはCodex、ロジックの抜け漏れをレビューするときはClaudeといった使い分けが可能です。Claude Codeを実装役として使う方法は、チュートリアル「<a href="/ja/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Thinkで設計し、Claudeでコーディングする</a>」をご覧ください。設計、ルール、チェックリストはどれを使っても変わりません。</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="Think4Ever上の1つの設計があらゆるコーディングエージェントへ共有される" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Everにある1つの設計が、あらゆるコーディングエージェントへ共有されます。</figcaption>
</figure>
<p class="mt-4">同様の方法で構築したツールには、アーリービルダープログラム用ツールや、完了済みタスクと未完了タスクを追跡するResearch Hubなどがあります。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">学んだこと</h2>
<p><strong>コードの前に指標を定義する。</strong> ダッシュボードの不具合の大半は定義の食い違いから生まれます。要件定義の段階でアクティブユーザーの条件を確定させておいたことで、手戻りを大幅に防げました。</p>
<p class="mt-4"><strong>プロンプトではなく設計を変更する。</strong> 変更が必要になったらThink4Ever上で設計を更新してから再構築します。そうすることで、常に設計が信頼できる唯一の情報源（Source of Truth）であり続けます。</p>
<p class="mt-4"><strong>指示書を最新の状態に保つ。</strong> 設計を変更したりプロジェクトを切り替えたりしたら、その都度指示書をコピーし直しましょう。さもないとエージェントは古いバージョンをもとに作業してしまいます。</p>
<p class="mt-4"><strong>トークンはパスワード同然に扱う。</strong> コードやスクリーンショットに含めないようにし、万が一漏洩した場合はすぐに失効させてください。</p>
<p class="mt-4"><strong>各ツールを最も得意な領域で使う。</strong> AIエージェントの種類はかつてないほど増えています。重要なのは、どの作業にどのツールが最適かを見極め、それらを連携させることです。Think4Everはその連携を容易にし、コンテキストが失われるのを防ぎます。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ぜひお試しください</h2>
<p>ずっと後回しにしてきた社内ツールを1つ選んでみてください。Think4Everで設計し、お気に入りのコーディングエージェントを接続して、指示書から構築させてみましょう。<a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">500クレジット付きで無料開始</a>できます。</p>
<p class="mt-4">ステップごとの詳しい設定手順を知りたい方は、チュートリアル「<a href="/ja/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Thinkで設計し、Codexでコーディングする</a>」をご覧ください。同じ手順をそのままCursorでもお使いいただけます。</p>
</section>
</div>
