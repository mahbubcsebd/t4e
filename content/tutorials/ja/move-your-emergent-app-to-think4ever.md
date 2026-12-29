---
title: 'EmergentアプリをThink4Everに移行してProduction Hardeningレポートを取得する'
seoTitle: 'EmergentからThink4Everへ：Production Hardening'
date: '2026-12-17'
description: 'EmergentアプリのコードをエクスポートしてThink4Everに取り込むと、スコア、根拠付きの指摘、修正案を含むProduction Hardeningレポートを取得できます。'
author: 'Sunil'
category: 'マイグレーション'
readTime: '約6分'
hideThumbnail: true
---

<section>
<p class="mt-4">コードのエクスポートもインポートも一度だけで、9つのレビューエージェントがチェックします。準備度スコア、各チェックの判定、指摘の根拠となるファイルが得られます。</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-summary.png" width="1511" height="636" alt="サンプルレポートの本番準備状況サマリー：スコア33、評価E、不合格14件、警告20件、合格2件、対象外3件" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">始める前に</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>有料プランのEmergentプロジェクト。無料プランではファイルは表示されますが、受け渡されません。</li>
<li>GitHubアカウント</li>
<li>Think4Everアカウント。<a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.comで登録</a>できます。無料プランのThink Freeはプラットフォーム料金がなく、500クレジットと1プロジェクトが含まれ、ご自身のAIキーで利用します。</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">移行されるもの</h2>

<p class="mt-4">移行されるのはコードだけです（ReactのWeb部分とPythonサーバー）。レポートの取得にMongoDBのセットアップは不要です。</p>
<p class="mt-4">レコード、アップロードファイル、EmergentのAIキーとサインインページはEmergentに残ります。</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ1：Emergentからコードを取り出す</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Emergentでプロジェクトを開きます。</li>
<li>メッセージ欄の左下にある<strong>+</strong>を押し、<strong>Save to GitHub</strong>を選びます。</li>
<li>EmergentにGitHubアカウントの利用を許可し、リポジトリを選択または作成して<strong>Save</strong>を押します。ブランチを求められた場合は控えておきます。</li>
<li>GitHubでリポジトリを開きます。<strong>公開</strong>リポジトリならアドレスをコピーします。<strong>非公開</strong>なら<strong>Code → Download ZIP</strong>を選びます。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-save-to-github.png" width="1234" height="421" alt="Save to GitHubを示したEmergentのメッセージ欄のプラスメニュー" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Save to GitHubはメッセージ欄の+メニューにあります。</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ2：コードをThink4Everに取り込む</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Think4Everで新しいプロジェクトを作成します。最初の画面で<strong>Production hardening</strong>を探し、<strong>Harden a project</strong>を選びます。</li>
<li>コードの取得元を選びます。
<ul class="list-disc pl-6 mt-2 space-y-2">
<li>公開リポジトリは<strong>Public GitHub URL</strong>。アドレスを貼り付け、保存先のブランチを選びます。</li>
<li>非公開リポジトリは<strong>Upload a ZIP</strong>。ステップ1のZIPを選びます。</li>
</ul>
</li>
<li><strong>Import</strong>を押します。</li>
</ol>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/think4ever-onboarding.png" width="1256" height="424" alt="Production hardeningカードを示したThink4Everの最初の画面" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Analyze existing codeではなく、Production hardeningを選びます。</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/hardening-import-options.png" width="1512" height="684" alt="Upload a ZIPとPublic GitHub URLを示した、強化対象コードの指定画面" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">ZIPか公開GitHubアドレスを選びます。</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/upload-zip.png" width="852" height="330" alt="ファイルを選択し、Importボタンを示したZIPアップロード画面" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">ZIPの場合はファイルを選んでからImportを押します。</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ3：レビューを実行する</h2>

<p class="mt-4">レビューはインポート後に自動で始まります。Think4Everはまず、技術構成（React、Python、MongoDB）、業務フロー、ロール、権限、データオブジェクトといったアプリの全体像を整理します。</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/building-concept.png" width="724" height="160" alt="メッセージ：コードベースからコンセプトを構築中で、直後にProduction Hardeningレビューが始まります" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">続いて9つのレビューエージェントが分野ごとにチェックリストを確認します。セキュリティ、構成と環境、信頼性とエラー処理、データとデータベース、可観測性、性能と拡張性、ビルド・デプロイ・運用、テストと品質、プライバシーとコンプライアンスです。</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/review-in-progress.png" width="1512" height="696" alt="進捗44%のレビュー画面。完了した分野にチェックが付き、結果がリストに表示されています" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">分野が終わるごとに結果が表示されます。ウィンドウを閉じてもレビューは続きます。</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>.envの値はレビューの対象外です。</strong>レビューエージェントが見るのは変数名だけです。リポジトリ全体がモデルに送信されることはありません。</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ4：レポートを読む</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>まず上部のサマリーを確認します。スコアと評価、状態別のチェック数、緊急度の高い問題が表示されます。</li>
<li>チェックリスト上のフィルターを使います。まず<strong>Failed</strong>、次に<strong>Warnings</strong>を開きます。</li>
<li>チェックを開くと、指摘内容、該当するファイルと行、推奨される修正が確認できます。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-checklist.png" width="890" height="758" alt="不合格、警告、合格、対象外のフィルターがあるレポートのチェックリスト（セキュリティ項目）" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">別のアプリのサンプルレポートのチェックリスト。上部にフィルターがあります。</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">各ステータスの意味</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Passed（合格）</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">コードから要件を満たしていることが確認できます。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Warning（警告）</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">一部のみ満たしています。重大度が付きます。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Failed（不合格）</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">満たしていません。重大度が付きます。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Not applicable（対象外）</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">アプリに該当しません。スコアに含まれません。</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">各評価の意味</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900">評価</th><th class="py-3 px-4 font-semibold text-gray-900">スコア</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top">A</td>
<td class="py-3 px-4 text-gray-800 align-top">90以上</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">B</td>
<td class="py-3 px-4 text-gray-800 align-top">75～89</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">C</td>
<td class="py-3 px-4 text-gray-800 align-top">60～74</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">D</td>
<td class="py-3 px-4 text-gray-800 align-top">40～59</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">E</td>
<td class="py-3 px-4 text-gray-800 align-top">40未満</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">スコアの計算方法</h3>

<p class="mt-4">合格は1、警告は0.5、不合格は0として数えます。スコアは、その合計を評価対象チェック数に対する割合で表したものです。</p>

<p class="mt-4">サンプルレポートは合格2件、警告20件、不合格14件です。(2 + 10) ÷ 36 = <strong>33</strong>。重大度はスコアに影響しません。修正の優先順位の判断に使ってください。</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Emergentアプリで特に注意すべき点</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>データベースアクセス：</strong>MongoDBの接続文字列やパスワードの扱いに関する指摘は緊急として対応してください。</li>
<li><strong>サインイン：</strong>Emergentのサインインページを使っている場合は、独自のページを用意してください。ページとデータが保護されているかはセキュリティの指摘で分かります。</li>
<li><strong>アップロードと定期実行：</strong>ここでの信頼性やデータの指摘は、多くの場合、ファイルストレージの追加か処理の移設を意味します。</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ5：指摘を修正する</h2>

<p class="mt-4">開いたチェック内の<strong>Fix this check</strong>で1件ずつ修正できます。レポート下部の<strong>Fix findings</strong>を押すと、不合格のすべてと重大度が高い以上の警告を、一度に最大12件まで送れます。</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-this-check.png" width="754" height="630" alt="指摘、根拠、推奨事項とFix this checkボタンを示した、開いたチェック" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">開いたチェック：指摘、根拠、推奨事項、Fix this check。</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-findings.png" width="1512" height="42" alt="修正可能な指摘数とFix findingsボタンを示したレポート下部のバー" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Fix findingsは重要なものをまとめて送ります。</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">修正の担当を選ぶ</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900"></th><th class="py-3 px-4 font-semibold text-gray-900">Think4Everエージェント（DEVモード）</th><th class="py-3 px-4 font-semibold text-gray-900">MCP経由のご自身のコーディングツール</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>作業内容</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">変更予定を確認し、<strong>Confirm &amp; Apply</strong>か<strong>Reject</strong>を押します。</td>
<td class="py-3 px-4 text-gray-800 align-top">修正依頼をClaude Code、Cursor、CodexなどのMCPツールにコピーします。</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>コードが変わる場所</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Think4Everのワークスペース</td>
<td class="py-3 px-4 text-gray-800 align-top">ローカルコピー</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>費用</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Think4Everクレジット</td>
<td class="py-3 px-4 text-gray-800 align-top">ご自身の契約分（クレジット不要）</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>次のレビュー前に</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">作業不要</td>
<td class="py-3 px-4 text-gray-800 align-top">変更したコードを再インポートしてください。そうしないと古いコードが評価されます。</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/choose-fixer.png" width="787" height="811" alt="修正方法の選択：Claude Code、Cursor、Codex、またはDEVモードのThink4Everエージェント" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">ご自身のツールかThink4Everエージェントを選びます。</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/confirm-and-apply.png" width="502" height="811" alt="ファイルごとの変更予定と、Reject・Confirm and Applyボタン" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">計画にはすべてのファイルが表示されます。確認するまで何も変わりません。</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>修正はEmergentに自動では反映されません。</strong>エージェントは代わりにコミットしません。保存するには<strong>Version Control</strong>ウィンドウからコミットしてプッシュします。Emergentでも開発を続ける場合は、再びSave to GitHubを使う前にGitHubの最新版を取り込み、競合を防いでください。</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ6：再実行してレポートを出力する</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li><strong>Run again</strong>を押します。新しいレビューで修正の効果を確認できます。</li>
<li>履歴で過去の実行結果と新しいスコアを比較します。</li>
<li>結果に満足するまでステップ5と6を繰り返します。</li>
<li><strong>PDF</strong>を押してレポートを出力し、共有します。</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/run-again-pdf.png" width="766" height="290" alt="Run againへの矢印とPDFボタンを示したレポート上部" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Run againとPDFはレポートの右上にあります。</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ7：アプリを公開する</h2>

<p class="mt-4">アプリはまだオンラインになっていません。<strong>Publish App</strong>を開き（Dev Modeでは<strong>Run</strong>メニュー、Design Modeでは<strong>MCP &amp; Tools</strong>の中にあります）、アドレスを選んで<strong>Publish</strong>を押します。1～2分かかり、アプリはHTTPSで動きます。アプリがSupabaseを使っている場合は、同じウィンドウで接続してください。残しておく各プロジェクトは毎月90クレジットを使います。Think Freeには1プロジェクトが無料で含まれます。</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">知っておきたいこと</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>レビューが読むのはコードだけです。</strong>アプリのビルド、実行、テストは行わず、データベースの設定も参照できません。400 KBを超えるファイルは読み込まれません。</li>
<li><strong>SOC 2認証ではありません。</strong>確認した内容の証跡です。SEC-03、SEC-09、PRIV-01、PRIV-02は、SOC 2やGDPRの審査で確認される統制をカバーします。</li>
<li><strong>セキュリティスキャンやペネトレーションテストの代わりにはなりません。</strong>レポートと併用してください。</li>
<li><strong>自動化できます。</strong><code>agents:submit</code>スコープを持つトークンで<code>POST /v1/projects/{id}/hardening/run</code>を呼び出します。結果の参照には<code>projects:read</code>が必要です。</li>
</ul>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">質問</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>レビューにはどのくらい時間がかかりますか。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>コードによります。サンプルレポートは86ファイルで3分45秒でした。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>どのくらいの頻度で実行すべきですか。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>修正のたび、そしてリリースの前に実行してください。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Emergentの無料プランでもできますか。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>できません。Save to GitHubには有料プランが必要です。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>レコードやアップロードは移行されますか。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>いいえ。取り込まれるのはコードだけです。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4EverはEmergentと提携していますか。</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>いいえ。</p>
</div>
</details>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">関連情報</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><a href="https://think4ever.com/docs/production_hardening/" class="text-blue-600 hover:underline">Production Hardeningのドキュメント</a></li>
<li><a href="/tutorials/add-co-developers-and-collaborators/" class="text-blue-600 hover:underline">プロジェクトに共同開発者やコラボレーターを追加する方法</a></li>
<li><a href="/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Think4Everで意図からアプリケーションを構築する方法</a></li>
<li><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Think4Everと他のAIアプリビルダーを比較する</a></li>
</ul>

</section>
