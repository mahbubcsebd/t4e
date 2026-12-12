---
unlisted: true
title: '手順ガイド：EmergentのアプリをThink4Everへ移行しハードニングレポートを生成'
seoTitle: "EmergentのアプリをThink4Everへ移行：Production Hardening"
date: '2026-12-09'
description: "Emergentで構築したアプリをThink4Everへ取り込み、ご自身のMongoDBデータベースを接続してHTTPSで公開したうえで、実ユーザーを迎え入れる前に本番環境対応のProduction Hardeningレビューを実行する手順を詳しく解説します。"
author: 'Sunil'
category: 'マイグレーション'
readTime: '約11分'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">概要</h2>

<p class="mt-4">Emergentで構築したアプリをThink4Everへ移行できるようになりました。独自のサーバーとMongoDBデータベースを持つWebアプリをそのまま持ち込めます。<strong>コードを取り込み、ご自身のデータベース接続アドレスを入力してPublishを押すだけ</strong>で、約1分後には専用のアドレスでページとサーバーの両方が一体でオンライン稼働し、以降はThink4Ever上で変更を加えられます。</p>

<p class="mt-4">本ガイドでは、チーム向けのタスクボードアプリを例に進めます。</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>必要なもの：</strong> GitHubリポジトリにあるアプリのコード（Emergentが保存します）と、あなた自身のMongoDBデータベース（MongoDB Atlasの無料枠で十分です）。</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Everが自動で行うこと</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Web部分とサーバー部分を備えたEmergent製のアプリであることを自動認識します。</li>
<li>サーバー部分が実際に使用しているパッケージを特定し、必要なものだけをインストールします。</li>
<li>Emergentで動作していたのと同じように、ページと同一アドレスでサーバー部分を稼働させます。</li>
<li>データベース名を決定し、サインイン署名に用いるシークレットを作成します。</li>
<li>ビルドを始める前にデータベースの接続アドレスを検証します。</li>
<li>アプリをビルドしてHTTPS付きのアドレスを発行し、オンライン公開します。</li>
<li>公開したアプリに対してサーバー部分の起動およびデータベース応答を確認し、結果を通知します。</li>
</ul>

<p class="mt-4">始める前に<a href="/ja/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>でThink4Everアカウントを作成してください。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">移行されるものと、残るもの</h2>

<p class="mt-4">アプリの一部はコードと一緒に移行されます。残りの要素はEmergent側に留まるため、ご自身の環境やサービスで置き換えます。</p>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">アプリのコード（Web部分とサーバー部分）</td>
<td class="py-3 px-4 text-gray-800">Think4Everプロジェクト内に取り込まれます。以降はここで編集します。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">データベース</td>
<td class="py-3 px-4 text-gray-800">あなた自身のMongoDBデータベース。必要なコレクション等はアプリ側が自動で構築します。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergent内にあるレコードとアップロードファイル</td>
<td class="py-3 px-4 text-gray-800">Emergent側に留まります（Emergentはデータベースへの外部アクセスを許可していないため）。新しいデータベースは空の状態で開始します。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">EmergentのAIキー</td>
<td class="py-3 px-4 text-gray-800">Emergent内部でのみ動作します。アプリが利用するAIサービスについてあなた自身のキーを入力してください（ウィンドウに使用サービス名が表示されます）。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergent独自ページを通じたサインイン</td>
<td class="py-3 px-4 text-gray-800">そのページはEmergent側のものであるため移行されません。Think4Ever内のエージェントに独自のサインイン機能を追加するよう依頼してください。</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ1：Emergentからコードを取り出す</h2>

<p class="mt-4">EmergentはGitHub経由でプロジェクト全体のコードを引き渡します。この作業は一度だけ行います。</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Emergentで対象プロジェクトを開きます。メッセージ入力欄の左下にある<strong>+</strong>ボタンを押し、<strong>Save to GitHub</strong>を選択します。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="Save to GitHubが表示されるEmergentの+メニュー" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>EmergentによるGitHubアカウントの利用を許可し、リポジトリを選択または新規作成して<strong>Save</strong>を押します。</li>
</ol>

<p class="mt-4">これでリポジトリがあなたのGitHubアカウントに保存されました。ステップ3でそのURLを使用します。ファイルとして扱いたい場合は、GitHub上でリポジトリを開いて<strong>Code</strong> &rarr; <strong>Download ZIP</strong>を選択してください。</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong>はEmergentの有料プラン向け機能です。無料プランではファイル一覧の閲覧はできてもコードを取り出すことはできません。</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ2：データベースを用意する</h2>

<p class="mt-4">Emergentの内部ではデータベースもEmergentが管理していましたが、ここではあなた自身のMongoDBデータベースを使います。すでにお持ちの場合は接続文字列を控えてステップ3へ進んでください。まだお持ちでなくても、無料枠を数分で用意できます：</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a>でアカウントとクラスタを作成し、<strong>Free</strong>を選択します。MongoDB Atlasがデータベースユーザーを作成してパスワードを一度だけ表示するので、控えておきます。</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Network Access</strong>を開き、<strong>Add IP Address</strong>を押して<code>0.0.0.0/0</code>を入力し、<strong>Confirm</strong>を押します。あなたのアプリは固定IPを持たないホスティング環境で動作するため、データベース側であらゆる送信元からの接続を許可する必要があります（ユーザー名とパスワードによって保護されます）。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="MongoDB AtlasのAdd IP Access List Entryで0.0.0.0/0を設定" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>クラスタを開いて<strong>Connect</strong>を押し、<strong>Drivers</strong>を選んで接続文字列をコピーします。中の<code>&lt;db_password&gt;</code>を先ほど控えたデータベースユーザーのパスワードに置き換えます。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Drivers接続文字列を使ったクラスタへの接続" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ3：コードをThink4Everに取り込む</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Everで<strong>Create New Project</strong>を押します。最初の画面で<strong>Analyze existing code</strong>を選択します。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Analyze existing codeを選択" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>コードの取得元を選びます：公開リポジトリなら<strong>Public GitHub URL</strong>、プライベートリポジトリなら<strong>Connect a repository</strong>、または<strong>Upload a ZIP</strong>を選択します。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="コードの取得元を選択" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>リポジトリのURLを貼り付けるかZIPファイルを選び、<strong>Import</strong>を押します。インポートは数秒で完了します。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="ZIPファイルとしてプロジェクトをアップロード" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ4：公開する（Publish）</h2>

<p class="mt-4">コードの取り込みが終わると、<strong>Publish App</strong>ウィンドウが自動で開きます。最初の行には検出結果（「Emergent製・MongoDB使用のPythonサーバー付きReactアプリ」）が表示され、その下に何が移行対象外か案内されたうえで入力が1つ求められます。</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="接続文字列入力前のPublish Appウィンドウ" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>アドレスを決めます。あらかじめ名前が入っているため、必要に応じて変更してください。下の行でそのアドレスが利用可能かどうかがすぐに分かります。</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>ステップ2で用意した接続文字列を<strong>MongoDB connection string</strong>に貼り付けます。この文字列はアプリ実行環境へ直接送られ、Think4Everには保存されません。</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Publish</strong>を押します。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="接続文字列を入力済みのPublish Appウィンドウ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">接続文字列はビルド前に確認されます。パスワードのプレースホルダが残っていたり、Emergent内部専用のアドレスだったりするとその場ですぐに通知され、公開は行われません。</p>

<p class="mt-4">ウィンドウには各ステップの進捗が表示され、約1分で完了します。途中でウィンドウを閉じても公開処理は継続します。</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="公開の進捗状況：準備、読み込み、送信、ビルド、オンライン" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ5：アプリがオンラインになりました</h2>

<p class="mt-4">ウィンドウに公開アドレスが表示されます。その下にはThink4Everが公開アプリに対して確認した結果（「サーバー部分が応答し、データベースも応答していること」）が表示されます。</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="アプリがオンラインになりサーバーとデータベースが応答している様子" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">データベースが応答しない場合は、同じ場所に理由と修正内容が表示されます。多くの場合、原因はステップ2の<strong>Network Access</strong>ルール、または接続文字列内のパスワードです。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="新しいアドレスで稼働するタスクボード" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">新しいアドレスでオンラインになったアプリ。</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ6：アプリを変更する</h2>

<p class="mt-4"><strong>Dev Mode</strong>ボタンを押します。右側にアプリのファイル、左側に開発エージェントとのチャットが表示され、ページ上部に公開URLが表示されます。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="開発エージェントのチャットとアプリファイルがあるDev Mode" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Emergentで行っていたのと同様に、自然な言葉で変更を依頼します。変更内容とライブ反映の依頼を1通のメッセージにまとめます：</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>タスクに優先度（Low、Normal、High）を追加してください。タスク追加時に選択でき（デフォルトはNormal）、タスクと一緒に保存して一覧上で担当者の横に表示してください。その後、ライブアプリを更新してください。</p>
</blockquote>

<p class="mt-4">エージェントはまず実行計画を提示します。<strong>Confirm &amp; Applyを押すまで何も変更されません。</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="Confirm and Applyを含むエージェントの計画" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">続いてコードを変更し、ライブアプリを更新します。この変更ではサーバー部分（優先度をタスクと一緒に保存）とWeb部分（入力の受け付けと画面表示）の両方が修正されました。この例では約2分で完了しています。</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="サーバー部分とWeb部分への変更を報告するエージェント" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="新しい優先度フィールドが追加されたタスクボード" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">変更が反映された公開アプリ。</figcaption>
</figure>

<p class="mt-4">ライブ反映を添えずに変更のみ依頼した場合は、エージェントはコードの編集だけを行います。後から<strong>Update the app</strong>を押してオンライン反映できます。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ7：アプリをテストする</h2>

<p class="mt-4">同じチャットでテストを依頼します：</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>ライブアプリをテストしてください：タイトル "Call the supplier"、担当者 "Anna"、任意の期限、優先度 High でタスクを追加し、優先度付きで一覧に表示されることを確認してから完了（Done）にして Done のカウントが増えることを確認してください。</p>
</blockquote>

<p class="mt-4">テスターエージェントが公開されたアプリを独自のブラウザで開き、人間と同じようにクリック操作して動作の成否を報告します。見つかった問題は開発エージェントに渡せるイシューとして保存されます。</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="ライブアプリを操作して結果を報告するテスターエージェント" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">テスターはオンライン上のアプリを検証するため、テストを依頼する前に必ず変更を公開反映してください。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ8：起動・停止・更新</h2>

<p class="mt-4">すべての操作は1つのウィンドウ<strong>Publish App</strong>に集約されています。Dev Modeでは<strong>Run</strong>メニューに、Design Modeでは<strong>MCP &amp; Tools</strong>配下にあります。</p>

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
<td class="py-3 px-4 text-gray-800">接続文字列を再度貼り付けて<strong>Publish</strong>を押す（アドレスとデータベース名は記憶されているためデータはそのまま残ります）</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">ファイル以前の状態に戻す</td>
<td class="py-3 px-4 text-gray-800"><strong>Versions</strong>を押して復元したい状態を選ぶ</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">更新が完了しなかった理由を確認する</td>
<td class="py-3 px-4 text-gray-800">ウィンドウに理由が表示されます。<strong>Show the build log</strong>を押すと全ログが開きます</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">独自ドメインを使う</td>
<td class="py-3 px-4 text-gray-800"><strong>Your own domain</strong>欄に入力して<strong>Connect</strong>を押す</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">データベースや他サービスのキーを変更する</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>を開き、<strong>Save and update the app</strong>を押す</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong>は確認後に実行され、約30秒以内に公開URLが応答を停止します。プロジェクト、コード、データベース内のレコードは一切変更されません。</p>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="Take the app offline?の確認画面" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">アプリを再開するときは接続文字列を貼り付けて<strong>Publish</strong>を押します。Think4Everは接続文字列を保持しないため再入力を求めますが、アドレス自体は記憶されています。</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Take offline後のPublish App画面" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ9：Think4Everで動作が異なる点</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>アプリのサーバー部分はリクエストに応答している間のみ動作します。独自のタイマーで動いていた定期ジョブや常時開いていたライブ接続はここでは実行されません（アプリにそれらが検出された場合、公開前にウィンドウに通知されます）。</li>
<li>アプリがサーバー上のディスクへ保存するファイルはここでは一時ファイル扱いになります。永続化が必要なアップロードファイルにはストレージサービスが必要であり、エージェントに追加させることができます。</li>
<li>サーバー部分が起動時に読み込むキーはウィンドウ上に専用入力欄として表示されます。公開前に入力してください。未入力のままではサーバー部分が起動しない場合があり、その場合は必要なキー名がウィンドウに表示されます。</li>
</ul>

<p class="mt-4">機械学習ライブラリやブラウザ本体など非常に重いライブラリを含むサーバー部分は、サイズ制限により動作できない場合があります。その場合もサイズ付きでウィンドウに通知されます。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ10：アプリを本番環境対応にハードニングする</h2>

<p class="mt-4">アプリをオンライン公開し、動作テストも完了しました。実際のユーザーへURLを案内する前に、そのコードが本番運用に耐えられる状態かを確かめましょう。Emergentで素早く動くアプリを作った後は、安全かつ安定して運用するために何が必要かをProduction Hardeningで確認できます。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Production Hardeningとは</h3>

<p class="mt-4">セキュリティ、構成と環境、信頼性とエラーハンドリング、データとデータベース、可観測性、パフォーマンスとスケーラビリティ、ビルド・デプロイ・運用、テストと品質、プライバシーとコンプライアンスの9つの柱にわたる本番環境対応チェックリストに対してコードを監査し、次の3つを返します：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>本番環境対応スコア（Production Readiness Score）とグレード</li>
<li>コード内の根拠箇所を添えた各チェックの判定結果</li>
<li>Think4Everの開発エージェントまたはご自身のコーディングエージェントへ渡せる修正依頼</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Production Hardeningレポート：対応度スコア、検出技術、セキュリティ柱の最初のチェック項目" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">レポート、9つの柱、チェック項目の詳細は<a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Production Hardeningドキュメント</a>をご覧ください。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 レビューを開始する</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Everのオンボーディング画面で<strong>Production Hardening</strong>を選択します。</li>
<li>先ほど移行したのと同じコードを取り込みます。公開GitHub URL（ブランチ指定可）を貼り付けるか、ZIPをアップロードします。Emergentが作成したリポジトリがプライベートの場合は、GitHubからZIPをダウンロード（<strong>Code → Download ZIP</strong>）してアップロードしてください（プライベートリポジトリはZIP形式でのインポートが必要です）。</li>
<li>Think4Everは技術スタック（このアプリではPythonサーバー・MongoDB付きのReact Webアプリ）を検出し、コードを解析してビジネスフロー、ロールと権限、データオブジェクトをマッピングします。このマップが完成するとレビューが開始されます。</li>
<li>柱ごとに1体ずつのレビュアーエージェントが担当チェックを進め、柱ごとの進捗をリアルタイムで確認できます。ウィンドウを閉じてもレビューは継続されます。</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">レビュアーが参照する情報</h3>

<p class="mt-4">各レビュアーにはコンセプトサマリー、技術プロファイル、ワークスペースのファイルツリー、および依存関係マニフェスト、Dockerfile、CI設定、README、エントリーポイントといった主要ファイルが渡されます。必要に応じて8ファイル×最大3ラウンドまで追加ファイルを取得できます。<code>.env</code>ファイル内の値は変数名のみに置き換えられ、400 KBを超えるファイルは読み取られず、リポジトリ全体がモデルへ送信されることはありません。</p>

<p class="mt-4">レビューはThink4Everワークスペース内のコードのコピーだけを対象とし、あなたのPCや元のリポジトリには一切接続しません。実行サマリーと、根拠・推奨対策を含むすべての判定結果はプロジェクト内に保存されます。</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>シークレットはレビュー対象外です。</strong> 入力されたMongoDB接続文字列がThink4Everに保存されることはなく、<code>.env</code>ファイル内のあらゆるキーもモデルへ送信される前に変数名のみへ削減されます。</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 レポートを読む</h3>

<p class="mt-4">各チェックは次の4つのステータスのいずれかで完了します：</p>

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
<td class="py-3 px-4 text-gray-800">チェック条件を満たしている根拠をレビュアーが確認しました。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">部分的に満たしています。対処の緊急度を示す重要度が付きます。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">要件を満たしていません。重要度（項目の既定値、または個別の検出内容に応じてレビュアーが調整した値）が付きます。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">検出された技術スタックには当てはまらないため、レビュアー実行前にスキップされました。判定を出せずに終了したチェックもエラーとして記録されここに含まれます。</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">各結果には理由の説明と根拠となった正確なファイル名・行範囲が記載されているため、自分でコードを開いて問題箇所を確認できます。チェックリスト上部のフィルタでFailed、Warning、Passed、Not applicableを絞り込めます。まずは<strong>Failed</strong>から確認しましょう。</p>

<p class="mt-4">レポートヘッダーには、スコアとグレード、ステータス別件数、最優先課題の平易な要約、実行開始時刻と所要時間、検出スタック、スキャン済みファイル数、使用モデルとモデル呼び出し回数がまとめられます。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">スコアの算出方法</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>スコア = 100 × (Passed + 0.5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">結果は整数に四捨五入されます。Not applicableの項目および判定なしの項目は除外されるため、小規模なアプリが備えていない機能のために減点されることはありません。重要度はスコアに影響せず、修正順序の決定にのみ使われます。たとえばPassed 25件、Warnings 6件、Failed 4件の場合、100 × (25 + 3) ÷ 35 = 80 となります。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 指摘事項を修正する</h3>

<p class="mt-4">まとめて修正することも、1件ずつ修正することもできます：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong>：すべてのFailed項目に加え、CriticalおよびHigh重要度のWarningを一度に最大12件まで引き渡します。</li>
<li><strong>Fix this check</strong>：各結果の横にあり、その1件だけを引き渡します。</li>
</ul>

<p class="mt-4">いずれの場合も、次に誰が修正するかを指定します。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">選択肢1：Think4Everの開発エージェント</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>エージェントが根拠として引用されたファイルを読み込みます。</li>
<li>変更を加える前に、新規作成・更新・削除する全ファイル、各変更内容、および対処するチェック項目をまとめた計画を提示します。</li>
<li>実行する場合は<strong>Confirm &amp; Apply</strong>、破棄する場合は<strong>Reject</strong>を押します。あなたが承認するまで一切変更されません。</li>
</ol>

<p class="mt-4">この方法ではプラットフォームのクレジットを使用します。エージェントはThink4Everワークスペース内のファイルを直接更新し、既存のテストやlintがあれば完了後に実行します。プルリクエスト作成やコミットは自動では行わないため、Version Controlウィンドウ（GitHub、GitLab、Bitbucket）からコミット・プッシュしてください。その後、<strong>Publish App</strong>ウィンドウで<strong>Update the app</strong>を押す（またはエージェントに公開更新を依頼する）ことで修正をライブ環境に反映できます。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">選択肢2：ご自身のコーディングエージェント（MCP）</h3>

<p class="mt-4">修正依頼をClaude Code、Cursor、またはCodexにコピーします。そこには指摘内容、根拠箇所、推奨対策に加え、ツールが完全な結果と採点ルールを取得できるthinkMCP呼び出しが含まれています。ツール自身のサブスクリプションでローカルコードを編集するため、Think4Everのクレジットは消費されません。</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>重要：</strong> レビューは常にThink4Everワークスペース内にあるコードのコピーを監査します。ローカルで修正した場合は、再レビューを実行する前にコードを再インポートするかfiles API経由で書き戻してください。さもないと次回も古いコードが採点されてしまいます。</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 検証し、堅牢な状態を維持する</h3>

<p class="mt-4">別途特別な検証手順はありません。再度のレビュー実行そのものが検証になります。修正サイクルごと、およびリリースのたびに<strong>Run again</strong>を押してください。これにより、コードに再び混入したシークレットや誤って外された認可チェックなどのデグレードを防げます。過去の実行履歴は保持されるためスコアの推移を比較でき、<strong>PDF</strong>ボタンでレポートを書き出してチームや顧客に共有できます。</p>

<p class="mt-4">Production Hardeningはコードを読み取りますが、アプリのビルド・実行・動的テストは行いません。次の2つが補完手段となります：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>テスターエージェント（「アプリをテストする」を参照）：修正の公開後にライブアプリを実際に操作して確認します。</li>
<li>ペネトレーションテスト（メジャーリリース前）：静的レビューでは行えない、稼働中のアプリに対する攻撃検証を実施します。</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Emergentアプリで特に注意して見るべきポイント</h3>

<p class="mt-4">今回の移行形態では、レポートを読む際に以下の点へ特にご注目ください：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>データベース。</strong> MongoDBのネットワークルールが<code>0.0.0.0/0</code>に開かれているため、保護の要はデータベースのユーザー名とパスワードです。接続文字列や認証情報の扱いに関する指摘事項は最優先で対処してください。</li>
<li><strong>サインイン。</strong> Emergentのサインイン画面は移行されていません。開発エージェントに独自のサインイン機能を追加させた場合、各ルートやデータが適切に保護されているかをSecurityの指摘で確認してください。</li>
<li><strong>アップロードとバックグラウンド処理。</strong> サーバーのディスクに保存されたファイルは一時的であり、タイマー駆動ジョブは動作しません（ステップ9）。これらの領域でReliabilityやDataの指摘が出た場合は、通常外部ストレージサービスの導入や処理の移行が必要になります。</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">補足情報</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>元プラットフォーム独自のセキュリティスキャンを置き換えるものではありません。両方を併用してください。Production Hardeningは残る8本の柱を追加し、あらゆる出所のコードに適用できます。</li>
<li>このレポートはSOC 2認証そのものではありません。何をチェックし何が見つかったかの証跡であり、SOC 2は独立監査人による保証証明です。チェック項目SEC-03、SEC-09、PRIV-01、PRIV-02はSOC 2およびGDPR審査で確認される統制項目をカバーしています。</li>
<li>自動化も可能です。<code>agents:submit</code>スコープを持つアクセストークンを用いて<code>POST /v1/projects/{id}/hardening/run</code>で実行を開始できます（結果の閲覧には<code>projects:read</code>が必要）。トークンは特定プロジェクト限定にでき、<code>include_instructions</code>付きの<code>get_hardening_checklist</code>でAPIやMCP経由からチェックリストと採点ルールを取得できます。</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ヒントとFAQ</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>無料プランのままEmergentアプリを移行できますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergentの<strong>Save to GitHub</strong>は有料プランの機能です。無料プランではファイル表示のみ可能で外部へ取り出せないため、GitHub経由での移行はできません。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>既存のレコードやアップロードファイルも一緒に移行されますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>いいえ。Emergentは外部からデータベースへ接続できない仕組みのため、レコードとアップロードファイルはEmergent側に残ります。新しいMongoDBデータベースは空から始まり、アプリが必要に応じてコレクション等を自動構築します。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>なぜデータベースで0.0.0.0/0からの接続を許可するのですか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>アプリが固定IPアドレスを持たないホスト環境で動作するため、あらゆる送信元からの接続を受け付ける必要があります。アクセス保護はデータベースのユーザー名とパスワードによって行われます。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Everは私の接続文字列を保存しますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>いいえ。アプリが動作する実行環境へ直接渡されます。停止後にアプリを再起動する際に再入力を求められるのはそのためです。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Emergent製のサインイン機能はどうなりますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergentのサインイン画面はEmergent側のものであり移行されません。Think4Ever内の開発エージェントに、ご自身の認証・サインイン機能を追加するよう依頼してください。</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>アプリを移行する準備はできましたか？</strong> <a href="/ja/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>から無料で始め、<strong>Analyze existing code</strong>を選んでEmergentプロジェクトを取り込みましょう。</p>
</section>
