---
unlisted: true
title: '방법: Emergent 앱을 Think4Ever로 이전하고 프로덕션 하드닝 보고서 생성하기'
seoTitle: "Emergent 앱 Think4Ever 이전 및 프로덕션 하드닝 가이드"
date: '2026-12-09'
description: "Emergent로 구축한 앱을 Think4Ever로 안전하게 가져오세요. 개인 MongoDB 데이터베이스를 연결해 HTTPS로 게시한 뒤, 실제 사용자가 방문하기 전에 프로덕션 하드닝 검토까지 바로 실행할 수 있습니다."
author: 'Sunil'
category: '마이그레이션'
readTime: '약 11분'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">개요</h2>

<p class="mt-4">이제 Emergent로 구축한 앱을 Think4Ever로 바로 가져올 수 있습니다. 자체 서버와 MongoDB 데이터베이스를 갖춘 웹 앱이 대상입니다. <strong>코드를 가져오고 개인 데이터베이스 주소를 입력한 뒤 Publish를 누르기만 하면 됩니다.</strong> 약 1분 뒤 페이지와 서버가 함께 고유 주소에서 온라인으로 실행되며, 그 이후부터는 Think4Ever에서 계속 수정할 수 있습니다.</p>

<p class="mt-4">이 가이드는 팀용 작업 보드 한 가지를 예시로 따라갑니다.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>준비물:</strong> GitHub 리포지토리에 있는 앱 코드(Emergent가 그곳에 저장합니다)와 개인 MongoDB 데이터베이스. MongoDB Atlas의 무료 요금제로 충분합니다.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Ever가 자동으로 처리하는 작업</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>웹 영역과 서버 영역을 모두 포함해 Emergent로 만든 앱임을 자동으로 인식합니다.</li>
<li>서버 영역이 실제로 사용하는 패키지를 찾아 해당 패키지만 설치합니다.</li>
<li>Emergent에서 실행되던 방식 그대로 페이지와 동일한 주소에서 서버 영역을 실행합니다.</li>
<li>데이터베이스 이름을 정하고 앱이 로그인 서명에 사용하는 시크릿 키를 생성합니다.</li>
<li>무엇이든 빌드하기 전에 데이터베이스 연결 주소가 올바른지 먼저 확인합니다.</li>
<li>앱을 빌드해 HTTPS가 적용된 주소를 부여하고 온라인에 게시합니다.</li>
<li>게시된 앱의 서버 영역이 정상 시작되었는지, 데이터베이스가 응답하는지 확인한 뒤 결과를 알려 줍니다.</li>
</ul>

<p class="mt-4">시작하기 전에 <a href="/ko/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>에서 Think4Ever 계정을 먼저 만드세요.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">이전되는 항목과 유지·대체되는 항목</h2>

<p class="mt-4">앱의 일부 요소는 코드와 함께 그대로 이전됩니다. 나머지는 Emergent 측에 남으므로 개인 서비스로 대체하게 됩니다.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>앱 구성 요소</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>이전 후 상태</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">앱 코드, 웹 영역 및 서버 영역</td>
<td class="py-3 px-4 text-gray-800">Think4Ever 프로젝트 안에 위치합니다. 앞으로 이곳에서 계속 수정할 수 있습니다.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">데이터베이스</td>
<td class="py-3 px-4 text-gray-800">개인 MongoDB 데이터베이스입니다. 앱이 그곳에 필요한 구성을 스스로 설정합니다.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergent에 있던 레코드 및 업로드 파일</td>
<td class="py-3 px-4 text-gray-800">기존 위치에 남습니다. Emergent가 외부에서 데이터베이스에 접근하는 것을 허용하지 않기 때문입니다. 새 데이터베이스는 빈 상태로 시작합니다.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergent의 AI 키</td>
<td class="py-3 px-4 text-gray-800">Emergent 내부에서만 동작합니다. 앱이 사용하는 AI 서비스에서 본인의 키를 발급받아 입력하세요. 게시 창에서 어떤 키가 필요한지 알려 줍니다.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergent 자체 페이지를 통한 로그인</td>
<td class="py-3 px-4 text-gray-800">해당 페이지는 Emergent 소유이므로 이전되지 않습니다. 이곳의 에이전트에게 자체 로그인 기능을 추가해 달라고 요청하세요.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">1단계: Emergent에서 코드 내보내기</h2>

<p class="mt-4">Emergent는 GitHub를 통해 프로젝트 전체를 내보냅니다. 이 작업은 한 번만 수행하면 됩니다.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Emergent에서 프로젝트를 엽니다. 메시지 입력창 왼쪽 아래의 <strong>+</strong> 버튼을 누르고 <strong>Save to GitHub</strong>를 선택하세요.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="Save to GitHub가 있는 Emergent의 + 메뉴" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Emergent가 본인의 GitHub 계정을 사용할 수 있도록 허용하고 리포지토리를 선택하거나 새로 만든 뒤 <strong>Save</strong>를 누릅니다.</li>
</ol>

<p class="mt-4">이제 리포지토리가 여러분의 GitHub 계정에 저장되었습니다. 3단계에서 이 주소가 필요합니다. 파일을 직접 내려받고 싶다면 GitHub에서 해당 리포지토리를 열고 <strong>Code</strong>를 누른 다음 <strong>Download ZIP</strong>을 선택하세요.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong>는 Emergent 유료 요금제에 포함된 기능입니다. 무료 요금제에서는 파일 내용을 보여 주기만 하고 내보내기는 지원하지 않습니다.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">2단계: 데이터베이스 준비하기</h2>

<p class="mt-4">Emergent 내부에서는 앱의 데이터베이스를 Emergent가 관리했습니다. Think4Ever에서는 여러분이 소유한 MongoDB 데이터베이스를 사용합니다. 이미 보유한 데이터베이스가 있다면 연결 문자열을 복사한 뒤 3단계로 넘어가세요. 없더라도 무료 데이터베이스는 몇 분 만에 만들 수 있습니다:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a>에서 계정을 만들고 클러스터를 생성한 뒤 <strong>Free</strong>를 선택합니다. MongoDB Atlas가 데이터베이스 사용자를 생성하고 비밀번호를 한 번만 보여 주므로 잘 보관하세요.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Network Access</strong>를 열고 <strong>Add IP Address</strong>를 누른 다음 <code>0.0.0.0/0</code>을 입력하고 <strong>Confirm</strong>을 누릅니다. 앱이 고정 주소가 없는 호스트에서 실행되므로 데이터베이스가 어디에서든 연결을 수락해야 합니다. 보호는 사용자 이름과 비밀번호가 담당합니다.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="0.0.0.0/0을 입력하는 MongoDB Atlas의 Add IP Access List Entry 화면" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>클러스터를 열고 <strong>Connect</strong>를 누른 뒤 <strong>Drivers</strong>를 선택하고 연결 문자열을 복사합니다. 문자열 속 <code>&lt;db_password&gt;</code> 부분을 데이터베이스 사용자 비밀번호로 바꿔 주세요.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Drivers 연결 문자열로 클러스터에 연결하는 화면" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">3단계: Think4Ever로 코드 가져오기</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever에서 <strong>Create New Project</strong>를 누릅니다. 첫 화면에서 <strong>Analyze existing code</strong>를 선택하세요.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Analyze existing code 선택" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>코드 출처를 선택합니다: <strong>Public GitHub URL</strong>, 비공개 리포지토리용 <strong>Connect a repository</strong> 또는 <strong>Upload a ZIP</strong> 중 하나를 고르세요.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="코드 출처 선택" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>리포지토리 주소를 붙여넣거나 ZIP 파일을 선택한 뒤 <strong>Import</strong>를 누릅니다. 가져오기는 몇 초 안에 끝납니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="ZIP으로 프로젝트 업로드" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">4단계: 게시하기</h2>

<p class="mt-4">코드가 들어오면 <strong>Publish App</strong> 창이 자동으로 열립니다. 첫 줄에는 탐지된 내용(Emergent로 만든 Python 서버 및 MongoDB 기반 React 앱)이 표시됩니다. 그 아래에는 함께 이전되지 않는 항목이 안내되며, 딱 한 가지를 입력하도록 요청합니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="연결 문자열 입력 전의 Publish App 창" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>주소를 정합니다. 기본 이름이 이미 채워져 있으며 원하면 변경할 수 있습니다. 입력란 바로 아래 줄에서 해당 주소를 사용할 수 있는지 즉시 알려 줍니다.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>2단계에서 복사한 연결 문자열을 <strong>MongoDB connection string</strong>에 붙여넣습니다. 이 문자열은 앱이 실행되는 곳으로 곧장 전달되며 Think4Ever는 별도로 보관하지 않습니다.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Publish</strong>를 누릅니다.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="연결 문자열이 입력된 Publish App 창" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">무엇이든 빌드하기 전에 연결 문자열을 먼저 확인합니다. 비밀번호 자리 표시자가 그대로 남아 있거나 Emergent가 자체 머신 내부에서 쓰던 주소인 경우 즉시 오류를 알리고 아무것도 게시하지 않습니다.</p>

<p class="mt-4">창에는 각 단계가 차례로 표시되며 약 1분 정도 걸립니다. 창을 닫더라도 게시 작업은 계속 진행됩니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="게시 진행 상황: 준비, 읽기, 전송, 빌드, 온라인" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">5단계: 앱이 온라인 상태입니다</h2>

<p class="mt-4">창에 라이브 주소가 표시됩니다. 그 아래에서 Think4Ever가 게시된 앱에 직접 질의해 확인한 결과, 즉 서버 영역이 정상 응답하고 데이터베이스도 정상 응답함을 알려 줍니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="온라인 상태가 되어 서버와 데이터베이스가 모두 정상 응답하는 앱" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">데이터베이스가 응답하지 않는 경우에도 같은 위치에 원인과 수정 방법이 표시됩니다. 대부분 2단계의 <strong>Network Access</strong> 규칙이나 연결 문자열 속 비밀번호 문제입니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="새 주소에서 실행 중인 작업 보드" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">새 주소에서 실행 중인 앱.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">6단계: 앱 수정하기</h2>

<p class="mt-4"><strong>Dev Mode</strong> 버튼을 누르세요. 오른쪽에는 앱 파일들이, 왼쪽에는 개발자 에이전트와의 채팅이, 페이지 상단에는 앱이 온라인으로 실행 중인 주소가 표시됩니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="개발자 에이전트 채팅과 앱 파일이 함께 있는 Dev Mode" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Emergent에서 하던 것처럼 평이한 말로 변경을 요청하세요. 원하는 변경 내용과 온라인 반영 여부를 한 메시지에 담아 전달합니다:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>작업에 우선순위(Low, Normal, High)를 추가해 주세요. 작업을 추가할 때 선택할 수 있게 하고(기본값 Normal), 작업과 함께 저장한 뒤 목록에서 담당자 옆에 표시해 주세요. 그런 다음 라이브 앱을 업데이트해 주세요.</p>
</blockquote>

<p class="mt-4">에이전트가 먼저 무엇을 수행할지 계획 목록을 보여 줍니다. <strong>Confirm &amp; Apply를 누르기 전까지는 아무것도 변경되지 않습니다.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="Confirm & Apply 버튼이 있는 에이전트 계획" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">그런 다음 코드를 수정하고 라이브 앱을 업데이트합니다. 이 변경은 앱의 양쪽 영역을 모두 수정했습니다. 서버 영역이 각 작업과 함께 우선순위를 저장하도록 바뀌었고 웹 영역이 이를 입력받아 표시합니다. 이 예시에서는 약 2분 정도 걸렸습니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="서버 영역과 웹 영역의 변경 사항을 보고하는 에이전트" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="새 우선순위 필드가 추가된 작업 보드" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">변경 사항이 반영된 해당 주소의 앱.</figcaption>
</figure>

<p class="mt-4">온라인 게시 요청 없이 코드 변경만 지시하면 에이전트는 코드만 수정합니다. 나중에 <strong>Update the app</strong>을 눌러 온라인에 반영할 수 있습니다.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">7단계: 앱 테스트하기</h2>

<p class="mt-4">같은 채팅에서 다음과 같이 요청하세요:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>라이브 앱을 테스트해 주세요: 제목 "Call the supplier", 담당자 "Anna", 임의의 마감일, 우선순위 High로 작업을 추가하세요. 우선순위와 함께 목록에 나타나는지 확인한 뒤 Done으로 표시하고 Done 항목 수에 반영되는지 확인하세요.</p>
</blockquote>

<p class="mt-4">테스터 에이전트가 자체 브라우저에서 게시된 앱을 열고 실제 사람처럼 클릭해 보며 무엇이 잘 작동하고 무엇이 실패하는지 보고합니다. 발견된 문제는 개발자 에이전트에게 바로 넘길 수 있는 이슈로 저장됩니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="라이브 앱을 클릭해 탐색하고 결과를 보고하는 테스터 에이전트" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">테스터는 온라인에 게시된 앱을 대상으로 동작하므로, 테스트를 요청하기 전에 변경 사항을 먼저 게시하세요.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">8단계: 시작, 중지 및 업데이트</h2>

<p class="mt-4">모든 제어가 <strong>Publish App</strong> 창 하나에 모여 있습니다. Dev Mode에서는 <strong>Run</strong> 메뉴에, Design Mode에서는 <strong>MCP &amp; Tools</strong> 아래에 있습니다.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>원하는 작업</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>실행 방법</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">앱 시작하기(온라인 게시)</td>
<td class="py-3 px-4 text-gray-800"><strong>Publish</strong> 누르기</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">코드 변경 사항을 온라인에 반영하기</td>
<td class="py-3 px-4 text-gray-800"><strong>Update the app</strong> 누르기 또는 에이전트에게 "update the live app" 요청</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">앱 중지하기</td>
<td class="py-3 px-4 text-gray-800"><strong>Take offline</strong> 누르기</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">중지 후 다시 시작하기</td>
<td class="py-3 px-4 text-gray-800">연결 문자열을 다시 붙여넣고 <strong>Publish</strong> 누르기. 주소와 데이터베이스 이름이 기억되므로 레코드가 그대로 유지됩니다</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">이전 파일 상태로 되돌리기</td>
<td class="py-3 px-4 text-gray-800"><strong>Versions</strong>를 눌러 원하는 버전 선택</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">업데이트가 완료되지 않은 이유 확인하기</td>
<td class="py-3 px-4 text-gray-800">창에 원인이 표시됩니다. <strong>Show the build log</strong>를 누르면 전체 로그가 열립니다</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">자체 도메인 사용하기</td>
<td class="py-3 px-4 text-gray-800"><strong>Your own domain</strong> 아래에 도메인을 입력하고 <strong>Connect</strong> 누르기</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">데이터베이스 또는 다른 서비스의 키 변경하기</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>에서 수정 후 <strong>Save and update the app</strong> 누르기</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong>을 누르면 먼저 확인을 요청합니다. 약 30초 내에 해당 주소가 응답을 멈춥니다. 프로젝트, 코드 및 데이터베이스 레코드는 전혀 손대지 않습니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="Take the app offline? 확인 대화상자" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">앱을 다시 시작하려면 연결 문자열을 붙여넣고 <strong>Publish</strong>를 누르세요. Think4Ever가 연결 문자열을 보관하지 않으므로 한 번 더 입력을 요청하며, 앱 주소는 그대로 기억합니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="오프라인 전환 후의 Publish App 창" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">9단계: 이곳에서 다르게 동작하는 부분</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>앱의 서버 영역은 요청에 응답하는 동안 작동합니다. 자체 타이머로 실행되던 작업이나 계속 열어 두던 실시간 연결은 이곳에서 실행되지 않으며, 앱에 해당 기능이 있으면 게시 전에 창이 미리 안내합니다.</li>
<li>앱이 서버 디스크에 저장하는 파일은 이곳에서 임시 파일로 취급됩니다. 계속 보관해야 하는 업로드는 별도 스토리지 서비스가 필요하며 에이전트가 이를 추가할 수 있습니다.</li>
<li>서버 영역이 시작 시 읽는 키는 창에 별도 입력란으로 표시됩니다. 게시 전에 반드시 입력하세요. 해당 키가 없으면 서버 영역이 시작되지 않을 수 있으며, 그 경우 창에 필요한 키 이름이 표시됩니다.</li>
</ul>

<p class="mt-4">매우 무거운 라이브러리(머신러닝, 브라우저 등)를 포함한 서버 영역은 크기가 커서 이곳에서 실행하지 못할 수 있습니다. 그 경우 창에서 크기와 함께 안내합니다.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">10단계: 프로덕션을 위한 앱 하드닝</h2>

<p class="mt-4">앱이 온라인 상태가 되었고 테스트도 마쳤습니다. 실제 사용자에게 주소를 공유하기 전에 코드가 프로덕션 준비를 갖췄는지 점검하세요. Emergent가 작동하는 앱을 빠르게 만들어 주었다면, 프로덕션 하드닝은 이 앱을 안전하고 안정적으로 운영하기 위해 무엇이 필요한지 정확히 알려 줍니다.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 프로덕션 하드닝의 역할</h3>

<p class="mt-4">보안, 설정 및 환경, 안정성 및 오류 처리, 데이터 및 데이터베이스, 가관측성, 성능 및 확장성, 빌드·배포 및 운영, 테스트 및 품질, 개인정보 및 규정 준수의 9대 기둥을 포괄하는 프로덕션 준비 체크리스트를 기준으로 코드를 검토합니다. 결과물로 다음 세 가지를 받게 됩니다:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>프로덕션 준비 점수와 등급,</li>
<li>코드에서 찾은 근거와 함께 제공되는 모든 점검 항목별 판정,</li>
<li>Think4Ever 개발자 에이전트 또는 본인의 코딩 에이전트에 바로 전달할 수 있는 수정 요청.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="프로덕션 하드닝 보고서: 준비 점수, 탐지된 기술 및 보안 기둥의 첫 번째 점검 항목들" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">보고서, 기둥 및 점검 항목에 대한 자세한 내용은 <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">프로덕션 하드닝 문서</a>에서 확인하세요.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 검토 시작하기</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever 온보딩 화면에서 <strong>Production Hardening</strong>을 선택합니다.</li>
<li>앞서 가져온 것과 동일한 코드를 가져옵니다. 공개 GitHub URL을 붙여넣거나(브랜치 선택 가능) ZIP 파일을 업로드하세요. Emergent가 만들어 준 리포지토리가 비공개라면 GitHub에서 ZIP으로 다운로드(<strong>Code → Download ZIP</strong>)해 업로드하세요. 비공개 리포지토리는 반드시 ZIP으로 가져와야 합니다.</li>
<li>Think4Ever가 기술 스택(이 앱의 경우 Python 서버와 MongoDB를 갖춘 React 웹 영역)을 탐지하고 코드를 분석해 비즈니스 흐름, 역할 및 권한, 데이터 객체를 매핑합니다. 이 지도가 완성되면 검토가 시작됩니다.</li>
<li>기둥당 하나씩 배치된 검토 에이전트가 점검 항목을 차례로 확인하며 기둥별 진행 상황을 실시간으로 볼 수 있습니다. 창을 닫더라도 검토는 계속 실행됩니다.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">검토 에이전트가 확인하는 대상</h3>

<p class="mt-4">각 검토 에이전트는 콘셉트 요약, 기술 프로필, 워크스페이스 파일 트리, 그리고 종속성 매니페스트, Dockerfile, CI 설정, README, 진입점 등 주요 파일을 전달받습니다. 필요하면 8개씩 최대 세 차례 추가 파일을 요청할 수 있습니다. <code>.env</code> 파일의 값은 변수 이름만으로 대체되며, 400 KB를 초과하는 파일은 읽지 않고, 전체 리포지토리를 모델에 전송하는 일도 없습니다.</p>

<p class="mt-4">검토는 Think4Ever 워크스페이스에 있는 코드 사본에만 적용되며, 여러분의 컴퓨터나 원본 리포지토리에 직접 접속하지 않습니다. 실행 요약과 근거 및 권고 사항이 담긴 모든 판정 결과는 프로젝트에 함께 저장됩니다.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>비밀 정보는 검토에서 제외됩니다.</strong> Think4Ever는 MongoDB 연결 문자열을 절대 저장하지 않으며, <code>.env</code> 파일의 모든 키는 모델에 전달되기 전에 키 이름만으로 축소됩니다.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 보고서 읽기</h3>

<p class="mt-4">모든 점검은 다음 네 가지 상태 중 하나로 귀결됩니다:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>상태</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>의미</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">검토 에이전트가 해당 점검 기준을 충족한다는 근거를 확인했습니다.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">부분적으로만 충족되었습니다. 얼마나 시급히 해결해야 하는지 나타내는 심각도가 함께 부여됩니다.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">충족되지 않았습니다. 심각도(점검의 기본 심각도이며 검토 에이전트가 구체적 발견 사항에 맞춰 조정 가능)가 함께 부여됩니다.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">탐지된 스택에 적용할 수 없는 점검 항목이므로 검토 에이전트가 실행되기 전에 건너뜁니다. 판정 없이 끝난 점검은 오류로 기록되어 이 목록에 함께 표시됩니다.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">각 결과는 판단 근거를 설명하고 기반이 된 정확한 파일과 줄 범위를 인용하므로, 코드를 직접 열어 문제를 눈으로 확인할 수 있습니다. 체크리스트 위의 필터를 사용해 failed, warning, passed 또는 not-applicable 항목만 걸러 보세요. <strong>Failed</strong>부터 시작하는 것이 좋습니다.</p>

<p class="mt-4">보고서 상단에는 이번 실행이 요약되어 있습니다. 점수와 등급, 상태별 건수, 가장 시급한 이슈에 대한 평이한 요약, 실행 시작 시각과 소요 시간, 탐지된 스택, 스캔된 파일 수, 그리고 사용된 모델과 모델 호출 횟수가 표시됩니다.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">점수 계산 방식</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>점수 = 100 × (Passed + 0.5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">결과는 정수로 반올림됩니다. Not-applicable 점검과 판정이 없는 점검은 제외되므로, 작은 앱이 자신에게 없는 기능 때문에 감점되지 않습니다. 심각도는 점수를 바꾸지 않으며, 단지 무엇을 먼저 고칠지 순서만 정합니다. 예를 들어 Passed 25개, Warning 6개, Failed 4개이면 100 × (25 + 3) ÷ 35 = 80점입니다.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 발견 항목 수정하기</h3>

<p class="mt-4">한꺼번에 수정하거나 한 항목씩 골라 수정할 수 있습니다:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong>는 실패한 모든 점검 항목과 치명적·높은 심각도의 경고를 한 번에 최대 12개까지 전달합니다.</li>
<li>각 결과 옆의 <strong>Fix this check</strong>는 해당 발견 사항 하나만 전달합니다.</li>
</ul>

<p class="mt-4">어느 쪽을 택하든 그다음 누가 수정 작업을 수행할지 고릅니다.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">선택 1: Think4Ever 개발자 에이전트</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>에이전트가 근거로 인용된 파일들을 읽습니다.</li>
<li>아무것도 바꾸기 전에 먼저 계획을 제시합니다. 생성, 수정 또는 삭제할 모든 파일, 각 변경이 하는 일, 그리고 어떤 점검 항목을 해결하는지 보여 줍니다.</li>
<li>진행하려면 <strong>Confirm &amp; Apply</strong>를, 계획을 폐기하려면 <strong>Reject</strong>를 누르세요. 확인하기 전까지는 아무것도 변경되지 않습니다.</li>
</ol>

<p class="mt-4">이 선택지는 플랫폼 크레딧을 사용합니다. 에이전트는 Think4Ever 워크스페이스 내 파일에 직접 기록하며 프로젝트에 기존 테스트나 린트가 있으면 그 뒤 실행합니다. 풀 리퀘스트를 열거나 대신 커밋하지는 않으므로 Version Control 창(GitHub, GitLab 또는 Bitbucket)에서 커밋하고 푸시하세요. 그런 다음 <strong>Publish App</strong> 창에서 <strong>Update the app</strong>을 누르거나(또는 에이전트에게 온라인 반영을 요청해) 수정 사항을 라이브 주소에 반영하세요.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">선택 2: 사용자 본인의 코딩 에이전트 (MCP)</h3>

<p class="mt-4">수정 요청을 Claude Code, Cursor 또는 Codex에 복사해 전달하세요. 요청에는 발견 항목, 근거, 권장 수정 사항과 함께 도구가 전체 결과와 평가 규칙을 가져올 수 있는 thinkMCP 호출이 담겨 있습니다. 여러분의 도구가 자체 구독으로 로컬 코드 사본을 수정하므로 Think4Ever 크레딧이 전혀 사용되지 않습니다.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>중요:</strong> 검토는 항상 Think4Ever 워크스페이스에 있는 코드 사본을 감사합니다. 로컬에서 수정했다면 검토를 다시 실행하기 전에 코드를 다시 가져오거나 Files API를 통해 다시 기록해야 합니다. 그렇지 않으면 다음 실행에서도 예전 코드를 평가하게 됩니다.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 검증 및 지속적인 하드닝 유지</h3>

<p class="mt-4">별도의 검증 단계가 따로 있는 것은 아닙니다. 다음 재실행이 곧 검증입니다. 수정 주기를 마칠 때마다, 그리고 매 릴리스 전에 <strong>Run again</strong>을 누르세요. 이를 통해 다시 스며든 비밀 키나 삭제된 인가 검사 같은 회귀 오류를 잡아낼 수 있습니다. 이전 실행 기록이 검토 이력에 남으므로 시간에 따른 점수 변화를 비교할 수 있으며, <strong>PDF</strong>로 보고서를 내보내 팀이나 고객과 공유할 수 있습니다.</p>

<p class="mt-4">프로덕션 하드닝은 코드를 정적으로 읽을 뿐 앱을 빌드, 실행 또는 테스트하지는 않습니다. 두 가지가 이를 보완합니다:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>테스터 에이전트("앱 테스트하기" 참고)가 수정 사항을 게시한 뒤 라이브 앱을 직접 동작시켜 검증합니다.</li>
<li>주요 릴리스 전의 모의 침투 테스트 — 모의 침투 테스트는 실행 중인 애플리케이션을 직접 공격하므로 정적 검토가 대체할 수 없습니다.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Emergent 앱에서 특히 눈여겨볼 부분</h3>

<p class="mt-4">이 이전 작업에서는 보고서를 읽을 때 몇 가지 영역에 각별히 주의를 기울일 필요가 있습니다:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>데이터베이스.</strong> MongoDB 네트워크 규칙이 <code>0.0.0.0/0</code>으로 열려 있으므로 데이터베이스 사용자 이름과 비밀번호가 보안을 지켜 줍니다. 연결 문자열이나 자격 증명 처리 방식에 관한 발견 사항은 최우선으로 다루세요.</li>
<li><strong>로그인.</strong> Emergent의 로그인 페이지는 앱과 함께 이동하지 않습니다. 개발자 에이전트에게 자체 로그인을 추가해 달라고 요청했다면, Security 발견 사항을 통해 라우트와 데이터가 실제로 보호되고 있는지 꼭 확인하세요.</li>
<li><strong>업로드 및 백그라운드 작업.</strong> 서버 디스크에 저장된 파일은 임시 저장되며 타이머 기반 작업은 실행되지 않습니다(9단계). 이 영역의 Reliability 및 Data 발견 사항은 대개 스토리지 서비스를 추가하거나 작업을 옮겨야 함을 뜻합니다.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">참고 사항</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>기존 플랫폼 자체의 보안 스캔을 대체하지 않습니다. 계속 함께 사용하세요. 프로덕션 하드닝은 나머지 8개 기둥까지 더하며 모든 출처의 코드에서 작동합니다.</li>
<li>이 보고서는 SOC 2 인증서가 아닙니다. 무엇을 점검했고 무엇을 발견했는지에 관한 증적입니다. SOC 2는 독립 감사인이 발급하는 인증 의견입니다. 점검 항목 SEC-03, SEC-09, PRIV-01 및 PRIV-02는 SOC 2 및 GDPR 심사에서 확인하는 통제 항목을 다룹니다.</li>
<li>자동화할 수 있습니다. <code>agents:submit</code> 범위의 액세스 토큰을 사용해 <code>POST /v1/projects/{id}/hardening/run</code>으로 실행을 시작하세요(검토 조회에는 <code>projects:read</code> 필요). 토큰은 특정 프로젝트로 제한할 수 있습니다. <code>include_instructions</code>를 지정해 <code>get_hardening_checklist</code>를 호출하면 API나 MCP를 통해 체크리스트와 평가 규칙을 받아볼 수 있습니다.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">팁 및 자주 묻는 질문</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>무료 요금제에서도 Emergent 앱을 이전할 수 있나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergent의 <strong>Save to GitHub</strong>는 유료 요금제에 포함되어 있습니다. 무료 요금제에서는 파일을 화면에서 볼 수만 있고 내보낼 수는 없으므로 GitHub를 통해 코드를 꺼낼 수 없습니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>레코드와 업로드한 파일도 함께 이전되나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>아니요. Emergent가 외부에서 데이터베이스에 접근하는 것을 허용하지 않으므로 레코드와 업로드된 파일은 기존 위치에 남습니다. 새 MongoDB 데이터베이스는 빈 상태로 시작하며, 앱이 그 안에 필요한 구성을 스스로 생성합니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>데이터베이스가 왜 0.0.0.0/0에서의 연결을 수락해야 하나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>앱이 고정 주소가 없는 호스트에서 실행되므로 데이터베이스가 어디에서든 연결을 수락해야 합니다. 보호는 데이터베이스 사용자 이름과 비밀번호가 담당합니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever가 제 연결 문자열을 보관하나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>아니요. 앱이 실행되는 곳으로 곧장 전달될 뿐입니다. 그렇기 때문에 앱을 중지했다가 다시 시작할 때 연결 문자열을 한 번 더 입력하도록 요청합니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>제 앱의 로그인 기능이 Emergent에 있었습니다. 어떻게 해야 하나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergent의 로그인 페이지는 Emergent 소유이므로 함께 이전되지 않습니다. Think4Ever의 개발자 에이전트에게 자체 로그인 기능을 추가해 달라고 요청하세요.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>앱을 가져올 준비가 되셨나요?</strong> <a href="/ko/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>에서 무료로 시작하고 <strong>Analyze existing code</strong>를 선택해 Emergent 프로젝트를 이전해 보세요.</p>
</section>
