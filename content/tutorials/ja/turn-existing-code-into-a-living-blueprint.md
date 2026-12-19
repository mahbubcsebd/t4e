---
title: "手順ガイド：既存コードを生きたブループリントへ変換する"
date: '2026-10-10'
description: "Think4Everが既存のリポジトリ全体を自動解析し、ソースコードの変更に合わせて常に最新かつ同期した状態を保ち続ける要件定義・フロー・設計ルールなどの完全な設計アーティファクト群（生きたブループリント）をどのように構築するかを詳しく解説します。"
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">概要</h2>
<p>開発者はAIアシスタントを使ってかつてない速さでコードを書いていますが、その代償としてアーキテクチャの文脈やビジネスルールが置き去りになりがちです。手動のコードレビューやテストである程度の問題は防げますが、それらは「誰かが手作業で更新し続けている設計書」を前提としています。Think4Everは既存のリポジトリを解析し、<strong>生きたブループリント</strong>、すなわちコードに合わせて常に最新に保たれる完全な設計アーティファクト群を構築します。</p>

<p class="mt-4">あなたのコードから、Think4Everは次のものを構築します：</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>要件仕様</strong></li>
<li><strong>機能アーキテクチャ：</strong> あらゆる画面とフローをエンドツーエンドで可視化</li>
<li><strong>アプリケーション技術アーキテクチャ：</strong> フロントエンドUI、バックエンドAPI、データモデルを各ブロックとソースファイルに対応付け</li>
<li><strong>コンセプトマップ：</strong> 画面と構成ブロックを平易な説明付きでまとめたシステムマップ</li>
<li><strong>ビジネスフロー</strong>および<strong>ビジネスルール</strong></li>
<li><strong>UIデザイン</strong>および<strong>データオブジェクト</strong></li>
<li><strong>ロールと権限</strong>、さらに統合マップ、APIエンドポイント、状態とライフサイクルイベント、ジョブ、環境・構成情報</li>
</ul>

<p class="mt-4">新しい開発者のオンボーディング、変更前のシステム全体把握、あるいは既存のアプリをThink4Everへ取り込んで以後の開発を設計に沿わせるためにご活用ください。</p>

<p class="mt-4">本ガイドでは、ペット・注文・ユーザーを扱うSpring Boot APIの公開サンプル<a href="https://github.com/OpenAPITools/openapi-petstore" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">OpenAPI Petstore</a>を取り上げます。「既存コードの解析」は2つの出発点のうちの1つです。もう1つはビジネス意図からの設計であり、<a href="/ja/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">手順ガイド：Think4Everでビジネス意図からアプリを構築する</a>で解説しています。どちらも同じ生きたブループリントへ到達します。</p>

<p class="mt-4"><strong>最初に動画で確認：</strong> 全体の流れを2分間の<a href="https://www.youtube.com/watch?v=FY68DuwOf4Q" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Code &rarr; Design動画</a>（<a href="/ja/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>トップページにも掲載）でご覧いただけます。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ1：コードを取り込む</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>Analyze existing codeを選択する。</strong> プロジェクトを開始するとThink4Everから<em>「What do you need to understand or change?（何を理解または変更する必要がありますか？）」</em>と尋ねられるため、<strong>Analyze existing code &rarr; Analyze a project</strong>を選びます。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-1.jpg" alt="何を実現または変更したいかを選択" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="2">
<li><strong>Think4Everにリポジトリを指定する。</strong> 本ガイドでは公開GitHub URLからインポートします。<strong>Repository URL</strong>（例：<code>https://github.com/OpenAPITools/openapi-petstore.git</code>）と<strong>Branch</strong>（例：<code>main</code>）を入力します。</li>
<li><strong>Importをクリックする。</strong> Think4Everはリポジトリのスナップショットをあなたのプロジェクトフォルダへダウンロードし、システム全体のマッピングを開始します。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-2.jpg" alt="公開GitHub URLからのインポート" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ2：Think4Everにコードを解析させる</h2>
<p>Think4Everはコードベースを1ファイルずつ読み取り、コンセプト、ビジネスフロー、データオブジェクト、権限を順次構築します。上部には<strong>0/26 files</strong>のような進捗バーが表示されます。解析完了後にコンセプトが自動同期されるため、ページは開いたままにしておいてください。</p>

<p class="mt-4">解析が進むにつれて<strong>Project Structure Map</strong>が埋まっていきます。関連コードは「Pet Inventory Management」「Order Management」「User Account Management」などのドメインごとにグループ化されます。各解析結果は平易な言葉で記述され、ドメイン・ロール・技術のタグが付き、元となったソースファイルへリンクされます。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-3.jpg" alt="Project Structure Map" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">解析が完了すると、コードベースに対する完全なアプリケーションブループリントができあがります。次のステップではその探索方法を見ていきます。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ3：ブループリントを探索する</h2>
<p>ブループリントはプロジェクト上部のタブに整理されています：<strong>Requirements</strong>、<strong>Functional Architecture</strong>、<strong>Concept</strong>、<strong>Business Flows</strong>、<strong>Roles &amp; Permissions</strong>、<strong>Business Rules</strong>、<strong>UI Designs</strong>などです。Petstoreの例では、Think4Everは10個の画面、10個のビジネスフロー、11個のビジネスルール、6個のデータオブジェクト、4つのロールを検出しました。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">画面と構成ブロック</h3>
<p><strong>Concept</strong>タブは、すべてのコードモジュールと各ブロックの関連性を表すシステムマップです。まずは全体表示で俯瞰し、任意のノードへズームして詳細を掘り下げます。設計全体の理解、機能的な網羅性の確認、依存関係の把握にご活用ください。</p>

<p class="mt-4">各画面とブロックには、その中に含まれるフィールド、ボタン、リンクが表示されます。Petstoreは「API Portal &amp; Auth」「Pet Management」「Store &amp; Orders」「User Management」の4モジュールとして抽出されました。さらに認証、閲覧、ペット詳細の確認、注文作成、注文管理といったカスタマージャーニーも示されます。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-4.jpg" alt="Conceptタブのシステムマップ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">任意のブロックを開くと<strong>Summary</strong>を確認できます。その画面でできること、アプリ全体での位置づけ、想定利用者、知っておくべき注意点がまとめられており、サマリーのコピーや再生成も行えます。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-5.jpg" alt="Summaryモーダル" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">機能アーキテクチャと技術アーキテクチャ</h3>
<p><strong>Functional Architecture</strong>タブは、全画面とフローをエンドツーエンドで網羅したアプリケーションコンセプト全体をマッピングします。アプリケーションが何をするのかを把握するためにソースコードを読み解く必要はもうありません。</p>

<p class="mt-4"><strong>アプリケーション技術アーキテクチャ</strong>はフロントエンドUI、バックエンドAPI、データモデルまでフルスタックを網羅します。コンポーネントはクライアント、Web/APIサーバー、アプリケーションサービス、データストア、セキュリティと認可、CI/CDとデプロイなどの層ごとに整理され、各ブロックに使用技術と背後にある具体的なファイル・スクリプト・設定モジュールへのリンクが表示されます。グループをクリックするとランタイム、コンポーネント、ソースファイル、関連性を確認できます。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-6.jpg" alt="技術アーキテクチャ" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ビジネスフロー</h3>
<p><strong>Business Flows</strong>タブは、トリガーから結果まで（成功パス、失敗パス、各ステップで触れるデータを含む）の各プロセスをマッピングします。フローをクリックすると、説明、トリガー、アクター、番号付きステップが表示されます。たとえば「Pet Search &amp; Discovery」なら、ステータス値の検証、リポジトリへのクエリ、そしてペット一覧の返却または400エラーといった流れが確認できます。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-7.jpg" alt="Business Flows" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">フローを使ってUX上のインタラクション、状態遷移、ビジネスロジックを確認・補完し、設計を完全な状態に整えられます。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ビジネスルール</h3>
<p><strong>Business Rules</strong>タブには、コードの中に潜んでいたルールが平易な文章と短い式で一覧表示されます。各ルールには種別（constraint、validation、またはautomation）、重要度、属するロードマップフェーズ、関連するオブジェクトとフロー、そして<strong>違反時（on violation）</strong>の挙動が示されます。たとえば「Usernameは一意のビジネスキーである」というルールは、すでに存在する場合400エラーで拒否されることが示されます。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-8.jpg" alt="Business Rules" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">アプリケーションやビジネス要件、コンプライアンス要件が変化した際にはここへ新しいルールを追加できるため、コードがなぜそのように動くのかをブループリントに記録し続けられます。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">データオブジェクト</h3>
<p><strong>Data Objects</strong>ビューでは、各エンティティのフィールド・データ型・キーに加え、エンティティ間の関連（1つのカテゴリにペットが属する、1匹のペットに複数の注文が紐づく、など）を確認できます。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-9.jpg" alt="Data Objects" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ4：確信を持ってシステムを変更する</h2>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">設計を洗練する</h3>
<p>ブループリントは編集可能です。<strong>Concept</strong>タブで任意のブロックを開き、編集をクリックすると以下を変更できます：</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>ブロックの名称および説明</li>
<li>属する<strong>ロードマップフェーズ</strong>（例：Phase 2: Security &amp; Authorization）</li>
<li>画面上のフィールド、ボタン、チェックボックスなどの<strong>項目（items）</strong>（<strong>Add New Item</strong>または<strong>Remove</strong>を使用）</li>
<li>他の画面とそれらを結ぶアクションからなる<strong>接続（connections）</strong>（<strong>Add New Connection</strong>または<strong>Remove</strong>を使用）</li>
</ul>

<p class="mt-4">完了したら<strong>Save</strong>をクリックします。チャットでThinkBrainに変更を依頼することもできます。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-10.jpg" alt="Edit Blockモーダル" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">あらゆる変更を意図に忠実に保つ</h3>
<p>コードに触れる前にブループリント上で変更を計画しましょう。実装案を承認済みのビジネスルールと比較し、フロー・データオブジェクト・アーキテクチャを参照して他にどこへ影響が及ぶかを見極められます。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">使い慣れたツールで構築する</h3>
<p><strong>Think MCP Server</strong>は、Claude Code、Codex、Cursor、VS Code、Gemini CLI、Devin、Windsurfなどのコーディングツールに対し、Model Context Protocolを通じてレビュー済みブループリントを提供します。どのツールやモデルがコードを書いても、同じ設計をもとに動作します。Claude Codeの詳しい設定手順は<a href="/ja/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">手順ガイド：Thinkで設計し、Claudeでコーディングする</a>をご覧ください。代わりにThink4Everエージェントに構築や機能拡張を任せる場合は、<a href="/ja/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">手順ガイド：ビジネス意図からアプリを構築する</a>のステップ4に従ってください。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-11.jpg" alt="Think MCP Server" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">明快さ、一貫性、そして統制</h3>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>すべてのロールにとって、システム全体の仕組みに対する<strong>明快さ（Clarity）</strong></li>
<li>承認済みビジネスルールに対して検証された、各変更の影響範囲における<strong>一貫性（Coherence）</strong></li>
<li>あらゆるコーディングツール、モデル、環境にまたがる開発作業の<strong>統制（Control）</strong></li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ヒントとFAQ</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>解析中はページを開いたままにしてください。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>解析が完了すると、コンセプトは自動的に同期されます。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>最初はサマリーから読み始めましょう。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>新しいメンバーをオンボーディングする際は、最初に画面サマリーとビジネスフローを読んでもらい、その後でアーキテクチャを見てもらうと、コードを読むよりはるかに速く理解できます。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>ビジネスルールを確認しましょう。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Think4Everが見つけ出すルールは、誰も明文化していなかった暗黙のロジックであることが多々あります。ビジネスオーナーと一緒に確認し、本来の意図と合わない箇所を修正しましょう。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Everは元のリポジトリを変更しますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>インポート時にリポジトリのスナップショットをThink4Everプロジェクトフォルダへ取り込むため、元のリポジトリ自体は一切変更されません。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>後からコードが変更された場合はどうなりますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Think4Everにコードの再スキャンを依頼してください。コードに一致するよう構造とコンセプトが更新されます。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>代わりにアイデアから始めることもできますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>はい。<strong>Design from intent</strong>を選択してください。詳細は<a href="/ja/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">手順ガイド：ビジネス意図からアプリを構築する</a>をご覧ください。</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600">試す準備はできましたか？<a href="/ja/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline font-medium">think4ever.com</a>から無料で最初の生きたブループリントを作成し、<strong>Analyze existing code</strong>をお選びください。</p>
</section>
