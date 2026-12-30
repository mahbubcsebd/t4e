---
title: '手順ガイド：Rocket.newのアプリをThink4Everへ移行する方法'
seoTitle: 'Rocket.newのサービス終了：アプリをThink4Everへ移行する方法'
date: '2026-12-03'
description: 'Rocket.newは2026年12月31日に終了します。Rocket.newのコードをエクスポートし、既存のSupabaseデータを維持したままThink4Ever上でHTTPS公開して、アプリの変更・テスト・運用を継続する手順を詳しく解説します。'
author: 'Sunil'
category: 'マイグレーション'
readTime: '約10分'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">概要</h2>

<p class="mt-4">Rocket.newは2026年12月31日にサービスを終了します。Rocketはユーザーに対し、それまでにコードとデータをダウンロードするよう案内しており、新規プランの販売も停止しています（<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>）。12月31日以降もRocket上でアプリが公開され続けるとは考えないでください。Rocket上でアプリを構築した場合は、それまでに新しい移行先が必要です。</p>

<p class="mt-4">Think4Everはお手元の既存のコードをそのまま取り込み、通常1〜2分で再びオンライン公開できます。一から生成し直す必要はありません：<strong>コードを取り込んでPublishを押すだけで、HTTPS付きの新しいアドレスでアプリが稼働します。</strong> アプリのデータがSupabaseにある場合は、あなた自身のSupabaseプロジェクト内にデータを残したまま、そのまま同じデータで動作し続けます。</p>

<p class="mt-4">オンライン公開後は、平易な言葉で指示するだけで構築を続けられます。開発エージェントがコードを変更してライブアプリを更新し、テスターエージェントが実際の訪問者のように動作確認を行います。さらにThink4Everはあなたのコードから<strong>生きたブループリント</strong>（アプリ内の全画面、ビジネスフロー、ルール、データオブジェクトのマップ）を生成することもできます。</p>

<p class="mt-4">本ガイドでは3つのパスを解説します。あなたのアプリに合うものを選んでください：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>パス1：Rocketアプリにデータベースがない場合。</strong> サイト、ストアフロント、ランディングページなど。コードを取り込んでPublishを押すだけです。連携すべき外部アカウントも追加入力もありません。</li>
<li><strong>パス2：RocketアプリがSupabaseデータベースを使っている場合。</strong> コードを取り込み、ワンクリックでSupabaseアカウントを連携してPublishを押します。データは移動しません。</li>
<li><strong>パス3：持ち込めるコードがない場合、またはゼロから作り直したい場合。</strong> 作りたいアプリを自分の言葉で説明するだけで、Think4Everが設計し、Next.jsとSupabaseで構築してオンライン公開します。</li>
</ul>

<p class="mt-4">3つのパスはいずれも同じゴールに到達します。オンラインで稼働し、1つのウィンドウから変更・テスト・停止・起動をすべて行えるアプリです。その操作手順は3つのパスの後にまとめて解説します。</p>

<p class="mt-4"><strong>最終週まで待たないでください。</strong> 移行作業を後で行うとしても、今すぐRocketからコードをエクスポートしておきましょう。なお、Think4EverはRocketとは提携関係にありません。本ガイドはRocketで開発された方がアプリを継続運用できるよう支援するために執筆しました。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">はじめる前に：Rocketからコードを取り出す</h2>

<p class="mt-4">Think4Everは次の2通りの形式のどちらからでもアプリのコードを取り込めます：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Rocketプロジェクトからダウンロードした<strong>ZIPファイル</strong></li>
<li>RocketでGitHub連携をオンにしていた場合の<strong>GitHubリポジトリ</strong>（パブリック・プライベート両方に対応）</li>
</ul>

<p class="mt-4">12月31日までに、いずれかの方法でコードを取り出してください。可能であればGitHub連携をご利用ください。Rocketから出力したZIPにはデータベース設定の一部が欠けている場合があり、またアップロードできるファイル形式は.zipである必要があります。不足点がある場合はThink4Everが何が足りないかを知らせ、修正可能な場合は対処法も案内します。なおRocketでは、コードのダウンロードとGitHub連携は有料プランの機能です。Rocketの無料プランでエクスポートできない場合は、<strong>パス3</strong>に沿ってアプリの概要を説明してください。</p>

<p class="mt-4">アプリでSupabaseを利用している場合、データベースから何もエクスポートする必要はありません。データベース、ユーザー、ファイルはすでにあなた自身のSupabaseプロジェクト内に存在するため、Think4Everから再接続するだけでそのまま利用できます。</p>

<p class="mt-4">準備ができたら<a href="/ja/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>でThink4Everに登録してください。無料プランのThink Freeはプラットフォーム利用料無料で500クレジットが含まれています。残しておく各プロジェクトは毎月90クレジットを使います。Think Freeには1プロジェクトが無料で含まれます。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">パス1：データベースなしのRocketアプリ</h2>

<p class="mt-4">サーバー上にデータを保存しないアプリ（一般サイト、ストアフロント、ランディングページ）向けです。この例ではケーキ店のサイトを移行します。インポートからオンライン公開まで数分で完了し、外部アカウントの接続も不要です。</p>

<p class="mt-4"><strong>Think4Everが自動で行うこと：</strong> Rocketのエクスポートを認識し、空いている公開アドレスを提案・確認し、アプリをビルドしてHTTPS付きURLでオンライン公開します。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ステップ1：コードを取り込む</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Analyze existing codeを選択する。</strong> <strong>Create New Project</strong>を押し、最初の画面で<strong>Analyze existing code</strong>を選びます。</li>
<li><strong>コードの取得元を選ぶ：</strong> <strong>Upload a ZIP</strong>、<strong>Public GitHub URL</strong>、またはプライベートリポジトリ用の<strong>Connect a repository</strong>を選択します。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="コードの取得元を選択" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>リポジトリのURLを貼り付けるかZIPを選び、Importを押す。</strong> インポートは数秒で完了します。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="リポジトリまたはZIPをインポート" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ステップ2：公開する（Publish）</h3>

<p class="mt-4">コードが取り込まれると、<strong>Publish App</strong>ウィンドウが自動で開きます。検出結果（「Rocket由来のNext.jsアプリ」）はすでに表示されており、公開アドレス名も初期入力されています（お好みで変更可能で、すぐ下の行で利用可否が即座に分かります）。</p>

<p class="mt-4"><strong>Other settings</strong>はアナリティクスなどアプリが利用する他サービスのキー用です。使用しない欄は空のままにし、<strong>Publish</strong>を押してください。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="アドレス名が入力されたPublish Appウィンドウ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">ウィンドウには各ステップが表示され、1〜2分で完了します。途中でウィンドウを閉じても公開処理はそのまま続行されます。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="ステップごとの公開進捗" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ステップ3：アプリがオンラインになりました</h3>

<p class="mt-4">ウィンドウに公開アドレスが表示されます。<strong>Open</strong>でアプリを開き、<strong>Copy</strong>でアドレスをコピーできます。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="オンラインになったアプリ" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="新しいアドレスで稼働するケーキ店サイト" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Rocketから移行され、新しいアドレスで稼働したケーキ店サイト。</figcaption>
</figure>

<p class="mt-4">移行は完了です。変更、テスト、起動や停止を行うには下の<strong>移行後の操作</strong>へ進んでください。後からお問い合わせフォームなどデータの保存機能を追加したくなった場合は開発エージェントに依頼してください。自動でSupabaseの導入が提案され、以降はパス2と同じ構成で運用できます。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">パス2：Supabaseデータベース付きのRocketアプリ</h2>

<p class="mt-4">Supabaseにデータを保持するRocket製アプリ向けです。新しいアドレスになっても、これまで通りのデータで動き続けます。この例ではタスク管理アプリを移行します。</p>

<p class="mt-4"><strong>データは移動しません。</strong> データベース、ユーザー、ファイルはあなた自身のSupabaseプロジェクトにそのまま残ります。移行によってSupabase側が変更されることは一切ありません。</p>

<p class="mt-4"><strong>Think4Everが自動で行うこと：</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Rocketからのエクスポートとアプリが必要とする構成を認識します。</li>
<li>あなたのSupabaseプロジェクトのURLとキーを自動入力します。コピペも手作業でのSQL実行も不要です。</li>
<li>既存のテーブルとデータをそのまま維持します。</li>
<li>アプリをビルドしてHTTPS付きアドレスを発行し、オンライン公開します。</li>
<li>後から変更によって新しいテーブルや列が必要になった場合も、更新時にあなたのSupabaseプロジェクトへ自動追加します。</li>
</ul>

<p class="mt-4"><strong>必要なもの：</strong> アプリのコード（RocketからのZIP、またはGitHubリポジトリ）と、そのアプリがすでに使っているSupabaseアカウント（一度サインインするだけです）。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ステップ1：コードを取り込む</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Create New Project</strong>を押し、最初の画面で<strong>Analyze existing code</strong>を選択します。</li>
<li>コードの取得元（<strong>Upload a ZIP</strong>、<strong>Public GitHub URL</strong>、またはプライベート用の<strong>Connect a repository</strong>）を選択します。</li>
<li>ファイルまたはリポジトリを選んで<strong>Import</strong>を押します。インポートは数秒で完了します。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="アプリのコードをインポート" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ステップ2：Supabaseを連携して公開する</h3>

<p class="mt-4">コードが入ると<strong>Publish App</strong>ウィンドウが自動で開きます。最初の行に「Rocket由来のNext.jsアプリ（Supabase連携）」と検出結果が表示されます。</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>アドレスを決める。</strong> あらかじめ名前が入っているので、必要なら変更します。下の行で空き状況をすぐ確認できます。</li>
<li><strong>Connect Supabaseを押す。</strong> Supabaseの画面が開きます。求められたらサインインし、Organizationを選んで<strong>Authorize</strong>を押すと自動で閉じます。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Publish AppウィンドウからConnect Supabaseを実行" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">アプリのプロジェクトが含まれているOrganizationを選んでください。Supabaseは一度に1つのOrganizationへのアクセスを許可する仕組みのため、別のものを選んでいた場合はその旨が表示され<strong>Connect again</strong>が案内されます。</p>

<p class="mt-4">ウィンドウにあなたのSupabaseプロジェクトが表示され、URLとキーが自動入力されて既存テーブルも確認されます。同じOrganization内に複数のSupabaseプロジェクトがある場合は、このアプリが使っているプロジェクトを選択してください。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Supabaseプロジェクトが連携されテーブルが検出された状態" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong>にはアプリが利用する他サービスのキーがあれば入力します。使わないものは空のままにします。</li>
<li><strong>Publishを押す。</strong> 各ステップの進捗が表示され、1〜2分で完了します。途中で閉じても処理は継続されます。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Supabase付きアプリを公開中" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ステップ3：アプリがオンラインになりました</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="タスク管理アプリがオンラインになった様子" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="新しいアドレスで稼働するタスク管理アプリ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">以前のデータそのままに新しいアドレスで動き出したタスク管理アプリ。</figcaption>
</figure>

<p class="mt-4">Supabaseの連携は一度行うだけです。次回別のアプリを持ち込む際はどのSupabaseプロジェクトを使うか選ぶだけで済みます。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">パス3：説明文から新しく作り直す</h2>

<p class="mt-4">エクスポートできるコードがない方、またはこの機にクリーンに作り直したいRocketユーザー向けです。アプリの内容を説明するだけで、Think4Everが設計し、Next.jsとSupabaseで実装してデータベースを準備し、オンライン公開します。この例では社内ワークショップ日の申込アプリを作成します。</p>

<p class="mt-4"><strong>必要なもの：</strong> プロジェクトを1つ作成したSupabaseアカウント（無料枠で十分です）。一度サインインするだけで、コピペもSQLの手動実行も不要です。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ステップ1：アプリを説明する</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Create New Project</strong>を押し、最初の画面で<strong>Design from intent</strong>を選択します。</li>
<li>自分の言葉でアプリが何をするものか書きます。Rocketアプリを作り直す場合は、画面構成、利用者ができること、保存するデータを記述してください。</li>
<li><strong>Where the app will run</strong>で<strong>Next.js + Supabase</strong>を選び、<strong>Continue</strong>を押します。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="アプリを説明し実行環境を選択" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">この例で使用した説明文：</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>社内ワークショップデーのための参加申込アプリです。訪問者がページを開くとイベント情報（名称、日時、場所）が表示され、フォーム（氏名、メールアドレス、参加枠：午前・午後・両方、短いメモ）から申し込めます。フォームの下には申込者一覧が新しい順で誰にでも表示されます。2つ目のページ「Summary」には、各枠の参加人数と合計申込数が表示されます。ログインは不要です。</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ステップ2：いくつかの質問に答える</h3>

<p class="mt-4">アシスタントが説明文を読み、未決定のポイントについて質問します。回答を選択するか、独自の回答を追加するか、<strong>Let AI decide</strong>にチェックを入れて<strong>Submit Answers</strong>を押します。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="アシスタントからの質問" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">続いて構築の基準となる要件が表示されます。不要なもののチェックを外してから<strong>Approve &amp; Build</strong>を押します。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ステップ3：ブループリントと画面デザイン</h3>

<p class="mt-4">Think4Everがアプリのブループリント（画面、ビジネスフロー、データ、ロール、ルール）を生成します。構築過程はリアルタイムで見られ、この例では3分未満で完了しました。各画面はテキスト、入力項目、ボタンを備えたカードとして整理されます。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="アプリのブループリント" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>UI Designs</strong>タブを開き、<strong>Build UI screens</strong>を押します。</li>
<li>テーマを選択し、<strong>Create Design</strong>を押します。完成した画面から順にタブ内に現れます。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="UI Designsタブ内の画面デザイン" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong>を押すと、デスクトップ・タブレット・スマートフォン表示を切り替えながら、ひと続きのアプリとしてクリック操作で確認できます。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ステップ4：アプリを構築する</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Dev Mode</strong>ボタンを押します。</li>
<li><strong>What's next?</strong>ウィンドウで<strong>Develop the app</strong>を押し、<strong>Think4Ever Agents</strong>を選択します。Think MCP Server経由で設計をClaude Code、Cursor、またはCodexへ引き継ぐこともできます。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="アプリの構築方法を選択" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Draft plan</strong>を押します。作成された計画を確認し、<strong>Confirm and run</strong>を押します。</li>
</ol>

<p class="mt-4">エージェントがブループリントとUIデザインに基づき、ステップごとにアプリ全体を記述します。この例では8分で完了しました。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ステップ5：公開する（Publish）</h3>

<p class="mt-4">ビルドが終わると<strong>Publish App</strong>ウィンドウが自動で開きます。ここで必要なのは、アプリの公開アドレスとあなたのSupabaseプロジェクトだけです。パス2と同様に<strong>Connect Supabase</strong>を押してサインインし、Organizationを選んで<strong>Authorize</strong>を押します。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Supabase連携済みのPublish Appウィンドウ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Publish</strong>を押すと、Think4EverがあなたのSupabaseプロジェクトにアプリのテーブルを作成し、アプリをビルドしてオンライン公開します。所要時間は1〜2分です。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="公開アドレスで稼働するワークショップ申込アプリ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">公開アドレスで稼働したワークショップ申込アプリ。訪問者がフォームから送信した内容はあなたのSupabaseプロジェクトに保存されます。</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">移行後の操作：アプリの変更・テスト・実行</h2>

<p class="mt-4">ここからはどのパスで移行した場合でも同じ手順で操作できます。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">アプリを変更する</h3>

<p class="mt-4"><strong>Dev Mode</strong>ボタンを押します。右側にアプリのファイル、左側に開発エージェントとのチャットが表示され、ページ上部に公開アドレスが表示されます。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="開発エージェントのチャットがあるDev Mode" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">自分の言葉で変更を指示します。変更内容とライブ公開への反映依頼を1つのメッセージにまとめましょう：</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>タスクに任意の期限（Due date）を追加してください：新規タスク作成フォームに "Due date" というラベルの日付入力欄を追加し、タスクと一緒に保存して一覧上でタスクの横に表示してください。その後、ライブアプリを更新してください。</p>
</blockquote>

<p class="mt-4">エージェントはまず実行計画を提示します。<strong>Confirm &amp; Applyを押すまで何も変更されません。</strong> 承認後にコードが変更され、ライブアプリが更新されます。小さな変更であれば通常約2分で公開されます。</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="適用前に変更内容を表示する開発エージェント" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">変更に新しいデータベース列が必要な場合、Think4Everは更新処理の中で自動的にSupabaseプロジェクトへその列を追加します。手動操作は一切不要です。すでに存在するテーブルやデータが更新によって損なわれることはなく、データの削除を伴う変更については必ず事前に提示され、あなたが承認した後にのみ実行されます。</p>

<p class="mt-4">公開反映を求めずに変更だけ依頼した場合、エージェントはコードの編集のみ行います。後から<strong>Update the app</strong>を押してオンライン反映できます。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">アプリをテストする</h3>

<p class="mt-4">同じチャットで確認したい内容を指示します：</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>ライブアプリをテストしてください：期限付きのタスクを追加し、一覧に期限付きで表示されることを確認し、データベースにも保存されたことを確認してください。</p>
</blockquote>

<p class="mt-4">テスターエージェントが公開されたアプリを独自のブラウザで開き、人間と同様に操作したうえでデータベースの中身まで確認し、正常に動いた箇所と不具合を報告します。見つかった問題はそのまま開発エージェントに修正依頼できるイシューとして記録されます。</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="テスターエージェントからのレポート" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">テスターエージェントはオンラインで公開されているアプリに対して検証するため、テストを依頼する前に必ず変更を公開反映してください。アクセスできるのはあなたのアプリのみで、データベースは読み取り専用となり変更は行いません。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">起動・停止・更新</h3>

<p class="mt-4">すべての操作は1つのウィンドウ<strong>Publish App</strong>にまとまっています。Dev Modeでは<strong>Run</strong>メニューに、Design Modeでは<strong>MCP &amp; Tools</strong>配下にあります。</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Runメニュー内のPublish App" class="w-full h-auto" />
</div>
</figure>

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
<td class="py-3 px-4 text-gray-800"><strong>Publish</strong>を押す（アドレスは変わらずSupabaseも接続されたままのため再入力は不要です）</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">実行中の公開処理を停止する</td>
<td class="py-3 px-4 text-gray-800">進捗表示画面の<strong>Stop</strong>を押す</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">アプリがオンラインか確認する</td>
<td class="py-3 px-4 text-gray-800">Dev Modeの上部を見るか、エージェントに「is my app online?」と尋ねる</td>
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
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>を開き、<strong>Save and update the app</strong>を押す</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong>は確認ダイアログの後に実行され、約30秒以内に公開URLへの応答が止まります。プロジェクト、コード、Supabase内のデータは一切変更されません。再開したいときは<strong>Publish</strong>を押すだけで、以前のアドレスとSupabaseプロジェクトがそのまま保持されています。</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Take offlineの確認ダイアログ" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">アプリの構造を深く理解する</h3>

<p class="mt-4">Think4Everは取り込んだコードを読み取り、そのアプリから<strong>生きたブループリント</strong>（画面、ビジネスフロー、データ、ロール、ルール）を構築できます。プロジェクトを開いて<strong>Analyze my codebase</strong>を押してください。ブループリントから各画面のUIデザインを生成することも可能です（<strong>UI Designs</strong>を開いて<strong>Build UI screens</strong>をクリック）。詳しい手順は<a href="/ja/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">手順ガイド：既存コードを生きたブループリントへ変換する</a>をご覧ください。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ヒントとFAQ</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>今すぐエクスポートしてください。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocketはユーザーに対し、12月31日までにコードとデータをダウンロードするよう案内しています。実際の移行が後になっても、コードだけは今すぐ取り出しておきましょう。</p>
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
<p>変更依頼と公開反映の依頼を1つのメッセージにまとめることで、エージェントが両方まとめて完了してくれます。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>テストの前に公開反映を行いましょう。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>テスターエージェントは常にオンラインで稼働中のアプリに対して検証を行います。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4EverはRocketと提携していますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>いいえ。Rocketが2026年12月31日での終了を発表したことを受け、同サービスの開発者がアプリを移行できるよう支援するため本ガイドを作成しました。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>自分のデータは移動しますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>いいえ。Supabaseを使用している場合、データベース・ユーザー・ファイルはあなた自身のSupabaseプロジェクトに留まります。Think4Everはアプリをそこへ接続し、既存のテーブルとデータをそのまま維持します。</p>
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
<p>はい。<strong>Connect a repository</strong>を選択するか、RocketからダウンロードしたZIPをアップロードしてください。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>アプリにはどのようなアドレスが割り当てられますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>thinkapp.ai配下でお好きな名称のHTTPSアドレス（例：<a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>）が発行されます。また<strong>Your own domain</strong>から独自ドメインを接続することもできます。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>データベースなしのRocketアプリに、後からデータベースを追加できますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>はい。たとえば「メッセージを保存するお問い合わせフォームを追加して」のように必要な機能を指定してください。エージェントがSupabaseの利用を提案し、以降はパス2と同様に動作します。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Rocketの無料プランだったためコードをエクスポートできません。それでも移行できますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>はい。パス3に沿って進めてください。アプリの内容を説明するだけで、Think4EverがNext.jsとSupabase上でゼロから設計・構築し直します。</p>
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
<p>プラットフォーム利用料はかかりません。Think Freeは\$0で500クレジット・1プロジェクトを含み、ご自身のAIキーを持ち込めます。複数のアプリを移行する場合はThink Newクレジットパック（500クレジット\$25から、プロジェクト数は最大10、使った分だけ支払う従量制）をご利用いただけます。残しておく各プロジェクトは毎月90クレジットを使います。</p>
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

<p class="mt-8 text-gray-600"><strong>アプリを移行する準備はできましたか？</strong> <a href="/ja/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>から無料で始め、<strong>Analyze existing code</strong>を選んで12月31日までにRocketアプリを移行しましょう。</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">FAQ</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Rocket.newはいつ終了しますか？それまでにできることは何ですか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.newは2026年12月31日に終了します。Rocketはユーザーに対し、それまでにコードとデータをダウンロードするよう案内しており、新規プランの販売も停止しています。12月31日まではコードのエクスポートが可能ですが、それ以降もRocket上でアプリが公開され続けるとは考えないでください。</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Rocket.newからコードを取り出すにはどうすればよいですか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>RocketプロジェクトからZIPをダウンロードするか、GitHub連携を使ってパブリック／プライベートリポジトリをインポートします。RocketのZIPではデータベース設定の一部が欠けることがあるため、GitHub連携のほうが安全です。なおRocketではコードダウンロードとGitHub連携は有料プラン機能のため、無料プランの場合はアプリの内容を説明する方法（パス3）をご利用ください。</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>移行するとSupabaseのデータは失われますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>いいえ。データベース、ユーザー、ファイルはすでにあなた自身のSupabaseプロジェクトに存在します。Think4Everからそこへ再接続するため、データは移動せず同じデータのまま動作し続けます。</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>移行にはどのくらい時間がかかりますか？アプリは再生成されますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>通常1〜2分です。一から再生成されることはありません。お手元のコードを取り込んでPublishを押せば、HTTPS付きの新しいアドレスでアプリが稼働します。</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Think4Everと他のAIアプリビルダーを比較する</a></p>
</section>
