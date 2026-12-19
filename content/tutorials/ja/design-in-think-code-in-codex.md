---
title: '手順ガイド：Thinkで設計し、Codexでコーディングする'
date: '2026-10-15'
description: 'OpenAI CodexをMCP経由でThink4Everに一度だけ接続し、承認済みのブループリント、要件定義、およびUIデザインをもとにローカル環境でプロジェクトを正確に構築・検証するための詳細なステップバイステップの導入手順を解説します。'
category: '開発'
readTime: '約5分'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">概要</h2>
<p>Think4Ever上でビジネス意図から承認済みブループリントやUI画面までアプリケーションを設計し、その後OpenAI CodexがMCP経由でThink4Everから設計を読み取り、あなたのコンピュータ上で構築します。Codexがあなた自身のOpenAIサブスクリプション上でコードを記述・テストする間も、Think4Everが設計における信頼できる唯一の情報源であり続けます。</p>

<p class="mt-4">本ガイドでは、顧客・サービス提供者・管理者向けの各ダッシュボードを備えた予約管理システム<strong>AppointFlow</strong>の実例に沿って、次の内容を解説します：</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>意図からのアプリ設計とブループリントの承認</li>
<li>テーマの選択とUI画面の生成</li>
<li>CodexとThink4Everの接続</li>
<li>Codexへのビルド指示書（ブリーフ）の受け渡しと成果物の検証</li>
</ul>

<p class="mt-4">同じ手法はClaude Codeでも利用できます。<a href="/ja/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">手順ガイド：Thinkで設計し、Claudeでコーディングする</a>もご覧ください。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">はじめる前に</h2>
<p>次のものが必要です：</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Think4Everアカウント</li>
<li>OpenAIアカウントでサインイン済みのCodex環境</li>
<li>CodexがThink4Everへの接続用npxブリッジを実行するためのNode.js</li>
<li>アプリケーション用にコンピュータ上に用意した空のフォルダ</li>
</ul>

<p class="mt-4">アクセストークンはスクリーンショットやソースコード管理に含めないようご注意ください。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ステップ1：Think4Everでアプリを設計する</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Design from intentを選択する。</strong> プロジェクトを作成し、<strong>Design from intent &rarr; Design a system</strong>を選びます。このルートにより、コードを1行も書く前にビジネス成果をレビュー可能なシステム設計へと変換できます。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-1.jpg" alt="Think4EverでDesign from intentを選択" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>ビジネス目的を記述する。</strong> アプリケーションで実現したいこと（対象ユーザー、主要ワークフロー、ビジネス制約、希望する技術スタック、外部連携、成功の定義）を記述します。必要に応じて仕様書やモックアップを添付し、<strong>Continue</strong>をクリックします。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-2.jpg" alt="ビジネス目的を記述" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>最初の決定事項を確定する。</strong> Think4Everは技術スタックの不整合、ORM、課金モデル、通知チャネルなど、説明内の矛盾や未決定事項を提示します。設計が暗黙の前提に頼らないよう意図した選択肢を選び、<strong>Submit</strong>をクリックします。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-3.jpg" alt="最初の決定事項を解決" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Requirements Analysisの各ラウンドに回答する。</strong> 各ラウンドでは「予約枠の生成方法」「前払金の扱い」「ゲスト予約の可否」など、より具体的な質問が提示されます。当てはまる選択肢を選ぶか、<strong>Add new item</strong>で独自の回答を追加し、本当にどちらでもよい項目に限り<strong>Let AI decide</strong>にチェックを入れます。各ラウンドの終わりに<strong>Submit Answers</strong>をクリックします。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-4.jpg" alt="Requirements Analysis ラウンド1" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-5.jpg" alt="Requirements Analysis ラウンド2" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li><strong>ブループリントを承認する。</strong> 組み立てられたゴール、ロール、ルール、ワークフロー、技術的決定事項をレビューします。不備や矛盾を修正したら<strong>Approve &amp; Build</strong>をクリックします。ここがプロダクト定義から設計生成への引き継ぎポイントです。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-6.jpg" alt="ブループリントの承認" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>テーマを選択する。</strong> プロダクトに合うビジュアルテーマを選びます。<strong>Full Demo</strong>でテーマを試したうえで、<strong>Select Theme</strong>をクリックします。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-7.jpg" alt="テーマの選択" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="7">
<li><strong>UIを生成する。</strong> UIのビルドを開始し、完了するまで待ちます。完了した画面から順次表示されます。AppointFlowでは顧客・提供者・管理者のフローを網羅する21画面が生成されました。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-8.jpg" alt="UI画面の生成" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="8">
<li><strong>画面を確認する。</strong> <strong>UI Designs</strong>を開き、ギャラリー表示とインタラクティブな<strong>Preview Designs</strong>モックアップを使って主要フロー全体を確認します。欠けている画面やプロダクト判断の不足があれば、コーディングを始める前にThink4Ever上で修正します。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-9.jpg" alt="UI画面のレビュー" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ステップ2：CodexをThink4Everに接続する</h2>

<p>接続設定は一度だけで済みます。設定後は、同じコンピュータ上のあらゆるCodexセッションからThink4Everの設計を読み取れます。</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Everプロジェクト内で<strong>MCP &amp; Tools &rarr; Codex</strong>を開きます。</li>
<li><strong>Create token</strong>をクリックし、すぐにトークンをコピーします。表示されるのは一度だけです。トークンの管理や失効は後から<strong>API &rarr; Access Tokens</strong>で行えます。</li>
<li>生成された設定ブロックをCodexの設定ファイル<code>~/.codex/config.toml</code>にコピーします。Codexはmcp-remoteブリッジを経由してThink4EverのHTTPサーバーへ接続します。ブロックは次の形式になり、あなた自身のサーバーURLとトークンが入ります：</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>[mcp_servers.think4ever]
command = "npx"
args = [
  "-y", "mcp-remote",
  "https://YOUR_THINK_CELL/mcp",
  "--header", "Authorization: Bearer tf_YOUR_TOKEN"
]</code></pre>
</div>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li>ファイルを保存し、Codexを再起動します。新しいセッションでThink4Everのツール群が読み込まれます。</li>
<li>接続を確認します。CodexにThink4Everのツール一覧を表示させるか、アクティブなプロジェクト名を答えさせてください。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-10.jpg" alt="Think4EverのMCP and Tools — Codexパネル" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">トークンは決してリポジトリにコミットしないでください。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ステップ3：Codexにビルド指示書を渡す</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Build with Codexを選択する。</strong> UI Designsで<strong>Build UI</strong>をクリックし、<strong>How do you want to build it?</strong>で<strong>Codex</strong>を選びます。CodexはあなたのOpenAIサブスクリプションを使って手元のコンピュータで構築するため、Think4Everのクレジットは消費されません。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-11.jpg" alt="UI DesignsでBuild with Codexを選択" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>指示書をコピーする。</strong> Codexパネルには初回接続の手順サマリー（<strong>Open the connection guide</strong>へのリンク付き）と、プロジェクト専用のビルド指示書（ブリーフ）が表示されます。<strong>Copy the brief</strong>をクリックしてください。この指示書にはプロジェクト名とコンセプト名が含まれており、コードを書く前にアクティブなコンセプト、技術要件、すべてのコンセプトブロックおよびUIデザインを読み込むようCodexへ指示します。プロジェクトを切り替えたりコンセプトを再構築したりした際は、必ずコピーし直してください。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-12.jpg" alt="Codexパネルからビルド指示書をコピー" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>空のプロジェクトフォルダを開く。</strong> Codexで空のフォルダを作成または選択し、プロジェクトルートとして開きます。Codexはこのフォルダにアプリケーションとプロジェクト指示ファイルを書き出します。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-13.jpg" alt="Codexで空のプロジェクトフォルダを開く" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>指示書を貼り付けて送信する。</strong> 新しいタスクを開始し、指示書全体を貼り付けて送信します。ファイルを作成する前に、まずCodexがThink4Everから設計を読み込むのを待ちます。またこの指示書では、仕様が不明確な場合は推測せず質問すること、そしてビルド完了とする前にThink4Everのハードニングチェックリストに対してコードを検証することも指示されています。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-14.jpg" alt="指示書を貼り付けてCodexへ送信" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ステップ4：アプリを構築して検証する</h2>

<p>Codexがアプリケーションの雛形を生成し、依存関係をインストールし、各種チェックを実行してThink4Everの設計と照合します。各コマンドは、自分のプロジェクトや環境に適していることを確認したうえで承認してください。</p>

<p class="mt-4">完了したら次の点を確認します：</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>技術スタックがThink4Everの技術要件と一致しているか</li>
<li>Think4Ever上のすべての重要画面に対応するルートまたはアプリ状態があるか</li>
<li>ロール、権限、バリデーション、エラー状態、ビジネスルールがコード上で強制されているか</li>
<li>レイアウト、フォーム、ナビゲーション、レスポンシブ挙動がUIデザインと一致しているか</li>
<li>テストと本番ビルドが通り、クリーンなチェックアウト状態からアプリが起動するか</li>
</ul>

<h3 class="text-lg font-bold text-gray-900 mt-6 mb-3">便利な追加プロンプト</h3>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><em>"コードを変更する前に、現在のアプリをThinkのすべてのUIデザインと比較し、残っている差分を一覧にしてください。"</em></li>
<li><em>"テストと本番ビルドを実行して失敗箇所を修正し、その後に実行コマンドと結果を要約してください。"</em></li>
<li><em>"Thinkのロール定義を再読み込みし、すべてのルートで権限制御が漏れていないか確認してください。"</em></li>
</ul>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">トラブルシューティング</h2>

<p class="mt-4"><strong>CodexにThink4Everのツールが表示されない。</strong> <code>config.toml</code>を変更した後はCodexを再起動してください。ブリッジが起動しない場合は、Node.jsとnpxがインストールされているか確認してください。</p>

<p class="mt-4"><strong>認証エラーが発生する。</strong> Think4Everで新しいトークンを作成し、<code>config.toml</code>の古いトークンを置き換えてからCodexを再起動してください。露出したトークンは速やかに失効させてください。</p>

<p class="mt-4"><strong>Codexが別の設計を開いてしまう。</strong> 新しいビルド指示書をコピーし直し、記載されているプロジェクトIDとコンセプトIDを確認してください。</p>

<p class="mt-4"><strong>アプリが設計から逸脱していく。</strong> 追加のコードを編集する前に、関連するThink4Everの画面とビジネスルールを再読み込みするようCodexに指示してください。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">参考資料</h2>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><a href="/ja/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">手順ガイド：Thinkで設計し、Claudeでコーディングする</a>（Claude Codeを使った同様のワークフロー）</li>
<li><a href="https://learn.chatgpt.com/docs/extend/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">OpenAI Codex MCPドキュメント</a></li>
</ul>
</section>

</div>
