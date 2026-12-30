---
title: '방법: Rocket.new 앱을 Think4Ever로 이전하기'
seoTitle: '서비스 종료되는 Rocket.new 앱 Think4Ever로 이전하는 방법'
date: '2026-12-03'
description: 'Rocket.new가 2026년 12월 31일 종료됩니다. Rocket.new 코드를 내보내 HTTPS가 적용된 Think4Ever에 게시하고, Supabase 데이터는 그대로 유지한 채 계속 수정·테스트·실행하세요.'
author: 'Sunil'
category: '마이그레이션'
readTime: '약 10분'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">개요</h2>

<p class="mt-4">Rocket.new가 2026년 12월 31일에 종료됩니다. Rocket은 사용자들에게 그 전에 코드와 데이터를 내려받으라고 안내했으며, 새 요금제 판매도 중단했습니다(<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>). 12월 31일 이후에도 앱이 Rocket에서 온라인 상태로 유지된다고 기대하지 마세요. Rocket으로 앱을 구축하셨다면 그전에 새로운 보금자리가 필요합니다.</p>

<p class="mt-4">Think4Ever는 이미 보유하고 계신 코드를 받아 보통 1~2분 만에 다시 온라인으로 되돌려 놓습니다. 처음부터 다시 생성하는 것이 아닙니다. <strong>코드를 가져와 Publish를 누르기만 하면 HTTPS가 적용된 새 주소에서 앱이 즉시 실행됩니다.</strong> 앱이 데이터를 Supabase에 저장하고 있다면 기존 본인 Supabase 프로젝트에 그대로 유지되며 동일한 데이터로 계속 작동합니다.</p>

<p class="mt-4">앱이 온라인에 올라간 뒤에는 평이한 말로 요청하며 계속 개발을 이어갈 수 있습니다. 개발자 에이전트가 코드를 수정해 라이브 앱을 업데이트하고, 테스터 에이전트가 방문자처럼 동작을 점검하며, Think4Ever가 코드를 <strong>살아 있는 블루프린트</strong>—앱의 모든 화면, 비즈니스 흐름, 규칙 및 데이터 객체를 담은 지도—로 전환해 줄 수도 있습니다.</p>

<p class="mt-4">이 가이드는 세 가지 경로를 다룹니다. 본인의 앱에 맞는 경로를 선택하세요:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>경로 1: Rocket 앱에 데이터베이스가 없는 경우.</strong> 사이트, 스토어프론트 또는 랜딩 페이지. 코드를 가져와 Publish를 누르기만 하면 됩니다. 연결할 계정도, 입력할 정보도 없습니다.</li>
<li><strong>경로 2: Rocket 앱이 Supabase 데이터베이스를 사용하는 경우.</strong> 코드를 가져온 뒤 클릭 한 번으로 Supabase 계정을 연결하고 Publish를 누르세요. 데이터는 이동하지 않습니다.</li>
<li><strong>경로 3: 가져올 코드가 없거나 처음부터 새롭게 시작하고 싶은 경우.</strong> 앱을 자신의 언어로 설명하세요. Think4Ever가 이를 설계하고 Next.js 및 Supabase 위에서 구축한 뒤 온라인에 게시합니다.</li>
</ul>

<p class="mt-4">세 경로 모두 동일한 종착지로 모입니다. 즉, 하나의 창에서 수정, 테스트, 중지 및 시작을 모두 제어할 수 있는 온라인 앱입니다. 이 부분은 세 경로 설명이 끝난 뒤 한 번에 정리했습니다.</p>

<p class="mt-4"><strong>마지막 주까지 미루지 마세요.</strong> 나중에 이전하더라도 지금 바로 Rocket에서 코드를 내보내 두세요. Think4Ever는 Rocket과 제휴 관계가 없으며, Rocket 빌더들이 앱을 계속 운영할 수 있도록 돕기 위해 이 가이드를 작성했습니다.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">시작하기 전에: Rocket에서 코드 꺼내기</h2>

<p class="mt-4">Think4Ever는 다음 두 가지 형태 중 하나로 앱 코드를 가져올 수 있습니다:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Rocket 프로젝트에서 내려받은 <strong>ZIP 파일</strong>.</li>
<li>Rocket에서 GitHub 동기화를 켜 두었다면 <strong>GitHub 리포지토리</strong>. 공개 및 비공개 리포지토리 모두 지원됩니다.</li>
</ul>

<p class="mt-4">12월 31일 전에 두 방법 중 하나로 코드를 꺼내 두세요. 가능하다면 GitHub 동기화를 이용하세요. Rocket에서 받은 ZIP 파일에는 데이터베이스 설정의 일부가 빠질 수 있으며 업로드하는 파일은 반드시 .zip 형식이어야 합니다. 누락된 부분이 있으면 Think4Ever가 무엇이 빠졌는지 알려 주고, 복구 가능할 경우 해결 방법까지 제안합니다. Rocket에서는 코드 다운로드와 GitHub 동기화가 유료 요금제 기능입니다. Rocket 무료 요금제라 내보낼 수 없다면 <strong>경로 3</strong>을 따라 앱을 설명해 새로 구축하세요.</p>

<p class="mt-4">앱이 Supabase를 사용한다면 데이터베이스에서는 아무것도 내보낼 필요가 없습니다. 데이터베이스, 사용자 및 파일은 이미 여러분 본인의 Supabase 프로젝트 안에 있으며, Think4Ever에서도 그 프로젝트에 다시 연결하면 됩니다.</p>

<p class="mt-4">그런 다음 <a href="/ko/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>에서 Think4Ever에 가입하세요. 무료 요금제인 Think Free는 플랫폼 수수료가 없으며 500크레딧이 포함됩니다. 유지하는 프로젝트마다 매달 90크레딧이 사용됩니다. Think Free에는 프로젝트 하나가 무료로 포함됩니다.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">경로 1: 데이터베이스가 없는 Rocket 앱</h2>

<p class="mt-4">서버에 데이터를 저장하지 않는 앱(사이트, 스토어프론트, 랜딩 페이지)용입니다. 이 예시에서는 케이크 숍 사이트를 이전합니다. 가져오기부터 온라인 게시까지 몇 분밖에 걸리지 않으며 연결할 계정도 없습니다.</p>

<p class="mt-4"><strong>Think4Ever가 자동으로 처리하는 작업:</strong> Rocket 내보내기를 인식하고, 주소를 제안하며 사용 가능 여부를 확인하고, 앱을 빌드해 HTTPS 주소를 부여한 뒤 온라인에 게시합니다.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">1단계: 코드 가져오기</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Analyze existing code 선택.</strong> <strong>Create New Project</strong>를 누릅니다. 첫 화면에서 <strong>Analyze existing code</strong>를 선택하세요.</li>
<li><strong>코드 출처 선택:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> 또는 비공개 리포지토리용 <strong>Connect a repository</strong> 중 하나를 고릅니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="코드 출처 선택" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>리포지토리 주소를 붙여넣거나 ZIP 파일을 선택한 뒤 Import를 누릅니다.</strong> 가져오기는 몇 초 안에 끝납니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="리포지토리 또는 ZIP 가져오기" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">2단계: 게시하기</h3>

<p class="mt-4">코드가 들어오면 <strong>Publish App</strong> 창이 자동으로 열립니다. 창은 이미 Rocket에서 가져온 Next.js 앱임을 파악한 상태입니다. 주소 이름이 미리 채워져 있으며 원하면 변경할 수 있습니다. 입력란 바로 아래 줄에서 해당 주소를 사용할 수 있는지 즉시 알려 줍니다.</p>

<p class="mt-4"><strong>Other settings</strong>는 분석 도구 등 앱이 사용하는 서비스 키를 입력하는 곳입니다. 앱이 사용하지 않는다면 비워 두세요. <strong>Publish</strong>를 누릅니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="주소 이름이 채워진 Publish App 창" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">창에는 각 단계가 차례로 표시되며 1~2분 정도 걸립니다. 창을 닫더라도 게시는 계속 진행됩니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="단계별 게시 진행 상황" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">3단계: 앱이 온라인 상태입니다</h3>

<p class="mt-4">창에 주소가 표시됩니다. <strong>Open</strong>으로 앱을 열고 <strong>Copy</strong>로 주소를 복사할 수 있습니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="온라인에 게시된 앱" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="새 주소에서 실행 중인 케이크 숍 사이트" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Rocket에서 이전되어 새 주소에서 실행 중인 케이크 숍 사이트.</figcaption>
</figure>

<p class="mt-4">앱 이전이 끝났습니다. 앱을 수정하거나 테스트하고 중지·시작하려면 아래 <strong>이전 후: 앱 수정, 테스트 및 실행</strong> 섹션으로 이동하세요. 나중에 문의 양식처럼 데이터를 저장해야 하는 기능이 필요해지면 개발자 에이전트에게 요청하세요. 에이전트가 Supabase를 제안해 주며, 그 이후부터는 경로 2와 동일하게 동작합니다.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">경로 2: Supabase 데이터베이스를 사용하는 Rocket 앱</h2>

<p class="mt-4">데이터를 Supabase에 저장하는 Rocket 구축 앱용입니다. 새 주소에서도 동일한 데이터로 계속 작동합니다. 이 예시에서는 작업 관리자 앱을 이전합니다.</p>

<p class="mt-4"><strong>데이터는 이동하지 않습니다.</strong> 데이터베이스, 사용자 및 파일은 여러분 본인의 Supabase 프로젝트 안에 그대로 남습니다. 이전 과정에서 그 안의 어떤 데이터도 변경되지 않습니다.</p>

<p class="mt-4"><strong>Think4Ever가 자동으로 처리하는 작업:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Rocket 내보내기와 앱에 필요한 구성을 인식합니다.</li>
<li>Supabase 프로젝트의 주소와 키를 자동으로 채워 줍니다. 복사할 것도, 수동으로 실행할 SQL도 없습니다.</li>
<li>기존 테이블과 데이터를 있는 그대로 유지합니다.</li>
<li>앱을 빌드해 HTTPS 주소를 부여하고 온라인에 게시합니다.</li>
<li>나중에 변경 사항으로 새 테이블이나 컬럼이 필요해지면 업데이트 도중 본인 Supabase 프로젝트에 자동으로 추가합니다.</li>
</ul>

<p class="mt-4"><strong>준비물:</strong> 앱 코드(Rocket에서 받은 ZIP 또는 GitHub 리포지토리)와 앱이 이미 사용 중인 Supabase 계정. Supabase에 한 번만 로그인하면 됩니다.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">1단계: 코드 가져오기</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Create New Project</strong>를 누릅니다. 첫 화면에서 <strong>Analyze existing code</strong>를 선택하세요.</li>
<li>코드 출처를 선택합니다: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> 또는 비공개 리포지토리용 <strong>Connect a repository</strong>.</li>
<li>파일을 선택하고 <strong>Import</strong>를 누릅니다. 가져오기는 몇 초 안에 끝납니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="앱 코드 가져오기" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">2단계: Supabase 연결 및 게시</h3>

<p class="mt-4">코드가 들어오면 <strong>Publish App</strong> 창이 자동으로 열립니다. 첫 줄에 탐지된 내용(Rocket에서 만든 Supabase 연동 Next.js 앱)이 표시됩니다.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>주소 정하기.</strong> 기본 이름이 이미 채워져 있으며 원하면 변경할 수 있습니다. 입력란 아래 줄에서 주소 사용 가능 여부를 즉시 알려 줍니다.</li>
<li><strong>Connect Supabase 누르기.</strong> Supabase 창이 열립니다. 요청 시 로그인한 뒤 조직을 선택하고 <strong>Authorize</strong>를 누르세요. 창은 자동으로 닫힙니다.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Publish App 창에서 Connect Supabase 선택" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">앱 프로젝트가 속한 조직을 선택하세요. Supabase는 한 번에 하나의 조직에 대해서만 접근을 허용합니다. 다른 조직을 선택했다면 창에서 안내와 함께 <strong>Connect again</strong>을 제공합니다.</p>

<p class="mt-4">이제 창에 여러분의 Supabase 프로젝트가 표시됩니다. 주소와 키가 자동으로 입력되고 앱의 테이블도 정상 확인됩니다. 해당 조직에 여러 Supabase 프로젝트가 있다면 이 앱이 사용하는 프로젝트를 선택하세요.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Supabase 프로젝트 연결 완료 및 테이블 확인" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong>는 앱이 사용하는 다른 서비스의 키를 입력하는 곳입니다. 사용하지 않는 항목은 비워 두세요.</li>
<li><strong>Publish 누르기.</strong> 창에 각 단계가 차례로 표시되며 1~2분 정도 걸립니다. 창을 닫더라도 게시는 계속 진행됩니다.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Supabase와 함께 앱 게시 중" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">3단계: 앱이 온라인 상태입니다</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="온라인에 게시된 작업 관리자" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="새 주소에서 실행 중인 작업 관리자" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">기존 데이터 그대로 새 주소에서 실행 중인 작업 관리자.</figcaption>
</figure>

<p class="mt-4">Supabase 연결은 한 번만 하면 됩니다. 다음에 다른 앱을 가져올 때는 어떤 Supabase 프로젝트를 사용할지만 고르면 됩니다.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">경로 3: 설명으로 처음부터 새롭게 시작하기</h2>

<p class="mt-4">내보낼 코드가 없거나 앱을 깔끔하게 새로 구축하고 싶은 Rocket 빌더를 위한 경로입니다. 앱을 설명하면 Think4Ever가 설계하고 Next.js와 Supabase로 작성한 뒤 데이터베이스까지 설정해 온라인에 게시합니다. 이 예시는 사내 워크숍 데이 참가 신청 페이지입니다.</p>

<p class="mt-4"><strong>준비물:</strong> 프로젝트가 들어 있는 Supabase 계정. 무료 요금제로 충분합니다. 한 번만 로그인하면 되며 복사할 값이나 실행할 SQL은 없습니다.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">1단계: 앱 설명하기</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Create New Project</strong>를 누릅니다. 첫 화면에서 <strong>Design from intent</strong>를 선택하세요.</li>
<li>앱이 무엇을 해야 하는지 본인의 말로 작성합니다. 기존 Rocket 앱을 재구축하는 중이라면 페이지 구성, 방문자가 할 수 있는 행동 및 저장되는 데이터를 설명하세요.</li>
<li><strong>Where the app will run</strong> 아래에서 <strong>Next.js + Supabase</strong>를 선택하고 <strong>Continue</strong>를 누릅니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="앱 설명 입력 및 실행 환경 선택" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">이 예시에 사용한 설명:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>사내 워크숍 데이용 참가 신청 앱입니다. 방문자가 페이지를 열면 행사 정보(이름, 날짜, 장소)를 보고 이름, 이메일, 참석 세션(오전, 오후 또는 종일) 및 짧은 메모를 입력해 신청합니다. 양식 아래에는 모든 사람이 신청자 목록을 최신순으로 볼 수 있습니다. 두 번째 페이지인 Summary에서는 각 세션별 신청 인원과 전체 신청 인원을 보여 줍니다. 별도의 로그인은 필요 없습니다.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">2단계: 몇 가지 질문에 답변하기</h3>

<p class="mt-4">어시스턴트가 설명을 읽고 열려 있는 결정 사항을 묻습니다. 답변을 선택하거나 직접 추가하고, 또는 <strong>Let AI decide</strong>를 체크한 뒤 <strong>Submit Answers</strong>를 누르세요.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="어시스턴트의 질문" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">그런 다음 구축 기준이 될 요구사항을 보여 줍니다. 원하지 않는 항목은 체크 해제하고 <strong>Approve &amp; Build</strong>를 누르세요.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">3단계: 블루프린트 및 화면 디자인</h3>

<p class="mt-4">Think4Ever가 화면, 비즈니스 흐름, 데이터, 역할 및 규칙을 포함한 앱의 블루프린트를 구축합니다. 구축되는 과정을 실시간으로 볼 수 있으며, 이 예시에서는 3분 이내에 완료되었습니다. 모든 화면은 텍스트, 필드 및 버튼이 담긴 카드로 표현됩니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="앱의 블루프린트" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>UI Designs</strong> 탭을 열고 <strong>Build UI screens</strong>를 누릅니다.</li>
<li>테마를 선택하고 <strong>Create Design</strong>을 누릅니다. 완성되는 대로 화면이 탭에 하나씩 나타납니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="UI Designs 탭의 화면 디자인" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong>를 누르면 데스크톱, 태블릿 또는 스마트폰 환경에서 하나의 앱처럼 클릭하며 탐색해 볼 수 있습니다.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">4단계: 앱 구축하기</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Dev Mode</strong> 버튼을 누릅니다.</li>
<li><strong>What's next?</strong> 창에서 <strong>Develop the app</strong>을 누르고 <strong>Think4Ever Agents</strong>를 선택합니다. Think MCP Server를 통해 Claude Code, Cursor 또는 Codex에 설계를 전달할 수도 있습니다.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="앱 구축 방법 선택" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Draft plan</strong>을 누릅니다. 계획을 살펴보고 <strong>Confirm and run</strong>을 누르세요.</li>
</ol>

<p class="mt-4">에이전트가 블루프린트와 디자인을 바탕으로 전체 앱을 단계별로 작성합니다. 이 예시에서는 8분이 걸렸습니다.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">5단계: 게시하기</h3>

<p class="mt-4">앱 빌드가 끝나면 <strong>Publish App</strong> 창이 자동으로 열립니다. 앱 주소와 Supabase 프로젝트 두 가지만 알려 주면 됩니다. 경로 2와 동일하게 <strong>Connect Supabase</strong>를 누르고 로그인한 뒤 조직을 선택하고 <strong>Authorize</strong>를 누르세요.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Supabase가 연결된 Publish App 창" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Publish</strong>를 누릅니다. Think4Ever가 본인 Supabase 프로젝트에 앱 테이블을 생성하고 앱을 빌드해 온라인에 게시합니다. 1~2분 정도 걸립니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="새 주소에서 실행 중인 워크숍 참가 신청 앱" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">새 주소에서 실행 중인 워크숍 참가 신청 앱. 방문자가 양식으로 제출한 내용은 본인 Supabase 프로젝트에 저장됩니다.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">이전 후: 앱 수정, 테스트 및 실행</h2>

<p class="mt-4">어떤 경로로 가져왔든 이 시점부터 모든 앱이 똑같이 작동합니다.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">앱 수정하기</h3>

<p class="mt-4"><strong>Dev Mode</strong> 버튼을 누르세요. 오른쪽에는 앱 파일들이, 왼쪽에는 개발자 에이전트와의 채팅이, 페이지 상단에는 앱이 온라인으로 실행 중인 주소가 표시됩니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="개발자 에이전트 채팅이 있는 Dev Mode" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">평이한 말로 변경을 요청하세요. 원하는 변경 내용과 온라인 반영 여부를 한 메시지에 담아 전달합니다:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>작업에 선택 사항인 마감일을 추가해 주세요: 새 작업 양식에 "Due date" 레이블의 날짜 필드를 넣고, 작업과 함께 저장한 뒤 목록에서 작업 옆에 표시해 주세요. 그런 다음 라이브 앱을 업데이트해 주세요.</p>
</blockquote>

<p class="mt-4">에이전트가 먼저 무엇을 수행할지 보여 줍니다. <strong>Confirm &amp; Apply를 누르기 전까지는 아무것도 변경되지 않습니다.</strong> 그런 다음 코드를 수정하고 라이브 앱을 업데이트합니다. 작은 변경은 대개 2분 남짓이면 온라인에 반영됩니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="적용 전에 변경 사항을 보여 주는 개발자 에이전트" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">변경 사항으로 데이터베이스에 새 컬럼이 필요해지면 Think4Ever가 업데이트 중 본인 Supabase 프로젝트에 자동으로 추가합니다. 손으로 실행할 것은 아무것도 없습니다. 기존 테이블과 데이터는 업데이트로 손상되지 않으며, 데이터를 삭제하는 변경은 반드시 먼저 보여 주고 승인한 경우에만 실행합니다.</p>

<p class="mt-4">온라인 게시 요청 없이 코드 변경만 지시하면 에이전트는 코드만 수정합니다. 나중에 <strong>Update the app</strong>을 눌러 온라인에 반영할 수 있습니다.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">앱 테스트하기</h3>

<p class="mt-4">같은 채팅에서 다음과 같이 요청하세요:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>라이브 앱을 테스트해 주세요: 마감일이 있는 작업을 추가하고, 목록에 마감일과 함께 표시되는지 확인한 뒤, 데이터베이스에도 저장되었는지 확인하세요.</p>
</blockquote>

<p class="mt-4">테스터 에이전트가 자체 브라우저에서 게시된 앱을 열고 실제 사람처럼 사용하며 데이터베이스까지 확인한 뒤 무엇이 작동하고 무엇이 실패하는지 보고합니다. 발견된 문제는 개발자 에이전트에게 바로 넘길 수 있는 이슈로 저장됩니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="테스터 에이전트 보고서" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">테스터는 온라인에 게시된 앱을 대상으로 동작하므로, 테스트를 요청하기 전에 변경 사항을 먼저 게시하세요. 오직 여러분의 앱만 열며, 데이터베이스는 읽을 수만 있고 수정할 수는 없습니다.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">시작, 중지 및 업데이트</h3>

<p class="mt-4">모든 제어가 <strong>Publish App</strong> 창 하나에 모여 있습니다. Dev Mode에서는 <strong>Run</strong> 메뉴에, Design Mode에서는 <strong>MCP &amp; Tools</strong> 아래에 있습니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Run 메뉴의 Publish App" class="w-full h-auto" />
</div>
</figure>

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
<td class="py-3 px-4 text-gray-800"><strong>Publish</strong> 누르기. 주소는 동일하며 Supabase도 계속 연결되어 있어 다시 입력할 것이 없습니다</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">진행 중인 게시 중지하기</td>
<td class="py-3 px-4 text-gray-800">진행 보기에서 <strong>Stop</strong> 누르기</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">앱이 온라인인지 확인하기</td>
<td class="py-3 px-4 text-gray-800">Dev Mode 상단을 보거나 에이전트에게 "is my app online?" 물어보기</td>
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
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>에서 수정 후 <strong>Save and update the app</strong> 누르기</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong>을 누르면 먼저 확인을 요청합니다. 약 30초 내에 해당 주소가 응답을 멈춥니다. 프로젝트, 코드 및 Supabase 데이터는 전혀 손대지 않습니다. 다시 시작하려면 <strong>Publish</strong>를 누르기만 하면 되며 주소와 Supabase 프로젝트는 기억됩니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Take offline 확인 대화상자" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">내 앱 깊이 이해하기</h3>

<p class="mt-4">Think4Ever는 가져온 코드를 읽어 화면, 비즈니스 흐름, 데이터, 역할 및 규칙을 담은 앱의 <strong>살아 있는 블루프린트</strong>를 구축할 수 있습니다. 프로젝트를 열고 <strong>Analyze my codebase</strong>를 누르세요. 블루프린트에서 모든 화면의 디자인도 생성할 수 있습니다. <strong>UI Designs</strong>를 열고 <strong>Build UI screens</strong>를 누르세요. 전체 안내는 <a href="/ko/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">방법: 기존 코드를 살아 있는 블루프린트로 전환하기</a>를 참고하세요.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">팁 및 자주 묻는 질문</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>지금 바로 내보내세요.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket은 사용자들에게 12월 31일 전에 코드와 데이터를 내려받으라고 안내했습니다. 나중에 이전하더라도 지금 먼저 코드를 꺼내 두세요.</p>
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
<p>변경 내용과 온라인 게시 요청을 한 메시지에 담아 보내면 에이전트가 두 작업을 모두 처리합니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>테스트하기 전에 먼저 게시하세요.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>테스터 에이전트는 항상 온라인에 게시된 앱을 대상으로 검증합니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever는 Rocket과 제휴 관계인가요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>아니요. Rocket이 2026년 12월 31일 종료를 발표한 뒤, Rocket 빌더들이 앱을 안전하게 옮길 수 있도록 돕기 위해 이 가이드를 작성했습니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>내 데이터도 이동하나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>아니요. 앱이 Supabase를 사용한다면 데이터베이스, 사용자 및 파일은 여러분 본인의 Supabase 프로젝트에 그대로 유지됩니다. Think4Ever가 앱을 그 프로젝트에 연결해 기존 테이블과 데이터를 있는 그대로 유지합니다.</p>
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
<p>네. <strong>Connect a repository</strong>를 선택하거나 Rocket에서 다운로드한 ZIP 파일을 업로드하세요.</p>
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
<p>HTTPS가 적용된 thinkapp.ai 하위 주소 중 원하는 이름을 받게 됩니다(예: <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>). <strong>Your own domain</strong>에서 자체 도메인을 연결할 수도 있습니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Rocket 앱에 데이터베이스가 없었는데 나중에 추가하고 싶으면 어떻게 하나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>개발자 에이전트에게 필요한 기능(예: 메시지를 저장하는 문의 양식)을 요청하세요. 에이전트가 Supabase를 제안해 주며, 그 이후부터는 경로 2와 동일하게 작동합니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Rocket 무료 요금제라 코드를 내보낼 수 없습니다. 그래도 이전할 수 있나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>네. 경로 3을 따르세요. 앱이 하는 일을 설명하면 Think4Ever가 Next.js와 Supabase 기반으로 새로 설계하고 구축해 줍니다.</p>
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
<p>플랫폼 이용료는 없습니다. Think Free는 $0이며 500크레딧과 프로젝트 1개가 포함되고 본인의 AI 키를 연결해 사용합니다. 여러 앱을 이전한다면 Think New 크레딧 팩(500크레딧당 $25부터, 프로젝트 최대 10개)을 이용해 사용한 만큼만 지불하면 됩니다. 유지하는 프로젝트마다 매달 90크레딧이 사용됩니다.</p>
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

<p class="mt-8 text-gray-600"><strong>앱을 이전할 준비가 되셨나요?</strong> <a href="/ko/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>에서 무료로 시작하고 <strong>Analyze existing code</strong>를 선택해 12월 31일 전에 Rocket 앱을 이전하세요.</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">자주 묻는 질문 (FAQ)</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Rocket.new는 언제 종료되며, 아직 무엇을 할 수 있나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.new는 2026년 12월 31일에 종료됩니다. Rocket은 사용자들에게 그 전에 코드와 데이터를 내려받으라고 안내했으며, 새 요금제 판매도 중단했습니다. 12월 31일까지는 여전히 코드를 내보낼 수 있지만, 그 이후에도 앱이 Rocket에서 온라인 상태로 유지된다고 기대하지 마세요.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Rocket.new에서 내 코드를 어떻게 꺼낼 수 있나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket 프로젝트에서 ZIP을 다운로드하거나, GitHub 동기화를 사용해 공개 또는 비공개 리포지토리를 가져오세요. Rocket ZIP 파일은 데이터베이스 설정 일부가 빠질 수 있으므로 GitHub 동기화가 더 안전합니다. Rocket에서는 코드 다운로드와 GitHub 동기화가 유료 요금제 기능이며, 무료 요금제에서는 대신 앱을 설명해 새로 구축할 수 있습니다(경로 3).</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>이전할 때 Supabase 데이터가 손실되나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>아니요. 데이터베이스, 사용자 및 파일은 이미 여러분 본인의 Supabase 프로젝트 안에 있습니다. Think4Ever에서 앱이 그 프로젝트에 다시 연결되므로 데이터는 이동하지 않고 동일한 데이터로 계속 작동합니다.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>이전에는 얼마나 걸리며, 앱이 새로 다시 빌드되나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>보통 1~2분 정도 걸립니다. 처음부터 다시 생성하지 않으며, 기존 코드를 가져와 Publish를 누르면 HTTPS가 적용된 새 주소에서 앱이 실행됩니다.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Think4Ever와 다른 AI 앱 빌더 비교하기</a></p>
</section>
