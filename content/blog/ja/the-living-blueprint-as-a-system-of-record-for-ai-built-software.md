---
title: "コンテキストは意図ではない：AI開発のための生きたブループリント"
seoTitle: "コンテキストは意図ではない：AI構築ソフトウェアの記録システム"
description: "承認済みの生きたブループリントがAIコーディングエージェントをどのように補完し、単なるコード検索ツールやリポジトリWikiの自動生成と何が根本的に異なるのか。AI構築ソフトウェアのための記録システムと生きたドキュメント基盤を詳しく解説します。"
date: "2026年10月20日"
readTime: "約8分"
category: "アーキテクチャ"
author: "Sunil Kishen"
image: "/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">コンテキストは意図ではない：AIが構築したソフトウェアのための記録システムとしての「生きたブループリント」</h2>
<p class="text-lg font-medium text-gray-700 mb-6">承認された生きたブループリントがAIコーディングエージェントをどう補完するのか、そしてコード検索や自動生成されたリポジトリWikiとなぜ異なるカテゴリーなのか。AIが構築するソフトウェアのための「生きたドキュメント」とお考えください。</p>

<p>AIによってコードを書くコストは劇的に下がりました。しかし、コードの「正しさ」までは自動では保証されません。</p>

<p class="mt-4">開発者は今やClaude CodeやCursorに「注文画面に割引機能を追加して」と頼むだけで、わずか1セッションのうちに動作するエンドポイント、UI、テストを手に入れられます。難しい課題は別の場所へ移りました。問いはもはや「これを実装できるか？」ではなく、「これは本当に作ることに合意したものか、システム全体と整合しているか、安全にリリースできると証明できるか？」です。コーディングエージェントはそのセッション内にある情報だけをもとに動き、人間のメンバーはそれぞれシステムの一部だけを見ています。そこには「システムが本来どうあるべきか」を示す、共有され承認された記録が存在しないのです。</p>

<p class="mt-4">Think4Everはその記録を<strong>生きたブループリント（Living Blueprint）</strong>と呼んでいます。本記事では、その中に何が含まれるのか、デリバリーチームの各担当者がそれをどう活用するのか、現在チームで使っているコーディングエージェントとどう連携するのか、そしてSourcegraphやDeepWikiのようなコードインテリジェンスツール（いずれもコードベースに関する質問に答えられますが）とはなぜ別カテゴリーに属するのかを解説します。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">生きたブループリントとは何か</h2>
<p>Think4Everのあらゆるプロジェクトは、ビジネス意図の一文から始める（<strong>Design from intent</strong>）場合でも、既存のリポジトリから始める（<strong>Analyze existing code</strong>）場合でも、相互に結びついたレビュー可能な一連のアーティファクトを生成します。5つのファミリーにわたる全13種類のアーティファクトで構成されます。</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">ファミリー</th>
<th class="px-6 py-3 border border-gray-200">アーティファクト</th>
<th class="px-6 py-3 border border-gray-200">このファミリーが決着をつける問い</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">意図（Intent）</td>
<td class="px-6 py-4 border border-gray-200">要件、コンセプトマップ、機能アーキテクチャ</td>
<td class="px-6 py-4 border border-gray-200">何を作るのか、そして誰のために作るのか？</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">振る舞い（Behavior）</td>
<td class="px-6 py-4 border border-gray-200">ビジネスフロー、ビジネスルール、ロールと権限</td>
<td class="px-6 py-4 border border-gray-200">どう動作すべきか、そして常に成り立つべき条件は何か？</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">構造（Structure）</td>
<td class="px-6 py-4 border border-gray-200">データオブジェクト、統合マップとAPI、技術アーキテクチャと図表</td>
<td class="px-6 py-4 border border-gray-200">何で構成され、データはどこへ流れるのか？</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">体験（Experience）</td>
<td class="px-6 py-4 border border-gray-200">UIデザイン</td>
<td class="px-6 py-4 border border-gray-200">ユーザーは何を目にするのか？</td>
</tr>
<tr class="bg-white hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">提供と保証（Delivery and assurance）</td>
<td class="px-6 py-4 border border-gray-200">要件ドキュメント、ロードマップとビルド計画、本番環境対応レポート</td>
<td class="px-6 py-4 border border-gray-200">何を、どの順序でリリースするのか、そして公開可能な状態か？</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">単なるドキュメントにとどまらない理由は、次の3つの特性にあります。</p>

<ul class="list-disc pl-5 space-y-3">
<li><strong>自動生成されるだけでなく、承認されている。</strong> 要件はThinkBrainがあなたの目的と回答から生成し、その後人間がレビューし、削ぎ落とし、承認します。ビジネスルールは平易な自然言語と短い式で記述され、種別、重要度、違反時の挙動を持ちます。たとえば「ユーザー名は一意のビジネスキーである」というルールには <code>!exists(user, user.username)</code> という式が紐づき、登録フローやプロフィールフローと関連付けられ、違反時には400エラーで拒否することが明記されます。これならビジネス責任者が署名承認でき、テスターもそのまま検証を実行できます。</li>
<li><strong>相互に接続されている。</strong> コンセプトブロックは画面、フロー、データオブジェクト、ルールとリンクしています。あるブロックを変更すると、コードを書く前にどのフロー・ルール・オブジェクトに影響が及ぶかを即座に確認できます。</li>
<li><strong>双方向で「生きている」。</strong> コードから始めれば、設計書が一度も存在しなかったシステムのブループリントを復元できます。意図から始めれば、コードの前にブループリントが生まれます。いずれの場合も、外部でコードが変更された後に再スキャンすればブループリントは最新の状態へ同期され、「Rebuild」を1回押すだけで要件ドキュメントも最新状態から再生成されます。</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg" alt="Concept Readyサマリー：AI退職設計プランナーの意図を記した1段落から75個のブループリント項目を生成" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Concept Readyサマリー：1段落のビジネス意図からAI退職設計プランナー向けの75個のブループリント項目が生成されました。</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">1つのブループリント、6つのペルソナ</h2>
<p>同じアーティファクトでも、まったく異なる役割の人々を支えます。異なるのは最初に開く場所だけです。</p>

<div class="space-y-6 mt-6">
<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">開発者：「エージェントごとにプロダクトを一から説明し直すのをやめたい。」</h3>
<p>開発者の苦痛は、毎回エージェントセッションの最初の20分間を費やしてデータモデル・ルール・画面を説明し直し、しかもエージェントが勝手にスキーマを捏造したり呼び出し元を壊したりしないか見張ることです。MCP経由でブループリントを接続しておけば、エージェントは推測する代わりにコンセプト、データオブジェクト、ルール、予定UIを取得します。引き継いだ既存リポジトリでも、コードを読む前にブロック概要とビジネスフローを把握できます。</p>
<p class="mt-2 text-sm text-gray-500"><strong>最初に開く画面：</strong> コンセプトマップと概要、データオブジェクト、ビジネスルール、UIデザイン。 <strong>成果：</strong> 再プロンプトや手戻りの削減、スキーマ捏造の防止、使い慣れたエディタ上での迅速なオンボーディング。</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">アーキテクト・テックリード：「あらゆるエージェントにアーキテクチャを遵守させたい。」</h3>
<p>10体のエージェントが並行してコードを書くと、セッション単位でアーキテクチャが少しずつ崩れ、一度だけ描いた構成図は次のスプリントには陳腐化します。ブループリントはERD、APIコントラクト、統合マップ、名前付きルールをすべてのエージェントが参照する信頼できる唯一の情報源にします。変更を承認する前にブループリント上で影響範囲を確認し、各リリースの前に本番環境ハードニングを実行できます。</p>
<p class="mt-2 text-sm text-gray-500"><strong>最初に開く画面：</strong> 技術アーキテクチャ、データオブジェクト、統合マップ、コンセプトマップ。 <strong>成果：</strong> ドキュメント化にとどまらず強制されるアーキテクチャ、およびレガシーシステムの安全なリファクタリングとモダナイゼーション。</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">プロダクト／ビジネスマネージャー：「意図を承認し、その通りに作られたと確信したい。」</h3>
<p>要件はスライドやチケット、コードの間で乖離しがちで、リリースされたものが承認内容と一致しているか確認する手段はほとんどありません。マネージャーは目的、成功・失敗パスを持つフロー、重要度付きルール、クリック可能なUIプレビューという平易な言葉で作業します。フェーズごとにビルド計画を承認でき、各ルールはそれが統制するコードへ追跡可能です。</p>
<p class="mt-2 text-sm text-gray-500"><strong>最初に開く画面：</strong> 要件、ビジネスフロー、ビジネスルール、UIデザイン。 <strong>成果：</strong> 承認した内容と出荷物の一致、リリース直前の想定外の減少。</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">QA・セキュリティ・リスク・コンプライアンス：「差分だけでなくシステム全体をレビューしたい。」</h3>
<p>誰もドキュメントを残していないAI生成コードに対する承認を求められるケースが増えています。ブループリントは、そのままテスト概要になる失敗パス付きビジネスフロー、期待結果が違反時挙動として定義されたルール、ロール単位で検証できるロール・権限マトリクス、データフローとセキュリティ図、重要度順の指摘事項を含む対応度レポートを提供します。</p>
<p class="mt-2 text-sm text-gray-500"><strong>最初に開く画面：</strong> ビジネスフロー、ビジネスルール、ロールと権限、対応度レポート。 <strong>成果：</strong> レビューや監査に使える証跡と、自分が書いていないコードに対する透明性の確保。</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">経営リーダー：「統制を失わずにAI開発をスケールさせたい。」</h3>
<p>CIO、CTO、CFOはAIツールや外部委託に投資しているものの、成果物に一貫性や安全性があるのか見えにくく、システム知識が個人・ベンダー・チャット履歴に閉じ込められがちです。ブループリントはチーム・ベンダー・エージェントを横断する単一の統制された記録です。リーダーは各リリース候補の対応度スコアとグレードを確認し、Concept Summaryを読み、予算承認前にロードマップフェーズを確認できます。</p>
<p class="mt-2 text-sm text-gray-500"><strong>最初に開く画面：</strong> 本番環境対応レポート、要件ドキュメント、ロードマップフェーズ。 <strong>成果：</strong> 統制を保ったAI投資対効果の最大化、および自社に蓄積され続ける知識。</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">コンサルティング・デリバリーパートナー：「理解・定義・構築・統制を一貫させたい。」</h3>
<p>パートナー企業は案件ごとに調査を繰り返し、アドバイザリーチームと開発チームの間でコンテキストを失いがちです。ブループリントを使えば、最初の1週間で顧客の既存システムを可視化し、スライドではなくブループリント上でスコープに合意し、コードと一緒にブループリントと再構築された仕様書を納品できます。</p>
<p class="mt-2 text-sm text-gray-500"><strong>最初に開く画面：</strong> 機能アーキテクチャ、要件ドキュメント、ビルド計画。 <strong>成果：</strong> 成果として提供できる再現性の高いメソッドと、クライアントへの確実なナレッジ移管。</p>
</div>
</div>

<div class="mt-8 p-6 rounded-xl bg-blue-50/50 border border-blue-100">
<h3 class="text-lg font-bold text-gray-900 mb-2">1つの変更、すべてのペルソナがつながる</h3>
<p class="text-sm leading-relaxed text-gray-700">すべてのペルソナが1つの変更点で結びつきます。営業運用マネージャーが「15%を超える注文割引には営業部長の承認が必要であり、その承認は注文に対して記録される」というルールを承認したとします。数週間後、開発者がClaude CodeにAPI経由のパートナー注文へ一括割引を追加するよう指示しました。エージェントはThink MCP経由でそのルールを読み込みます。ところが提案された実装はAPIパス上で最大25%の割引を自動適用する内容だったため、Think4Everが競合を検知し、価格設定API、注文画面、承認通知、テストへの影響を表示しました。アーキテクトが影響を確認して修正・承認します。経営陣とセキュリティ担当には記録上の意思決定が共有され、リリース前にハードニングが再実行されます。説明のやり直しは不要で、未承認の変更がリリースされることもありません。</p>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ブループリントはClaude CodeやCursorをどう補完するか</h2>
<p>Think4Everはコーディングエージェントを置き換えようとするものではありません。Claude Codeが答えるのは「このコードをどう書くか？」であり、Think4Everが答えるのは「このシステムはどうあるべきか？」です。両者は、<a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a>と<a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a>の両方が外部ツール・データソース接続に採用しているオープン標準「Model Context Protocol」を通じて接続します [<a href="#source-1" aria-label="1 – Anthropic: Connect Claude Code to tools via MCP" class="text-blue-600 hover:underline">1</a>, <a href="#source-2" aria-label="2 – Grok Build (Cursor): Model Context Protocol (MCP)" class="text-blue-600 hover:underline">2</a>]。</p>

<p class="mt-4"><strong>仕組み。</strong> <em>MCP &amp; Tools</em>からプロジェクトにエージェントを一度接続すると、Think MCPがClaude Code、Cursor、Codex、WindsurfなどあらゆるMCPクライアントへブループリントを提供します。エージェントはコンセプト、フロー、ルール、データオブジェクト、画面を構造化データとして読み込みます。外部エージェントはユーザー自身のサブスクリプション上で動作するため、Think4Everのクレジットを消費しません。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm bg-white p-4">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-2.jpg" alt="Think MCPがあらゆるMCPクライアントへブループリントを提供" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Think MCPはあらゆるMCPクライアントへブループリントを提供します。</figcaption>
</figure>

<p><strong>実務で変わること。</strong> 実際に記録されたあるClaude Codeセッションでは、開発者がエージェントにローカルでUIを構築するよう依頼しました。エージェントは自分でデザインを考えることは一切せず、ページマークアップ、グローバルスタイルシート、明文化された設計契約を含む21個の完成済み画面を構造化データとして取得し、localhost上に操作可能なアプリを立ち上げました。続いてサーバーメソッドを依頼すると、23エンティティのERDと名前付きビジネスルールを取得し、再説明なしでそれに沿ってコーディングしました。このセッションの要約・シミュレーション版は<a href="/blog/one-spec-every-agent-unifying-the-agentic-developer-ecosystem-via-think4ever-and-mcp/" class="text-[#1b30a7] hover:underline font-bold">一つの仕様を全エージェントへ：Think4EverとMCPで開発環境を統合</a>に掲載しています。</p>

<h3 class="text-xl font-bold text-gray-900 mt-8 mb-4">各ツールの強み</h3>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">関心領域</th>
<th class="px-6 py-3 border border-gray-200">Claude Code / Cursor</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever 生きたブループリント</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">コードの記述・リファクタリング・テスト</td>
<td class="px-6 py-4 border border-gray-200">主役</td>
<td class="px-6 py-4 border border-gray-200">実装の基準となる仕様を供給</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">プロダクトに関する記憶</td>
<td class="px-6 py-4 border border-gray-200">セッションごとの新規コンテキストに加え、開発者が記述する指示ファイル（Claude Codeの<a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">CLAUDE.md</a>、Cursorの<a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">.cursor/rules</a>）[<a href="#source-3" aria-label="3 – Anthropic: How Claude remembers your project (CLAUDE.md and auto memory)" class="text-blue-600 hover:underline">3</a>, <a href="#source-4" aria-label="4 – Grok Build (Cursor): Rules" class="text-blue-600 hover:underline">4</a>]</td>
<td class="px-6 py-4 border border-gray-200">あらゆるエージェントと人間が共有する永続的・レビュー済みモデル</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">閲覧・変更できる人</td>
<td class="px-6 py-4 border border-gray-200">開発者</td>
<td class="px-6 py-4 border border-gray-200">開発者、アーキテクト、マネージャー、QA、セキュリティ、経営層、パートナー</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">ビジネスルールと受け入れ基準</td>
<td class="px-6 py-4 border border-gray-200">プロンプトまたはコード内にあるもののみ</td>
<td class="px-6 py-4 border border-gray-200">重要度と違反時挙動を持つ名前付き・承認済みルール</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">作業の計画</td>
<td class="px-6 py-4 border border-gray-200">エージェントがタスクごとに計画</td>
<td class="px-6 py-4 border border-gray-200">ロードマップフェーズ別のビルド計画。各ステップでページ・API・データ・エージェント・対象画面を明示し、確定まで実行されない</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">リリース対応度判定</td>
<td class="px-6 py-4 border border-gray-200">エージェントが記述するテスト</td>
<td class="px-6 py-4 border border-gray-200">9つの柱にわたる39項目のチェック、A〜E評価、Fix findingsを通じたMCP経由のエージェントへの修正差し戻し</td>
</tr>
</tbody>
</table>
</div>

<p>このループは双方向に循環します。ハードニングの指摘事項は<em>Fix findings</em>を通じてClaude CodeやCursorへ渡されます。Think4Everの外部でコードが変更された場合は再スキャンされ、ブループリントを最新に保ちます。チームは好みのエディタ、エージェント、モデルをそのまま使い続けることができ、それらが入れ替わってもブループリントだけは一貫して維持されます。</p>

<p class="mt-4"><strong>ガイドからの実践的なヒント：</strong> 計画されたUIに沿って1画面ずつ構築しましょう。UIデザインを省略したチームはコーディングツールに画面を即興で作らせることになり、その差は品質にはっきりと表れます。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">コード検索やリポジトリWikiとの違い</h2>
<p>SourcegraphもDeepWikiも優れた製品であり、重要な疑問に答えてくれます。だからこそ「どの問いに答えるツールなのか」を正確に区別する価値があります。</p>

<p class="mt-4"><strong>Sourcegraph</strong>はエンタープライズ向けコード検索・コードインテリジェンスプラットフォームです。その<a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Enterpriseプラン</a>では、「コードベース全体にわたる検索とナビゲーション」、<a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a>（「コードベースに関する自然言語の質問を理解するエージェント型コード検索ツール」）、多数のリポジトリやコードホストを横断する大規模コード変更のための<a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a>、さらに<a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCPサーバー</a>（<a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a>、Codex、<a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a>といったエージェントをインスタンスのコード検索へ接続）を、シングルテナントクラウドまたはセルフホスト構成（年額16,000ドルから）で提供しています [<a href="#source-5" aria-label="5 – Sourcegraph: Pricing (Enterprise plan)" class="text-blue-600 hover:underline">5</a>&ndash;<a href="#source-8" aria-label="8 – Sourcegraph: Sourcegraph MCP Server" class="text-blue-600 hover:underline">8</a>]。「この関数は4,000個のリポジトリのどこで呼ばれているか？」や「このAPI呼び出しを全箇所で変更したい」という問いに対して、Sourcegraphは最適化されています。</p>

<p class="mt-4"><strong>DeepWiki</strong>はCognition（Devinの開発元）によるサービスで、<a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">2025年5月に発表され</a>、「あらゆる公開GitHubリポジトリを、対話可能な最新のドキュメントへ無料で変換する」ことを掲げています [<a href="#source-9" aria-label="9 – Cognition: DeepWiki (announcement, May 2025)" class="text-blue-600 hover:underline">9</a>]。<a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Devinのドキュメント</a>によれば、「アーキテクチャ図、ドキュメント、ソースコードへのリンクを自動生成」します [<a href="#source-10" aria-label="10 – Devin Docs: DeepWiki" class="text-blue-600 hover:underline">10</a>]。その<a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCPサーバー</a>はエージェントに3つのツール（<code>read_wiki_structure</code>、<code>read_wiki_contents</code>、<code>ask_question</code>）を提供し、公開リポジトリは無料、プライベートリポジトリはDevinアカウント経由で利用できます [<a href="#source-11" aria-label="11 – Devin Docs: DeepWiki MCP" class="text-blue-600 hover:underline">11</a>]。「このリポジトリの概要を素早く理解したい」という問いには、DeepWikiは非常に強力です。</p>

<p class="mt-6">この両者はいずれも<strong>コンテキストエンジン</strong>です。すでに存在するコードを読み取り、検索または要約します。一方で生きたブループリントは、<strong>意図のための記録システム（System of Record for Intent）</strong>です。その違いは次の5点に表れます。</p>

<ol class="list-decimal pl-5 space-y-4 mt-6">
<li><strong>記述的（Descriptive）か規範的（Normative）か。</strong> コンテキストエンジンは「今のコードが何をしているか」を教えてくれます。ブループリントはそれに加え、「責任者の承認のもと、システムが本来どう動くべきか」を定義します。承認済みルールではマネージャー承認なしの割引上限が15%なのに、コードがパートナー割引を25%まで自動承認していた場合、コンテキストエンジンは忠実に「25%」と報告します。ブループリントはその矛盾を警告します。</li>
<li><strong>派生（Derived）か所有（Owned）か。</strong> コードから生成されたWikiはコードから再生成されるため、まだコードに反映されていない決定事項を保持できません。ブループリントのアーティファクトはビジネスオーナー、アーキテクト、セキュリティ担当によってレビュー・編集・承認され、コードが変わっても失われません。</li>
<li><strong>ブラウンフィールド専用か双方向か。</strong> コードインテリジェンスには既存のコードが必要です。ブループリントは、コードが1行もない段階から1段落の意図を起点に始めること（退職設計プランナーの例では23個のコンセプトブロック、20個のデータオブジェクト、11個のビジネスフロー、9個のビジネスルール、8個の統合、4つのロールを生成）も、既存リポジトリから始めることもでき、どちらも同じモデルに着地します。</li>
<li><strong>開発者向けか全ロール向けか。</strong> 検索結果やコード連携Wikiはエンジニア向けに書かれています。ブループリントは同一システムを、アナリストにはフロー、ビジネスオーナーにはルール、セキュリティ担当には権限マトリクス、エンジニアにはERD、経営層には対応度グレードとして提示します。</li>
<li><strong>単なる回答かガバナンスか。</strong> コンテキストエンジンは質問への回答やコード変更を助けます。ブループリントは変更の前後を取り巻くプロセスを追加します：実行前の影響表示、エージェント実行前のビルド計画承認、そしてリリース前のエクスポート可能な証跡付き本番環境対応度ゲートです。</li>
</ol>

<p class="text-xs italic text-gray-500 mt-6">SourcegraphおよびDeepWikiの列は、上記で引用した各ベンダーページ [<a href="#sources" class="text-blue-600 hover:underline">5&ndash;11</a>]（2026年10月19日確認）の記載内容に基づきます。「なし」は該当ページにその機能の記載がないことを示します。</p>

<div class="overflow-x-auto mt-4 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">比較軸</th>
<th class="px-6 py-3 border border-gray-200">Sourcegraph</th>
<th class="px-6 py-3 border border-gray-200">DeepWiki</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever 生きたブループリント</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">起点</td>
<td class="px-6 py-4 border border-gray-200">エンタープライズ規模の既存コード</td>
<td class="px-6 py-4 border border-gray-200">既存リポジトリ</td>
<td class="px-6 py-4 border border-gray-200">ビジネス意図または既存コード</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">主な出力</td>
<td class="px-6 py-4 border border-gray-200">検索結果、コードグラフ、大規模一括編集</td>
<td class="px-6 py-4 border border-gray-200">生成Wiki、図表、ソース連携Q&amp;A</td>
<td class="px-6 py-4 border border-gray-200">相互接続された13のアーティファクト（要件、フロー、ルール、ロール、データ、アーキテクチャ、UI、計画、対応度）</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">信頼できる唯一の情報源</td>
<td class="px-6 py-4 border border-gray-200">コード</td>
<td class="px-6 py-4 border border-gray-200">コード</td>
<td class="px-6 py-4 border border-gray-200">コードと同期し続ける承認済み意図</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">ビジネスルール</td>
<td class="px-6 py-4 border border-gray-200">検索すればコード内で見つかる</td>
<td class="px-6 py-4 border border-gray-200">コード内にあれば説明される</td>
<td class="px-6 py-4 border border-gray-200">第一級オブジェクトとして承認管理（重要度・違反時挙動付き）</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">主な利用者</td>
<td class="px-6 py-4 border border-gray-200">開発者、プラットフォームチーム</td>
<td class="px-6 py-4 border border-gray-200">開発者</td>
<td class="px-6 py-4 border border-gray-200">デリバリーに関わるあらゆるロール</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">MCP経由でのエージェント提供</td>
<td class="px-6 py-4 border border-gray-200">あり</td>
<td class="px-6 py-4 border border-gray-200">あり</td>
<td class="px-6 py-4 border border-gray-200">あり</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">変更前の承認と影響確認</td>
<td class="px-6 py-4 border border-gray-200">なし</td>
<td class="px-6 py-4 border border-gray-200">なし</td>
<td class="px-6 py-4 border border-gray-200">あり</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">リリース対応度ゲート</td>
<td class="px-6 py-4 border border-gray-200">なし</td>
<td class="px-6 py-4 border border-gray-200">なし</td>
<td class="px-6 py-4 border border-gray-200">39項目・9つの柱・A〜Eグレード評価</td>
</tr>
</tbody>
</table>
</div>

<p>MCP経由でエージェントにコンテキストを提供すること自体は一般的になりつつあり、ブループリントもそれを独自の強みとは主張しません。ブループリントが加える価値は、「エージェントが受け取るコンテキストが、ビジネス側が承認したコンテキストそのものである」という点です。</p>

<p class="mt-4">これらのツールは併用することもできます。企業は巨大なコード資産の検索にSourcegraphを、オープンソース依存関係の把握にDeepWikiを、そして自社が構築・変更するプロダクトの統制された仕様として生きたブループリントを使うことができます。検索は「何がそこにあるか」を教え、ブループリントは「何がそこにあるべきか」を定義し、リリースの前にその差分をチェックします。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ライフサイクル全体での活用イメージ</h2>
<p>ブループリントは、設計フェーズが終わったら棚上げされる成果物ではありません。ほとんどのアーティファクトが、構築・テスト・変更の各段階を通じて継続的に機能します。</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">タイミング</th>
<th class="px-6 py-3 border border-gray-200">生きたブループリントがない場合</th>
<th class="px-6 py-3 border border-gray-200">Think4Everのアーティファクトがある場合</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">キックオフ</td>
<td class="px-6 py-4 border border-gray-200">要件がスライドやチケットに散在し、チームごとに異なる解釈をされる</td>
<td class="px-6 py-4 border border-gray-200">後続のすべてのアーティファクトの元になる、承認済みのゴール・ロール・エピック・ストーリー</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">設計レビュー</td>
<td class="px-6 py-4 border border-gray-200">一度だけ描かれ、次のスプリントには陳腐化する図</td>
<td class="px-6 py-4 border border-gray-200">コンセプト、フロー、データ、画面が一体として生成され、つながりを保ち続ける</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">エージェントセッション</td>
<td class="px-6 py-4 border border-gray-200">毎回セッションの冒頭でデータモデルやルールの再説明に時間を奪われる</td>
<td class="px-6 py-4 border border-gray-200">エージェントがMCP経由でスキーマ、ルール、画面を取得し、それに沿って実装する</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">テスト</td>
<td class="px-6 py-4 border border-gray-200">書かれたコードから逆算してテストケースを作る</td>
<td class="px-6 py-4 border border-gray-200">承認済みのフローとルール違反パスからテストケースを導出する</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">リリース</td>
<td class="px-6 py-4 border border-gray-200">勘と自信頼みのGo/No-Go判断</td>
<td class="px-6 py-4 border border-gray-200">対応度スコア、グレード、優先度付き指摘事項に基づき、エージェントへ修正を渡す</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">変更とオンボーディング</td>
<td class="px-6 py-4 border border-gray-200">コードを読み、残っている詳しい人に聞く</td>
<td class="px-6 py-4 border border-gray-200">概要とフローを読み、ブループリントで影響を確認し、再スキャンで同期を保つ</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">デザインアーティファクトガイドからの2つの具体例を見てみましょう。</p>

<div class="space-y-4">
<p><strong>コードからのブループリント復元。</strong> 設計書のないSpring Boot APIである公開版OpenAPI Petstore（26ファイル）をGitHubからインポートしたところ、Think4Everは10個の画面、10個のビジネスフロー、11個のビジネスルール、6個のデータオブジェクト、4つのロール、4つのモジュールを復元しました。「セッショントークンは発行から1時間後に失効する」といったルールも平易な文章として抽出され、ビジネスオーナーがそのまま承認または修正できる状態になりました。元リポジトリは一切変更されていません。</p>

<p><strong>証拠に基づくリリースゲート。</strong> Lovableで構築されたReactメッセージングアプリ「Natter」は見た目には完成しているように見えました。しかし対応度レビューが86ファイルを6分未満で解析したところ、スコア57・グレードDと判定されました。最重要の指摘はサーバー側認可の欠落でした。クライアント申告のIDに依存していたため、誰でも他のユーザーになりすませる状態だったのです。この指摘は本番環境ではなく、Fix findingsを通じてエージェントへと送られました。</p>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-3.jpg" alt="Natterの本番環境対応レポート：86ファイル、スコア57、グレードD" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Natterの本番環境対応レポート：86ファイル、スコア57、グレードD。</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">はじめ方</h2>
<ol class="list-decimal pl-5 space-y-3 mt-4">
<li><strong>開始点を選ぶ。</strong> 新規プロダクトなら意図（Design from intent）から始め、既存プロダクトならリポジトリとブランチを指定して<em>Analyze existing code</em>を実行します。</li>
<li><strong>レビューして承認する。</strong> 責任者と一緒に要件、フロー、ルールを確認します。ルールはビジネスオーナーと声に出して読み合わせるのが効果的です。暗黙のまま見落とされやすい判断がまさにルールだからです。</li>
<li><strong>エージェントを接続する。</strong> Claude Code、Cursor、またはCodexにThink MCPを一度だけ追加し、コードを書く前にコンセプト、スキーマ、ルールを取得するよう指示します。</li>
<li><strong>リリースにゲートを設ける。</strong> Production Hardeningを実行し、不合格項目をエージェントへ差し戻し、要件ドキュメントを再生成して仕様と出荷コードが一致するようにします。</li>
</ol>

<p class="mt-6">各フェーズとペルソナのスクリーンショット付きの詳しい手順は、<a href="/ja/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">デザインアーティファクトガイド</a>でご覧いただけます。</p>

<p class="mt-4 font-semibold text-gray-800">コードを書くのはAIエージェント。その一貫性とガバナンスを守り続けるのが生きたブループリントです。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">出典</h2>
<p class="text-xs text-gray-400 mb-4">各ベンダーページは2026年10月19日に確認しています。</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-500">
<li id="source-1">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Connect Claude Code to tools via MCP</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/mcp</a></li>
<li id="source-2">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Model Context Protocol (MCP)</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/mcp</a></li>
<li id="source-3">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">How Claude remembers your project (CLAUDE.md and auto memory)</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/memory</a></li>
<li id="source-4">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Rules</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/rules</a></li>
<li id="source-5">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Pricing (Enterprise plan)</a>&rdquo; &mdash; <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/pricing</a></li>
<li id="source-6">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/deep-search</a></li>
<li id="source-7">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/batch-changes</a></li>
<li id="source-8">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sourcegraph MCP Server</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/api/mcp</a></li>
<li id="source-9">Cognition, &ldquo;<a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki (announcement, May 2025)</a>&rdquo; &mdash; <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://cognition.com/blog/deepwiki</a></li>
<li id="source-10">Devin Docs, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki</a></li>
<li id="source-11">Devin Docs, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki MCP</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki-mcp</a></li>
<li id="source-12">Think4Ever, &ldquo;<a href="/ja/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">Putting the blueprint to work (design artifacts guide)</a>&rdquo; &mdash; <a href="/ja/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">https://think4ever.com/tutorials/design-artifacts-guide/</a></li>
</ol>
</section>

</div>
