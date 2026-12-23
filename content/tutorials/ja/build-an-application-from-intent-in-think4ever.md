---
title: "手順ガイド：Think4Everでビジネス意図からアプリを構築する"
date: '2026-10-10'
description: "ビジネス成果の説明から出発し、Think4Everがそれを生きたブループリントへと変換してUI画面の設計、段階的なビルド計画の立案、そして実際のアプリケーションの構築と稼働までを一貫して進める具体的な実践ステップを基礎から詳しく解説します。"
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">概要</h2>
<p>動いているアプリであっても、ビジネス上のニーズを外していては意味がありません。だからこそ構築を始める前にユーザー、ビジネスルール、リリース範囲について合意しておく価値があります。Think4Everでは、白紙のコーディングプロンプトではなくビジネス成果から出発します。実現したい内容を平易な言葉で記述すると、Think4Everがそれを<strong>生きたブループリント</strong>（画面設計、ビルド計画、アプリ実行のすべてに用いる一体の設計図）へと変換します。</p>

<p class="mt-4">出発点には「ビジネス意図」または「既存コード」の2通りがあり、どちらも同じ生きたブループリントへ到達します。本ガイドではビジネス意図から始める手順を解説します。</p>

<p class="mt-4">ブループリントには、コーディングの前にチームで合意すべきすべての要素が保持されます：</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>要件仕様、ユーザーロール、エピック、ユーザーストーリー</li>
<li>ビジネスフローおよびビジネスルール</li>
<li>コンセプトマップおよびデータオブジェクト</li>
<li>機能アーキテクチャ、APIエンドポイント、統合マップ</li>
<li>ユーザーインターフェース設計</li>
</ul>

<p class="mt-4">コードはブループリントから構築されるため、アプリが成長しても設計は常に信頼できる唯一の情報源（Single Source of Truth）であり続けます。</p>

<p class="mt-4">本ガイドでは、プロの投資銀行家のように助言を行うAI退職設計プランナーアプリの実例を最初から最後まで追います。</p>

<p class="mt-4"><strong>最初に動画で確認：</strong> 全体の流れを2分間の<a href="https://www.youtube.com/watch?v=Lq-vza9_CzI" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Design &rarr; Code動画</a>（<a href="/ja/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>トップページにも掲載）でご覧いただけます。</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">全体の流れをひと目で確認</h2>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-1.jpg" alt="全体の流れをひと目で確認" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">意図から稼働中のアプリへ &middot; 全6ステージ</p>

<p class="mt-4">意図を明確化していくことで生きたブループリントができあがります。画面、ビルド計画、稼働中のアプリはすべてそのブループリントから生成されます。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ1：意図を記述する</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>Design from intentを選択する。</strong> 開始時にThink4Everから<em>「What do you need to understand or change?（何を理解または変更する必要がありますか？）」</em>と尋ねられたら、<strong>Design from intent &rarr; Design a system</strong>を選びます。すでにコードベースがある場合は、代わりに<strong>Analyze existing code</strong>を選択してください。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-2.jpg" alt="何を実現または変更したいかを選択" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="2">
<li><strong>ビジネス目的を記述する。</strong> このアプリケーションで何を実現したいかをビジネスの言葉で記述します。たとえば<em>「顧客は返金を申請でき、マネージャーは例外を審査でき、すべての判断が顧客に可視化された状態を保つ」</em>のように記述します。あわせて次のことも行えます：
<ul class="list-disc pl-6 mt-2 space-y-1">
<li>仕様書やモックアップなどの<strong>ファイルを添付する</strong></li>
<li><strong>Jiraなどのツールからインポートする</strong></li>
<li>Teletherapy Session HubやClass Scheduling Systemなど299種類の既製ソリューション設計から開始する</li>
</ul>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-3.jpg" alt="このアプリケーションで何を実現したいかを入力" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="3">
<li><strong>Continueをクリックする。</strong> 入力した意図がThink4EverのAIアシスタント「ThinkBrain」へ送られます。今回の例では<em>「このプロジェクトは、AIを活用してプロの投資銀行家の助言を再現する個人向け退職計画アプリケーションです。」</em>と入力しました。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-4.jpg" alt="ThinkBrainとのチャット" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>ThinkBrainの質問に答える。</strong> ThinkBrainはチャット上で、個人用ツールか各ユーザーにアカウントを持たせるか、既存のコードや仕様があるか、コーディング前にどこまで詳細化するかなど、いくつか質問を行います。重要なプロジェクトでは詳細なディスカバリーを選択してください。</li>
<li><strong>Requirements Analysisを完了する。</strong> 続いてThinkBrainがアプリに関する具体的な質問を提示します。該当する選択肢にチェックを入れるか、<strong>Add new item</strong>で独自の項目を追加し、あるいは<strong>Let AI decide</strong>にチェックを入れて、最後に<strong>Submit Answers</strong>をクリックします。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-5.jpg" alt="Requirements Analysisの質問画面" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="6">
<li><strong>要件をレビューして承認する。</strong> ThinkBrainがゴール、ユーザーロール、エピック、機能、ユーザーストーリーを生成します。サマリーを確認して不要な項目のチェックを外し、<strong>Approve &amp; Build</strong>をクリックして方針を確定します。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-6.jpg" alt="Requirements Analysisのサマリー画面" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ2：アプリケーションブループリントをレビューする</h2>
<p>ThinkBrainは承認された要件からコンセプトを構築します。完了すると<strong>Concept Ready</strong>サマリーが表示され、何が作成されたかを確認できます。退職計画アプリでは以下の75項目が生成されました：</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/2">ブループリントの構成要素</th>
<th class="py-3 px-4 font-semibold text-gray-900 w-1/2">項目数</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">コンセプトブロック</td>
<td class="py-3 px-4 text-gray-800">23</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">データオブジェクト</td>
<td class="py-3 px-4 text-gray-800">20</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">ビジネスフロー</td>
<td class="py-3 px-4 text-gray-800">11</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">ビジネスルール</td>
<td class="py-3 px-4 text-gray-800">9</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">統合マッピング</td>
<td class="py-3 px-4 text-gray-800">8</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">ロールと権限</td>
<td class="py-3 px-4 text-gray-800">4</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-7.jpg" alt="Concept Ready" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">プロジェクト上部の各タブで内容を確認できます：<strong>Requirements</strong>、<strong>Functional Architecture</strong>、<strong>Concept</strong>、<strong>Business Flows</strong>、<strong>Roles &amp; Permissions</strong>、<strong>Business Rules</strong>、そして<strong>UI Designs</strong>です。たとえばBusiness Flowsでは、分岐条件、成功・失敗パス、各ステップが扱うデータを含めてプロセスを段階的に確認できます。</p>
</section>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-8.jpg" alt="ビジネスフローマップ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">これらのアーティファクトを組み合わせることで、開発に入る前にビジネス意図、技術仕様、外観、運用ワークフローまでアプリケーションの360度全体像をチームで共有できます。次に進む前に、チャットでThinkBrainに依頼するか直接編集して違和感がある箇所を修正しましょう。この段階で設計を直しておくことで、後の手戻りを防げます。</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ3：UI画面を設計する</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>Concept Ready</strong>サマリー内で<strong>Start UI screens creation</strong>をクリックします。進捗を追跡する<strong>What's next?</strong>チェックリスト（Create the concept &rarr; Create the UI screens &rarr; Develop the app &rarr; Run the app &rarr; Improve &amp; maintain）に沿って進めることもできます。</li>
<li>ThinkBrainは各コンセプトブロックに対応する画面を1つずつ設計し、作成されるたびにチャットで報告します。退職計画アプリではログインやオンボーディングウィザードからポートフォリオ配分、シナリオモデリング、管理コンソールまで23画面が作成されました。</li>
<li><strong>UI Designs</strong>タブを開いて全画面を確認します。全画面のインタラクティブなモックアップを見るには<strong>Preview Designs</strong>をクリックし、各画面の詳細を確認するには対象画面で<strong>Open</strong>をクリックします。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-9.jpg" alt="UI Designsタブ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">デザインの変更があればThinkBrainに依頼してください。準備が整ったら<strong>What's next?</strong>から<strong>Develop the app</strong>を選択します。生きたブループリントがシステム設計と各画面の裏側の挙動をそのまま開発フェーズへ引き継ぎます。</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ4：アプリを構築して実行する</h2>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">構築方法を選ぶ</h3>
<p>あなたの設計は機械可読で完全な仕様となっているため、Think4Ever上でそのまま構築することも、すでにお使いのコーディングツールへ渡すこともできます：</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3">選択肢</th>
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3">仕組み</th>
<th class="py-3 px-4 font-semibold text-gray-900 w-1/3">使用するリソース</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Think4Ever Agents</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Think4Everのエージェントがプラットフォーム上でアプリ全体（データベース、サービス、UI）を構築し、起動・テストまで実行します</td>
<td class="py-3 px-4 text-gray-800">Think4Everクレジット</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Claude Code</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">MCP経由で設計を読み取り、あなたのマシン上で構築します</td>
<td class="py-3 px-4 text-gray-800">あなたのClaudeプラン</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Cursor</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">MCP経由で一度接続すれば、CursorがIDE内で設計をもとに構築します</td>
<td class="py-3 px-4 text-gray-800">あなたのCursorサブスクリプション</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Codex</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">MCP経由で設計を取得し、ローカル環境で構築します</td>
<td class="py-3 px-4 text-gray-800">あなたのOpenAIサブスクリプション</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Claude Desktop、VS Code、Windsurf、Gemini CLI、Amazon Q、Kiroなどの他のMCP対応プラットフォームも同様に動作します。外部ツールを利用する場合、Think4Everのクレジットは消費されません。</p>

<p class="mt-4"><strong>Claude CodeなどのMCPツールで構築する場合：</strong> 設計データはThink4Everに保持されたまま、プロジェクトごとに一度だけツールを接続します。<strong>MCP &amp; Tools &rarr; Claude Code</strong>を開き、<strong>Create token</strong>をクリックして<strong>Add the server</strong>コマンドを実行し、Claude Codeを再起動するだけです。その後、Claude Codeはあなたのマシン上にアプリを構築することも、Think4Everワークスペースへ直接コードを書き込んで公開URL付きのアプリサーバーとデータベース上で稼働させることもできます。詳しい手順は<a href="/ja/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">手順ガイド：Thinkで設計し、Claudeでコーディングする</a>をご覧ください。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-10.jpg" alt="構築方法の選択画面" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">このステップの残りでは<strong>Think4Ever Agents</strong>を使用します。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ビルドを計画する</h3>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>From Design &mdash; audit and plan</strong>で、今回構築するフェーズにチェックを入れます。ロードマップフェーズは設計から引き継がれます。退職計画アプリでは「MVP」「AI Advice, Advisor Portal &amp; Monitoring」「Monetization, Documents &amp; Compliance Depth」の3つが定義されていました。</li>
<li>必要に応じて、使用したい技術スタック、必須機能、スキップしてよい項目などの重点方針をThink4Everに伝えます。</li>
<li><strong>Draft plan</strong>をクリックします。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-11.jpg" alt="From Designの監査と計画画面" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>計画をレビューする。</strong> 各ステップには構築されるページ、API、データ、担当エージェント（DeveloperやDatabaseなど）、そして実装対象のUI画面が一覧表示されます。不要なステップのチェックを外してから、<strong>Confirm and run</strong>をクリックします。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-12.jpg" alt="ビルド計画のレビュー画面" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">構築の様子を見守る</h3>
<p>エージェントが計画に沿って1ステップずつ作業を進めます。チャット上には<strong>22/22</strong>のような進捗カウントが表示され、書き出されたファイルが順次<strong>Explorer</strong>に現れます。ビルドが完了してアプリが起動すると、<strong>What's next?</strong>チェックリストの<strong>Develop the app</strong>と<strong>Run the app</strong>が完了済みになります。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-13.jpg" alt="コード生成IDE画面" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">アプリを実行して改善する</h3>
<p><strong>Open App</strong>をクリックすると稼働中のアプリケーションを使えます。退職計画アプリでは「About You」「Assets &amp; Debts」「Import &amp; Link」「Your Goals」の4ステップからなるガイド付きオンボーディングで起動しました。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-14.jpg" alt="稼働中のアプリケーション" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">アプリが起動することはビルド完了の結果ではありますが、すべての要件が満たされた証明ではありません。本番環境へデプロイする前に、生成されたファイルを確認し、主要なフローを実際に試し、機能テストおよび品質テストを実施してください。</p>

<p class="mt-4">ここからは<strong>Improve &amp; maintain</strong>を使って不具合の報告や機能追加を行います。まず設計側を変更すれば、Think4Everがコードと設計の整合性を保ちます。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ヒントとFAQ</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>目的は「達成したい成果」として記述しましょう。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>どのフレームワークを使うかではなく、ユーザーが何を行えるべきか、常に成り立つべき条件は何かを書いてください。ThinkBrainが成果をロール、ワークフロー、ルール、受け入れ基準へと落とし込みます。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>迷ったときは「Let AI decide」を活用しましょう。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Requirements Analysisではどの質問でもThinkBrainに判断を委ね、後からその選択内容をレビューできます。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>構築を始める前にレビューしましょう。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>すべてのステージであなたの確認を待ちます。要件を承認し、コンセプトをレビューし、画面を確認してビルド計画を確定するまで、許可なく勝手に実行されることはありません。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>コーディングの前に画面を設計しましょう。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>計画済みのUIに沿って1画面ずつ構築するほうが、コーディングツールに画面を即興で作らせるよりもはるかに良い結果になります。Think4Everエージェントを使う場合でも外部ツールを使う場合でも同様です。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>既存のコードや仕様書が必要ですか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>いいえ。わずか一文から始められます。仕様書、モックアップ、Jiraアイテムが手元にある場合は添付すると、ThinkBrainがそれらを設計の根拠として活用します。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>最初はアプリの一部だけを構築できますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>はい。ビルドを計画する際に今すぐ作りたいロードマップフェーズだけにチェックを入れ、残りは後から追加できます。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>手持ちのコーディングツールを使えますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>はい。Claude Code、Cursor、CodexなどのMCP対応ツールは、Think4Everクレジットを消費せずあなた自身のサブスクリプションで同一ブループリントから構築できます。詳しくは<a href="/ja/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">手順ガイド：Thinkで設計し、Claudeでコーディングする</a>をご覧ください。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Everの外でコードを変更した場合はどうなりますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Think4Everにコードの再スキャンを依頼してください。プロジェクト構造とコンセプトが更新され、ブループリントが再びコードと一致するようになります。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>すでにコードベースがある場合はどうすればよいですか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>最初に<strong>Analyze existing code</strong>を選択してください。Think4Everがあなたのプロジェクトを視覚的でレビュー可能なシステムマップへ変換します。</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600">試してみる準備はできましたか？<a href="/ja/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline font-medium">think4ever.com</a>から無料で開始し、<strong>Design from intent</strong>をお選びください。</p>
</section>
