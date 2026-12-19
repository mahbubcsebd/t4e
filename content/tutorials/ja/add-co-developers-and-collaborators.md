---
title: '手順ガイド：プロジェクトへの共同開発者と協力者の追加方法'
date: '2026-10-08'
description: '特定のロールとプロジェクト単位のアクセス権限を割り当てた企業ユーザー（Company Users）として、Think4Everアカウントにチームメンバーや共同開発者を安全に追加・管理し、権限を細かく統制する具体的な実践手順を詳しく解説します。'
author: 'Sunil'
category: '管理'
readTime: '約6分'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">概要</h2>
<p><strong>企業ユーザー（Company Users）</strong>として、Think4Everアカウントに共同開発者や協力者を追加できます。各メンバーには専用のログイン情報、操作範囲を定める1つ以上のロール、そして管理者が指定したプロジェクトのみへのアクセス権が付与されます。</p>

<p class="mt-4">企業ユーザーはあなたのThink4Everアカウント配下のサブアカウントです：</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>独自のThink4Everサブスクリプション契約や新規サインアップは不要です。</li>
<li>あなたのワークスペース内で作業し、あなたのアカウントのクレジットを消費します。</li>
<li>自身が作成したプロジェクト、またはあなたがアクセス権を付与したプロジェクトのみを閲覧できます。</li>
</ul>

<p class="mt-4">自社のチームメンバー（開発者、デザイナー、テスター、ビジネスアナリスト）には企業ユーザーをご利用ください。外部タレントを採用する場合は<a href="/ja/marketplaces/" class="text-blue-600 hover:underline">Think4Ever Marketplace</a>をご活用ください。Marketplaceの契約を承諾したフリーランスは、契約で設定されたロールと対象プロジェクトが付与された状態でこの同じユーザー一覧へ自動的に追加されます。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ロールとアクセス権限</h2>
<p>各メンバーが何を実行できるかは2つの設定で決まります：</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>ロール</strong>は<em>何を</em>実行できるかを定義します。各ロールには一連の権限がまとめられています。1人に複数のロールを割り当てた場合、それらすべてのロールの権限が付与されます。</li>
<li><strong>プロジェクトアクセス</strong>は<em>どこで</em>作業できるかを定義します。メンバーにはチェックを入れて許可したプロジェクトだけが表示されます。</li>
</ul>

<h3 class="text-xl font-semibold text-gray-900 mt-6 mb-3">担当業務に合わせてロールを選ぶ：</h3>
<p>Think4Everには9つの組み込みロールがあります：</p>

<div class="overflow-x-auto my-6">
<table class="min-w-full border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50">
<th class="border border-gray-200 px-4 py-2 text-left font-semibold">ロール</th>
<th class="border border-gray-200 px-4 py-2 text-left font-semibold">許可される操作</th>
<th class="border border-gray-200 px-4 py-2 text-left font-semibold">想定される用途</th>
</tr>
</thead>
<tbody>
<tr>
<td class="border border-gray-200 px-4 py-2 font-medium">Administrator</td>
<td class="border border-gray-200 px-4 py-2">すべてのシステム機能へのフルアクセス（62権限）</td>
<td class="border border-gray-200 px-4 py-2">アカウント全体を管理・運用する担当者</td>
</tr>
<tr>
<td class="border border-gray-200 px-4 py-2 font-medium">Developer</td>
<td class="border border-gray-200 px-4 py-2">プロジェクト、タスク、コード、データベースの管理（51権限）</td>
<td class="border border-gray-200 px-4 py-2">機能を実装・開発する共同開発者</td>
</tr>
<tr>
<td class="border border-gray-200 px-4 py-2 font-medium">Project Manager</td>
<td class="border border-gray-200 px-4 py-2">スケジュール、タスク、レポート、チーム割り当ての管理。コードアクセス権限なし（33権限）</td>
<td class="border border-gray-200 px-4 py-2">作業計画を立て、イシューを割り当てるリーダー</td>
</tr>
<tr>
<td class="border border-gray-200 px-4 py-2 font-medium">Concept/UI Designer</td>
<td class="border border-gray-200 px-4 py-2">コンセプト作成および画面設計用のUI Builderの利用（14権限）</td>
<td class="border border-gray-200 px-4 py-2">コンセプトとUI画面を担当するデザイナー</td>
</tr>
<tr>
<td class="border border-gray-200 px-4 py-2 font-medium">DevOps Engineer</td>
<td class="border border-gray-200 px-4 py-2">バージョン管理連携、デプロイ、データベース接続（12権限）</td>
<td class="border border-gray-200 px-4 py-2">デプロイとインフラを担当するメンバー</td>
</tr>
<tr>
<td class="border border-gray-200 px-4 py-2 font-medium">Business Designer</td>
<td class="border border-gray-200 px-4 py-2">ビジネス設計作業</td>
<td class="border border-gray-200 px-4 py-2">要件とビジネスフローを定義するアナリスト</td>
</tr>
<tr>
<td class="border border-gray-200 px-4 py-2 font-medium">QA Engineer</td>
<td class="border border-gray-200 px-4 py-2">テスト関連業務</td>
<td class="border border-gray-200 px-4 py-2">テスター</td>
</tr>
<tr>
<td class="border border-gray-200 px-4 py-2 font-medium">Security Analyst</td>
<td class="border border-gray-200 px-4 py-2">セキュリティ関連業務</td>
<td class="border border-gray-200 px-4 py-2">セキュリティレビュアー</td>
</tr>
<tr>
<td class="border border-gray-200 px-4 py-2 font-medium">Viewer</td>
<td class="border border-gray-200 px-4 py-2">閲覧のみ</td>
<td class="border border-gray-200 px-4 py-2">参照のみが必要なステークホルダー</td>
</tr>
</tbody>
</table>
</div>

<p>ダイアログ内では各ロールに含まれる正確な権限一覧が表示されるため、割り当てる前に内容を確認できます。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/add-co-developers-and-collaborators/add-co-developers-1.jpg" alt="ユーザーロール権限編集ダイアログ" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/add-co-developers-and-collaborators/add-co-developers-2.jpg" alt="ユーザーロール権限編集ダイアログ - Project Manager" class="w-full h-auto" />
</div>
</figure>

<p>権限は領域ごとにグループ化されています（例）：</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>AI</strong>：エージェントの設定、AIモデルの管理、AIチャットの利用、エージェントの閲覧</li>
<li><strong>Concepts</strong>：設計コンセプトとワイヤーフレームの作成、編集、削除、閲覧</li>
<li><strong>Containers</strong>：コンテナの管理および閲覧</li>
<li><strong>Database</strong>：スキーマの分析、クエリの実行、接続の管理および閲覧</li>
<li><strong>Design</strong>およびAdd Userダイアログに表示されるその他の権限グループ</li>
</ul>

<p class="mt-4 font-semibold">各メンバーには、その担当業務を満たす最小限のロールと、必要なプロジェクトのみへのアクセス権を付与してください。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ステップバイステップ：ユーザーを追加する</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>プロジェクト一覧を開く。</strong> Think4Everにサインインし、<strong>Your Projects</strong>へ移動します。</li>
<li><strong>Usersタブを開く。</strong> Projects、API Keys &amp; Usage、Marketplaceの並びにある<strong>Users</strong>をクリックします。</li>
</ol>
<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/add-co-developers-and-collaborators/add-co-developers-3.jpg" alt="プロジェクト一覧のUsersタブ" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="3">
<li><strong>企業ユーザーを確認する。</strong> <strong>Company Users</strong>ページにはアカウントに属する全メンバーが、ユーザー名、メールアドレス、氏名、ロール、ステータス、最終ログイン日時とともに表示されます。あなた自身には<strong>ADMIN</strong>マークが付いています。</li>
</ol>
<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/add-co-developers-and-collaborators/add-co-developers-4.jpg" alt="Company Users一覧" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>Add Userをクリックします。</strong></li>
<li><strong>ユーザー詳細を入力します：</strong>
  <ul class="list-disc pl-6 mt-2 space-y-1">
  <li><strong>Username</strong>（必須）</li>
  <li><strong>Email</strong>（必須）</li>
  <li><strong>First Name</strong>および<strong>Last Name</strong></li>
  <li><strong>Password</strong>（新規ユーザーは必須）。設定したパスワードは安全な方法で本人へ共有してください。ユーザー自身では変更できません。</li>
  <li><strong>Active</strong>：サインインを許可するためチェックを入れたままにします</li>
  </ul>
</li>
<li><strong>ロールを選択する。</strong> <strong>Roles &amp; Permissions</strong>配下で1つ以上のロールにチェックを入れます。各ロールに権限一覧が表示されるため許可内容を正確に確認できます。選択するまでは<strong>No roles selected</strong>と表示されます。</li>
<li><strong>Saveをクリックする。</strong> これでユーザーがCompany Users一覧に追加されます。</li>
</ol>
<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/add-co-developers-and-collaborators/add-co-developers-5.jpg" alt="Add Userダイアログ" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">プロジェクトへのアクセス権を付与する</h2>
<p>新規ユーザーは管理者が権限を付与するまでプロジェクトを1つも閲覧できません。プロジェクトアクセスはユーザーを保存した後に設定します：</p>
<p class="mt-2">Add Userダイアログでは、ユーザーを保存するまで<strong>Project Access</strong>パネルは空のまま表示されます：</p>
<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/add-co-developers-and-collaborators/add-co-developers-6.jpg" alt="空のProject Accessパネル" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">保存が完了したら、<strong>Actions</strong>列の編集（鉛筆）アイコンからそのユーザーを再度開きます：</p>
<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/add-co-developers-and-collaborators/add-co-developers-7.jpg" alt="ユーザー編集アイコン" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4">
<li><strong>Company Users</strong>画面で対象ユーザー横の編集アイコンをクリックします。<strong>Edit User</strong>ダイアログが開きます。</li>
<li><strong>Project Access</strong>欄までスクロールします。ここにはアカウント内の全プロジェクトと、そのユーザーがアクセス可能な件数（例：<strong>3 PROJECTS</strong>）が表示されます。</li>
<li>担当させたい各プロジェクトにチェックを入れます。バッジが<strong>NO ACCESS</strong>から<strong>GRANTED</strong>に変わります。権限を取り消す場合はチェックを外します。</li>
<li><strong>Save</strong>をクリックします。</li>
</ol>
<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/add-co-developers-and-collaborators/add-co-developers-8.jpg" alt="Project Accessダイアログ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">同じダイアログ内で、ロールの変更や新しいパスワードの設定も行えます。現在のパスワードを維持したい場合はパスワード欄を空のままにしてください。</p>

<p class="mt-4">これにより、ユーザーは許可されたプロジェクト（および本人が新規作成したプロジェクト）を閲覧し、付与されたロールの権限内で作業できるようになります。</p>

<p class="mt-4"><strong>例：</strong> 「Airport Operations System」にテスターを参加させたい場合は、QA Engineerロールを割り当て、対象プロジェクトとしてAirport Operations Systemだけにチェックを入れます。これにより他のプロジェクトを見せることなく該当プロジェクトのみをテストさせられます。</p>

<p class="mt-6"><strong>Marketplace経由で採用する場合</strong>も、契約を提示する際に同じ方法でプロジェクトを選択します。<strong>Projects the freelancer needs</strong>配下で作業対象のプロジェクトにチェックを入れ、ロールとアクセス種別を選択します。フリーランスが契約を承諾すると、設定通りのアクセス権限でCompany Usersに自動追加されます。</p>
<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/add-co-developers-and-collaborators/add-co-developers-9.jpg" alt="Marketplace契約ダイアログ" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">新しいユーザーに見える画面</h2>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>専用のログイン環境。</strong> 他のすべてのThink4Everユーザーと同様に<a href="https://portal.think4ever.com" class="text-blue-600 hover:underline">portal.think4ever.com</a>から、あなたが設定したユーザー名とパスワードでサインインします。ユーザー自身ではパスワードを変更できません。変更する場合はユーザー編集画面から新しいパスワードを設定してください。アカウント自体はあなたと別ですが、あなたの企業アカウントの配下に紐付きます。</li>
<li><strong>許可されたプロジェクトのみ表示。</strong> プロジェクト一覧には、あなたが付与したプロジェクトと本人が自分で作成したプロジェクトのみが表示されます。</li>
<li><strong>割り当てられた権限のみ利用可能。</strong> 担当ロールに含まれない機能は利用できません。</li>
<li><strong>アカウントのクレジットを共有。</strong> Think4EverのAIを使って行う作業では、あなたのアカウントのクレジットが消費されます。</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ユーザーの管理と削除</h2>
<p><strong>Company Users</strong>上の各ユーザーには2つの操作アイコンがあります：</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>編集</strong>（鉛筆アイコン）：ユーザー情報、ロール、プロジェクトアクセス権限を変更します。</li>
<li><strong>削除</strong>（ゴミ箱アイコン）：ユーザーを削除します。成功するとThink4Everに<strong>User deleted successfully</strong>と表示されます。</li>
</ul>

<p class="mt-4">ユーザーを削除せずにアクセスを一時停止したい場合は、ユーザー編集画面を開いて<strong>Active</strong>のチェックを外してください。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">FAQ</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>共同開発者にも個別のThink4Everサブスクリプションが必要ですか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>いいえ。企業ユーザーはあなたのアカウント配下のサブアカウントであり、あなたのクレジットを使用します。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>すでにThink4Everアカウントを持っている人を追加できますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>いいえ。企業ユーザーには、まだThink4Everに登録されていないメールアドレスを使用する必要があります。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>企業ユーザーとMarketplaceのフリーランスは何が違いますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>企業ユーザーは自社チーム向けにあなた自身が手動で追加します。一方フリーランスは、Marketplaceの契約を承諾した時点で契約に設定されたロール・対象プロジェクトとともに自動追加され、契約終了と同時にアクセス権も終了します。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>1人に複数のロールを割り当てられますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>はい。割り当てたすべてのロールに含まれるあらゆる権限が付与されます。</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>企業ユーザーは自分でパスワードを変更できますか？</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>いいえ。設定できるのはアカウントオーナーのみです。変更する場合は<strong>Company Users</strong>から対象ユーザーを編集し、新しいパスワードを入力してください。</p>
</div>
</details>
</div>
</section>

</div>
