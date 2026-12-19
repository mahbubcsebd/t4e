---
title: '手順ガイド：バイブコーディングで作ったアプリを本番環境対応にする'
date: '2026-10-15'
seoTitle: "バイブコーディング製アプリを本番環境対応にする方法（チェックリスト）"
description: 'AIが構築したアプリケーションをセキュリティ、設定管理、信頼性、データ、デプロイメントなど全9つの柱から包括的に監査し、本番環境への公開前に不足している要件を特定して、承認制の修正フローにより安全かつ確実に修正・強化する実践手順を解説します。'
category: '開発'
readTime: '約6分'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<p class="mb-6"><a href="#step-by-step" class="text-blue-600 hover:underline font-medium">理由はすでに把握済みですか？ステップバイステップ手順へスキップ &rarr;</a></p>

<h2 class="text-2xl font-bold text-gray-900 mb-4">なぜバイブコーディング製アプリはそのままではエンタープライズ用途に使えないのか</h2>

<p>LovableやEmergentのようなAIアプリビルダーを使えば、アイデアをわずか数時間で動くアプリに変えられます。そのスピードは、すべてのユーザーが正しく操作し、あらゆるサービスが応答し、トラフィックも低い状態という<strong>正常系（ハッピーパス）</strong>だけを構築することで生まれています。しかしエンタープライズアプリケーションは、悪用、依存サービスの障害、トラフィックの急増に耐え、後から引き継ぐエンジニアが保守し続けられるものでなければなりません。</p>

<p class="mt-4">デモを素早く動かすため、バイブコーディング製アプリではエンタープライズシステムでは許されない近道が取られがちです：</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>フロントエンドがデータベースと直接通信している。</strong> ブラウザがデータを直接読み書きし、データベースの行レベルルールだけで保護されている状態です。ビジネスロジックを強制し、権限を確認し、入力を検証するサーバー層が存在しません。</li>
<li><strong>信頼の根拠がブラウザ側にある。</strong> ユーザーID、ロール、価格などがクライアント側から送信されており、ユーザーが改ざんできてしまいます。</li>
<li><strong>シークレットや設定がハードコードされている。</strong> APIキーがコード内に直書きされ、環境ごとの設定分離も行われていません。</li>
<li><strong>失敗時が未処理のまま。</strong> リトライ、フォールバック、分かりやすいエラーメッセージがなく、スタックトレースがユーザー画面へ漏洩します。</li>
<li><strong>何が起きているか誰も把握できない。</strong> 構造化ログ、エラートラッキング、メトリクスが存在しません。</li>
<li><strong>1人のユーザーしか想定されていない。</strong> インメモリ状態が複数サーバー構成で破綻し、一覧取得もページネーションされていません。</li>
<li><strong>本番運用への道筋がない。</strong> バージョン管理されたデータベースマイグレーション、CIパイプライン、バックアップ、テスト、運用手順書がありません。</li>
</ul>

<p class="mt-4">各ビルダー独自の公開前スキャンも役に立ちますが、チェック対象は単一プラットフォームのセキュリティ設定にとどまります。設定管理、信頼性、データ、可観測性、パフォーマンス、デプロイ、テスト、プライバシーといった広範なエンタープライズ要件までは網羅していません。</p>

<p class="mt-4"><strong>Think4Ever Production Hardening</strong>はそのギャップを埋めます。Lovable、Emergent、コーディングエージェント、あるいは従来の開発チームによるコードかを問わず、あらゆるコードベースを本番環境対応チェックリストに対して監査します。スコアと、すべての指摘に対する根拠箇所の引用、さらに変更前にあなたが承認できる修正案を取得できます。</p>

<p class="mt-4">関連情報：<a href="/ja/blog/from-prototype-to-production-think4ever-hardening/" class="text-blue-600 hover:underline">プロトタイプから本番環境へ</a>および<a href="/docs/production_hardening/" class="text-blue-600 hover:underline">Production Hardeningドキュメント</a>。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Production Hardeningでチェックする項目</h2>

<p>レビューは9つの柱（ピラー）で構成され、各柱に専用のレビュアーエージェントとチェック項目セットが割り当てられます。</p>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200">柱（ピラー）</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">項目数</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">バイブコーディング製アプリでよくあるギャップ</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">セキュリティ</td>
<td class="p-3 border border-gray-200">11</td>
<td class="p-3 border border-gray-200">緩すぎる行レベルセキュリティ、サーバー側認可の欠如、脆弱なセッション管理、露出したシークレット、レート制限やセキュリティヘッダの欠落</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">データとデータベース</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">バージョン管理されたマイグレーションなし、無制限の接続、制約やインデックスの欠如、バックアップなし</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">可観測性</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">構造化ログ、相関ID、エラートラッキング、メトリクスの欠如</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">信頼性とエラーハンドリング</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">未処理の例外、スタックトレースの漏洩、依存サービス障害時のフォールバック欠如</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">パフォーマンスとスケーラビリティ</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">複数インスタンス間で壊れるインメモリ状態、ページネーションなしの一覧、N+1クエリ、リクエスト内での重い同期処理</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">ビルド・デプロイ・運用</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">バージョン未固定のランタイム、CIパイプラインなし、シークレットを焼き込んだroot権限コンテナ、運用手順書なし</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">構成と環境</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">ハードコードされたパラメータ、未検証の環境変数、構成ドリフト</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">テストと品質</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">自動テストカバレッジの不足または皆無</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">プライバシーとコンプライアンス</td>
<td class="p-3 border border-gray-200">2</td>
<td class="p-3 border border-gray-200">個人データの最小化・暗号化不足、削除経路の欠如、機密操作の監査証跡なし</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">各柱には、ID、チェックが求める要件、既定の重要度をまとめた専用チェックリストがあります。最大のボリュームを持つのがセキュリティの柱です：</p>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-1.jpg" alt="セキュリティ柱のチェックリスト（SEC-01〜SEC-11）" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">全9本の柱のチェックリストは<strong>Full checklist</strong>タブで確認できます。</p>

<p class="mt-4">各チェックには4段階のいずれかの結果が付与され、その根拠となる理由と該当ファイル・行範囲が併記されます：</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Passed：</strong> チェック要件を満たしています。</li>
<li><strong>Warning：</strong> 部分的なギャップがあります（重要度付き）。</li>
<li><strong>Failed：</strong> 明確なギャップがあります（重要度付き）。</li>
<li><strong>Not applicable：</strong> お使いの技術スタックには該当しない項目です（例：クライアントから直接公開されるDBがない場合の行レベルセキュリティ）。</li>
</ul>

<p class="mt-6"><strong>本番環境対応スコア（Production Readiness Score）</strong>は、該当するチェック全体のうち合格した割合（Warningは0.5として計算）で算出され、AからEまでのグレードが付きます：</p>

<div class="my-6 p-4 bg-gray-50 rounded-xl border border-gray-200 font-mono text-sm text-gray-800 overflow-x-auto whitespace-pre-wrap">
\text{score} = 100 \times \frac{\text{passed} + 0.5 \times
\text{warnings}}{\text{passed} + \text{warnings} + \text{failed}}
</div>

<p class="mt-4">重要度（Severity）はスコア自体には影響しません。どの順番で修正すべきかを決める基準になります。</p>

<figure class="my-8 max-w-md mx-auto">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-2.jpg" alt="本番環境対応評価スケール（A〜E）" class="w-full h-auto" />
</div>
</figure>

<p class="mt-6"><strong>ブログで紹介した実例：</strong> Lovableで構築されたReactメッセージングアプリ<strong>Natter</strong>（86ファイル）は6分未満でレビューが完了し、<strong>スコア57、グレードD</strong>と判定されました。最優先の指摘事項は、ユーザー識別情報が完全にブラウザ側から送信されており、誰でも別ユーザーになりすませる点でした。このアプリにはデータベースがなかったため、行レベルセキュリティだけを見るスキャンでは何も見つからなかったはずです。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-3.jpg" alt="NatterのProduction Hardeningレビュー" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8" id="step-by-step"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-6">ステップバイステップ手順</h2>

<h3 class="text-xl font-bold text-gray-900 mb-4">ステップ1：ハードニングプロジェクトを開始する</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Everのオンボーディング画面（<em>"What do you need to understand or change?"</em>）で、<strong>Production hardening &rarr; Harden a project</strong>を選択します。</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-4.jpg" alt="オンボーディング画面でProduction hardeningを選択" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>
<strong>次の3通りのいずれかでコードベースを取り込みます：</strong>
<ul class="list-disc pl-5 space-y-2 mt-2">
<li><strong>Upload a ZIP：</strong> ソース管理アカウントを接続せずにローカルプロジェクトをそのまま取り込みます</li>
<li><strong>Public GitHub URL：</strong> 公開リポジトリのURLを貼り付けてブランチを選択します</li>
<li><strong>Connect a repository：</strong> 認証情報を使ってGitHub、GitLab、Bitbucket、Git、またはSVNリポジトリを連携します</li>
</ul>
<p class="mt-2">LovableまたはEmergentのアプリでは、同期先のGitHubリポジトリを接続するか、コードをZIPとしてエクスポートしてアップロードしてください。</p>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-5.jpg" alt="ハードニング対象のコードベースを取り込む" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">ステップ2：Think4Everにシステムをマッピングさせる</h3>

<p>Think4Everは技術スタックを検出し、ビジネスフロー（各ステップのロール、画面、データを含む）、ロールと権限、データオブジェクトからなるプロジェクトのコンセプトを構築します。チェックはこのマップを基準に採点されるため、レビューは単にコードの表面を見るだけでなく「アプリが本来何をする設計なのか」を理解したうえで評価を行います。マッピングが完了するまでレビューは待機します。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-6.jpg" alt="コードベースからコンセプトを構築中" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">ステップ3：レビューを実行する</h3>

<p>柱ごとに1体ずつのレビュアーエージェントが担当チェックを実行します。各エージェントはコンセプトサマリー、ファイルツリー、および依存関係マニフェスト、Dockerfile、CI設定、README、エントリーポイントといった主要ファイルを読み込み、必要に応じて追加のソースファイルを要求します。進捗はリアルタイムで更新され、実行中にウィンドウを閉じても処理は続行されます。</p>

<p class="mt-4">このレビューは<strong>ソースコードの静的解析（静的読み取り）</strong>です。アプリをビルド、起動、実行することはありません。<code>.env</code>ファイル内の値はレビュアーから隠蔽され、変数名のみが参照されます。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-7.jpg" alt="本番運用に向けてコードベースをレビュー中" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">ステップ4：レポートを読む</h3>

<p>レポートヘッダーにはスコアとグレード、ステータスごとのチェック件数、最優先課題の平易なサマリー、検出された技術スタック、スキャン済みファイル数、使用モデルが表示されます。<strong>Report Filters</strong>を使うと、Failed、Warning、Passed、Not Applicableの各チェックを絞り込めます。すべての結果に根拠となるファイル名と行番号が引用されます。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-8.jpg" alt="本番環境対応スコアと指摘サマリー" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">チームや監査担当者向けにレポートを出力したい場合は<strong>PDF</strong>ボタンをご利用ください。過去の実行結果もレビュー履歴に保持されます。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-9.jpg" alt="完全なレビューレポートとRun again" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">ステップ5：指摘事項を修正する</h3>

<p><strong>Fix findings</strong>をクリックすると、すべての不合格チェックに加え、CriticalおよびHigh重要度の警告を一度に最大12件まで修正対象にできます（単一の指摘だけを修正したい場合は<strong>Fix this check</strong>を使用します）。続いて、誰に修正作業を行わせるかを選択します：</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-10.jpg" alt="Fix findingsをクリック" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-11.jpg" alt="指摘事項の修正方法を選択" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200"></th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Think4Ever 開発エージェント</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">お使いのコーディングエージェント</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">実行方法</td>
<td class="p-3 border border-gray-200">Think4Ever内のDEVモードで実行</td>
<td class="p-3 border border-gray-200">修正依頼をClaude Code、Cursor、またはCodexにコピー</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">変更統制</td>
<td class="p-3 border border-gray-200">新規作成・変更・削除される全ファイルと各変更が解消するチェック項目を計画として提示。<strong>Confirm &amp; Apply</strong>をクリックするまで一切変更されません</td>
<td class="p-3 border border-gray-200">お使いのツール自身の承認ルールに従ってローカルコピーを編集</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">コスト</td>
<td class="p-3 border border-gray-200">Think4Everクレジットを消費</td>
<td class="p-3 border border-gray-200">自身のサブスクリプションを使用（Think4Everクレジット不要）</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">結果の保存</td>
<td class="p-3 border border-gray-200">ワークスペースファイルへ書き込み。<strong>Version Control</strong>からコミット・プッシュ可能</td>
<td class="p-3 border border-gray-200">レビューを再実行する前に、修正済みコードをThink4Everへ再インポート</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-12.jpg" alt="予定変更内容を確認してConfirm and Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">外部ツール向けの修正依頼には、指摘内容、根拠箇所、推奨対策、そして詳細結果と採点ルールを取得するためのThink MCP呼び出しが含まれています。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">ステップ6：すべてのリリース前に再実行する</h3>

<p>修正を1サイクル終えるごと、および毎回のリリース前に<strong>Run again</strong>をクリックしてください。再実行によって修正が反映されたかを確認し、再び紛れ込んだシークレットや誤って外された認可チェックなどのデグレード（リグレッション）を検出できます。REST API（<code>POST /v1/projects/{id}/hardening/run</code>）やMCP経由で、たとえばCIパイプラインから実行を開始することも可能です。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">本番環境リリースまでの推奨パス</h2>

<ol class="list-decimal pl-6 space-y-2 mt-4">
<li>使用しているビルダー独自のセキュリティスキャン（例：Lovableの公開前チェック）を実行する。</li>
<li>Think4Everですべての9つの柱にわたってアプリをハードニングする。</li>
<li>すべてのリリース前にThink4Everのレビューを再実行する。</li>
<li>メジャーリリースの前にはペネトレーションテスト（侵入テスト）を実施する。</li>
</ol>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">FAQ</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>ビルダー組み込みのスキャンを置き換えるものですか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>いいえ、併用してください。Production Hardeningはセキュリティだけでなく全9本の柱を網羅しており、あらゆる出所のコードに対して機能します。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>レポートはSOC 2認証になりますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>いいえ。チェック内容と発見事項の証跡となるためSOC 2やGDPRの監査対応には役立ちますが、独立した外部監査人による保証証明ではありません。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>ペネトレーションテストの代わりになりますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>いいえ。アプリを実行せずソースコードを読み取ってチェックするため、メジャーリリースの前にはペネトレーションテストも実施してください。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>自分のコードはどのように扱われますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>レビューはThink4Everワークスペースに取り込まれたコピーだけを参照し、あなたのPCや元リポジトリに直接接続することはありません。レビュアーはサマリー、ファイルツリー、限定された一部ファイルのみを参照し、<code>.env</code>の値は隠蔽されます。400 KBを超えるファイルは読み取られません。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>修正作業はすべてThink4Everの中で行う必要がありますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>いいえ。指摘事項をClaude Code、Cursor、Codexへ送り、Think4Everのクレジットを使わずに自分の環境で修正できます。接続手順は<a href="/ja/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">手順ガイド：Thinkで設計し、Claudeでコーディングする</a>をご覧ください。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>修正後にスコアは上がりますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>レビューを再実行してください。各実行ごとに独自のスコアと判定結果が保存されるため、改善の推移を確認したりデグレードを見つけたりできます。</p>
</div>
</details>
</div>
</section>

</div>
