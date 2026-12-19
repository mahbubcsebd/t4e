---
title: '방법: 프로젝트에 공동 개발자 및 협업자 추가하기'
date: '2026-10-08'
description: 'Think4Ever 계정에 내부 팀원과 협업자를 회사 사용자로 간편하게 추가하고, 9가지 내장 역할과 프로젝트별 세밀한 접근 권한을 안전하게 설정해 함께 팀 협업을 시작하는 전체 방법을 단계별로 지금 바로 알아보세요.'
author: 'Sunil'
category: '관리'
readTime: '약 6분'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">개요</h2>
<p>Think4Ever 계정에 공동 개발자와 협업자를 <strong>회사 사용자(company users)</strong>로 추가할 수 있습니다. 각 구성원은 고유한 로그인 계정, 수행할 수 있는 작업을 정하는 하나 이상의 역할, 그리고 여러분이 선택한 프로젝트에만 한정된 접근 권한을 받게 됩니다.</p>

<p class="mt-4">회사 사용자는 Think4Ever 계정 아래의 하위 계정입니다:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>별도의 Think4Ever 구독이나 회원가입이 필요하지 않습니다.</li>
<li>여러분의 워크스페이스에서 작업하며 계정 크레딧을 함께 사용합니다.</li>
<li>직접 만든 프로젝트나 여러분이 권한을 부여한 프로젝트만 볼 수 있습니다.</li>
</ul>

<p class="mt-4">개발자, 디자이너, 테스터, 비즈니스 분석가 같은 내부 팀원에게는 회사 사용자를 활용하세요. 외부 인재를 채용하려면 <a href="/ko/marketplaces/" class="text-blue-600 hover:underline">Think4Ever Marketplace</a>를 이용하세요. Marketplace 계약을 수락한 프리랜서는 계약서에 설정된 역할 및 프로젝트와 함께 이 동일한 사용자 목록에 자동으로 추가됩니다.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">역할 및 접근 권한</h2>
<p>각 사용자가 할 수 있는 일은 두 가지 설정으로 결정됩니다:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>역할(Roles)</strong>은 <em>무엇을</em> 할 수 있는지 정합니다. 각 역할에는 권한 세트가 묶여 있습니다. 한 사람에게 여러 역할을 부여하면 모든 역할의 권한을 합쳐서 받게 됩니다.</li>
<li><strong>프로젝트 접근(Project access)</strong>은 <em>어디에서</em> 작업할 수 있는지 정합니다. 사용자는 체크 표시로 허용한 프로젝트만 볼 수 있습니다.</li>
</ul>

<h3 class="text-xl font-semibold text-gray-900 mt-6 mb-3">업무에 맞는 역할 연결하기:</h3>
<p>Think4Ever에는 9가지 기본 역할이 내장되어 있습니다:</p>

<div class="overflow-x-auto my-6">
<table class="min-w-full border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50">
<th class="border border-gray-200 px-4 py-2 text-left font-semibold">역할</th>
<th class="border border-gray-200 px-4 py-2 text-left font-semibold">허용 범위</th>
<th class="border border-gray-200 px-4 py-2 text-left font-semibold">적합한 대상</th>
</tr>
</thead>
<tbody>
<tr>
<td class="border border-gray-200 px-4 py-2 font-medium">Administrator</td>
<td class="border border-gray-200 px-4 py-2">모든 시스템 기능에 대한 전체 접근 권한 (62개 권한)</td>
<td class="border border-gray-200 px-4 py-2">계정을 운영하는 관리자</td>
</tr>
<tr>
<td class="border border-gray-200 px-4 py-2 font-medium">Developer</td>
<td class="border border-gray-200 px-4 py-2">프로젝트, 작업, 코드 및 데이터베이스 관리 (51개 권한)</td>
<td class="border border-gray-200 px-4 py-2">기능을 구축하고 코딩하는 공동 개발자</td>
</tr>
<tr>
<td class="border border-gray-200 px-4 py-2 font-medium">Project Manager</td>
<td class="border border-gray-200 px-4 py-2">일정, 작업, 보고서 및 팀 배정 관리. 코드 접근 제외 (33개 권한)</td>
<td class="border border-gray-200 px-4 py-2">작업을 계획하고 이슈를 배정하는 리드</td>
</tr>
<tr>
<td class="border border-gray-200 px-4 py-2 font-medium">Concept/UI Designer</td>
<td class="border border-gray-200 px-4 py-2">화면 설계를 위한 콘셉트 및 UI Builder (14개 권한)</td>
<td class="border border-gray-200 px-4 py-2">콘셉트와 화면을 설계하는 디자이너</td>
</tr>
<tr>
<td class="border border-gray-200 px-4 py-2 font-medium">DevOps Engineer</td>
<td class="border border-gray-200 px-4 py-2">버전 관리 연동, 배포 및 데이터베이스 연결 (12개 권한)</td>
<td class="border border-gray-200 px-4 py-2">배포와 인프라를 담당하는 인력</td>
</tr>
<tr>
<td class="border border-gray-200 px-4 py-2 font-medium">Business Designer</td>
<td class="border border-gray-200 px-4 py-2">비즈니스 설계 작업</td>
<td class="border border-gray-200 px-4 py-2">요구사항과 흐름을 정의하는 분석가</td>
</tr>
<tr>
<td class="border border-gray-200 px-4 py-2 font-medium">QA Engineer</td>
<td class="border border-gray-200 px-4 py-2">테스트 작업</td>
<td class="border border-gray-200 px-4 py-2">테스터</td>
</tr>
<tr>
<td class="border border-gray-200 px-4 py-2 font-medium">Security Analyst</td>
<td class="border border-gray-200 px-4 py-2">보안 검토 작업</td>
<td class="border border-gray-200 px-4 py-2">보안 검토 담당자</td>
</tr>
<tr>
<td class="border border-gray-200 px-4 py-2 font-medium">Viewer</td>
<td class="border border-gray-200 px-4 py-2">열람 전용</td>
<td class="border border-gray-200 px-4 py-2">보기만 필요한 이해관계자</td>
</tr>
</tbody>
</table>
</div>

<p>각 역할의 정확한 권한 목록이 대화상자에 표시되므로 배정하기 전에 미리 확인할 수 있습니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/add-co-developers-and-collaborators/add-co-developers-1.jpg" alt="사용자 역할 권한 편집 대화상자" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/add-co-developers-and-collaborators/add-co-developers-2.jpg" alt="사용자 역할 권한 편집 대화상자 - Project Manager" class="w-full h-auto" />
</div>
</figure>

<p>권한은 영역별로 묶여 있습니다. 예를 들면 다음과 같습니다:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>AI</strong>: 에이전트 구성, AI 모델 관리, AI 채팅 사용, 에이전트 보기</li>
<li><strong>Concepts</strong>: 설계 콘셉트와 와이어프레임 생성, 편집, 삭제 및 보기</li>
<li><strong>Containers</strong>: 컨테이너 관리 및 보기</li>
<li><strong>Database</strong>: 스키마 분석, 쿼리 실행, 연결 관리 및 보기</li>
<li><strong>Design</strong> 및 Add User 대화상자에 나열된 추가 그룹</li>
</ul>

<p class="mt-4 font-semibold">각 사람에게는 업무를 수행하는 데 꼭 필요한 최소한의 역할과 필요한 프로젝트만 부여하세요.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">단계별 안내: 사용자 추가하기</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>프로젝트 목록 열기.</strong> Think4Ever에 로그인한 뒤 <strong>Your Projects</strong>로 이동합니다.</li>
<li><strong>Users 탭 열기.</strong> Projects, API Keys &amp; Usage 및 Marketplace 옆에 있는 <strong>Users</strong>를 클릭합니다.</li>
</ol>
<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/add-co-developers-and-collaborators/add-co-developers-3.jpg" alt="프로젝트 목록 Users 탭" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="3">
<li><strong>회사 사용자 검토하기.</strong> <strong>Company Users</strong> 페이지에는 계정에 속한 모든 사용자의 사용자명, 이메일, 이름, 역할, 상태 및 마지막 로그인 기록이 표시됩니다. 본인 계정에는 <strong>ADMIN</strong> 배지가 표시됩니다.</li>
</ol>
<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/add-co-developers-and-collaborators/add-co-developers-4.jpg" alt="Company Users 목록" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>Add User 클릭.</strong></li>
<li><strong>사용자 세부 정보 입력:</strong>
  <ul class="list-disc pl-6 mt-2 space-y-1">
  <li><strong>Username</strong> (필수)</li>
  <li><strong>Email</strong> (필수)</li>
  <li><strong>First Name</strong> 및 <strong>Last Name</strong></li>
  <li><strong>Password</strong> (신규 사용자 필수). 당사자에게 안전한 방법으로 전달하세요. 사용자가 직접 변경할 수는 없습니다.</li>
  <li><strong>Active</strong>: 로그인할 수 있도록 체크 상태 유지</li>
  </ul>
</li>
<li><strong>역할 선택.</strong> <strong>Roles &amp; Permissions</strong> 아래에서 하나 이상의 역할을 체크합니다. 각 역할마다 허용 권한이 표시되므로 무엇이 허용되는지 정확히 볼 수 있습니다. 선택하기 전까지는 <strong>No roles selected</strong>가 표시됩니다.</li>
<li><strong>Save 클릭.</strong> 이제 해당 사용자가 Company Users 목록에 나타납니다.</li>
</ol>
<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/add-co-developers-and-collaborators/add-co-developers-5.jpg" alt="Add User 대화상자" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">프로젝트 접근 권한 부여하기</h2>
<p>새 사용자는 권한을 부여하기 전까지 어떤 프로젝트도 볼 수 없습니다. 프로젝트 접근 권한은 사용자를 저장한 뒤에 설정합니다:</p>
<p class="mt-2">Add User 대화상자에서는 사용자를 저장하기 전까지 <strong>Project Access</strong> 패널이 비어 있습니다:</p>
<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/add-co-developers-and-collaborators/add-co-developers-6.jpg" alt="비어 있는 Project Access 패널" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">저장한 후에는 <strong>Actions</strong> 열의 편집(연필) 아이콘을 눌러 사용자를 다시 엽니다:</p>
<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/add-co-developers-and-collaborators/add-co-developers-7.jpg" alt="사용자 편집 아이콘" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4">
<li><strong>Company Users</strong>에서 해당 사용자 옆의 편집 아이콘을 클릭하면 <strong>Edit User</strong> 대화상자가 열립니다.</li>
<li>아래로 스크롤하여 <strong>Project Access</strong>로 이동합니다. 계정의 모든 프로젝트와 이 사용자가 접근할 수 있는 프로젝트 수(예: <strong>3 PROJECTS</strong>)가 표시됩니다.</li>
<li>사용자가 작업해야 하는 각 프로젝트를 체크합니다. 배지가 <strong>NO ACCESS</strong>에서 <strong>GRANTED</strong>로 바뀝니다. 접근을 해제하려면 체크를 끄세요.</li>
<li><strong>Save</strong>를 클릭합니다.</li>
</ol>
<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/add-co-developers-and-collaborators/add-co-developers-8.jpg" alt="Project Access 대화상자" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">같은 대화상자에서 역할을 바꾸거나 새 비밀번호를 설정할 수도 있습니다. 기존 비밀번호를 유지하려면 비밀번호 입력란을 비워 두세요.</p>

<p class="mt-4">이제 사용자는 해당 프로젝트들과 자신이 새로 생성하는 프로젝트를 볼 수 있으며, 부여된 역할 권한 범위 내에서 작업할 수 있습니다.</p>

<p class="mt-4"><strong>예시:</strong> Airport Operations System용 테스터를 합류시키려면 QA Engineer 역할로 사용자를 추가하고 Airport Operations System만 체크하세요. 그러면 그 프로젝트만 테스트하고 다른 프로젝트는 전혀 볼 수 없습니다.</p>

<p class="mt-6"><strong>Marketplace로 채용하시나요?</strong> 계약을 제안할 때도 같은 방식으로 프로젝트를 선택합니다. <strong>Projects the freelancer needs</strong> 아래에서 프리랜서가 작업해야 하는 프로젝트를 체크한 다음 역할과 접근 방식을 선택하세요. 프리랜서가 수락하면 정확히 해당 권한과 함께 Company Users에 추가됩니다.</p>
<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/add-co-developers-and-collaborators/add-co-developers-9.jpg" alt="Marketplace 계약 대화상자" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">새 사용자에게 보이는 화면</h2>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>고유 로그인.</strong> 모든 Think4Ever 사용자와 똑같이 <a href="https://portal.think4ever.com" class="text-blue-600 hover:underline">portal.think4ever.com</a>에서 여러분이 지정한 사용자명과 비밀번호로 로그인합니다. 사용자가 비밀번호를 직접 바꿀 수는 없으므로 새 비밀번호를 주려면 사용자를 편집해 새 비밀번호를 입력해 주세요. 계정은 여러분의 계정과 분리되어 있지만 여러분의 회사 계정 아래에 소속됩니다.</li>
<li><strong>허용된 프로젝트만 표시.</strong> 프로젝트 목록에는 여러분이 허용한 프로젝트와 본인이 직접 만든 프로젝트만 나타납니다.</li>
<li><strong>부여된 권한만 사용 가능.</strong> 역할 범위를 벗어난 기능은 표시되거나 사용할 수 없습니다.</li>
<li><strong>회사 크레딧 사용.</strong> Think4Ever AI로 수행하는 작업은 여러분 계정의 크레딧을 사용합니다.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">사용자 관리 및 제거</h2>
<p><strong>Company Users</strong>의 각 사용자에게는 두 가지 작업이 있습니다:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Edit</strong> (연필 아이콘): 세부 정보, 역할 또는 프로젝트 접근 권한 변경.</li>
<li><strong>Delete</strong> (휴지통 아이콘): 사용자 제거. Think4Ever가 <strong>User deleted successfully</strong> 메시지로 확인해 줍니다.</li>
</ul>

<p class="mt-4">사용자를 삭제하지 않고 접근만 일시 중지하려면 사용자를 편집한 뒤 <strong>Active</strong> 체크를 해제하세요.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">자주 묻는 질문</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>공동 개발자도 별도의 Think4Ever 구독이 필요한가요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>아니요. 회사 사용자는 여러분 계정의 하위 계정이며 여러분의 크레딧을 사용합니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>이미 Think4Ever 계정이 있는 사람을 추가할 수 있나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>아니요. 회사 사용자는 Think4Ever에 아직 등록되지 않은 이메일 주소를 사용해야 합니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>회사 사용자와 Marketplace 프리랜서의 차이는 무엇인가요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>회사 사용자는 내부 팀원을 위해 직접 추가하는 계정입니다. 프리랜서는 Marketplace 계약을 수락할 때 해당 계약서에 정해진 역할과 프로젝트와 함께 자동으로 추가되며, 계약이 종료되면 접근 권한도 함께 종료됩니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>한 사람이 여러 역할을 가질 수 있나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>네. 배정한 모든 역할에 포함된 권한을 전부 부여받게 됩니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>회사 사용자가 직접 비밀번호를 바꿀 수 있나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>아니요. 계정 소유자만 비밀번호를 설정할 수 있습니다. 변경하려면 <strong>Company Users</strong>에서 해당 사용자를 편집하고 새 비밀번호를 입력하세요.</p>
</div>
</details>
</div>
</section>

</div>
