---
unlisted: true
title: '手順ガイド：LovableのアプリをThink4Everへ移行しハードニングレポートを生成'
seoTitle: "LovableのアプリをThink4Everへ移行：Production Hardening"
date: '2026-12-04'
description: 'Lovableで構築したアプリをThink4Everへ取り込み、データベース・サーバー関数・AI連携の有無を問わずHTTPS付きで公開して、そのまま継続的に変更・テスト・Production Hardeningまで実行する移行手順を解説します。'
author: 'Sunil'
category: 'マイグレーション'
readTime: '約13分'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">概要</h2>

<p class="mt-4">Lovableで構築したプロジェクトをThink4Everへ持ち込み、Think4Ever上でそのままホスティングできるようになりました。<strong>コードを取り込んでPublishを押すだけで、Think4Everがすべてをセットアップし、HTTPS付きの専用アドレスであなたのアプリを稼働させます。</strong> 以後はThink4Everの内部でそのまま開発を続けられます。Lovableで行っていたのと同じように自分の言葉で変更を依頼すると、エージェントがコードを修正してライブアプリを更新します。</p>

<p class="mt-4">Lovableアプリの移行には2つのパスがあります。どちらになるかはアプリの構成によって決まります：</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">パスA</span>
<p class="mt-3 text-lg font-bold text-gray-900">データベースなしのアプリ</p>
<p class="mt-2 text-sm text-gray-600">サーバー上にデータを保存しません：計算ツール、ユーティリティ、一般サイト、ランディングページなど。</p>
<p class="mt-3 text-sm text-gray-800"><strong>必要なもの：</strong> コードだけです。接続する外部アカウントも入力項目もありません。</p>
<p class="mt-2 text-sm text-gray-800"><strong>オンライン公開までの時間：</strong> 約1分。</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">パスB</span>
<p class="mt-3 text-lg font-bold text-gray-900">データベース、サーバー関数、またはAIを使うアプリ</p>
<p class="mt-2 text-sm text-gray-600">データを保存したり、ユーザーログインを行ったり、サーバー関数やLovableのAIを実行したりします。</p>
<p class="mt-3 text-sm text-gray-800"><strong>必要なもの：</strong> コードと、ワンクリックで接続できるあなた自身のSupabaseプロジェクト。</p>
<p class="mt-2 text-sm text-gray-800"><strong>オンライン公開までの時間：</strong> 約1分。テーブルと関数も自動で構築されます。</p>
</div>
</div>

<p class="mt-6">どちらのパスも始まり方は同じで、Lovableからコードを取り出してThink4Everへ持ち込みます。その共通手順は1回だけ説明します。その後はあなたのアプリに合うパスへ進んでください。最終的にはどちらも同じ状態、すなわちオンラインで稼働し、1つのウィンドウから変更・テスト・停止・起動を行えるアプリになります。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Everが自動で行うこと</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Lovableで作られたアプリであること、どのタイプのLovableプロジェクトか、そして何が必要かを自動認識します。</li>
<li>Lovableと同じ方法で依存関係のインストールとビルドを行います。</li>
<li>公開アドレスを提案し、そのアドレスが空いているかを即座に確認します。</li>
<li><strong>パスBのみ：</strong> あなたのSupabaseプロジェクトのURLとキーを入力し、アプリのテーブルを作成してサーバー関数をデプロイします。関数がどのキーを参照するかも検出し、必要なものだけをあなたに尋ねます。</li>
<li><strong>パスBのみ：</strong> 関数からLovableのAIへ送られていたリクエストを、Claudeで応答するように切り替えます。</li>
<li>アプリをビルドしてHTTPS付きのアドレスを発行し、オンライン公開します。</li>
</ul>

<p class="mt-4">始める前に<a href="/ja/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>で登録してください。無料プランのThink Freeはプラットフォーム利用料無料で500クレジットが含まれています。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ1：Lovableからコードを取り出す</h2>

<p class="mt-4">LovableはGit経由でプロジェクト全体のコードを引き渡します。この手順はパスA・Bともに一度だけ行います。</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Lovableで対象プロジェクトを開きます。プロジェクト名のメニューを開き、<strong>Settings</strong>を選択します。</li>
<li><strong>Developer</strong>、次に<strong>Git</strong>を開き、<strong>GitHub</strong>を選択します。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Lovableの設定：Developer、Git、GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Add connection</strong>を押し、LovableがあなたのGitHubアカウントを利用することを許可します。するとLovableがプロジェクトのコードを含むリポジトリを作成します。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="LovableでGitHubへの接続を追加" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">これでリポジトリがあなたのGitHubアカウントに保存されました。次のステップでこのURLを使います。ファイルで渡したい場合は、GitHub上でリポジトリを開いて<strong>Code → Download ZIP</strong>を選択してください。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ2：コードをThink4Everに取り込む</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Everで<strong>Create New Project</strong>を押します。最初の画面で<strong>Analyze existing code</strong>を選択します。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Analyze existing codeを選択" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>コードの取得元を選択します：公開リポジトリなら<strong>Public GitHub URL</strong>、プライベートリポジトリなら<strong>Connect a repository</strong>、または<strong>Upload a ZIP</strong>を選びます。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="コードの取得元を選択" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>リポジトリのアドレスを貼り付けるかZIPファイルを選び、<strong>Import</strong>を押します。インポートは数秒で終わります。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="ZIPとしてプロジェクトをアップロードしインポート" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">コードの取り込みが終わると、<strong>Publish App</strong>ウィンドウが自動で開きます。次に何を求められるかはアプリ次第です。データを保持しないアプリなら<strong>パスA</strong>、データベース・サーバー関数・AIを使うアプリなら<strong>パスB</strong>へ進んでください。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">パスA：データベースなしのLovableアプリ</h2>

<p class="mt-4">この例では栄養計算アプリを移行します。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">公開する（Publish）</h3>

<p class="mt-4"><strong>Publish App</strong>ウィンドウの最初の行には検出結果（「Lovable製のReactアプリ」）が表示されます。アドレス名もあらかじめ入力されているので、必要なら変更してください。下の行で利用可能かどうかがすぐ確認できます。確認したら<strong>Publish</strong>を押します。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="アドレス名が入力されたPublish Appウィンドウ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">ウィンドウに各ステップが表示され、約1分で完了します。途中でウィンドウを閉じても公開処理はそのまま続行されます。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="ステップごとの公開進捗" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">アプリがオンラインになりました</h3>

<p class="mt-4">ウィンドウにアドレスが表示されます。<strong>Open</strong>でアプリを開き、<strong>Copy</strong>でアドレスをコピーできます。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="オンラインになったアプリ" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="新しいアドレスで稼働する栄養計算アプリ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Lovableから移行され、新しいアドレスで稼働した栄養計算アプリ。</figcaption>
</figure>

<p class="mt-4">これで移行は完了です。変更、テスト、停止と再起動の方法は下の<strong>移行後の操作</strong>をご覧ください。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">パスB：データベース・サーバー関数・AI付きのLovableアプリ</h2>

<p class="mt-4">この例では開発者向けイベント一覧サイトを移行します。このアプリには4つのテーブル、4つのサーバー関数、ログイン機能があり、そのうち3つの関数でLovableのAIを使用しています。</p>

<p class="mt-4"><strong>必要なもの：</strong> 空の新しいプロジェクトを1つ作成したSupabaseアカウント（無料枠で十分です）。一度サインインするだけで、コピー作業もSQLの手動実行も不要です。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">移行されるものと、残るもの</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>アプリの要素</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>移行後の扱い</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">アプリのコード</td>
<td class="py-3 px-4 text-gray-800">Think4Everプロジェクト内に取り込まれます。以降はここで編集します。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">テーブル、ルール、サインイン機能</td>
<td class="py-3 px-4 text-gray-800">あなた自身のSupabaseプロジェクト内に以前と同じ構成で作成されます。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">サーバー関数</td>
<td class="py-3 px-4 text-gray-800">あなた自身のSupabaseプロジェクト上で動作します。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">LovableのAI</td>
<td class="py-3 px-4 text-gray-800">Lovable内部でのみ応答します。移行後はあなた自身のAnthropicキーを用いて同じリクエストへClaudeが応答します。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lovableのデータベース内の行とユーザーアカウント</td>
<td class="py-3 px-4 text-gray-800">Lovable側に残ります。新しいデータベースは空から開始し、移行後のアプリ上でユーザーに再登録してもらいます。</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Supabaseプロジェクトを接続する</h3>

<p class="mt-4"><strong>Publish App</strong>ウィンドウの最初の行には「Lovable製・Supabase連携のReactアプリ」という検出結果が表示され、アプリのサーバー関数一覧と各関数が読み込むキーもリストアップされます。</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>アドレスを決める。</strong> あらかじめ名前が入っているので、必要なら変更します。下の行で空き状況がすぐに分かります。</li>
<li><strong>Connect Supabaseを押す。</strong> Supabaseの画面が開きます。求められたらサインインし、Organizationを選んで<strong>Authorize</strong>を押すとウィンドウが自動で閉じます。</li>
<li><strong>このアプリ用のSupabaseプロジェクトを選択する：</strong> 新しい空のプロジェクトを選びます。選んだOrganization配下のプロジェクト一覧が表示されます。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="アプリ用のSupabaseプロジェクトを選択" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">対象のプロジェクトがあるOrganizationを選んでください。Supabaseは一度に1つのOrganizationのみアクセス権を付与します。別のOrganizationを選んでしまった場合は<strong>Connect again</strong>を押して正しいほうを選び直してください。Supabaseとの接続設定は初回の一度きりで済み、次のアプリからはどのSupabaseプロジェクトを使うか選ぶだけになります。</p>

<p class="mt-4">ウィンドウにあなたのSupabaseプロジェクトが表示され、そのアドレスとキーが自動入力されます。テーブルとサーバー関数は公開実行時に自動でセットアップされます。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Supabaseプロジェクトが接続されサーバー関数が一覧表示された状態" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">関数のキーを入力する</h3>

<p class="mt-4">サーバー関数が他サービスのキーを参照していることがあります。Think4Everはあなたの関数が実際に読み込むキー名だけを特定するため、必要なものだけ入力を求められます。<strong>Enter the keys</strong>を押してください。</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="サーバー関数が使用するキー一覧" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>入力したキーはあなたのSupabaseプロジェクトへ直接渡され、Think4Everには保存されません。</strong></li>
<li><strong>Anthropicキー：</strong> 関数がLovableのAIを使っている場合に入力を求められます。LovableのAIはLovable内でのみ応答するため、あなたのキーを使うことで同じリクエストにClaudeが応答するようになり、関数自体の書き換えは不要です。</li>
<li><strong>その他のキー：</strong> Lovable時代にアプリがすでに使っていたキーです。この例ではWebページを読み込むサービスのキーが該当します。アプリで使用しているものを入力してください。キーが未入力の関数はキーを入力するまで動作しません。</li>
</ul>

<p class="mt-4">先に公開を完了させて後からキーを入力することも可能です。未入力のキーがどれかはウィンドウの一覧に保持されます。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">公開する（Publish）</h3>

<p class="mt-4"><strong>Publish</strong>を押します。Think4EverがあなたのSupabaseプロジェクトにテーブルを作成し、関数をデプロイしてアプリをビルドし、オンライン公開します。この例では1分未満で完了しました。途中で閉じても処理は続行されます。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="公開処理中：Supabaseプロジェクトのテーブルと関数を作成" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">アプリがオンラインになりました</h3>

<p class="mt-4">ウィンドウに公開アドレス、接続先Supabaseプロジェクト、そしてすべての関数が配置完了したことが表示されます。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="Supabaseプロジェクトと関数とともにオンラインになったアプリ" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>ユーザーがログインするアプリですか？Supabaseに新しいアドレスを設定してください。</strong> ウィンドウの<strong>Left for you to do</strong>に入力すべき内容が表示されます。Supabase側で<strong>Authentication → URL Configuration</strong>を開き、2つのアドレスを設定してください。これを設定しないと、サインイン後に古いアドレスへ飛ばされてしまいます。</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="新しいアドレスで稼働するイベントサイト" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Lovableから移行され、新しいアドレスで稼働したイベントサイト。</figcaption>
</figure>

<p class="mt-4">あなたのSupabaseプロジェクト側で、構築された内容を直接確認できます。アプリのテーブル一覧：</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="Supabase上に作成されたアプリのテーブル" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">そしてサーバー関数一覧：</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="Supabase上に配置されたアプリのサーバー関数" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">移行後の操作：アプリの変更・テスト・実行</h2>

<p class="mt-4">ここからはパスA・Bのどちらで持ち込んだ場合でも同じ方法で操作できます。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">アプリを変更する</h3>

<p class="mt-4"><strong>Dev Mode</strong>ボタンを押します。右側にアプリのファイル、左側に開発エージェントとのチャットが表示され、ページ上部に公開URLが表示されます。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="開発エージェントのチャットがあるDev Mode" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Lovableで行っていたのと同様に、自分の言葉で変更を依頼します。変更内容とオンライン反映の希望を1通のメッセージにまとめてください。パスAの栄養計算アプリの例：</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>ヘッダーのタイトルの下に「Free for everyone. No sign-up needed.」という短い1行を追加してください。その後、ライブアプリを更新してください。</p>
</blockquote>

<p class="mt-4">エージェントはまず実行計画を提示します。<strong>Confirm &amp; Applyを押すまで何も変更されません。</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="適用前に変更内容を表示する開発エージェント" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">その後コードを変更し、ライブアプリを更新します。この例では約2分で完了しました。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="変更がオンライン反映されたことを報告するエージェント" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="タイトル下に新しい1行が追加された計算アプリ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">変更が反映された公開アプリ。</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">変更にデータベース更新が必要な場合</h3>

<p class="mt-4">パスBのアプリでもやり方は同じです。イベントサイトでの例：</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>イベントに任意の「Organizer（主催者）」テキストを追加してください：イベントと一緒に保存し、設定されている場合はイベントカード上に表示してください。その後、ライブアプリを更新してください。</p>
</blockquote>

<p class="mt-4">この変更はデータベースに新しい列を必要とするため、計画の中にそのためのファイルが含まれます。<strong>Confirm &amp; Apply</strong>を押すまでは一切変更されません。</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="データベース変更を含む実行計画" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">承認するとコードを更新し、ライブアプリも更新されます。この例では1分強で完了しました。</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="変更が完了し公開された状態" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">更新処理の中でThink4EverがあなたのSupabaseプロジェクトへその列を自動追加したため、eventsテーブルに列が1つ増えています。<strong>手作業でコマンドを実行する必要はありません。</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="列が1つ増えたeventsテーブル" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">変更がサーバー関数に触れる場合、更新時にその関数だけが再デプロイされ、他の関数はそのまま維持されます。なおデータの削除を伴う変更は必ず事前に提示され、あなたが承認した場合にのみ実行されます。</p>

<p class="mt-4">公開反映を求めずに変更だけ依頼した場合は、エージェントはコードの編集のみ行います。後から<strong>Update the app</strong>を押してオンライン反映できます。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">アプリをテストする</h3>

<p class="mt-4">同じチャットで確認したい項目を添えて指示します：</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>ライブアプリをテストしてください：タイトルの下に "Free for everyone. No sign-up needed." が表示されていることを確認し、年齢 35、身長 70、体重 180 を入力して計算結果が表示されることを確認してください。</p>
</blockquote>

<p class="mt-4">テスターエージェントが公開されたアプリを独自のブラウザで開き、人の操作と同じようにクリックして動作する箇所としない箇所を報告します。見つかった問題はそのまま開発エージェントに渡せるイシューとして保存されます。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="テスターエージェントからのレポート" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">テスターはオンライン上のアプリを検証するため、テストを依頼する前に必ず変更を公開反映してください。データベースを持つアプリの場合、テスターはデータベースの読み取りを行えますが変更は行いません。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">起動・停止・更新</h3>

<p class="mt-4">すべての操作は1つのウィンドウ<strong>Publish App</strong>にまとまっています。Dev Modeでは<strong>Run</strong>メニュー内に、Design Modeでは<strong>MCP &amp; Tools</strong>配下にあります。</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>やりたいこと</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>操作</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">アプリを起動（オンライン公開）する</td>
<td class="py-3 px-4 text-gray-800"><strong>Publish</strong>を押す</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">コードの変更をオンラインに反映する</td>
<td class="py-3 px-4 text-gray-800"><strong>Update the app</strong>を押すか、エージェントに「update the live app」と依頼する</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">アプリを停止する</td>
<td class="py-3 px-4 text-gray-800"><strong>Take offline</strong>を押す</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">停止後に再起動する</td>
<td class="py-3 px-4 text-gray-800"><strong>Publish</strong>を押す（アドレスはそのままで、パスBではSupabaseも接続されたままなので再入力は不要です）</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">ファイルの以前の状態に戻す</td>
<td class="py-3 px-4 text-gray-800"><strong>Versions</strong>を押して希望の状態を選ぶ</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">更新が完了しなかった理由を確認する</td>
<td class="py-3 px-4 text-gray-800">ウィンドウに理由が表示されます。<strong>Show the build log</strong>を押すと全ログを確認できます</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">独自ドメインを使う</td>
<td class="py-3 px-4 text-gray-800"><strong>Your own domain</strong>欄に入力して<strong>Connect</strong>を押す</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">他サービスのキーを変更する</td>
<td class="py-3 px-4 text-gray-800">サーバー関数のキーは<strong>Enter the keys</strong>、それ以外のキーは<strong>Settings</strong>から変更して<strong>Save and update the app</strong>を押す</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong>は確認後に実行され、約30秒以内に公開URLへの応答が停止します。プロジェクトとコードには手が加えられず、パスBにおけるSupabase側のテーブル・関数・データもそのまま保持されます。</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Take offline確認ダイアログ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">再起動するには<strong>Publish</strong>を押すだけです。公開アドレスとSupabaseプロジェクトの両方が記憶されています。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="同じアドレスでの再公開" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">アプリの構造を理解する</h3>

<p class="mt-4">Think4Everは持ち込んだコードを読み取り、そのアプリから<strong>生きたブループリント</strong>（画面、ビジネスフロー、データ、ロール、ルール）を生成できます。プロジェクトを開いて<strong>Analyze my codebase</strong>を押してください。詳しい手順は<a href="/ja/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">手順ガイド：既存コードを生きたブループリントへ変換する</a>をご覧ください。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Production Hardeningレポートを生成する</h2>

<p class="mt-4">これでLovableのアプリがThink4Ever上で稼働し、1つのウィンドウから変更とテストができるようになりました。実際のユーザーを招き入れる前の最後のステップは、コードが本番環境対応になっているかどうかを確認することです。そのためにProduction Hardeningレポートがあります。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Production Hardeningとは</h3>

<p class="mt-4">セキュリティ、構成と環境、信頼性とエラーハンドリング、データとデータベース、可観測性、パフォーマンスとスケーラビリティ、ビルド・デプロイ・運用、テストと品質、プライバシーとコンプライアンスの9つの柱にわたる本番環境対応チェックリストに対してコードを監査します。Lovableのようなバイブコーディングプラットフォーム、コーディングエージェント、従来の開発チームのいずれによるコードにも対応しており、次の3つが返されます：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>本番環境対応スコア（Production Readiness Score）とグレード</li>
<li>コード内で見つかった根拠箇所付きのチェックごとの判定結果</li>
<li>Think4Everの開発エージェントまたはご自身のコーディングエージェントへ引き渡せる修正依頼</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Production Hardeningレポート：対応度スコア、検出技術、セキュリティ柱の最初のチェック項目" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">レポート、柱、チェック項目の詳細は<a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Production Hardeningドキュメント</a>をご覧ください。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">レビューを開始する</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Everのオンボーディング画面で<strong>Production Hardening</strong>を選択します。</li>
<li>先ほど持ち込んだものと同じコードをインポートします。公開GitHub URL（ブランチ指定可）を貼り付けるか、ZIPをアップロードします。ステップ1でLovableが作成したリポジトリを指定してください。プライベートリポジトリの場合はGitHubからZIPをダウンロード（<strong>Code → Download ZIP</strong>）してアップロードします（プライベートリポジトリはZIP形式でのインポートが必要です）。</li>
<li>Think4Everは技術スタック（例：Reactアプリ、パスBではSupabaseも含む）を検出し、コードを解析してビジネスフロー、ロールと権限、データオブジェクトをマッピングします。このマップが完成するとレビューが始まります。</li>
<li>柱ごとに1体ずつのレビュアーエージェントが担当チェックを実行し、柱単位で進捗を確認できます。ウィンドウを閉じてもレビューは裏で継続されます。</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">レビュアーが参照する対象</h3>

<p class="mt-4">各レビュアーにはコンセプトサマリー、技術プロファイル、ワークスペースのファイルツリー、および依存関係マニフェスト、Dockerfile、CI設定、README、エントリーポイントといった主要ファイルが渡されます。必要に応じて8ファイル×最大3ラウンドまで追加ファイルを取得できます。<code>.env</code>ファイル内の値は変数名のみに置換され、400 KBを超えるファイルは読み取られず、リポジトリ全体がモデルに送られることはありません。</p>

<p class="mt-4">レビューはThink4Everワークスペース内のコードのコピーだけを対象としており、あなたのPCや元のリポジトリへ接続することはありません。実行サマリーと、根拠・推奨対策を含むすべての判定結果はプロジェクトに保存されます。</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>キー情報はレビュー対象に含まれません。</strong> サーバー関数用に入力したキーはあなたのSupabaseプロジェクトへ直接送られThink4Everには保存されず、<code>.env</code>ファイル内の値もモデル送信前に変数名だけに変換されます。</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">レポートを読む</h3>

<p class="mt-4">各チェックは次の4つのステータスのいずれかになります：</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>ステータス</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>意味</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">チェックを満たしている根拠をレビュアーが確認しました。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">部分的に満たしています。対処の緊急度を示す重要度が付きます。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">要件を満たしていません。重要度（既定値、または個別検出内容に応じてレビュアーが調整した値）が付きます。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">検出された技術スタックには当てはまらないため、レビュアー実行前にスキップされました。判定なしで終了したチェックもエラーとして記録されここに含まれます。</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">各結果には根拠となる説明と該当ファイル・行範囲が引用されているため、自分でコードを開いて問題点を確認できます。チェックリスト上部のフィルタでFailed、Warning、Passed、Not applicableを絞り込めます。まずは<strong>Failed</strong>から確認しましょう。</p>

<p class="mt-4">レポートヘッダーにはスコアとグレード、ステータス別件数、最優先課題の平易なサマリー、実行開始時刻と所要時間、検出スタック、スキャン済みファイル数、使用モデルとモデル呼び出し回数が表示されます。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">スコアの計算方法</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>スコア = 100 × (Passed + 0.5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">結果は整数に丸められます。Not applicableおよび判定なしの項目は除外されるため、小規模アプリが未搭載機能で減点されることはありません。重要度はスコア自体には影響せず、修正の優先順位のみを決めます。たとえばPassed 25件、Warnings 6件、Failed 4件なら 100 × (25 + 3) ÷ 35 = 80 となります。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">指摘事項を修正する</h3>

<p class="mt-4">一括で修正することも、1件ずつ修正することもできます：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong>：すべてのFailed項目とCritical・High重要度のWarningを一度に最大12件まで引き渡します。</li>
<li><strong>Fix this check</strong>：各結果の横に配置されており、その1件だけを引き渡します。</li>
</ul>

<p class="mt-4">いずれの場合も、続けて修正を行うエージェントを選択します。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">選択肢1：Think4Everの開発エージェント</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>エージェントが根拠として挙げられたファイルを読み込みます。</li>
<li>何か変更する前に、新規作成・更新・削除する全ファイル、各変更内容、および対処するチェック項目を一覧にした計画を提示します。</li>
<li>進める場合は<strong>Confirm &amp; Apply</strong>、破棄する場合は<strong>Reject</strong>を押します。あなたが承認するまで変更は一切行われません。</li>
</ol>

<p class="mt-4">この方法ではプラットフォームのクレジットを使用します。エージェントはThink4Everワークスペース内のファイルへ直接書き込み、既存のテストやlintがあれば完了後に実行します。プルリクエスト作成やコミットは自動では行わないため、Version Controlウィンドウ（GitHub、GitLab、Bitbucket）からコミット・プッシュしてください。その後、<strong>Update the app</strong>を押す（またはエージェントに公開更新を依頼する）ことで修正をライブ環境へ反映できます。パスBのアプリでは計画内のデータベース変更も更新時に適用され、データ削除を伴う操作は事前に確認が表示されます。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">選択肢2：ご自身のコーディングエージェント（MCP）</h3>

<p class="mt-4">修正依頼をClaude Code、Cursor、またはCodexへコピーします。指摘事項、根拠箇所、推奨対策、そしてツールが詳細結果と採点ルールを取得できるthinkMCP呼び出しが含まれています。ツール自身のサブスクリプションでローカルコードを編集するため、Think4Everのクレジットは消費されません。</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>重要：</strong> レビューは常にThink4Everワークスペース内にあるコードのコピーを監査します。ローカルで修正した場合は、再レビューを実行する前にコードを再インポートするかfiles API経由で書き戻してください。さもないと次回も古いコードに対して採点が行われます。</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">検証し、堅牢性を維持する</h3>

<p class="mt-4">独立した別の検証ステップはなく、再度のレビュー実行そのものが検証となります。修正のたび、そしてすべてのリリース前に<strong>Run again</strong>を押してください。これにより再び混入したシークレットや外された認可チェックといったデグレードを検出できます。過去の実行結果も履歴に残るためスコアの推移を比較でき、<strong>PDF</strong>ボタンからレポートをエクスポートしてチームや顧客へ共有できます。</p>

<p class="mt-4">Production Hardeningはコードを読み取りますが、アプリのビルド・実行・テストは行いません。次の2つを組み合わせて補完してください：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>テスターエージェント（「アプリをテストする」を参照）：修正の公開後にライブアプリを実際に操作して確認します。</li>
<li>ペネトレーションテスト（メジャーリリース前）：静的レビューでは行えない、稼働中のアプリへの攻撃検証を実施します。</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">パス別のチェック傾向</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>パス</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>レポートで注目されやすい点</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>パスA</strong>：データベースなし</td>
<td class="py-3 px-4 text-gray-800">行レベルセキュリティなどデータベースやサーバーが必要な項目はNot applicableとなりスコア計算から除外されます。構成、ビルドとデプロイ、パフォーマンス、フロントエンドセキュリティが中心になります。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>パスB</strong>：Supabase、関数、AI</td>
<td class="py-3 px-4 text-gray-800">チェックリスト全体が評価対象になります。アプリがブラウザからSupabaseと通信するため、行レベルセキュリティなどクライアント公開DBに関するチェックが適用されます。まずはSecurityとData &amp; Databaseの指摘を確認し、サインインによって各テーブルとサーバー関数がどう保護されているかを重点的に見てください。</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>ヒント：</strong> サインイン関連の指摘を修正した後は、<strong>Left for you to do</strong>にある手動手順（Supabaseの<strong>Authentication → URL Configuration</strong>に2つのアドレスを設定する作業）も完了しているかご確認ください。レビューはSupabaseの設定ではなくコードのみを読み取ります。</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">補足情報</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>プラットフォーム独自のセキュリティスキャンを置き換えるものではありません。併用してください。Production Hardeningは残りの8本の柱を加え、あらゆる出所のコードに適用できます。</li>
<li>レポートはSOC 2認証ではありません。何をチェックし何が見つかったかの証跡であり、SOC 2は独立監査人による保証証明です。チェックSEC-03、SEC-09、PRIV-01、PRIV-02はSOC 2やGDPRの審査対象となる統制をカバーしています。</li>
<li>自動化が可能です。<code>agents:submit</code>スコープを持つアクセストークンを使って<code>POST /v1/projects/{id}/hardening/run</code>で実行を開始できます（結果閲覧には<code>projects:read</code>が必要）。トークンは特定のプロジェクトに限定可能で、<code>include_instructions</code>付きの<code>get_hardening_checklist</code>によりAPIやMCP経由でチェックリストと採点ルールを取得できます。</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ヒントとFAQ</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>私のアプリはどちらのパスですか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>事前に決めておく必要はありません。インポート後のPublish Appウィンドウに検出結果が表示されます。Supabaseに関する記載やサーバー関数の一覧が出た場合はパスB、そうでなければパスAに従ってください。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Lovableアプリ内のデータも一緒に移行されますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>いいえ。テーブル、ルール、サインイン機能はあなた自身のSupabaseプロジェクト内に再作成されますが、Lovableのデータベースにある既存の行データやユーザーアカウントはLovable側に留まります。新しいデータベースは空から始まるため、移行後のアプリ上でユーザーに改めて登録してもらいます。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>なぜAnthropicキーが必要なのですか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>アプリの関数がLovableのAIを使っている場合のみ必要です。そのAIはLovableの内部でのみ応答するため、ご自身のAnthropicキーを使うことで同じリクエストにClaudeが応答し、関数を書き換えることなく動作させられます。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Everは私のキーを保存しますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>いいえ。関数用に入力されたキーはあなたのSupabaseプロジェクトへ直接渡され、Think4Everが保持することはありません。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>「ライブアプリを更新して」とあわせて伝えましょう。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>変更依頼と公開反映の依頼を1通のメッセージにまとめると、エージェントが両方まとめて完了してくれます。またテストを依頼する前には必ず公開反映してください（テスターエージェントは常にオンライン稼働中のアプリに対して動作するため）。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>プライベートリポジトリをインポートできますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>はい。<strong>Connect a repository</strong>を選択するか、リポジトリをZIPとしてダウンロードして<strong>Upload a ZIP</strong>を選択してください。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>アプリにはどのようなアドレスが付きますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>thinkapp.ai配下でお好きな名称のHTTPSアドレス（例：<a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>）が発行されます。<strong>Your own domain</strong>から独自ドメインを接続することもできます。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4EverはLovableと提携していますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>いいえ。Lovableで開発された方がアプリをThink4Everへ移行し、そのまま開発を継続できるように支援するため本ガイドを作成しました。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>費用はどのくらいかかりますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>プラットフォーム利用料はかかりません。Think Freeは\$0で500クレジット・1プロジェクトを含み、ご自身のAIキーを持ち込めます。複数のアプリを移行する場合はThink Newクレジットパック（500クレジット\$25から、プロジェクト数無制限、使った分だけ支払う従量制）をご利用いただけます。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Claude CodeやCursorを使って開発を続けられますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>はい。Think MCP Server経由でプロジェクトに接続できます。外部ツールはあなた自身のサブスクリプションで動作するため、Think4Everのクレジットは消費されません。</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>アプリを移行する準備はできましたか？</strong> <a href="/ja/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>から無料で始め、<strong>Analyze existing code</strong>を選んでLovableプロジェクトを取り込みましょう。</p>
</section>
