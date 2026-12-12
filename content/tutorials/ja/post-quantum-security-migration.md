---
title: 'NSAが国家安全保障システムの保護に向けた耐量子暗号への即時移行を勧告'
seoTitle: '耐量子セキュリティ移行：NSA PQC勧告への実践的な対応手順'
date: '2026-12-07'
description: '量子コンピュータによって破られるコード内の暗号処理を精密に特定し、選択したコンプライアンスポリシーのもとでいつまでに何をどう変更すべきかを把握したうえで、元のコードと変更後のコードおよびすべての修正理由を並列に比較・適用できる実践的な移行ガイドです。'
author: 'Sunil'
category: 'セキュリティ'
readTime: '約8分'
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">出典：<a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">NSAプレスリリース：NSA Advises Immediate Transition to Post-Quantum Cryptography</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>メリーランド州フォートミード発 — NSA（米国国家安全保障局）は、国家安全保障システム（NSS）の所有者、運用者、ベンダーに対し、耐量子暗号（PQC）への移行を直ちに加速するよう勧告しています。モダナイゼーションの先送りは機密情報の露出を招き、コストを増大させ、重要ミッションシステムに支障をきたします。</p>
<p class="mt-4">Frontier SI各社は、現在利用されている一部の暗号システムの安全性に影響を及ぼす最近の発見を責任ある形で開示するため、米国政府と連携してきました。量子コンピューティングに対する既存の懸念に加え、この脅威は機密情報を保護する暗号システムにとって重大なリスクとなります。NSS、重要インフラ、そして現代技術のほぼあらゆる側面は、安全な通信と信頼できるシステムのために暗号に依存しています。攻撃者は将来の復号能力が実用化された時点で解読するため、すでに暗号化データの収集（Harvest Now, Decrypt Later）を行っています。</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">上記はNSAプレスリリースの引用です。Think4EverはNSAと提携関係になく、承認も受けていません。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Everにおける耐量子セキュリティ移行（Post-Quantum Security Migration）</h2>

<p class="mt-4">量子コンピュータによって破られるコード内の暗号処理を特定し、何をいつまでに変更しなければならないかを確認し、すべての変更理由とともに元のコードと変更後のコードを並べて取得できます。</p>

<p class="mt-4">RSA、Diffie-Hellman、およびあらゆる楕円曲線アルゴリズムは、どれほど長い鍵長であっても大規模な量子コンピュータによって解読可能です。今日記録された通信トラフィックやファイルは将来復号され、署名も偽造できるようになります。これらを置き換える標準規格（鍵交換向けのML-KEM、署名向けのML-DSAおよびSLH-DSA）はすでに公開されており、NISTは期限を定めています。古典的アルゴリズムは2030年以降非推奨（deprecated）となり、2035年以降は使用禁止（not allowed）となります。</p>

<p class="mt-4">この移行評価機能はコードベースとその設定を読み取り、次の4つの問いに答えます：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>暗号はどこで使われているか（ファイル名と行番号付き）？</li>
<li>そのうち量子コンピュータで破られるものはどれか、また現時点ですでに脆弱なものはどれか？</li>
<li>現在使っている言語とライブラリにおいて、それぞれ何を代わりに使用すべきか？</li>
<li>変更後のコードはどのようになるか？</li>
</ul>

<p class="mt-4">処理は3段階で進みます。まずスキャンがすべての参照箇所を列挙します（同じコードなら常に同じ一覧が得られます）。次にレビュアーエージェントが指摘箇所周辺のコードを読み込み、単なる一覧表では分からない情報（各鍵が何を守っているか、通信相手は誰か、何が互換性を失うか）を書き出します。最後に、あなたの指示があった場合のみ変換エージェントがコードを変更します。<strong>あなたが許可するまでワークスペースには一切手が加えられません。</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ1：機能を有効化する</h2>

<p class="mt-4">この移行機能はオプション機能であり、オンにするまでは無効になっています。プロジェクト一覧を開き、<strong>API Keys &amp; Usage</strong>へ移動して<strong>Additional capabilities</strong>カードを見つけ、<strong>Post-Quantum Security Migration</strong>をオンに切り替えます。設定は即座に保存され、あなたのアカウントに適用されます。</p>

<p class="mt-4">これ以降、この機能は2か所に現れます。1つはプロジェクト新規作成時の開始パス、もう1つは各プロジェクト内の<strong>MCP &amp; Tools → Quality → Migration Assessment</strong>です。</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="Post-Quantum Security MigrationがオンになったAdditional capabilitiesカード" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ2：新規プロジェクトで開始する</h2>

<p class="mt-4">プロジェクトを新規作成します。スタート画面で何を行いたいか尋ねられたら<strong>Migration assessment</strong>を選びます。カードには有効化されている移行オプションが表示されます。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="Migration assessmentパスを表示する新規プロジェクト開始画面" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">次に、コードの取り込み元（GitHubリポジトリ、ZIPファイル、または独自のバージョン管理）を指定します。GitHubの場合はURLとブランチを入力してボタンを押します。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="GitHubアドレスとブランチを入力するコードソース指定ステップ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">あとは待つだけです。コードがインポートされ、プロジェクトが解析してブループリントを構築した後、既定の設定で移行アセスメントが自動開始されます。スキャン完了後に画面が開き、レビュアーの処理が進むにつれて結果が埋まっていきます。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="インポート後に自動開始された移行アセスメント画面" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ3：既存プロジェクトから開始する場合</h2>

<p class="mt-4">すでにコードを取り込んでいるプロジェクトでは、<strong>MCP &amp; Tools</strong>を開き、<strong>Quality</strong>グループの<strong>Migration Assessment</strong>を選択します。</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="MCP and ToolsのQualityグループにあるMigration Assessment" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">初回実行の前に2つの設定を尋ねられます。1つ目の<strong>Policy</strong>は、コードをチェックする基準となるルールセットです。各標準化機関で見解が異なるため、次の3つから選択します：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong>（既定）：ML-KEM-768およびML-DSA-65、ハイブリッド鍵交換。AES-128およびSHA-256は引き続き許容されます。</li>
<li><strong>CNSA 2.0</strong>（米国国家安全保障システム向け）：ML-KEM-1024およびML-DSA-87のみ、AES-256、SHA-384を要求。</li>
<li><strong>European profile</strong>：耐量子アルゴリズムを常に古典アルゴリズムと併用します。</li>
</ul>

<p class="mt-4">2つ目はコードからは読み取れない<strong>データをどれくらいの期間秘密に保つ必要があるか</strong>です。10年後も機密性を保つ必要があるデータでは、今日記録された通信の将来復号が最大のリスクとなるため鍵交換の移行が最優先されます。不明な場合は既定値のままにしてください。</p>

<p class="mt-4"><strong>Start the assessment</strong>を押します。数分で完了し、あなたのコードは一切変更されません。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="2つの選択肢と開始ボタンが表示される初回実行前ウィンドウ" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ4：結果を読む</h2>

<p class="mt-4">左側に総合判定が表示されます。数値は0〜100の対応度、アルファベットはグレードを示し、その横に推定工数と実行時の選択条件が並びます。色分けされたタイルは見つかった項目を移行の軽重順（軽いものから重いものへ）に分類します：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum：</strong> 標準の耐量子またはハイブリッドアルゴリズム、およびそれらにすでに対応しているランタイム。</li>
<li><strong>Not affected：</strong> 共通鍵暗号およびハッシュ。インベントリの網羅性のために列挙されますが、対応度スコアの減点対象にはなりません。</li>
<li><strong>Tests &amp; docs：</strong> テスト、サンプル、ドキュメント。プロダクトコードとは分離して扱われます。</li>
<li><strong>Waits：</strong> 公開Web証明書、標準未完了のプロトコル、ハードウェア、サードパーティ製コード。検出・記載されますが変更対象外です。</li>
<li><strong>Settings：</strong> 固定された楕円曲線リストやTLSバージョンの制限。1行の変更または削除で対応できます。</li>
<li><strong>Upgrade：</strong> ランタイムやライブラリの新しいリリースで耐量子対応がすでに入っている箇所。</li>
<li><strong>Replace：</strong> 標準の代替アルゴリズムへ置き換えられる署名および鍵合意処理。</li>
<li><strong>Weak today：</strong> 古いプロトコルバージョン、破られたハッシュ、短い鍵長、コード内に直書きされた鍵。量子コンピュータの有無にかかわらず最優先で対処すべき項目です。</li>
<li><strong>Redesign：</strong> そのまま置き換えられる代替手段がない公開鍵暗号化や鍵ラッピング。設計自体の変更を伴います。</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="左側に判定、右側にモジュール一覧が表示される完了済みアセスメント" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ5：同じ検出結果を3つの視点で見る</h2>

<p class="mt-4"><strong>Quantum status</strong>は、検出された暗号処理のうち量子コンピュータで破られる割合、現在すでに弱い割合、すでに対応済みの割合を示します。</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="Quantum statusカード" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What it protects</strong>は、同じ検出結果を「保護対象」（通信接続、保存データ、署名、トークン、鍵と証明書、ライブラリ）ごとに分類します。</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="What it protectsカード" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What comes when</strong>は、選択したポリシーのカレンダー上に各項目を配置します。今日記録されたものが後で復号されるリスクから鍵交換と暗号化が先に来て、次に署名が続き、標準未確定のものが最後に並びます。カード内の任意の行をクリックすると、右側のリストに一致する指摘事項のみが絞り込まれます。</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when：選択ポリシーの期限に対する検出項目の配置" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ6：ライブラリ、移行計画、サイズ増加</h2>

<p class="mt-4"><strong>Libraries and tools</strong>は検出されたすべての暗号ライブラリ、ランタイム、サーバーを列挙し、どうすれば耐量子対応を得られるか（多くの場合バージョン番号）を示します。</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="Libraries and toolsおよび移行先のバージョン一覧" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Migration plan</strong>は作業順序を整理します。現在すでに弱い箇所の除去、アップグレードと設定の整理、鍵交換と署名の置換、公開鍵暗号の再設計、テストとドキュメントの追従という順に進み、最終ステップである証明書・ハードウェア・外部サプライヤーはコード外での判断対象となります。</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="What it protectsおよびWhat comes whenカード" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">耐量子アルゴリズムの鍵と署名は従来のものよりはるかにサイズが大きくなります。<strong>How much larger keys and signatures become</strong>の表で具体的な数値を示しているため、データベースのカラム長、トークン、バッファサイズに収まるかを確認できます。</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="ポリシー期限付きのWhat comes whenカード" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ7：モジュールと指摘事項</h2>

<p class="mt-4">右側にはコードベースのモジュール一覧が難易度の高い順に表示されます。いずれかを開くとレビュアーの所見（そのモジュールが暗号で何をしているか、ファイル名・行番号付きのコード内リスク、作業順序）を読めます。</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="開いたモジュール：ファイルと行番号付きのリスクおよび対策内容" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What was found</strong>タブが完全なインベントリです。すべての項目について現在の内容、移行後、出現頻度、該当箇所が確認できます。名称検索、グループやモジュールによる絞り込み、あるいは前述の3つのビューからの遷移で参照できます。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="カレンダーの特定行でフィルタされたWhat was found画面" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ8：コードを変更する</h2>

<p class="mt-4">判定の下に<strong>Convert the code</strong>ボタンがあります。変換処理では、まず複数ファイルが依存する共通事項（新しい鍵形式やどのファイルがそれを定義するかなど）を確定します。その後、ファイルごとに1体のエージェントが変更を行い、最後のパスで変更後のファイル同士が整合しているか検証します。</p>

<p class="mt-4">結果は<strong>Converted code</strong>タブに表示されます。上部にプロジェクト全体に関する決定事項が並び、左側にファイル一覧、右側に変更前と変更後のコードが並べて表示されます。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="Converted code：プロジェクト全体の決定事項、ファイル一覧、比較ビュー" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="元のコードと変換後のコードの並列比較" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">比較ビューの上部にはすべての変更点とその理由が記載され、人間の判断に委ねられた箇所とその理由もレビューノートに明記されます。</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="すべての変更点とその理由およびレビューノート" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">この時点でもワークスペースは変更されていません。どちらのバージョンもZIPとしてダウンロードでき、ワークスペースへ変更後ファイルを反映したい場合は<strong>Use the converted code</strong>を押します。<strong>Put the original back</strong>で元に戻すこともできます。</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ステップ9：結果を持ち出す</h2>

<p class="mt-4">ヘッダーの<strong>PDF</strong>ボタンからアセスメント全体をレポートとして取得できます。計画の下にある<strong>Take the inventory with you</strong>では、全項目にファイル・行番号を添えたCycloneDX形式の暗号部品表（CBOM）と、同一内容のスプレッドシートの2種類のファイルを出力できます。</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="Libraries and toolsテーブル（トークン・ランタイム行）" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">別のポリシーに対してコードを再評価したい場合は、<strong>Assess again with other choices</strong>から選び<strong>Run again</strong>を押します。過去のアセスメント結果は下部の一覧に残ります。</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="Libraries and toolsテーブル（先頭行）" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">対象範囲と人間側の確認事項</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>本機能はプロジェクト内のソースコードと設定を読み取ります。クローズドなサードパーティ製品の内部、ハードウェアモジュール、ライブのネットワークトラフィック内部までは参照しません。</li>
<li>公開Web証明書は当面古典暗号のままです。現在、Webサーバー向けに耐量子証明書を発行するパブリック認証局は存在しません。自社独自の認証局の証明書であれば移行可能です。</li>
<li>SAML、WebAuthn、DNSSEC、Kerberosには標準化された耐量子規格がまだ確定していません。これらは検出・一覧化されますが、コード変更は行われません。</li>
<li>使用言語やライブラリにリリース済みの耐量子対応がまだない場合は、コード変更ではなく注記として報告されます。</li>
<li>通信やデータ交換の相手側がプロジェクト外にある場合（パートナー企業、別チーム、外部デバイスなど）、コードはそのまま維持され、どちらが先に移行すべきかの注記が付きます。</li>
<li>本番反映前に通常のコードレビューと同様に、レビューノートを起点として変更後のコードを確認してください。</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">チェックされる内容</h2>

<p class="mt-4">10グループ・全64項目のチェックを実施します：</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>コード内の公開鍵アルゴリズム：</strong> RSA、Diffie-Hellman、楕円曲線暗号。曲線種別と鍵サイズ、各用途の確認。</li>
<li><strong>共通鍵暗号・ハッシュ・乱数性：</strong> 脆弱な暗号方式とハッシュ、暗号利用モード、鍵生成用の乱数源。</li>
<li><strong>既存の耐量子コード：</strong> 標準化前のKyberやDilithium、パラメータセット、ハイブリッド構成の実装方法。</li>
<li><strong>プロトコルとトークン：</strong> TLSバージョンと鍵共有グループ、SSH、VPN、JWT、SAML、メールおよびファイル暗号化。</li>
<li><strong>設定・インフラ・依存関係：</strong> Webサーバー、データベース、メールサーバー、クラウド鍵、コンテナ、ライブラリバージョン。</li>
<li><strong>リポジトリ内の鍵と証明書：</strong> 鍵ファイル、鍵生成コマンド、コードに埋め込まれた鍵、キーラッピング。</li>
<li><strong>露出度と優先順位：</strong> 今記録し後で復号されるリスク（Harvest Now, Decrypt Later）、将来の偽造リスク、選択ポリシーの期限。</li>
<li><strong>変更によって壊れる箇所：</strong> フィールドおよびバッファのサイズ、Cookie内トークン、保存済みデータ、連携先、ハードウェア。</li>
<li><strong>将来の再変更への備え：</strong> アルゴリズム名の一元管理、データとともに保存されるアルゴリズム識別子の有無。</li>
<li><strong>調査中に見つかる従来の弱点：</strong> 短い鍵長、古いTLS、SHA-1、署名なしトークン。</li>
</ul>

<p class="mt-8 text-gray-600"><strong>コードをチェックする準備はできましたか？</strong> <a href="/ja/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>から無料で始め、<strong>Post-Quantum Security Migration</strong>をオンにして最初のアセスメントを実行しましょう。</p>
</section>
