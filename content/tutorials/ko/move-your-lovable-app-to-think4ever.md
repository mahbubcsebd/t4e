---
unlisted: true
title: '방법: Lovable 앱을 Think4Ever로 이전하고 프로덕션 하드닝 보고서 생성하기'
seoTitle: "Lovable 앱 Think4Ever 이전 및 프로덕션 하드닝 가이드"
date: '2026-12-04'
description: 'Lovable로 구축한 앱을 Think4Ever의 살아 있는 블루프린트로 안전하게 가져오세요. 데이터베이스, 서버 함수 및 AI 포함 여부에 상관없이 HTTPS로 게시하고 프로덕션 하드닝 검토와 수정까지 바로 이어갈 수 있습니다.'
author: 'Sunil'
category: '마이그레이션'
readTime: '약 13분'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">개요</h2>

<p class="mt-4">이제 Lovable로 구축한 프로젝트를 Think4Ever로 가져와 Think4Ever에서 바로 호스팅할 수 있습니다. <strong>코드를 가져와 Publish를 누르기만 하면 Think4Ever가 모든 설정을 마치고 HTTPS가 적용된 고유 주소에서 앱을 실행해 줍니다.</strong> 그 이후부터는 Think4Ever 안에서 작업을 이어갈 수 있습니다. Lovable에서 하던 것처럼 자신의 말로 변경 사항을 요청하면 에이전트가 코드를 수정하고 라이브 앱을 업데이트합니다.</p>

<p class="mt-4">Lovable 앱을 이전하는 방법은 두 가지입니다. 앱이 어떤 기능을 하는지에 따라 알맞은 경로를 선택하세요:</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">경로 A</span>
<p class="mt-3 text-lg font-bold text-gray-900">데이터베이스가 없는 앱</p>
<p class="mt-2 text-sm text-gray-600">서버에 데이터를 저장하지 않는 앱입니다. 계산기, 유틸리티 도구, 사이트, 랜딩 페이지 등.</p>
<p class="mt-3 text-sm text-gray-800"><strong>준비물:</strong> 코드만 있으면 됩니다. 연결할 계정도, 입력할 설정값도 없습니다.</p>
<p class="mt-2 text-sm text-gray-800"><strong>온라인 게시 소요 시간:</strong> 약 1분.</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">경로 B</span>
<p class="mt-3 text-lg font-bold text-gray-900">데이터베이스, 서버 함수 또는 AI가 있는 앱</p>
<p class="mt-2 text-sm text-gray-600">데이터를 저장하거나, 로그인을 처리하거나, 서버 함수를 실행하거나, Lovable의 AI를 사용하는 앱입니다.</p>
<p class="mt-3 text-sm text-gray-800"><strong>준비물:</strong> 코드와 클릭 한 번으로 연결하는 개인 Supabase 프로젝트.</p>
<p class="mt-2 text-sm text-gray-800"><strong>온라인 게시 소요 시간:</strong> 약 1분. 테이블과 함수가 자동으로 구성됩니다.</p>
</div>
</div>

<p class="mt-6">두 경로 모두 시작 방법은 같습니다. Lovable에서 코드를 꺼내 Think4Ever로 가져옵니다. 이 부분은 한 번만 설명합니다. 그다음 본인의 앱에 맞는 경로를 따라가세요. 두 경로 모두 동일한 종착지로 이어집니다. 즉, 하나의 창에서 수정, 테스트, 중지 및 시작을 모두 할 수 있는 온라인 앱입니다.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Ever가 자동으로 처리하는 작업</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Lovable로 만든 앱인지, 어떤 유형의 Lovable 프로젝트인지, 무엇이 필요한지를 자동으로 인식합니다.</li>
<li>Lovable에서 실행되던 방식 그대로 패키지를 설치하고 빌드합니다.</li>
<li>주소를 제안하고 해당 주소를 사용할 수 있는지 확인합니다.</li>
<li><strong>경로 B 전용:</strong> 본인 Supabase 프로젝트의 주소와 키를 자동으로 입력하고, 그곳에 앱 테이블을 생성하며 서버 함수를 배치합니다. 함수가 읽는 키가 무엇인지 찾아내 꼭 필요한 키만 입력을 요청합니다.</li>
<li><strong>경로 B 전용:</strong> 함수가 Lovable의 AI로 보내던 요청을 Claude가 대신 응답하도록 연결합니다.</li>
<li>앱을 빌드해 HTTPS가 적용된 주소를 부여하고 온라인에 게시합니다.</li>
</ul>

<p class="mt-4">시작하기 전에 <a href="/ko/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>에서 Think4Ever 계정을 먼저 만드세요. 무료 요금제인 Think Free는 플랫폼 수수료가 없으며 500크레딧이 포함됩니다.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">1단계: Lovable에서 코드 꺼내기</h2>

<p class="mt-4">Lovable은 Git을 통해 전체 프로젝트를 내보냅니다. 두 경로 모두에서 이 작업은 한 번만 하면 됩니다.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Lovable에서 프로젝트를 엽니다. 프로젝트 이름이 있는 메뉴를 열어 <strong>Settings</strong>를 선택하세요.</li>
<li><strong>Developer</strong>, 이어서 <strong>Git</strong>을 열고 <strong>GitHub</strong>를 선택합니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Lovable 설정: Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Add connection</strong>을 누르고 Lovable이 본인 GitHub 계정을 사용할 수 있도록 허용합니다. Lovable이 프로젝트 코드가 담긴 리포지토리를 생성합니다.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Lovable에서 GitHub 연결 추가" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">이제 리포지토리가 여러분의 GitHub 계정에 생성되었습니다. 다음 단계에서 이 주소가 필요합니다. 파일을 직접 내려받고 싶다면 GitHub에서 해당 리포지토리를 열고 <strong>Code → Download ZIP</strong>을 선택하세요.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">2단계: Think4Ever로 코드 가져오기</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever에서 <strong>Create New Project</strong>를 누릅니다. 첫 화면에서 <strong>Analyze existing code</strong>를 선택하세요.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Analyze existing code 선택" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>코드 출처를 선택합니다: <strong>Public GitHub URL</strong>, 비공개 리포지토리용 <strong>Connect a repository</strong> 또는 <strong>Upload a ZIP</strong> 중 하나를 고르세요.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="코드 출처 선택" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>리포지토리 주소를 붙여넣거나 ZIP 파일을 선택한 뒤 <strong>Import</strong>를 누릅니다. 가져오기는 몇 초 안에 끝납니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="ZIP으로 프로젝트 업로드 후 가져오기" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">코드가 들어오면 <strong>Publish App</strong> 창이 자동으로 열립니다. 이어서 무엇을 입력할지 요청하는 내용은 앱에 따라 달라집니다. 데이터를 저장하지 않는 앱이면 <strong>경로 A</strong>로, 데이터베이스, 서버 함수 또는 AI가 있다면 <strong>경로 B</strong>로 계속 진행하세요.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">경로 A: 데이터베이스가 없는 Lovable 앱</h2>

<p class="mt-4">이 예시에서는 영양 계산기 앱을 이전합니다.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">게시하기</h3>

<p class="mt-4"><strong>Publish App</strong> 창의 첫 줄에 탐지된 내용(Lovable로 만든 React 앱)이 표시됩니다. 주소 이름이 이미 채워져 있으며 원하면 변경할 수 있습니다. 입력란 바로 아래 줄에서 해당 주소를 사용할 수 있는지 즉시 알려 줍니다. <strong>Publish</strong>를 누르세요.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="주소 이름이 채워진 Publish App 창" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">창에는 각 단계가 차례로 표시되며 약 1분 정도 걸립니다. 창을 닫더라도 게시 작업은 계속 진행됩니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="단계별 게시 진행 상황" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">앱이 온라인 상태입니다</h3>

<p class="mt-4">창에 주소가 표시됩니다. <strong>Open</strong>으로 앱을 열고 <strong>Copy</strong>로 주소를 복사할 수 있습니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="온라인에 게시된 앱" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="새 주소에서 실행 중인 영양 계산기" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Lovable에서 이전되어 새 주소에서 실행 중인 영양 계산기.</figcaption>
</figure>

<p class="mt-4">앱 이전이 끝났습니다. 앱을 수정하거나 테스트하고 중지·시작하려면 아래 <strong>이전 후: 앱 수정, 테스트 및 실행</strong> 섹션으로 이동하세요.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">경로 B: 데이터베이스, 서버 함수 및 AI가 있는 Lovable 앱</h2>

<p class="mt-4">이 예시에서는 개발자용 이벤트를 나열하는 사이트를 이전합니다. 테이블 4개, 서버 함수 4개, 로그인 기능이 있고 함수 중 3개가 Lovable의 AI를 사용합니다.</p>

<p class="mt-4"><strong>준비물:</strong> 새로 만든 빈 프로젝트가 들어 있는 Supabase 계정. 무료 요금제로 충분합니다. 한 번만 로그인하면 되며 복사할 값이나 실행할 SQL은 없습니다.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">이전되는 항목과 유지·대체되는 항목</h3>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">앱 코드</td>
<td class="py-3 px-4 text-gray-800">Think4Ever 프로젝트 안에 위치합니다. 앞으로 이곳에서 계속 수정할 수 있습니다.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">테이블, 규칙 및 로그인</td>
<td class="py-3 px-4 text-gray-800">기존과 동일한 구조로 본인 Supabase 프로젝트에 생성됩니다.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">서버 함수</td>
<td class="py-3 px-4 text-gray-800">본인 Supabase 프로젝트에서 실행됩니다.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lovable의 AI</td>
<td class="py-3 px-4 text-gray-800">Lovable 내부에서만 응답합니다. 동일한 요청을 여러분 본인의 Anthropic 키를 사용해 Claude가 대신 처리합니다.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lovable 데이터베이스의 데이터 행과 사용자 계정</td>
<td class="py-3 px-4 text-gray-800">기존 위치에 남으며 새 데이터베이스는 빈 상태로 시작합니다. 사용자는 이전된 앱에서 새로 회원가입하게 됩니다.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Supabase 프로젝트 연결하기</h3>

<p class="mt-4"><strong>Publish App</strong> 창의 첫 줄에 탐지된 내용(Lovable로 만든 Supabase 연동 React 앱)이 표시됩니다. 또한 앱의 서버 함수들과 함수들이 읽는 키 목록도 함께 보여 줍니다.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>주소 정하기.</strong> 기본 이름이 이미 채워져 있으며 원하면 변경할 수 있습니다. 입력란 아래 줄에서 해당 주소를 사용할 수 있는지 즉시 알려 줍니다.</li>
<li><strong>Connect Supabase 누르기.</strong> Supabase 창이 열립니다. 요청 시 로그인한 뒤 조직을 선택하고 <strong>Authorize</strong>를 누르세요. 창은 자동으로 닫힙니다.</li>
<li><strong>이 앱에 사용할 Supabase 프로젝트 선택:</strong> 새로 만든 빈 프로젝트를 고릅니다. 창에 해당 조직의 프로젝트 목록이 표시됩니다.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="앱의 Supabase 프로젝트 선택" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">프로젝트가 속한 조직을 선택하세요. Supabase는 한 번에 하나의 조직에 대해서만 접근을 허용합니다. 다른 조직을 선택했다면 <strong>Connect again</strong>을 눌러 해당 조직을 다시 고르세요. Supabase 연결은 한 번만 하면 되며, 다음에 다른 앱을 가져올 때는 어느 Supabase 프로젝트를 쓸지만 선택하면 됩니다.</p>

<p class="mt-4">이제 창에 여러분의 Supabase 프로젝트가 표시됩니다. 주소와 키가 자동으로 채워지며, 게시할 때 테이블과 서버 함수가 함께 설정됩니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Supabase 프로젝트 연결 및 서버 함수 목록" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">함수의 키 입력하기</h3>

<p class="mt-4">서버 함수는 종종 다른 서비스의 키를 읽습니다. Think4Ever가 함수에서 읽는 키의 이름을 찾아내 꼭 필요한 키만 입력을 요청합니다. <strong>Enter the keys</strong>를 누르세요.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="함수가 사용하는 키 목록" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>입력한 키는 본인 Supabase 프로젝트로 곧장 전달됩니다.</strong> Think4Ever는 이를 보관하지 않습니다.</li>
<li><strong>Anthropic 키</strong>는 함수가 Lovable의 AI를 사용하는 경우에 요청됩니다. Lovable AI는 Lovable 내부에서만 응답하므로, 본인의 키를 입력하면 함수를 다시 작성하지 않고도 Claude가 동일한 요청에 응답합니다.</li>
<li><strong>그 밖의 키</strong>는 이미 Lovable에서 앱이 사용하던 키입니다. 이 예시에서는 웹 페이지를 읽는 서비스의 키가 포함되었습니다. 앱이 사용하는 키를 입력하세요. 키가 빠진 함수는 입력할 때까지 동작하지 않습니다.</li>
</ul>

<p class="mt-4">먼저 게시한 뒤 나중에 키를 입력할 수도 있습니다. 창에서 키 목록과 아직 입력되지 않은 키를 계속 표시해 줍니다.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">게시하기</h3>

<p class="mt-4"><strong>Publish</strong>를 누릅니다. Think4Ever가 본인 Supabase 프로젝트에 테이블을 생성하고, 함수를 배치하며, 앱을 빌드해 온라인에 게시합니다. 이 예시에서는 1분도 채 걸리지 않았습니다. 창을 닫더라도 게시는 계속 진행됩니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="게시 중: Supabase 프로젝트의 테이블 및 함수 구성" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">앱이 온라인 상태입니다</h3>

<p class="mt-4">창에 주소, Supabase 프로젝트 및 모든 함수가 정상 배치되었다는 상태가 표시됩니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="Supabase 프로젝트와 함수가 함께 온라인에 게시된 앱" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>앱에 로그인 기능이 있나요? Supabase에 새 주소를 알려 주세요.</strong> 창에서 <strong>Left for you to do</strong> 아래에 입력해야 할 내용을 안내해 줍니다. Supabase에서 <strong>Authentication → URL Configuration</strong>을 열고 두 주소를 설정하세요. 설정하지 않으면 로그인 시 사용자를 이전 주소로 보냅니다.</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="새 주소에서 실행 중인 이벤트 사이트" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Lovable에서 이전되어 새 주소에서 실행 중인 이벤트 사이트.</figcaption>
</figure>

<p class="mt-4">Supabase 프로젝트 안에서 무엇이 구성되었는지 직접 확인할 수 있습니다. 앱의 테이블:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="Supabase에 생성된 앱 테이블" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">그리고 서버 함수:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="Supabase에 배포된 앱 서버 함수" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">이전 후: 앱 수정, 테스트 및 실행</h2>

<p class="mt-4">어떤 경로로 가져왔든 이 시점부터 모든 앱이 똑같이 작동합니다.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">앱 수정하기</h3>

<p class="mt-4"><strong>Dev Mode</strong> 버튼을 누르세요. 오른쪽에는 앱 파일들이, 왼쪽에는 개발자 에이전트와의 채팅이, 페이지 상단에는 앱이 온라인으로 실행 중인 주소가 표시됩니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="개발자 에이전트 채팅이 있는 Dev Mode" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Lovable에서 하던 것처럼 평이한 말로 변경을 요청하세요. 원하는 변경 내용과 온라인 반영 여부를 한 메시지에 담아 전달합니다. 경로 A의 영양 계산기 예시:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>헤더 제목 아래에 짧은 문구를 추가해 주세요: "Free for everyone. No sign-up needed." 그런 다음 라이브 앱을 업데이트해 주세요.</p>
</blockquote>

<p class="mt-4">에이전트가 먼저 무엇을 수행할지 보여 줍니다. <strong>Confirm &amp; Apply를 누르기 전까지는 아무것도 변경되지 않습니다.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="적용 전에 변경 사항을 보여 주는 개발자 에이전트" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">그런 다음 코드를 수정하고 라이브 앱을 업데이트합니다. 이 예시에서는 약 2분 정도 걸렸습니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="변경 사항이 온라인에 반영되었음을 보고하는 에이전트" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="제목 아래 새 문구가 표시된 계산기" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">변경 사항이 반영된 해당 주소의 앱.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">변경에 데이터베이스가 필요한 경우</h3>

<p class="mt-4">경로 B의 앱에서도 똑같이 작동합니다. 이벤트 사이트 예시:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>이벤트에 선택 사항인 "Organizer" 텍스트를 추가해 주세요: 이벤트와 함께 저장하고, 값이 설정되어 있을 때 이벤트 카드에 표시해 주세요. 그런 다음 라이브 앱을 업데이트해 주세요.</p>
</blockquote>

<p class="mt-4">이 변경에는 데이터베이스의 새 컬럼이 필요하므로 계획에 해당 파일이 포함됩니다. <strong>Confirm &amp; Apply</strong>를 누르기 전까지는 아무것도 변경되지 않습니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="데이터베이스 변경이 포함된 계획" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">그런 다음 코드를 수정하고 라이브 앱을 업데이트합니다. 이 예시에서는 1분 남짓 걸렸습니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="변경 완료 및 게시됨" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Think4Ever가 업데이트 중 본인 Supabase 프로젝트에 컬럼을 추가하여 이벤트 테이블에 컬럼이 하나 더 늘어났습니다. <strong>손으로 실행할 것은 아무것도 없습니다.</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="컬럼이 하나 더 추가된 이벤트 테이블" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">변경이 서버 함수에 영향을 주면 업데이트 중에 해당 함수가 다시 배포되며, 나머지는 그대로 유지됩니다. 데이터를 삭제할 수 있는 변경은 반드시 먼저 보여 주고 승인한 경우에만 실행합니다.</p>

<p class="mt-4">온라인 게시 요청 없이 코드 변경만 지시하면 에이전트는 코드만 수정합니다. 나중에 <strong>Update the app</strong>을 눌러 온라인에 반영할 수 있습니다.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">앱 테스트하기</h3>

<p class="mt-4">같은 채팅에서 무엇을 확인할지 적고 요청하세요:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>라이브 앱을 테스트해 주세요: 제목 아래에 "Free for everyone. No sign-up needed." 문구가 보이는지 확인하고, 나이 35, 키 70, 체중 180을 입력해 결과가 정상 계산되는지 확인하세요.</p>
</blockquote>

<p class="mt-4">테스터 에이전트가 자체 브라우저에서 게시된 앱을 열고 실제 사람처럼 클릭해 보며 무엇이 잘 작동하고 무엇이 실패하는지 보고합니다. 발견된 문제는 개발자 에이전트에게 바로 넘길 수 있는 이슈로 저장됩니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="테스터 에이전트 보고서" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">테스터는 온라인에 게시된 앱을 대상으로 동작하므로, 테스트를 요청하기 전에 변경 사항을 먼저 게시하세요. 데이터베이스가 있는 앱의 경우 데이터베이스를 읽을 수는 있지만 수정할 수는 없습니다.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">시작, 중지 및 업데이트</h3>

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
<td class="py-3 px-4 text-gray-800"><strong>Publish</strong> 누르기. 주소는 동일하며 경로 B의 경우 Supabase도 계속 연결되어 있어 다시 입력할 것이 없습니다</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">다른 서비스의 키 변경하기</td>
<td class="py-3 px-4 text-gray-800">서버 함수 키는 <strong>Enter the keys</strong>, 그 외 키는 <strong>Settings</strong> 후 <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong>을 누르면 먼저 확인을 요청합니다. 약 30초 내에 해당 주소가 응답을 멈춥니다. 프로젝트와 코드는 전혀 손대지 않으며, 경로 B의 Supabase 테이블, 함수 및 데이터도 그대로 유지됩니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Take offline 확인 대화상자" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">앱을 다시 시작하려면 <strong>Publish</strong>를 누르세요. 주소는 물론 Supabase 프로젝트까지 그대로 기억되어 있습니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="같은 주소로 다시 게시" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">내 앱 깊이 이해하기</h3>

<p class="mt-4">Think4Ever는 가져온 코드를 읽어 화면, 비즈니스 흐름, 데이터, 역할 및 규칙을 담은 앱의 <strong>살아 있는 블루프린트</strong>를 구축할 수 있습니다. 프로젝트를 열고 <strong>Analyze my codebase</strong>를 누르세요. 전체 안내는 <a href="/ko/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">방법: 기존 코드를 살아 있는 블루프린트로 전환하기</a>를 참고하세요.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">프로덕션 하드닝 보고서 생성하기</h2>

<p class="mt-4">이제 Lovable 앱이 Think4Ever에서 라이브로 실행 중이며, 하나의 창에서 수정하고 테스트할 수 있습니다. 실제 사용자를 초대하기 전 마지막 단계는 코드가 프로덕션 준비 완료 상태인지 확인하는 것입니다. 바로 프로덕션 하드닝 보고서가 그 역할을 합니다.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">프로덕션 하드닝의 역할</h3>

<p class="mt-4">보안, 설정 및 환경, 안정성 및 오류 처리, 데이터 및 데이터베이스, 가관측성, 성능 및 확장성, 빌드·배포 및 운영, 테스트 및 품질, 개인정보 및 규정 준수의 9대 기둥을 포괄하는 프로덕션 준비 체크리스트를 기준으로 코드를 검토합니다. Lovable 같은 vibe-coding 플랫폼, 코딩 에이전트 또는 기존 팀 어느 출처의 코드에서나 작동하며 다음 세 가지를 제공합니다:</p>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">검토 시작하기</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever 온보딩 화면에서 <strong>Production Hardening</strong>을 선택합니다.</li>
<li>앞서 가져온 것과 동일한 코드를 가져옵니다. 공개 GitHub URL을 붙여넣거나(브랜치 선택 가능) ZIP 파일을 업로드하세요. 1단계에서 Lovable이 만든 리포지토리를 사용합니다. 비공개라면 GitHub에서 ZIP으로 다운로드(<strong>Code → Download ZIP</strong>)해 업로드하세요. 비공개 리포지토리는 반드시 ZIP으로 가져와야 합니다.</li>
<li>Think4Ever가 기술 스택(예: React 앱, 경로 B 앱의 경우 Supabase 포함)을 탐지하고 코드를 분석해 비즈니스 흐름, 역할 및 권한, 데이터 객체를 매핑합니다. 이 지도가 완성되면 검토가 시작됩니다.</li>
<li>기둥당 하나씩 배치된 검토 에이전트가 점검 항목을 차례로 확인하며 기둥별 진행 상황을 실시간으로 볼 수 있습니다. 창을 닫더라도 검토는 계속 실행됩니다.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">검토 에이전트가 확인하는 대상</h3>

<p class="mt-4">각 검토 에이전트는 콘셉트 요약, 기술 프로필, 워크스페이스 파일 트리, 그리고 종속성 매니페스트, Dockerfile, CI 설정, README, 진입점 등 주요 파일을 전달받습니다. 필요하면 8개씩 최대 세 차례 추가 파일을 요청할 수 있습니다. <code>.env</code> 파일의 값은 변수 이름만으로 대체되며, 400 KB를 초과하는 파일은 읽지 않고, 전체 리포지토리를 모델에 전송하는 일도 없습니다.</p>

<p class="mt-4">검토는 Think4Ever 워크스페이스에 있는 코드 사본에만 적용되며, 여러분의 컴퓨터나 원본 리포지토리에 직접 접속하지 않습니다. 실행 요약과 근거 및 권고 사항이 담긴 모든 판정 결과는 프로젝트에 함께 저장됩니다.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>키는 검토에서 제외됩니다.</strong> 서버 함수용으로 입력한 키는 본인 Supabase 프로젝트로 곧장 전달되어 Think4Ever에 저장되지 않으며, <code>.env</code> 파일의 모든 값도 모델에 전달되기 전에 키 이름만으로 축소됩니다.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">보고서 읽기</h3>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">발견 항목 수정하기</h3>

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

<p class="mt-4">이 선택지는 플랫폼 크레딧을 사용합니다. 에이전트는 Think4Ever 워크스페이스 내 파일에 직접 기록하며 프로젝트에 기존 테스트나 린트가 있으면 그 뒤 실행합니다. 풀 리퀘스트를 열거나 대신 커밋하지는 않으므로 Version Control 창(GitHub, GitLab 또는 Bitbucket)에서 커밋하고 푸시하세요. 그런 다음 <strong>Update the app</strong>을 누르거나(또는 에이전트에게 온라인 반영을 요청해) 수정 사항을 라이브 주소에 반영하세요. 경로 B 앱의 경우 계획에 포함된 모든 데이터베이스 변경이 업데이트 중 함께 적용되며, 데이터를 삭제하는 변경은 반드시 먼저 표시됩니다.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">선택 2: 사용자 본인의 코딩 에이전트 (MCP)</h3>

<p class="mt-4">수정 요청을 Claude Code, Cursor 또는 Codex에 복사해 전달하세요. 요청에는 발견 항목, 근거, 권장 수정 사항과 함께 도구가 전체 결과와 평가 규칙을 가져올 수 있는 thinkMCP 호출이 담겨 있습니다. 여러분의 도구가 자체 구독으로 로컬 코드 사본을 수정하므로 Think4Ever 크레딧이 전혀 사용되지 않습니다.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>중요:</strong> 검토는 항상 Think4Ever 워크스페이스에 있는 코드 사본을 감사합니다. 로컬에서 수정했다면 검토를 다시 실행하기 전에 코드를 다시 가져오거나 Files API를 통해 다시 기록해야 합니다. 그렇지 않으면 다음 실행에서도 예전 코드를 평가하게 됩니다.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">검증 및 지속적인 하드닝 유지</h3>

<p class="mt-4">별도의 검증 단계가 따로 있는 것은 아닙니다. 다음 재실행이 곧 검증입니다. 수정 주기를 마칠 때마다, 그리고 매 릴리스 전에 <strong>Run again</strong>을 누르세요. 이를 통해 다시 스며든 비밀 키나 삭제된 인가 검사 같은 회귀 오류를 잡아낼 수 있습니다. 이전 실행 기록이 검토 이력에 남으므로 시간에 따른 점수 변화를 비교할 수 있으며, <strong>PDF</strong>로 보고서를 내보내 팀이나 고객과 공유할 수 있습니다.</p>

<p class="mt-4">프로덕션 하드닝은 코드를 정적으로 읽을 뿐 앱을 빌드, 실행 또는 테스트하지는 않습니다. 두 가지가 이를 보완합니다:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>테스터 에이전트("앱 테스트하기" 참고)가 수정 사항을 게시한 뒤 라이브 앱을 직접 동작시켜 검증합니다.</li>
<li>주요 릴리스 전의 모의 침투 테스트 — 모의 침투 테스트는 실행 중인 애플리케이션을 직접 공격하므로 정적 검토가 대체할 수 없습니다.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">경로별로 중점 확인되는 영역</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>경로</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>보고서에서 주로 다루는 영역</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>경로 A</strong>: 데이터베이스 없음</td>
<td class="py-3 px-4 text-gray-800">Row Level Security처럼 데이터베이스나 서버가 필요한 점검은 Not applicable로 표시되고 점수 계산에서 제외됩니다. 설정, 빌드 및 배포, 성능 및 프론트엔드 보안에 초점이 맞춰집니다.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>경로 B</strong>: Supabase, 함수, AI</td>
<td class="py-3 px-4 text-gray-800">전체 체크리스트가 모두 적용됩니다. 앱이 브라우저에서 Supabase와 통신하므로 Row Level Security 같은 클라이언트 노출 데이터베이스 점검이 적용됩니다. Security 및 Data &amp; Database 발견 사항을 먼저 읽고, 로그인이 각 테이블과 서버 함수를 어떻게 보호하는지 면밀히 살펴보세요.</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>팁:</strong> 로그인 관련 발견 사항을 수정한 후에는 <strong>Left for you to do</strong> 아래의 수동 단계, 즉 Supabase <strong>Authentication → URL Configuration</strong>에 두 주소를 설정하는 작업도 완료했는지 확인하세요. 검토는 Supabase 설정이 아니라 코드를 읽습니다.</p>
</blockquote>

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
<span>내 앱은 어떤 경로에 해당하나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>미리 결정할 필요가 없습니다. 가져오기 후 Publish App 창에서 탐지 결과를 알려 줍니다. Supabase가 언급되거나 서버 함수가 나열되어 있으면 경로 B, 그렇지 않으면 경로 A를 따르세요.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Lovable 앱에 있던 데이터도 함께 이전되나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>아니요. 테이블, 규칙 및 로그인은 본인 Supabase 프로젝트에 새로 생성되지만, Lovable 데이터베이스의 데이터 행과 사용자 계정은 기존 위치에 남습니다. 새 데이터베이스는 빈 상태로 시작하며, 사용자는 이전된 앱에서 새로 회원가입하게 됩니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>왜 Anthropic 키가 필요한가요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>앱의 함수가 Lovable의 AI를 사용하는 경우에만 필요합니다. 해당 AI는 Lovable 내부에서만 응답합니다. 본인의 Anthropic 키를 입력하면 함수를 다시 작성하지 않고도 Claude가 동일한 요청에 응답합니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever가 제 키를 보관하나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>아니요. 함수를 위해 입력하신 키는 본인 Supabase 프로젝트로 곧장 전달되며 Think4Ever는 이를 보관하지 않습니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>"update the live app"을 함께 말하세요.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>변경 내용과 온라인 게시 요청을 한 메시지에 담아 보내면 에이전트가 두 작업을 모두 처리합니다. 테스트를 요청하기 전에는 먼저 게시하세요. 테스터 에이전트는 항상 온라인에 게시된 앱을 대상으로 동작합니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>비공개 리포지토리도 가져올 수 있나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>네. <strong>Connect a repository</strong>를 선택하거나, 리포지토리를 ZIP으로 다운로드한 뒤 <strong>Upload a ZIP</strong>을 선택하세요.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>앱은 어떤 주소를 받게 되나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>HTTPS가 적용된 thinkapp.ai 하위 주소 중 원하는 이름을 받게 됩니다(예: <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>). <strong>Your own domain</strong>에서 자체 도메인을 연결할 수도 있습니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever는 Lovable과 제휴 관계인가요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>아니요. Lovable 빌더들이 앱을 Think4Ever로 옮겨 계속 작업할 수 있도록 돕기 위해 이 가이드를 작성했습니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>비용은 얼마나 드나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>플랫폼 이용료는 없습니다. Think Free는 $0이며 500크레딧과 프로젝트 1개가 포함되고 본인의 AI 키를 연결해 사용합니다. 여러 앱을 이전한다면 Think New 크레딧 팩(500크레딧당 $25부터, 프로젝트 무제한)을 이용해 사용한 만큼만 지불하면 됩니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Claude Code나 Cursor로 계속 구축할 수 있나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>네. Think MCP Server를 통해 프로젝트에 연결하세요. 외부 도구는 본인의 구독으로 실행되므로 Think4Ever 크레딧을 소모하지 않습니다.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>앱을 이전할 준비가 되셨나요?</strong> <a href="/ko/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>에서 무료로 시작하고 <strong>Analyze existing code</strong>를 선택해 Lovable 프로젝트를 가져오세요.</p>
</section>
