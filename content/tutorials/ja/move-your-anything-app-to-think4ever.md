---
title: '手順ガイド：AnythingのアプリをThink4Everへ移行する方法'
seoTitle: 'Anythingのサービス終了：Anything（旧Create）のアプリをThink4Everへ移行'
date: '2026-12-10'
description: 'Anything（旧Create）はサービスを終了します。アプリのZIPをエクスポートしてThink4Everへ取り込み、ご自身のNeon Postgresデータベースを接続してHTTPSで公開し、そのまま開発とテストを継続する移行手順を詳しく解説します。'
author: 'Sunil'
category: 'マイグレーション'
readTime: '約10分'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">概要</h2>

<p class="mt-4">Anything（anything.com）で構築したアプリをThink4Everへ移行できるようになりました。複数のページ、独自の関数、Postgresデータベースを備えたWebアプリをそのまま持ち込めます。<strong>アプリのエクスポートファイルを取り込み、ご自身のデータベースの接続先を入力してPublishを押すだけ</strong>で、約1分後には専用のアドレスでページ・関数・レコードがすべてオンラインになり、以降はThink4Ever上でそのまま変更を加えられます。</p>
<p class="mt-4">本ガイドでは、プロジェクト、寄付、ボランティアを管理するコミュニティ基金サイトの例に沿って手順を追います。</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>必要なもの：</strong> Anythingからのアプリのエクスポート（ZIPファイル1つ）と、Neon上のあなた自身のPostgresデータベース（無料プランで十分です）。Anythingは2027年1月4日にホスティングを停止し、2027年3月4日に未エクスポートのデータを削除します。</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Everが自動で行うこと</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>エクスポート内のファイル配置にかかわらず、Anythingで作成されたアプリであることを自動認識します。</li>
<li>アプリのページと関数をビルドし、Anythingで動いていたのと同じように単一アドレスで連携稼働させます。</li>
<li>ビルドを始める前に、データベースの接続アドレスが有効かどうかを事前確認します。</li>
<li>Anythingのデータベースエクスポートから、アプリのレコードをご自身のデータベースへ投入します。</li>
<li>アプリにアカウント機能がある場合は、サインイン用のテーブルおよびサインイン署名用シークレットを自動生成します。</li>
<li>アプリにHTTPS付きのアドレスを発行してオンライン公開します。</li>
<li>公開したアプリに対して起動確認とデータベース応答確認を実施し、結果を通知します。</li>
<li>以後、開発エージェントが作成するデータベース変更をアプリ更新時に自動実行します。</li>
</ul>
<p class="mt-4">始める前に<a href="/ja/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>でThink4Everアカウントを作成してください。</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">移行されるものと、残るもの</h2>

<p class="mt-4">アプリの一部はコードと一緒に移行されます。残りの要素はAnything側に留まるため、ご自身の環境やサービスで置き換えます。</p>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">アプリのコード、ページ、関数</td>
<td class="py-3 px-4 text-gray-800">Think4Everプロジェクト内に取り込まれます。以降はここで編集します。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">データベース</td>
<td class="py-3 px-4 text-gray-800">Neon上のあなた自身のPostgresデータベースを使用します。Anythingと同種のためアプリはそのまま動作します。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">レコード</td>
<td class="py-3 px-4 text-gray-800">一緒に移行されます。初回公開時にエクスポート内の<code>production.sql</code>ファイルがデータベースへ投入されます。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">ユーザーのアカウント</td>
<td class="py-3 px-4 text-gray-800">これらもレコードの一部として移行されます。ユーザーは以前と同じメールアドレスとパスワードでサインインできます。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Anythingの組み込みサービス（AIやその他連携）</td>
<td class="py-3 px-4 text-gray-800">Anything自社のサーバーで応答していたため、Anythingの停止とともに動かなくなります。公開画面に該当サービス名が一覧表示され、Think4Ever上のエージェントがあなた自身のサービスへ置き換えることができます。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">ユーザーがアップロードしたファイル</td>
<td class="py-3 px-4 text-gray-800">過去にアップロードされたファイルは元のリンク先に残ります。新規アップロードには独自のストレージが必要で、エージェントが追加できます。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">決済（Payments）</td>
<td class="py-3 px-4 text-gray-800">設定画面であなた自身のStripeアカウントのシークレットキーを入力してください。Anything側のStripe連携解除は、こちらでアプリが本番稼働してから行ってください。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">モバイルアプリ</td>
<td class="py-3 px-4 text-gray-800">Publish AppはWebアプリをオンライン公開します。モバイルアプリのビルド対象外です。</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ1：Anythingからアプリを取り出す</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>anything.com/migrate</strong>にサインインし、<strong>Export</strong>を選んで<strong>Continue to export</strong>を押します。</li>
<li>プロジェクトを選択し、<strong>Export selected</strong>を押します。するとAnythingから、コード、データベース、アセット、シークレットをまとめた1つのZIPファイルへのリンクがメールで届きます。</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>アプリのコードしか持っていない場合</strong>（<strong>Code → Download Project</strong>で取得した場合）は、レコードを別途エクスポートしてください。Anythingでデータベースビューアを開き、<strong>Export database</strong>を押します。ダウンロードしたZIPには2つのファイルが入っており、本番アプリのレコードが含まれているのが<code>production.sql</code>です。ステップ4でその追加方法を示します。</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ2：データベースを用意する</h2>

<p class="mt-4">Anythingの内部ではデータベースもAnythingが管理していましたが、Think4Everではあなた自身のPostgresデータベースを使用します。すでにNeonにデータベースがある場合はその接続文字列を控えてステップ3へ進んでください。まだない場合でも、無料版を2分で作成できます：</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a>でアカウントとプロジェクトを作成します。リージョンはどれでも構いませんが、ユーザーに最も近い地域が最適です。</li>
<li>プロジェクトページで<strong>Connect</strong>を押し、<strong>Show password</strong>を押して接続文字列をコピーします。<code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code>のような形式です。</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>新しい空のデータベースを使ってください。</strong> エクスポートのレコードは、まだアプリのテーブルが存在しないデータベースへ投入されます。</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ3：エクスポートを取り込む</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Everで<strong>Create New Project</strong>を押します。最初の画面で<strong>Analyze existing code</strong>を選択します。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="Analyze existing codeがあるThink4Everのスタート画面" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Upload a ZIP</strong>を選択します。GitHubリポジトリにコードがある場合は、代わりに<strong>Public GitHub URL</strong>または<strong>Connect a repository</strong>を選択してください。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="Upload a ZIP、Public GitHub URL、またはConnect a repositoryを選択" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>エクスポートのZIPファイルを選択し、<strong>Import</strong>を押します。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="エクスポートファイルを選択してUpload your project as a ZIPを実行" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ4：公開する（Publish）</h2>

<p class="mt-4">エクスポートが取り込まれると、<strong>Publish App</strong>ウィンドウが自動で開きます。最初の行には検出結果（「Anything製の独自関数・PostgreSQLデータベース付きReactアプリ」）が表示されます。その下に何が移行され何が移行されないかが案内され、必要な入力項目が1つ求められます。</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="接続文字列を入力する前のPublish Appウィンドウ" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>アドレスを決めます。あらかじめ名前が入力されているため、必要なら変更してください。入力欄の下の行でそのアドレスが空いているかを即座に確認できます。</li>
<li>ステップ2の接続文字列を<strong>Database connection string</strong>に貼り付けます。この情報はアプリが動作する実行環境へ直接渡され、Think4Ever側には保存されません。</li>
<li><strong>Publish</strong>を押します。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="アドレスと接続文字列を入力したPublish Appウィンドウ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">接続文字列はビルド開始前にテストされます。パスワードが誤っている場合やプレースホルダが残っている場合、あるいはNeonのデータベースでない場合はその場ですぐに通知され、公開処理は中断されます。</p>
<p class="mt-4">ウィンドウには各ステップの進捗が表示され、約1分で完了します。公開処理中にウィンドウを閉じてもバックグラウンドで継続されます。</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="公開処理の各ステップを表示するPublish Appウィンドウ" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ZIPにコードしか含まれていない場合</h3>

<p class="mt-4">レコードがプロジェクトに含まれていない旨が表示されます。<strong>Add the database export (.sql)</strong>を押し、ステップ1で用意した<code>production.sql</code>ファイルを選択してください。公開時にそのデータがデータベースへ投入されます。</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="ZIPにコードのみが含まれる場合にデータベースエクスポートの追加を求めるPublish Appウィンドウ" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ5：アプリがオンラインになりました</h2>

<p class="mt-4">ウィンドウに公開アドレスが表示されます。その下にはThink4Everが公開アプリへ疎通確認を行った結果（「アプリが応答し、データベースも応答していること」）と、取り込まれたテーブル数・レコード数が表示されます。</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="アプリがオンラインになりデータベースも応答している状態" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">もしデータベースが応答しない場合は、同じ箇所にその理由と修正すべき点が表示されます。</p>
<p class="mt-4">レコードごと新しいアドレスで稼働したアプリの様子：</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="レコードを含めて新しいアドレスで公開されたコミュニティ基金サイト" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ6：アプリを変更する</h2>

<p class="mt-4"><strong>Dev Mode</strong>ボタンを押します。右側にアプリのファイル一覧、左側に開発エージェントとのチャットが表示され、ページ上部には現在アプリが公開されているURLが表示されます。</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="開発エージェントのチャットとアプリファイルが表示されるDev Mode" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Anythingで使っていたのと同じように、あなた自身の言葉で変更を依頼します。変更内容とオンライン反映を1つのメッセージにまとめて伝えます：</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>プロジェクトに所在地（location）を追加してください：データベースにデフォルト値 "Riverside district" の新しいテキスト列 "location" を追加し、プロジェクトを取得する関数から返し、トップページの各プロジェクトカードのタイトル下に "Location: ..." として表示してください。その後、ライブアプリを更新してください。</p>
</blockquote>

<p class="mt-4">エージェントはまず実行する内容を提示します。<strong>Confirm &amp; Applyを押すまで一切変更されません。</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="Confirm and Applyボタン付きの予定変更一覧" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">その後、コードを変更してライブアプリを更新します。この変更ではデータベースに新しい列が必要でしたが、エージェントがプロジェクト内に小さなSQLファイルを作成し、Think4Everが新バージョン公開前に自動でデータベースへ適用しました。手作業のコピペは一切不要です。この例では2分強で完了しました。</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="変更が完了し公開反映されたことを報告する開発エージェント" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">変更が反映された実際の公開アプリ：</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="各プロジェクトカードに所在地が表示されたライブアプリ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">公開更新まで頼まずに変更だけを依頼した場合、エージェントはコードのみを変更します。後から<strong>Update the app</strong>を押してオンライン反映できます。</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ7：アプリをテストする</h2>

<p class="mt-4">同じチャット上でテストを依頼します：</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>ライブアプリをテストしてください：トップページを開き、3つのプロジェクトカードすべてに "Location: Riverside district" と表示されているか確認してください。次に /admin ページを開き、ダッシュボードに累計調達額と最近の寄付が表示されているか確認してください。</p>
</blockquote>

<p class="mt-4">テスターエージェントが公開されたアプリを独自のブラウザで開き、実際のユーザーのように操作して動いた点と動かなかった点を報告します。見つかった問題はイシューとして保存され、そのまま開発エージェントに渡せます。</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="ライブアプリを操作して結果を報告するテスターエージェント" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">テスターエージェントはオンラインで稼働しているアプリに対して検証するため、テストを依頼する前に必ず変更を公開反映してください。</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ8：起動・停止・更新</h2>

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
<td class="py-3 px-4 text-gray-800">接続文字列を再度貼り付けて<strong>Publish</strong>を押す（アドレスは記憶されており、レコードもデータベースに残っています）</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">ファイル以前の状態に戻す</td>
<td class="py-3 px-4 text-gray-800"><strong>Versions</strong>を押して復元したい状態を選ぶ</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">データベースや他サービスのキーを変更する</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>を開き、<strong>Save and update the app</strong>を押す</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong>を押すと確認メッセージが表示され、約30秒以内に公開URLへの応答が停止します。プロジェクト、コード、データベース内のレコードには一切手が加えられません。</p>
<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-15.jpg" alt="Take the app offline確認ダイアログ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">再びアプリを起動するときは接続文字列を貼り付けて<strong>Publish</strong>を押してください。Think4Everは接続文字列を保存しないため再入力を求めますが、アドレス自体は記憶されています。</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="再公開可能な状態とVersionsボタンが表示されたPublish Appウィンドウ" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Production Hardening</h2>

<p class="mt-4">詳しい仕組みは<a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Production Hardeningドキュメント</a>をご覧ください。</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">FAQ</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Anythingはいつ終了しますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything（旧Create）は2027年1月4日にホスティングを停止し、2027年3月4日にエクスポートされなかったデータを削除します。それまでにアプリをエクスポートしてください。</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Anythingのアプリを移行するには何が必要ですか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anythingからのアプリのエクスポート（ZIPファイル1つ）、Neon上のあなた自身のPostgresデータベース（無料枠で十分です）、そしてThink4Everアカウントの3点です。</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>レコードもアプリと一緒に移行されますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>はい。Think4EverはAnythingのデータベースエクスポートからアプリのレコードをご自身のデータベースへ投入します。アプリにアカウント機能がある場合はサインイン用のテーブルも作成されます。</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Anythingアプリの公開にはどのくらい時間がかかりますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Publishを押してから約1分です。Think4Everはまずデータベースの接続アドレスを検証し、ページと関数をビルドし、HTTPS付きアドレスを発行して公開アプリの起動およびデータベース応答を確認します。</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Think4Everと他のAIアプリビルダーを比較する</a></p>
</section>
