---
title: '방법: Anything 앱을 Think4Ever로 이전하기'
seoTitle: '서비스 종료되는 Anything(구 Create) 앱을 Think4Ever로 이전하는 방법'
date: '2026-12-10'
description: '서비스 종료 예정인 Anything(구 Create) 앱을 Think4Ever로 안전하게 이전하세요. 앱을 내보내고 개인 Neon Postgres 데이터베이스를 연결해 HTTPS로 게시한 뒤 계속 개발·테스트할 수 있습니다.'
author: 'Sunil'
category: '마이그레이션'
readTime: '약 10분'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">개요</h2>

<p class="mt-4">이제 Anything(anything.com)으로 구축한 앱을 Think4Ever로 바로 가져올 수 있습니다. 페이지, 자체 함수 및 Postgres 데이터베이스를 갖춘 웹 앱이 대상입니다. <strong>앱 내보내기 파일을 가져오고 개인 데이터베이스 주소를 입력한 뒤 Publish를 누르기만 하면 됩니다.</strong> 약 1분 뒤 페이지, 함수, 데이터 레코드를 모두 갖춘 상태로 고유 주소에 온라인 게시되며, 그 이후부터는 Think4Ever에서 계속 수정할 수 있습니다.</p>
<p class="mt-4">이 가이드는 프로젝트, 기부 및 자원봉사자 관리 기능을 갖춘 지역 사회 기금 사이트 한 가지를 예시로 따라갑니다.</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>준비물:</strong> Anything에서 내보낸 앱 파일(ZIP 파일 1개)과 Neon에 생성한 개인 Postgres 데이터베이스(무료 요금제로 충분합니다). Anything은 2027년 1월 4일 호스팅을 종료하고 2027년 3월 4일 내보내지 않은 데이터를 삭제합니다.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Ever가 자동으로 처리하는 작업</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>내보내기 ZIP 안에서 파일이 어느 위치에 있든 Anything으로 만든 앱임을 자동으로 인식합니다.</li>
<li>Anything에서 실행되던 방식 그대로 앱의 페이지와 함수를 빌드하여 하나의 주소에서 함께 실행합니다.</li>
<li>무엇이든 빌드하기 전에 데이터베이스 연결 주소가 올바른지 먼저 확인합니다.</li>
<li>Anything의 데이터베이스 내보내기 파일로부터 앱의 레코드를 개인 데이터베이스로 적재합니다.</li>
<li>계정 기능이 있는 앱이면 로그인용 테이블과 로그인 서명에 사용되는 시크릿 키를 생성합니다.</li>
<li>HTTPS가 적용된 주소를 부여하고 앱을 온라인에 게시합니다.</li>
<li>게시된 앱에 실제로 응답하는지, 데이터베이스가 응답하는지 확인한 뒤 결과를 알려 줍니다.</li>
<li>이후 앱을 업데이트할 때마다 에이전트가 작성한 데이터베이스 변경 사항을 자동으로 실행합니다.</li>
</ul>
<p class="mt-4">시작하기 전에 <a href="/ko/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>에서 Think4Ever 계정을 먼저 만드세요.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">이전되는 항목과 유지·대체되는 항목</h2>

<p class="mt-4">앱의 일부 요소는 코드와 함께 그대로 이전됩니다. 나머지는 Anything 측에 남으므로 개인 서비스로 대체하게 됩니다.</p>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">앱 코드, 페이지 및 함수</td>
<td class="py-3 px-4 text-gray-800">Think4Ever 프로젝트 안에 위치합니다. 앞으로 이곳에서 계속 수정할 수 있습니다.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">데이터베이스</td>
<td class="py-3 px-4 text-gray-800">Neon에 만든 개인 Postgres 데이터베이스입니다. Anything도 같은 종류를 사용했으므로 앱이 그대로 동작합니다.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">레코드 데이터</td>
<td class="py-3 px-4 text-gray-800">함께 이전됩니다. 내보내기 파일의 <code>production.sql</code>이 첫 게시 시 데이터베이스에 적재됩니다.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">사용자 계정</td>
<td class="py-3 px-4 text-gray-800">계정 역시 레코드이므로 함께 이전됩니다. 사용자는 기존 이메일과 비밀번호 그대로 로그인할 수 있습니다.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Anything 내장 서비스(AI 및 기타 연동)</td>
<td class="py-3 px-4 text-gray-800">Anything 자체 서버에서 응답하던 기능이므로 Anything이 종료하면 중단됩니다. 게시 창에서 앱이 사용 중인 항목을 안내해 주며, 이곳의 에이전트가 개인 서비스로 대체할 수 있습니다.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">사용자가 업로드한 파일</td>
<td class="py-3 px-4 text-gray-800">이전에 업로드된 파일은 링크가 가리키는 위치에 그대로 남습니다. 새 업로드를 위해서는 개인 스토리지가 필요하며 에이전트가 이를 추가할 수 있습니다.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">결제</td>
<td class="py-3 px-4 text-gray-800">설정에서 본인 Stripe 계정의 시크릿 키를 입력하세요. Anything 쪽 Stripe 연결은 Think4Ever에서 앱이 정상 가동된 뒤에 해제하세요.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">모바일 앱</td>
<td class="py-3 px-4 text-gray-800">Publish App은 웹 앱을 온라인에 게시하며 모바일 앱은 빌드하지 않습니다.</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">1단계: Anything에서 앱 내보내기</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>anything.com/migrate</strong>에 로그인해 <strong>Export</strong>를 선택하고 <strong>Continue to export</strong>를 누릅니다.</li>
<li>프로젝트를 선택한 뒤 <strong>Export selected</strong>를 누릅니다. Anything이 코드, 데이터베이스, 에셋 및 시크릿이 모두 담긴 ZIP 파일 1개의 다운로드 링크를 이메일로 보내 줍니다.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>앱 코드만 가지고 있는 경우</strong>(<strong>Code → Download Project</strong>)에는 레코드를 따로 받아야 합니다. Anything의 데이터베이스 뷰어를 열어 <strong>Export database</strong>를 누르세요. 내려받은 ZIP 안에는 두 개의 파일이 들어 있으며 <code>production.sql</code>이 라이브 앱의 레코드가 담긴 파일입니다. 4단계에서 이를 추가하는 방법을 설명합니다.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">2단계: 데이터베이스 준비하기</h2>

<p class="mt-4">Anything 내부에서는 앱의 데이터베이스를 Anything이 관리했습니다. Think4Ever에서는 여러분이 소유한 Postgres 데이터베이스를 사용합니다. 이미 Neon에 데이터베이스가 있다면 연결 문자열을 복사한 뒤 3단계로 넘어가세요. 없더라도 무료 데이터베이스는 2분 만에 만들 수 있습니다:</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a>에서 계정을 만들고 프로젝트를 생성합니다. 어느 리전이든 상관없지만 사용자와 가장 가까운 리전이 좋습니다.</li>
<li>프로젝트 페이지에서 <strong>Connect</strong>를 누른 다음 <strong>Show password</strong>를 누르고 연결 문자열을 복사합니다. 형식은 <code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code>와 같습니다.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>새로 만든 빈 데이터베이스를 사용하세요.</strong> 내보내기 레코드는 아직 앱 테이블이 없는 깨끗한 데이터베이스에 적재됩니다.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">3단계: 내보내기 파일 가져오기</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever에서 <strong>Create New Project</strong>를 누릅니다. 첫 화면에서 <strong>Analyze existing code</strong>를 선택하세요.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="Analyze existing code가 표시된 Think4Ever 시작 화면" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Upload a ZIP</strong>을 선택합니다. 코드를 GitHub 리포지토리에 보관하고 있다면 대신 <strong>Public GitHub URL</strong> 또는 <strong>Connect a repository</strong>를 선택하세요.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="Upload a ZIP, Public GitHub URL 또는 Connect a repository 선택" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>내보내기 ZIP 파일을 선택하고 <strong>Import</strong>를 누릅니다.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="내보내기 파일이 선택된 Upload your project as a ZIP 화면" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">4단계: 게시하기</h2>

<p class="mt-4">내보내기 파일이 들어오면 <strong>Publish App</strong> 창이 자동으로 열립니다. 첫 줄에는 탐지된 내용(Anything으로 만든 자체 함수와 PostgreSQL 데이터베이스를 갖춘 React 앱)이 표시됩니다. 그 아래에는 함께 이전되는 항목과 그렇지 않은 항목이 안내되며, 딱 한 가지를 입력하도록 요청합니다.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="연결 문자열 입력 전의 Publish App 창" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>주소를 정합니다. 기본 이름이 이미 채워져 있으며 원하면 변경할 수 있습니다. 입력란 바로 아래 줄에서 해당 주소를 사용할 수 있는지 즉시 알려 줍니다.</li>
<li>2단계에서 복사한 연결 문자열을 <strong>Database connection string</strong>에 붙여넣습니다. 이 문자열은 앱이 실행되는 곳으로 곧장 전달되며 Think4Ever는 별도로 보관하지 않습니다.</li>
<li><strong>Publish</strong>를 누릅니다.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="주소와 연결 문자열이 채워진 Publish App 창" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">무엇이든 빌드하기 전에 연결 문자열을 먼저 시험합니다. 비밀번호가 틀렸거나 자리 표시자가 그대로 남아 있거나 데이터베이스가 Neon에 있지 않으면 즉시 오류를 알리고 아무것도 게시하지 않습니다.</p>
<p class="mt-4">창에는 각 단계가 차례로 표시되며 약 1분 정도 걸립니다. 창을 닫더라도 게시 작업은 계속 진행됩니다.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="게시의 각 단계를 보여 주는 Publish App 창" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ZIP 파일에 코드만 들어 있는 경우</h3>

<p class="mt-4">이 경우 창에서 프로젝트에 레코드가 함께 들어오지 않았음을 알려 줍니다. <strong>Add the database export (.sql)</strong>를 누르고 1단계에서 받아 둔 <code>production.sql</code> 파일을 선택하세요. 게시할 때 개인 데이터베이스에 자동으로 적재됩니다.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="ZIP에 코드만 있을 때 데이터베이스 내보내기 파일을 요청하는 Publish App 창" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">5단계: 앱이 온라인 상태입니다</h2>

<p class="mt-4">창에 라이브 주소가 표시됩니다. 그 아래에서 Think4Ever가 게시된 앱에 직접 질의해 확인한 결과, 즉 앱이 정상 응답하고 데이터베이스도 정상 응답함을 알려 줍니다. 다음 줄에는 몇 개의 테이블과 레코드가 이전되었는지 표시됩니다.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="온라인 상태가 되어 데이터베이스까지 정상 응답하는 앱" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">데이터베이스가 응답하지 않는 경우에도 같은 위치에 원인과 수정 방법이 표시됩니다.</p>
<p class="mt-4">새 주소에서 레코드와 함께 실행 중인 앱 모습:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="새 주소에 레코드와 함께 게시된 지역 사회 기금 사이트" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">6단계: 앱 수정하기</h2>

<p class="mt-4"><strong>Dev Mode</strong> 버튼을 누르세요. 오른쪽에는 앱 파일들이, 왼쪽에는 개발자 에이전트와의 채팅이, 페이지 상단에는 앱이 온라인으로 실행 중인 주소가 표시됩니다.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="개발자 에이전트 채팅과 앱 파일이 함께 있는 Dev Mode" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Anything에서 하던 것처럼 평이한 말로 변경을 요청하세요. 원하는 변경 내용과 온라인 반영 여부를 한 메시지에 담아 전달합니다:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>프로젝트에 위치를 추가해 주세요: 데이터베이스에 기본값이 "Riverside district"인 새 텍스트 컬럼 "location"을 추가하고, 프로젝트를 조회하는 함수에서 이를 반환한 뒤, 홈페이지의 각 프로젝트 카드 제목 아래에 "Location: ..." 형태로 표시해 주세요. 그런 다음 라이브 앱을 업데이트해 주세요.</p>
</blockquote>

<p class="mt-4">에이전트가 먼저 무엇을 수행할지 계획 목록을 보여 줍니다. <strong>Confirm &amp; Apply를 누르기 전까지는 아무것도 변경되지 않습니다.</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="Confirm & Apply 버튼이 있는 계획된 변경 목록" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">그런 다음 코드를 수정하고 라이브 앱을 업데이트합니다. 이 변경에는 데이터베이스의 새 컬럼이 필요했는데, 에이전트가 프로젝트 안에 작은 SQL 파일로 작성했고 Think4Ever가 새 버전이 온라인에 반영되기 전에 개인 데이터베이스에서 그 파일을 자동으로 실행했습니다. 직접 SQL을 입력하거나 붙여넣을 필요가 전혀 없었습니다. 이 예시에서는 2분 남짓 걸렸습니다.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="변경이 완료되어 라이브 반영되었음을 보고하는 개발자 에이전트" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">변경 사항이 반영된 해당 주소의 앱 화면:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="각 프로젝트 카드에 위치가 표시되는 라이브 앱" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">온라인 게시 요청 없이 코드 변경만 지시하면 에이전트는 코드만 수정합니다. 나중에 <strong>Update the app</strong>을 눌러 온라인에 반영할 수 있습니다.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">7단계: 앱 테스트하기</h2>

<p class="mt-4">같은 채팅에서 다음과 같이 요청하세요:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>라이브 앱을 테스트해 주세요: 홈페이지를 열어 세 개의 프로젝트 카드 각각에 "Location: Riverside district"가 표시되는지 확인하세요. 그런 다음 /admin 페이지를 열어 대시보드에 총 모금액과 최근 기부 내역이 표시되는지 확인하세요.</p>
</blockquote>

<p class="mt-4">테스터 에이전트가 자체 브라우저에서 게시된 앱을 열고 실제 사람처럼 클릭해 보며 무엇이 잘 작동하고 무엇이 실패하는지 보고합니다. 발견된 문제는 개발자 에이전트에게 바로 넘길 수 있는 이슈로 저장됩니다.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="라이브 앱을 클릭해 탐색하고 결과를 보고하는 테스터 에이전트" class="w-full h-auto" />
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
<td class="py-3 px-4 text-gray-800">연결 문자열을 다시 붙여넣고 <strong>Publish</strong> 누르기. 주소는 기억되며 레코드는 데이터베이스에 그대로 남아 있습니다</td>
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
<img src="/images/tutorials/anything/anything-15.jpg" alt="Take the app offline 대화상자" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">앱을 다시 시작하려면 연결 문자열을 붙여넣고 <strong>Publish</strong>를 누르세요. Think4Ever가 연결 문자열을 보관하지 않으므로 한 번 더 입력을 요청하며, 앱 주소는 그대로 기억합니다.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="다시 게시할 준비가 된 Versions 버튼이 있는 Publish App 창" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">프로덕션 하드닝</h2>

<p class="mt-4">자세한 작동 방식은 <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">프로덕션 하드닝 문서</a>에서 확인하세요.</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">자주 묻는 질문</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Anything은 언제 종료되나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything(구 Create)은 2027년 1월 4일에 호스팅을 종료하고 2027년 3월 4일에 내보내지 않은 데이터를 삭제합니다. 그전에 앱을 내보내세요.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Anything 앱을 이전하려면 무엇이 필요한가요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything에서 내보낸 앱 파일(ZIP 파일 1개), Neon에 만든 개인 Postgres 데이터베이스(무료 요금제로 충분), 그리고 Think4Ever 계정이 필요합니다.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>내 데이터 레코드도 앱과 함께 이전되나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>네. Think4Ever가 Anything의 데이터베이스 내보내기에서 앱의 레코드를 개인 데이터베이스로 적재합니다. 앱에 계정이 있는 경우 로그인 테이블도 함께 생성합니다.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Anything 앱을 게시하는 데 시간이 얼마나 걸리나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Publish를 누른 뒤 약 1분 정도 걸립니다. Think4Ever가 먼저 데이터베이스 주소를 검증하고 페이지와 함수를 빌드한 뒤 HTTPS가 적용된 주소를 부여하고, 게시된 앱과 데이터베이스가 정상 응답하는지 확인합니다.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Think4Ever와 다른 AI 앱 빌더 비교하기</a></p>
</section>
