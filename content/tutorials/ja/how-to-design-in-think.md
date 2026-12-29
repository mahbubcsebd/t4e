---
title: '手順ガイド：Thinkで設計し、Claudeでコーディングする'
date: '2026-10-07'
description: 'Claude CodeをMCP経由でThink4Everに接続し、共有されたコンセプト、要件定義、業務フロー、およびUI画面設計をもとにローカル環境またはThink4Everクラウド上でプロジェクトを構築・検証する具体的な実践手順を解説します。'
author: 'Sunil'
category: '開発'
readTime: '約5分'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">概要</h2>
<p>Think4Everはコンセプト、要件、フロー、UI画面、タスクといったプロジェクトの設計一式を保持し、Claude Codeがコードを実装します。Think MCPサーバーがこの両者を結びつけるため、Claude CodeはThinkの設計を読み取り、それに沿って構築を進められます。</p>

<p class="mt-4">このガイドでは次の手順を解説します：</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>約2分でClaude CodeプロジェクトをThink4Everへ接続する</li>
<li>コードをどのように・どこで構築するかを選択する</li>
<li>Think4Ever上の公開URLでアプリを構築、テスト、稼働させる</li>
<li>Think4Everとコードの同期を保つ</li>
</ul>

<p class="mt-4">CursorやOpenAI Codexなど、MCPに対応したあらゆるコーディングエージェントでも同じ手順で進められます。</p>

<p class="mt-4"><strong>対象ユーザー。</strong> 小規模なプロジェクトを1人で進める場合はClaude Code単体でも十分なことがあります。複数の開発者でプロジェクトを共有する場合や、背後のビジネスフローを可視化して統制したい場合はClaude CodeとThink4Everを併用してください。Think4Everがプロジェクトの共有された「頭脳」を保持するため、チームメンバーはそれぞれのClaude Codeセッションから並行して作業できます。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="各要素のつながり" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">各要素のつながり</figcaption>
</figure>

<p>Claude CodeはThink4Everプロジェクトから設計を読み取り、アプリが稼働するThink4Everワークスペースへコードを書き込みます。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">はじめる前に</h2>
<p>次のものが必要です：</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Think4Everアカウントと、コンセプト（要件、フロー、できればUI画面も）が整ったプロジェクト</li>
<li>WindowsまたはmacOSにインストール済みのClaude Code</li>
<li>このプロジェクト用にコンピュータ上に用意した空のフォルダ</li>
<li>任意：自分のリポジトリにコードを保持したい場合はGitなどのバージョン管理システム</li>
</ul>

<p class="mt-4"><strong>ヒント：</strong> コーディングを始める前にThink4Ever上でUI画面を設計しておきましょう。デモアプリではこの手順を飛ばしたため、Claude Codeが自分で画面を設計しました。最初にThink4Ever上で画面を計画しておくと、それに沿って1画面ずつ構築されるため仕上がりが格段に良くなります。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ステップ1：Claude CodeをThink4Everに接続する</h2>
<p>プロジェクトごとに一度接続するだけです。所要時間は約2分です。</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>コンピュータ上にプロジェクト用のフォルダを作成し、ターミナルを開いて<code>cd</code>で移動してからClaude Codeを起動します。</li>
<li>Think4Ever上でプロジェクトを開き、<strong>MCP &amp; Tools → Claude Code</strong>を選択します。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="MCP and Toolsメニュー" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Create token</strong>をクリックし、トークンをすぐにコピーします。表示されるのは一度だけです。後から<strong>API → Access Tokens</strong>でトークンの管理や失効を行えます。</li>
<li>同じページに表示される<strong>Add the server</strong>コマンドをコピーします。次のようなコマンドです：</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>claude mcp add think4ever \
  --transport http https://&lt;your-think4ever-cell&gt;/mcp \
  --header "Authorization: Bearer &lt;your-token&gt;"</code></pre>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-3.jpg" alt="MCP Claude Codeページ" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li>ターミナルにコマンドを貼り付けて実行するか、Claude Codeに直接渡して実行させます。Think4Ever MCPサーバーが追加され接続されたことをClaude Codeが確認します。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="Claude Codeのターミナル設定" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>同じフォルダでClaude Codeを再起動します。新しいMCPサーバーのツールは新しいセッションでのみ読み込まれます。<code>/mcp</code>を実行して読み込み済みか確認することもできます。</li>
<li>接続を確認します。Claude Codeに<em>「私のThink4Everプロジェクトは見えていますか？」</em>のように尋ねてみてください。プロジェクト名を答えてくれれば成功です。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="Claude Codeでの接続確認" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">設定をチームで共有したい場合は、同じページに<code>--scope user</code>（すべてのプロジェクトで利用可能）や、リポジトリにコミットできる<code>.mcp.json</code>ファイルの設定も用意されています。コミットするファイルにトークンを書かないでください。共有ファイルは環境変数からトークンを読み取るようにし、メンバーそれぞれが自分のトークンを作成してください。</p>

<p class="mt-4">接続が完了すると、Claude CodeはThink MCPツールを使ってプロジェクトを参照・更新できるようになります：</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">領域</th><th class="px-6 py-3 border border-gray-200">エージェントが実行できること</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Projects</td><td class="px-6 py-4 border border-gray-200">プロジェクトの一覧取得、詳細取得、作成、更新</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Concept</td><td class="px-6 py-4 border border-gray-200">アクティブなコンセプトの取得、技術選択肢の一覧取得</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Tasks</td><td class="px-6 py-4 border border-gray-200">タスクの一覧取得、個別タスクの取得</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Files</td><td class="px-6 py-4 border border-gray-200">ファイルツリーの取得、ファイル検索、ファイル内検索、検索と置換、ファイル削除</td></tr>
</tbody>
</table>
</div>

<p>すべてのツールを見るには、Think4Everプロジェクトで<strong>MCP &amp; Tools → Tools &amp; Test</strong>を開き、<strong>List MCP tools</strong>をクリックします。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="MCPツール一覧" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ステップ2：構築方法を選ぶ</h2>
<p>たとえば<em>「このプロジェクトにはどの開発オプションがありますか？」</em>のようにClaude Codeに尋ねてみてください。ローカルかクラウドかを指定する必要はありません。Think MCPサーバーがすでにオプションをClaude Codeへ伝えているため、選択肢を一覧で提示してくれます。</p>

<p class="mt-4">どのシナリオでも設計はThink4Everで行います。変わるのは「誰がコードを書くか」と「どこで動かすか」だけです。</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">シナリオ</th>
<th class="px-6 py-3 border border-gray-200">コードを書く主体</th>
<th class="px-6 py-3 border border-gray-200">実行環境</th>
<th class="px-6 py-3 border border-gray-200">AI利用枠</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. Think4Everで設計し、Think4Everで構築</td>
<td class="px-6 py-4 border border-gray-200">Think4Everエージェント（Developer、Database、Security、Test Casesなど）が設計からコードを書く</td>
<td class="px-6 py-4 border border-gray-200">Think4Everクラウド</td>
<td class="px-6 py-4 border border-gray-200">Think4EverのAIクレジット</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. Think4Everで設計し、Claude Codeでローカル構築</td>
<td class="px-6 py-4 border border-gray-200">Claude CodeがMCP経由で設計を読み取り、ローカルフォルダにアプリを構築する</td>
<td class="px-6 py-4 border border-gray-200">自分のマシン。アプリサーバー、データベース、サービス（例：NodeとMySQL）をローカル実行</td>
<td class="px-6 py-4 border border-gray-200">自身のClaude Codeプラン</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. Think4Everで設計し、Claude Code経由でThink4Everクラウドに構築（推奨）</td>
<td class="px-6 py-4 border border-gray-200">Claude Codeが設計を読み取り、Think4Everワークスペースへ直接コードを書き込む</td>
<td class="px-6 py-4 border border-gray-200">Think4Everクラウドツール：アプリサーバー、データベース、サービス、公開URL</td>
<td class="px-6 py-4 border border-gray-200">自身のClaude Codeプラン</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Claude Codeは独自の名称でこれらを提示する場合があります。デモでは「Develop inside Think4Ever」（シナリオ1）、「Develop locally with me」（シナリオ2）、「Hybrid」（シナリオ3）と呼ばれていました。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="Claude Codeの開発オプション" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>推奨はシナリオ3です。</strong> Claude Codeがあなた自身のプラン上でコーディングを担い、Think4Everが設計、ホストされたアプリ、データベースをチームで共有できる1つの場所に保持します。</p>

<p class="mt-4">シナリオ3を選ぶと、続いてClaude Codeは<strong>Think4Ever内部でどのようにコードを構築するか</strong>を尋ねてきます。ここでは<strong>I write it into Think4Ever</strong>を選んでください。するとClaude Codeは全ファイルをThink4Everワークスペースへ直接書き込みます。他の選択肢を選ぶとThink4Everエージェントへ実装を引き継ぐ形（シナリオ1）となり、Think4EverのAIクレジットが消費されます。</p>

<p class="mt-4">もしClaude Codeがローカルにファイルを書き始めてしまった場合は、<em>「ローカルではない（not locally）」</em>と伝えてください。ローカルの雛形を削除するか確認したうえで、Think4Everへの書き込みに切り替えてくれます。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="コードの構築方法を選択" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ステップ3：アプリを構築、テスト、実行する</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>開発を開始する。</strong> Claude Codeに構築開始を指示します。Think4Everプロジェクトへファイルが書き込まれ、プロジェクトのファイルエクスプローラーに順次ファイルが現れる様子を確認できます。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="Think4Everにファイルが現れる様子" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>サービスを起動する。</strong> Claude Codeにサービス起動を指示します。Think4Everがアプリをホスティングし、誰でも開ける公開URLを発行します。そのURLをClaude Codeへ共有してください。</li>
<li><strong>Claude Codeにテストさせる。</strong> Claude Codeはブラウザで公開URLを開き、各ページを確認して見つかったバグを修正します。デバッグ作業はすべてClaude Code側で行われます。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="アプリをテストするClaude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>デモデータを追加する。</strong> 新しいアプリは中身が空です。Claude Codeに<em>「デモデータも追加して」</em>と依頼しましょう。デモでは、サンプルアーティストとカバーアート付きトラックを投入するシードスクリプトを追加しました。</li>
<li><strong>Think4Ever側にも問題を修正させる。</strong> Claude Codeが提出したコードの中からThink4Everエージェントが問題点を見つけ出すことがあります。Think4Everから修正依頼を送信すれば、2つのエージェントが同じプロジェクト上で協調して作業できます。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="協調して作業するThink4EverとClaude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>レビューして反復改善する。</strong> 公開URLを開いてアプリを確認し、デザインや機能の変更があればClaude Codeへ依頼します。</li>
</ol>

<p class="mt-4"><strong>Claude Codeの思考強度を調整する。</strong> Claude Codeでは推論の努力レベル（high、medium、maxなど）を指定できます。レベルが高いほど各ステップの推論が長くなり、トークン消費量も増えます。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ヒントとトラブルシューティング</h2>

<p class="mt-4"><strong>Think4Ever上で構築するよう伝えたのにClaude Codeがローカルで構築してしまう。</strong> Claude Codeは常に指示通りに動くとは限らず、まずローカルマシンでビルドとテストを行ってからThink4Everへプッシュしようとすることがあります。これを防ぎたい場合は最初に<em>「ローカルでは何も実行しないでください。Think4Everの内部のみでビルド・実行してください。」</em>と明確に伝え、逸脱したら都度リマインドしてください。</p>

<p class="mt-4"><strong>2つのエージェントが互いのコードを上書きしている。</strong> Claude CodeとThink4Everエージェントに同じファイルを同時に編集させないでください。一方の完了を待つか、停止してからもう一方を開始してください。</p>

<p class="mt-4"><strong>Think4Ever上のアプリに最新の変更が反映されない。</strong> Claude Codeがまだデプロイ中であるか、ローカルでビルドした後にプッシュできていない可能性があります。デプロイ完了を待ってからThink4Ever上でアプリを再実行してください。</p>

<p class="mt-4"><strong>コードを移行した後、リンクや接続先がローカルデータベースを向いている。</strong> 最初は手元のマシン向けに書かれたコード（データベースリンクや接続文字列など）は、Think4Ever上で動かす前に更新する必要があります。Claude CodeにThink4Ever環境向けに修正するよう依頼してください。</p>

<p class="mt-4"><strong>コーディング後、Think4Everのコンセプトが古くなっている。</strong> Think4Everにコードの再スキャンを依頼してください。コードに合わせてプロジェクト構造とコンセプトが更新されます。</p>

<p class="mt-4"><strong>バージョン管理。</strong> コードをローカルに置いて自分のマシンからGitやSVNに接続するか、Think4Everのバージョン管理を使うかの2通りの選択肢があります。チームに適したほうを選んでください。</p>

<p class="mt-4"><strong>チームでの共同作業。</strong> チームメンバーにThink4Everプロジェクトへのアクセス権を付与してください。各自が自分のClaude Codeセッションを接続（ステップ1）することで、互いの作業を壊すことなく並行して開発できます。</p>

<p class="mt-4"><strong>その他のコーディングエージェント。</strong> CursorやOpenAI CodexなどMCP対応のエージェントも同じ方法で接続でき、同一のThink MCPツールを利用できます。</p>
</section>

</div>
