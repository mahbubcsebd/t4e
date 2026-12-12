---
title: "ブループリントを実務に活かす"
description: "Think4Everが生成する要件定義・フロー・ビジネスルール・データ・アーキテクチャ・UI設計・本番環境対応度レポートなどの設計アーティファクト一式を、SDLCの6つのフェーズと各ロールの視点から最大限に活用する実践方法を詳しく解説します。"
category: "設計と構築"
readTime: "約8分"
hideThumbnail: true
image: "/images/tutorials/design-artifacts-guide/concept-ready.jpg"
date: "2026-03-20"
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">概要</h2>
<p>Think4Everのあらゆるプロジェクトは「生きたブループリント」を生成します。要件、フロー、ルール、データ、アーキテクチャ、そして画面設計がすべて結びつき、レビュー可能な形でまとめられています。<strong>本ガイドは、それらのアーティファクトを手にした後に「どう活用するか」に焦点を当てています</strong>：デリバリーの各フェーズでどれが重要になるのか、誰がどれを最初に開くべきか、そしてそれによってチームの手間がどれだけ省けるかを解説します。</p>

<div class="my-6 p-4 rounded-xl bg-[#1D63E0]/5 border border-[#1D63E0]/15 flex flex-wrap gap-2 items-center text-sm text-gray-700">
<span class="font-semibold text-gray-900">デリバリーの流れ：</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">ビジネス意図</span>
<span class="text-gray-400">または</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">既存コード</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-[#FF7A1A] text-white font-semibold text-xs shadow-sm">生きたブループリント</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">任意のエージェントで実装</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">検証とハードニング</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">安全な変更</span>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="why">
<h2 class="text-2xl font-bold text-gray-900 mb-4">AIがコード生成を安価にした今、ブループリントが正しさを保つ</h2>

<p>コーディングエージェントはそのセッション内にある情報だけをもとに作業します。人間のメンバーはそれぞれシステムの一部だけを見ています。Think4Everの設計アーティファクトは、その両者がともに参照する共有された記録であり、要件レビューで下した意思決定がそのまま3週間後のエージェントの実装基準になります。</p>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">明快さ（Clarity）</h3>
<p class="text-sm text-gray-600">全員が同じシステムを各自の役割に適したビューで確認できます。アナリストにはフロー、エンジニアにはERD、経営リーダーには対応度スコアといった形です。</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">一貫性（Coherence）</h3>
<p class="text-sm text-gray-600">あらゆるエージェントと開発者が、MCP経由でClaude Code、Cursor、Codex、またはThink4Ever自身のエージェントに取り込まれる同一のレビュー済み仕様をもとに構築します。</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">統制（Control）</h3>
<p class="text-sm text-gray-600">変更が承認済みのルールやフローと照合されてから適用されるため、競合や矛盾は本番環境ではなくレビューの段階で露見します。</p>
</div>
</div>

<p class="mt-4">一文のビジネス意図から始める（<a href="/docs/create_project/" class="text-blue-600 hover:underline">Design from intent</a>）場合でも、既存リポジトリから始める（<a href="/docs/analyze_code/" class="text-blue-600 hover:underline">Analyze existing code</a>）場合でも、まったく同じアーティファクトが出力されます。だからこそライフサイクル全体を通じて機能し、新規開発と引き継ぎシステムの両方を同じ形式で表現できるのです。</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="catalog">
<h2 class="text-2xl font-bold text-gray-900 mb-4">ブループリントに含まれるものと、それぞれが答える問い</h2>

<p>5つのファミリーにわたる13種類のアーティファクトで構成されています。各カードは、それが決着をつける問い、活用方法、そして誰にとって最も価値があるかを示しています。</p>

<div class="space-y-8 mt-6">

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">1. 意図（Intent） <span class="text-sm font-normal text-gray-500 ml-2">何を作るのか、そして誰のために作るのか？</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">要件（Requirements）</h4>
<span class="text-xs text-gray-500">タブ &middot; Requirements</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;誰かがコードを書く前に、ゴールについて合意できているか？&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">含まれる内容</strong> 目的と回答からThinkBrainが生成し、あなたが承認したゴール、ユーザーロール、エピック、機能、ユーザーストーリー。</div>
<div><strong class="text-gray-900 block font-semibold">活用方法</strong> 不要なスコープのチェックを外してMVPを確定し、後続のすべてのアーティファクトが依拠する単一の起点を作ります。</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">主な利用者：</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">ビジネスマネージャー</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">経営リーダー</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">コンセプトマップ（Concept map）</h4>
<span class="text-xs text-gray-500">タブ &middot; Concept</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;大きな構成要素は何であり、どうつながっているか？&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">含まれる内容</strong> モジュールごとに整理された全画面・構成ブロックのコンセプトブロック（平易な説明、項目、アクション、接続、ロードマップフェーズ付き）。</div>
<div><strong class="text-gray-900 block font-semibold">活用方法</strong> 設計の機能的網羅性を確認し、依存関係を把握し、コードを読まずに新メンバーをオンボーディングします。</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">主な利用者：</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">アーキテクト</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">開発者</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">ビジネスマネージャー</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">機能アーキテクチャ（Functional architecture）</h4>
<span class="text-xs text-gray-500">タブ &middot; Functional Architecture</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;このアプリケーションはエンドツーエンドで実際に何をするのか？&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">含まれる内容</strong> 1つのアプリケーションコンセプトとしてエンドツーエンドでマッピングされた全画面と全フロー。</div>
<div><strong class="text-gray-900 block font-semibold">活用方法</strong> 1つの画面でステークホルダーに製品全体を説明したり、コードを開かずに既存アプリを理解したりするために使います。</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">主な利用者：</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">ビジネスマネージャー</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">アーキテクト</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">パートナー</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">2. 振る舞い（Behavior） <span class="text-sm font-normal text-gray-500 ml-2">どう動作すべきか、そして常に成り立つべき条件は何か？</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">ビジネスフロー（Business flows）</h4>
<span class="text-xs text-gray-500">タブ &middot; Business Flows</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;ユーザーがこの操作をしたとき、段階的に何が起きるのか？&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">含まれる内容</strong> トリガーから結果までの各プロセス：アクター、番号付きステップ、分岐判断、成功・失敗パス、操作対象データ。</div>
<div><strong class="text-gray-900 block font-semibold">活用方法</strong> 開発前にUX上の抜け漏れを見つけ、成功・失敗パスからそのままテストシナリオを導出します。</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">主な利用者：</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">ビジネスマネージャー</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">開発者</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">ビジネスルール（Business rules）</h4>
<span class="text-xs text-gray-500">タブ &middot; Business Rules</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;コードとは独立して、ビジネスを規定するロジックは何か？&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">含まれる内容</strong> 平易な記述と短い式、ルール種別、重要度、ロードマップフェーズ、関連オブジェクト／フロー、違反時の挙動。</div>
<div><strong class="text-gray-900 block font-semibold">活用方法</strong> ビジネスオーナーと一緒にレビューして暗黙のロジックを顕在化させ、変更案が承認された意図に反しないか検証します。</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">主な利用者：</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">ビジネスマネージャー</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">セキュリティ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">開発者</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">ロールと権限（Roles &amp; permissions）</h4>
<span class="text-xs text-gray-500">タブ &middot; Roles &amp; Permissions</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;誰が何を見て、何を実行できるのか？&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">含まれる内容</strong> ユーザー種別と許可される操作。フロントエンドおよびAPI向けのアクセス制御リストを形成します。</div>
<div><strong class="text-gray-900 block font-semibold">活用方法</strong> コードが存在する前にアクセス範囲を確定し、その後はそのリストを基準にテストや監査を行います。</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">主な利用者：</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">セキュリティ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">アーキテクト</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">3. 構造（Structure） <span class="text-sm font-normal text-gray-500 ml-2">何で構成され、データはどこへ流れるのか？</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">データオブジェクト（Data objects）</h4>
<span class="text-xs text-gray-500">タブ &middot; Data Objects</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;このシステムを構成する主要なエンティティは何か？&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">含まれる内容</strong> フィールド・型・キーを持つエンティティ、およびリレーションシップ（例：ペットはカテゴリに属し、ペットごとに複数注文がある）。</div>
<div><strong class="text-gray-900 block font-semibold">活用方法</strong> すべてのエージェントへ正確なスキーマを与え、誰かが独自の推測スキーマを捏造するのを防ぎます。</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">主な利用者：</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">開発者</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">アーキテクト</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">統合マップとAPI（Integration maps &amp; APIs）</h4>
<span class="text-xs text-gray-500">タブ &middot; Integrations</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;システムの外部とは何とやり取りしているか？&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">含まれる内容</strong> 外部システム（決済、AIモデル、認証基盤）、データ交換ポイント、APIエンドポイント、ライフサイクルイベント、設定情報。</div>
<div><strong class="text-gray-900 block font-semibold">活用方法</strong> サードパーティリスクや契約仕様の変更を早期に発見し、必要な環境設定を計画します。</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">主な利用者：</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">アーキテクト</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">セキュリティ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">開発者</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">技術アーキテクチャと図表</h4>
<span class="text-xs text-gray-500">Technical Diagrams</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;どのように構築され、データはどのように流れるか？&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">含まれる内容</strong> ソースファイルと紐づいたレイヤー別コンポーネント群、および各種図表（ERD、DFD、セキュリティ図、インフラ図、シーケンス図、スタック図）。</div>
<div><strong class="text-gray-900 block font-semibold">活用方法</strong> 設計判断をレビューし、監査担当者へ説明し、図表を常にコードと同期させ続けます。</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">主な利用者：</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">アーキテクト</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">セキュリティ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">経営リーダー</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">4. 体験（Experience） <span class="text-sm font-normal text-gray-500 ml-2">ユーザーは何を目にするのか？</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">UIデザイン（UI designs）</h4>
<span class="text-xs text-gray-500">タブ &middot; UI Designs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;構築費用を払う前に確認したい：これは私たちが承認したプロダクトか？&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">含まれる内容</strong> コンセプトブロックごとに1画面、全画面のインタラクティブプレビュー、デスクトップ／タブレット／モバイル表示、箇所指定での修正依頼。</div>
<div><strong class="text-gray-900 block font-semibold">活用方法</strong> 見た目と動線について早期に合意を取ります。コーディングエージェントは計画済みUIに沿って1画面ずつ実装します。</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">主な利用者：</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">ビジネスマネージャー</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">開発者</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">経営リーダー</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">5. 提供と保証（Delivery &amp; assurance） <span class="text-sm font-normal text-gray-500 ml-2">何をどの順序で出荷し、公開可能な状態か？</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">要件ドキュメント（Requirements docs）</h4>
<span class="text-xs text-gray-500">Requirements Docs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;ツールにログインしないステークホルダーには何を送ればよいか？&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">含まれる内容</strong> 生きたブループリントから再生成されたコンセプト概要、機能仕様書、技術仕様書、データベース設計書。</div>
<div><strong class="text-gray-900 block font-semibold">活用方法</strong> 実際に構築された内容と一致する正式な仕様書を、スポンサー、クライアント、監査人へ提出します。</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">主な利用者：</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">経営リーダー</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">パートナー</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">ビジネスマネージャー</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">ロードマップフェーズとビルド計画</h4>
<span class="text-xs text-gray-500">Develop the app</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;最初に何を作り、誰がそれを実装するのか？&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">含まれる内容</strong> 設計から導出されたフェーズ群と、各ステップでページ・API・エージェント・対象画面を明記したレビュー可能な実行計画。</div>
<div><strong class="text-gray-900 block font-semibold">活用方法</strong> 段階的にリリースし、実行前に計画を承認し、ステップ単位で進捗を追跡します。</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">主な利用者：</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">ビジネスマネージャー</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">アーキテクト</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">経営リーダー</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">本番環境対応レポート（Production readiness report）</h4>
<span class="text-xs text-gray-500">Production Hardening</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;実ユーザーの前に公開して安全か？&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">含まれる内容</strong> 9つの柱・39項目のチェック結果、指摘事項、対応度スコア、A〜Eグレード、およびMCP経由のFix findings連携。</div>
<div><strong class="text-gray-900 block font-semibold">活用方法</strong> リリースゲートを設け、重要度順に修正を優先付けし、監査した内容の証跡を保持します。</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">主な利用者：</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">セキュリティ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">経営リーダー</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">アーキテクト</span>
</div>
</div>

</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="map">
<h2 class="text-2xl font-bold text-gray-900 mb-4">どのフェーズでどのアーティファクトが力を発揮するか</h2>

<p>ブループリントは設計フェーズだけで棚上げされる成果物ではありません。ほとんどのアーティファクトが構築、テスト、変更のフェーズまで継続して機能します。</p>

<div class="flex flex-wrap items-center gap-6 my-4 p-3.5 bg-gray-50/80 rounded-xl border border-gray-200/80 text-sm">
<span class="text-xs font-bold uppercase tracking-wider text-gray-500">凡例：</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span>
<strong class="text-gray-900 font-semibold">主要：</strong> このフェーズで意思決定を直接主導するアーティファクト
</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span>
<strong class="text-gray-900 font-semibold">補助：</strong> 参照または照合に用いるアーティファクト
</span>
</div>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="bg-gray-50/90 border-b border-gray-200">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 text-left border-r border-gray-200">アーティファクト</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">1 &middot; 探索と定義</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">2 &middot; 設計</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">3 &middot; 構築</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">4 &middot; テストと検証</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">5 &middot; リリースと堅牢化</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center">6 &middot; 運用と変更</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">要件（Requirements）</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">コンセプトマップ</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">機能アーキテクチャ</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">ビジネスフロー</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">ビジネスルール</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">ロールと権限</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="text-gray-300 font-light">&mdash;</span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">データオブジェクト</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">統合マップとAPI</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">技術アーキテクチャと図表</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">UIデザイン</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">要件ドキュメント</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">ロードマップとビルド計画</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">本番環境対応レポート</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="補助"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="主要"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="phases">
<h2 class="text-2xl font-bold text-gray-900 mb-4">ブループリントが真価を発揮する6つの局面</h2>

<p>各フェーズについて、直面している状況、最初に開くアーティファクト、それで何をするか、そしてチームが得られる成果をまとめました。画面例はいずれも実際のThink4Everプロジェクトからのもので、クリックすると拡大表示できます。</p>

<div class="space-y-12 mt-8">

<!-- Phase 1 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">フェーズ1 &middot; 探索と定義（Discover &amp; Define）</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">ビジネス目的を全員が合意できるスコープへ落とし込む</h3>
<p class="text-sm italic text-gray-600 mb-4">アイデア、ブリーフ、またはJiraバックログがあり、会議室にいる全員がそれぞれ少しずつ違う完成像を思い描いている状況です。</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>目的を「達成したい成果」として書く。</strong> 「顧客は返金を申請でき、マネージャーは例外を審査でき、すべての判断が顧客に可視化された状態を保つ」のように記述します。仕様書があれば添付するかJiraからインポートしてください。</li>
<li>Requirements Analysisで<strong>ThinkBrainの質問に答える</strong>。判断がつかない箇所では<em>Let AI decide</em>を選び、後からAIの選択をレビューします。</li>
<li>生成された<strong>Requirementsを一緒にレビューする</strong>：ゴール、ロール、エピック、ユーザーストーリー。スコープ外の項目のチェックを外してから、Approve &amp; Buildを押します。</li>
<li>ビジネスオーナーと一緒に<strong>ビジネスルールを声に出して読み合わせる</strong>。最も暗黙のまま見落とされやすい意思決定こそがルールだからです。</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">得られる成果</span>
後続のあらゆるアーティファクトとすべてのエージェントが根拠とする、承認済みで平易な言葉による製品定義。認識の食い違いがスプリントデモではなく事前のレビューで明らかになります。
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/intent-objective.jpg" alt="ビジネス目的の入力欄と既製ソリューション設計が表示されるアプリケーション設計開始画面" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>成果から始める。</strong> 目的の入力欄に加え、出発点として使える299種類の既製ソリューション設計を用意しています。</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-review.jpg" alt="生成されたユーザーストーリー一覧、チェックボックス、Approve and Buildボタンがある要件レビュー画面" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>構築する前に承認する。</strong> ロール、エピック、ユーザーストーリーのすべてにチェックを付け外しできます。</figcaption>
</figure>
</div>

<!-- Phase 2 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">フェーズ2 &middot; 設計（Design）</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">構築コストを払う前にシステム全体を見渡す</h3>
<p class="text-sm italic text-gray-600 mb-4">要件は承認されました。次の問いは「この設計は網羅的か、一貫しているか、そして実際に構築可能か？」です。</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Concept Readyサマリーを開く。</strong> コンセプトブロック、データオブジェクト、フロー、ルール、統合、ロールの生成件数が表示されます。</li>
<li>主要なジャーニーに沿って<strong>ビジネスフローを辿る</strong>。各分岐判断に成功パスと失敗パスの両方があるか、各ステップが正しいデータに触れているかを確認します。</li>
<li>コンセプトブロックごとに1画面ずつ<strong>UI画面を生成</strong>し、Preview Designsをクリックしてモックアップとして実際に画面遷移を試します。</li>
<li>テックリードと一緒に<strong>アーキテクチャとデータオブジェクトをレビューする</strong>。修正コストがまだ低いこの段階で、チャットまたは直接編集によって気になるところを直します。</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">得られる成果</span>
開発開始前にアプリケーションを360度見渡せる全体像。ビジネス意図、技術仕様、ルックアンドフィール、運用ワークフローが相互につながっているため、1箇所の変更が他の要素にも反映されます。
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-ready.jpg" alt="コンセプトマップ上に重なり、コンセプトブロック・データオブジェクト・フロー・ルール・統合・ロールの件数を示すConcept Readyダイアログ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Concept Ready。</strong> 退職設計プランナーの例では、1段落のビジネス意図から75個のブループリント項目が生成されました。</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-flows.jpg" alt="プロセスステップと分岐を示すビジネスフローキャンバス" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>ビジネスフロー：</strong> ステップごとの分岐判断と操作データを明示。</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/ui-designs.jpg" alt="生成された画面群を一覧表示するUI Designsタブ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>UIデザイン：</strong> コンセプトブロックごとに1つの画面設計を作成。</figcaption>
</figure>
</div>
</div>

<!-- Phase 3 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">フェーズ3 &middot; 構築（Build）</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">すべてのコーディングエージェントに同じレビュー済み仕様を渡す</h3>
<p class="text-sm italic text-gray-600 mb-4">これから複数人の開発者と複数のエージェントが同時にコードを書いていく段階です。</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>誰が構築するか選ぶ。</strong> プラットフォーム上のThink4Everエージェントを使うか、ご自身のサブスクリプションでClaude Code、Cursor、CodexなどのMCP対応ツールを使います。どちらを選んでも、ブループリントは機械可読な仕様として機能します。</li>
<li>MCP &amp; Toolsから<strong>エージェントを一度だけ接続する</strong>。以後は推測に頼る代わりにコンセプト、フロー、ルール、データオブジェクト、画面を直接読み込みます。</li>
<li><strong>ロードマップフェーズごとに計画する。</strong> いま構築したいフェーズだけをチェックし、Draft planをクリックして各ステップのページ・API・データ・担当エージェント・対象画面を確認してからConfirm and runを押します。</li>
<li>計画されたUIに沿って<strong>1画面ずつ構築する</strong>。UIデザインを省いたチームはコーディングツールに画面を即興で作らせることになり、結果の差がはっきりと現れます。</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">得られる成果</span>
エージェントはその場でシステムを思いつきで生成するのではなく、定義されたシステムを実装するようになります。実際のClaude Codeセッションでは、エージェントが23エンティティのERDと名前付きルールをThink4Everから取得し、再説明一切なしで仕様通りにコーディングしました。
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-plan.jpg" alt="ページ・API・担当エージェントを含むビルドステップ一覧を表示する計画レビューダイアログ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>計画をレビューする。</strong> すべてのステップに何を作りどのエージェントが担当するかが明記され、あなたが確定するまで実行されません。</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-choice.jpg" alt="Claude Code、Cursor、Codex、Think4Ever Agentsを選べる構築方法選択ダイアログ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>あなたのエージェントと私たちのブループリント。</strong> 外部ツールはThink4Everのクレジットを消費しません。</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/think-mcp.jpg" alt="Claude Code、Codex、Cursor、VS Code、Gemini CLI、Devinへ接続するThink MCP Server" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Think MCP</strong>があらゆるMCPクライアントへブループリントを供給します。</figcaption>
</figure>
</div>
</div>

<!-- Phase 4 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">フェーズ4 &middot; テストと検証（Test &amp; Verify）</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">書かれたコードではなく、承認した内容に照らしてテストする</h3>
<p class="text-sm italic text-gray-600 mb-4">アプリは動いています。しかしアプリが動くという事実はビルドの結果であって、すべての要件を満たした証明にはなりません。</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>フローをテストシナリオに変える。</strong> 各フローのトリガー、アクター、ステップ、失敗パスはそのままテスト概要になります。</li>
<li><strong>すべてのルールの違反パスをテストする。</strong> ルールには違反時にどうなるべきか（400エラーで拒否、再認証、再フォーマットなど）が厳密に記されているため、期待結果が最初から書かれています。</li>
<li><strong>Roles &amp; permissionsに照らしてアクセスを確認する。</strong> 一度に1ロールずつ権限を検証します。</li>
<li><strong>実装された画面をUIデザインと比較し、</strong> 食い違いがあればブループリントの文脈を添えてタスクとして登録します。</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">得られる成果</span>
承認済みルールからテスト結果まで一本の線で追跡できます。Think4Everサイト自身の例で言えば、「24時間と承認された返金受付期限がコードでは48時間になっていた」といった不整合を顧客からの苦情の前、リリース前に発見できます。
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-rules.jpg" alt="ルール種別、重要度、フェーズ、式、関連オブジェクト・フロー、違反時挙動を示すビジネスルール一覧" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>ビジネスルール（Petstore）。</strong> 「ユーザー名は一意のビジネスキーである」：式 <code>!exists(user, user.username)</code>、登録とプロフィールに紐づき、違反時は400で拒否。</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/flow-detail.jpg" alt="トリガー、アクター、番号付きステップを表示するビジネスフロー詳細パネル" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>フロー詳細。</strong> Pet Search &amp; Discovery：ステータス検証、クエリ実行、一覧または400の返却。これがそのままテストケースになります。</figcaption>
</figure>
</div>

<!-- Phase 5 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">フェーズ5 &middot; リリースと堅牢化（Release &amp; Harden）</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">勘ではなく証拠に基づいてGo / No-Goを判断する</h3>
<p class="text-sm italic text-gray-600 mb-4">誰かが最終承認（サインオフ）をしなければなりません。現在では誰も全体を読み切れていないコードに対して、勘に頼った判断を下しているのが実情です。</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Production Hardeningを実行する。</strong> 柱ごとに1体のレビュアーエージェントがコンセプト、ファイルツリー、コードを読み込み、39項目のチェックを採点します。</li>
<li><strong>最初にサマリーを読む。</strong> チェックリストを見る前に、最優先の修正事項が平易な言葉で示されます。</li>
<li><strong>Fix findingsをクリックして</strong>不合格チェックをThink4EverエージェントまたはMCP経由で自前のエージェントへ渡し、修正後に再実行します。</li>
<li><strong>要件ドキュメントを再構築（Rebuild）し、</strong> スポンサー、クライアント、監査人へ渡す仕様書がリリース内容と一致するようにします。</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">得られる成果</span>
会議での口頭の安心保証ではなく、エクスポートして保管できる対応度スコア、グレード、指摘リストを手に入れられます。
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/readiness-report.jpg" alt="スコア57、グレードD、失敗2、警告15、合格5、およびセキュリティチェックリストを示すNatterの本番環境対応レポート" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Natterの対応度レポート。</strong> 86ファイルを6分未満でレビューし、スコア57・グレードDと判定。最上位の指摘SEC-03はサーバー側認可の欠落であり、接続した誰でも他ユーザーになりすませる状態でした。</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-docs.jpg" alt="Concept Summary、Functional Specification、Technical Specification、Database Designカードが並ぶRequirements Documentsページ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>要件ドキュメント：</strong> それぞれOpenとRebuildを備え、現在のブループリントから再生成されます。</figcaption>
</figure>
</div>

<!-- Phase 6 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">フェーズ6 &middot; 運用と変更（Operate &amp; Change）</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">既存システムを壊すことなく安全に変更する</h3>
<p class="text-sm italic text-gray-600 mb-4">アプリは本番稼働中か引き継がれたものであり、最初の作成者はもういないかもしれません。あらゆる変更にリスクが伴います。</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>コードをマッピングする。</strong> Analyze existing codeを選び、リポジトリとブランチを指定します。元のリポジトリは変更されません。</li>
<li><strong>サマリーでオンボーディングする。</strong> 新しいメンバーはまず画面サマリーとビジネスフローを読み、その後でアーキテクチャを確認します。コードを読み解くよりはるかに高速です。</li>
<li><strong>ブループリント上で変更を計画する。</strong> ブロック、項目、接続、またはフェーズを編集し、どのフロー・ルール・オブジェクトに影響が及ぶかを事前確認します。</li>
<li><strong>外部での変更後に再スキャンする。</strong> Think4Everの外でコードが変更された場合でも、再スキャンによってブループリントをコードと再同期できます。</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">得られる成果</span>
仕様書が存在しなかったシステムからドキュメントを復元し、オンボーディングを高速化し、実装前に変更影響を確認できます。
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-map.jpg" alt="モジュール別に整理されたOpenAPI Petstoreの画面・ブロックアーキテクチャとカスタマージャーニー" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>コードからマッピングされたPetstore。</strong> 4つのモジュールとカスタマージャーニー（認証、閲覧、ペット詳細表示、注文の作成と管理）を可視化。</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/tech-architecture.jpg" alt="レイヤー別にグループ化されたコンポーネントを示すアプリケーション技術アーキテクチャ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">レイヤー別の<strong>技術アーキテクチャ</strong>（各ブロックが対応ファイルへリンク）。</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/edit-block.jpg" alt="フェーズ、項目、接続を含むEdit Blockダイアログ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>ブロックの編集：</strong> フェーズ、項目、および接続。</figcaption>
</figure>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="personas">
<h2 class="text-2xl font-bold text-gray-900 mb-4">同じブループリント、役割ごとに異なる「最初のワンクリック」</h2>

<p>以下のペルソナ分類はプロジェクトのValue and Differentiationドラフトに基づいています。各カードは、その役割の人が本当に求めている問い、最初に開くべきアーティファクト、短い実務ルーティン、そして得られる成果を示しています。</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">経営リーダー &middot; CEO・CIO・CTO・CFO</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;AI開発への投資に対して、しっかり統制を保ちつつ投資対効果を得られているか？&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">最初に開くもの：</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">本番環境対応レポート</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">要件ドキュメント</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">ロードマップフェーズ</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>各リリース候補の対応度スコアとグレードを確認する。</li>
<li>自分がスポンサーとなっているプログラムのConcept Summaryを読む。</li>
<li>予算執行の後ではなく、事前にロードマップフェーズの提示を求める。</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>成果：</strong> チーム・ベンダー・エージェントを横断する1つの統制された記録、社内にとどまり続ける知識、そして監査人や顧客から求められたときにすぐ提示できる証跡。</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;何を作られるかの統制を失わずにAI開発をスケールさせる。&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">ビジネスマネージャー &middot; PdM・BA・デリバリーマネージャー</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;リリースされるものは、私たちが承認した内容と本当に一致しているか？&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">最初に開くもの：</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">要件</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">ビジネスフロー</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">ビジネスルール</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UIデザイン</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>要件を承認し、スコープ外とする項目のチェックを外す。</li>
<li>ステークホルダーと一緒に主要フローを確認し、UIプレビューをクリック操作で確かめる。</li>
<li>各ルールの重要度と違反時挙動を確認し、フェーズごとにビルド計画を承認する。</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>成果：</strong> 出荷物が承認内容と一致し、リリース間際の想定外が減り、ルールからコードまで一直線に追跡可能になります。</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;意図を承認し、その通りに作られたと確信する。&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">アーキテクト &middot; テックリード</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;10体のエージェントがコードを書いているときに、どうすれば設計の一貫性を保てるか？&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">最初に開くもの：</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">技術アーキテクチャ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">データオブジェクト</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">統合マップ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">コンセプトマップ</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>構築開始前にレイヤー別アーキテクチャとERDをレビューする。</li>
<li>チームのエージェントをMCP経由で接続し、全員が同じ契約を読み取るようにする。</li>
<li>変更を承認する前にブループリント上で影響を確認し、各リリースの前にハードニングを実行する。</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>成果：</strong> 単なる文書にとどまらず遵守されるアーキテクチャと、レガシーシステムの安全なリファクタリングおよびモダナイゼーション。</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;あらゆるエージェントを横断して強制される、あなたのアーキテクチャ。&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">開発者（Developer）</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;なぜエージェントを変えるたびにこのプロダクトを一から説明し直さなければならないのか？&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">最初に開くもの：</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">コンセプトマップと概要</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">データオブジェクト</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">ビジネスルール</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UIデザイン</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Claude Code、Cursor、またはCodexをプロジェクトに一度だけ接続する。</li>
<li>コードを書く前にコンセプト、スキーマ、ルールをThink4Everから取得するようエージェントに指示する。</li>
<li>引き継いだリポジトリでは、まずブロック概要とビジネスフローを読む。</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>成果：</strong> 再プロンプトや手戻りの削減、スキーマ捏造の抑止、そして1行ずつ読まなくても未知のコードへ迅速にオンボーディングできる環境。</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;あらゆるエージェントにプロダクトを再説明するのをやめる。&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">QA &middot; セキュリティ &middot; リスク・コンプライアンス</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;これは本来何をするものなのか、そして実際にそう動くと証明できるか？&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">最初に開くもの：</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">ビジネスフロー</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">ビジネスルール</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">ロールと権限</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">対応度レポート</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>フローの失敗パスとルール違反パスからテストケースを作成する。</li>
<li>権限マトリクスに沿って一度に1ロールずつアクセス制御をテストする。</li>
<li>DFD、セキュリティ図、ハードニングレポートをレビュー証跡として活用する。</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>成果：</strong> 自分が書いていないコードに対するドキュメント・データフロー・紐づくルール一覧、および重要度順に並んだ指摘事項。</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;差分だけでなくシステム全体をレビューする。&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">コンサルティング・デリバリーパートナー</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;どうすれば統制の取れた成果物を納品し、きれいに引き継げるか？&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">最初に開くもの：</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">機能アーキテクチャ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">要件ドキュメント</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">ビルド計画</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>最初の1週間でクライアントの既存システムをマッピングする。</li>
<li>スライドではなくブループリント上でスコープとフェーズに合意する。</li>
<li>コードと一緒にブループリントと再生成された仕様書を納品する。</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>成果：</strong> 成果として提供できる再現性の高いデリバリー手法と、クライアントへの確実でクリーンなナレッジ移管。</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;理解し、定義し、構築し、統制する。&rdquo;</p>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="examples">
<h2 class="text-2xl font-bold text-gray-900 mb-4">最初から最後まで：3つの実プロジェクト例</h2>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#1D63E0]/20">意図から</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">AI退職設計プランナー</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">1段落の説明「プロの投資銀行家のように助言する個人向け退職計画アプリ」から開始。詳細ディスカバリーと1度の承認の後、ThinkBrainは以下のブループリントを生成しました。</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">23</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ブロック</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">20</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">データ</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">フロー</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">9</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ルール</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">8</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">外部連携</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ロール</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">3つのロードマップフェーズにまたがり、ログインからシナリオモデリング、管理コンソールまで23画面を生成。エージェントは22ステップの計画を完遂して公開しました。</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#FF7A1A]/20">既存コードから</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">OpenAPI Petstore</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">ペット・注文・ユーザーを扱う公開Spring Boot APIをGitHubからインポート（26ファイル）。設計書は存在しませんでしたが、Think4Everが1つに復元しました。</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">画面</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">フロー</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ルール</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">6</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">オブジェクト</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ロール</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">モジュール</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">「ユーザー名は一意である」「セッショントークンは1時間後に失効する」といったルールが確認しやすい平易な言葉としてそのまま抽出されました。</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">本番環境ハードニング</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Natter メッセージングアプリ</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Lovableで構築されたReactメッセージングフロントエンド。見た目には完成しているように見えましたが、対応度レビューが現実を明らかにしました。</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">57</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">対応度</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">D</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">グレード</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">86</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ファイル</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">2</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">不合格</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">15</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">警告</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">5</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">合格</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">ユーザー識別が完全にクライアント側からの申告任せであり、誰でも別の誰かになりすませる状態でした。Fix findings経由でそのままエージェントへ修正を引き渡しました。</p>
</div>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/structure-map.jpg" alt="コード解析中にドメイン別に埋まっていくProject Structure Map" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Petstoreの解析中にドメイン単位で埋まっていく<strong>構造マップ</strong>。</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/block-summary.jpg" alt="画面の位置づけと利用者を平易に説明するブロックサマリー" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>ブロックサマリー：</strong> この画面でできること、使う人、知っておくべき注意点。</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/data-objects.jpg" alt="Pet、User、Order、Category、Tagのリレーションを示すデータオブジェクト" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>データオブジェクト：</strong> Pet、User、Order、Category、Tag。</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/technical-diagrams.jpg" alt="スタック、セキュリティ、インフラ、ERD、DFDなどの図表カードが並ぶTechnical Diagramsギャラリー" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>技術図表（Technical diagrams）</strong>ギャラリー（Devモード）。</figcaption>
</figure>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="value">
<h2 class="text-2xl font-bold text-gray-900 mb-4">設計アーティファクトが「生きている」と何が変わるのか</h2>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200/90 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="border-b border-gray-200 bg-gray-50/90">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 border-r border-gray-200 w-1/5">場面</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-700 border-r border-gray-200 w-2/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-gray-400"></span>
<span>生きたブループリントがない場合</span>
</div>
</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-[#1D63E0] w-2/5 bg-[#1D63E0]/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-[#1D63E0]"></span>
<span>Think4Everのアーティファクトがある場合</span>
</div>
</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">キックオフ</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">要件がスライドやチケットに散在し、チームごとに異なる解釈をされる</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">後続のすべてのアーティファクトが派生する元となる、承認済みのゴール・ロール・エピック・ストーリー</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">設計レビュー</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">一度だけ描かれ、次のスプリントには陳腐化する図</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">コンセプト、フロー、データ、画面が一体として生成され、つながりを保ち続ける</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">エージェントセッション</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">毎回セッションの冒頭でデータモデルやルールの再説明に時間を費やす</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">エージェントがMCP経由でスキーマ、ルール、画面を取得し、それに沿って構築する</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">テスト</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">書かれたコードから逆算してテストケースを作る</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">承認済みのフローとルール違反パスからテストケースを取得する</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">リリース</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">勘と自信だけでGo / No-Goを判断する</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">対応度スコア、グレード、優先度付き指摘事項に基づき、修正をエージェントへ引き渡す</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">変更とオンボーディング</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">コードを読み、残っている担当者に聞いて回る</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">サマリーとフローを読み、ブループリントで影響を確認し、再スキャンで同期を保つ</td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">出典と注記</h2>

<ul class="list-disc pl-5 space-y-2 text-sm text-gray-600">
<li><strong>アーティファクトの説明：</strong> think4ever.comドキュメント（<a href="/docs/create_project/" class="text-blue-600 hover:underline">Create a New Project</a>、<a href="/docs/introduction/" class="text-blue-600 hover:underline">Designer introduction</a>）、Think4Ever ユーザーマニュアル v1.1、および手順ガイド（<a href="/ja/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">ビジネス意図からアプリを構築する</a>、<a href="/ja/tutorials/turn-existing-code-into-a-living-blueprint/" class="text-blue-600 hover:underline">既存コードを生きたブループリントへ変換する</a>、<a href="/ja/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Thinkで設計し、Claudeでコーディングする</a>）。</li>
<li><strong>事例と件数：</strong> 上記ガイド、Production Hardeningホワイトペーパー（Natter）、および<em>One Spec, Every Agent</em>ホワイトペーパー（Claude Codeセッション）より引用。返金期限24時間対48時間の例はthink4ever.comの「ご利用の流れ（How it works）」ページからの引用です。</li>
<li><strong>ペルソナ、成果、メッセージ：</strong> プロジェクトのValue and Differentiationドラフトに基づきます。各ペルソナのルーティンとフェーズマップは本ガイド向けに作成した推奨事項であり、自動化された製品挙動ではありません。</li>
<li><strong>スクリーンショット：</strong> 技術図表および要件ドキュメントのスクリーンショットはユーザーマニュアルからのもので、旧Devモードの画面を示しています。</li>
</ul>
</section>

</div>
