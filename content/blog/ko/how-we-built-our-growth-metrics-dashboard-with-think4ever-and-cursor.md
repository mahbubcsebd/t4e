---
title: "Think4Ever와 Cursor로 성장 지표 대시보드를 구축한 방법"
description: "Think4Ever에서 전체 시스템을 먼저 설계하고 Cursor에 빌드 브리프를 전달한 뒤 설계와 구현 결과를 대조 검증하는 과정을 통해 단 이틀 만에 사내 성장 지표 대시보드를 구축한 실제 사례를 지금 소개합니다."
date: "2026년 11월 17일"
readTime: "약 8분"
category: "제품"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Think4Ever의 모든 내부 도구는 Think4Ever 안의 설계에서 출발해 AI 코딩 에이전트가 작성한 코드로 완성됩니다. 먼저 Think4Ever에서 시스템을 설계한 다음 작업에 가장 잘 맞는 에이전트—Codex, Claude 또는 이 글에서 다룰 Cursor—에 빌드 브리프를 전달합니다.</p>
<p class="mt-4">여기 실제 사례 하나가 있습니다. 바로 경영진이 Think4Ever의 성장 현황을 확인하는 데 사용하는 대시보드입니다. 이는 Cursor가 코드를 작성한다는 점만 다를 뿐 <a href="/ko/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Think에서 설계하고 Codex에서 코딩하기</a> 튜토리얼과 동일한 패턴을 따릅니다.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="완성된 대시보드: 모든 데이터 소스가 한곳에 모였습니다." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">완성된 대시보드: 모든 데이터 소스가 한곳에 모였습니다.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">문제: 수치가 여덟 곳에 흩어져 있었습니다</h2>
<p>저희 성장 데이터는 여덟 개의 서로 다른 도구에 분산되어 있었고, 각 도구가 퍼널의 서로 다른 구간을 측정하다 보니 수치가 겹치고 중복을 쉽게 제거할 방법도 없었습니다. 경영진은 누군가 광고를 본 순간부터 프로젝트를 생성하는 순간까지 고객 획득과 전환이 어떻게 이루어지고 있는지, 그리고 가장 큰 마찰 지점이 어디인지를 한눈에 보길 원했습니다.</p>
<p class="mt-4">그래서 다음과 같은 기능을 갖춘 단일 대시보드를 구축하기로 했습니다:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>월별 신규 계정 수와 광고 노출부터 프로젝트 생성까지의 전체 퍼널 추적</li>
<li>플랫폼별 광고 지출 및 채널별 랜딩 페이지 방문 수 표시</li>
<li>HubSpot, Google Analytics 4, Google Tag Manager, PostHog, Microsoft Clarity, Meta, LinkedIn 및 Google Ads에서 데이터 수집</li>
<li>사내 통합 로그인(SSO)을 통해 오직 우리 팀만 로그인할 수 있도록 제한</li>
</ul>
<p class="mt-4">대시보드 내부에서 각 사용자는 다음 세 가지 역할 중 하나를 가집니다:</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">역할</th><th class="py-3 px-4 font-bold border-b border-gray-200">대상</th><th class="py-3 px-4 font-bold border-b border-gray-200">가능한 작업</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">대시보드를 구축하는 팀</td><td class="py-3 px-4">모든 작업 가능: 데이터 소스 연결 및 동기화, 데이터 편집 및 경영진용 지표 준비</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Read</td><td class="py-3 px-4">경영진 및 수치를 확인해야 하는 구성원</td><td class="py-3 px-4">모든 지표 조회 가능</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Ads</td><td class="py-3 px-4">마케팅 팀</td><td class="py-3 px-4">조회 권한 전체에 더해 광고 업로더 사용 가능: 광고를 한 번 업로드해 Meta, LinkedIn 및 Google Ads에 게시</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">1단계: Think4Ever에서 설계하기</h2>
<p>저희는 코드 편집기에서 시작하지 않았습니다. Think4Ever의 "Design from intent"로 시작했습니다.</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>목표 설명.</strong> 원하는 지표, 섹션 분할 방식, 대시보드 사용자 및 "완료"의 기준을 글로 정리했습니다.</li>
<li><strong>큰 의사결정을 먼저 매듭짓기.</strong> Think4Ever가 데이터 새로 고침 주기, 사용할 데이터베이스, 활성 사용자 정의 방법 및 각 데이터 소스 연결 방식 같은 미결 질문을 미리 제기했습니다.</li>
<li><strong>요구사항 질문에 답변하기.</strong> 세 차례에 걸쳐 지표 정의, 날짜 범위 및 접근 규칙을 확정했습니다. 선택이 중요하지 않은 부분에서만 AI가 결정하도록 맡겼습니다.</li>
<li><strong>블루프린트 승인.</strong> 목표, 역할, 규칙, 워크플로우 및 기술 결정을 검토한 뒤 "Approve &amp; Build"를 클릭했습니다.</li>
<li><strong>화면 검토.</strong> Think4Ever가 로그인부터 타임라인 메모까지 9개 화면을 모두 생성했습니다. 코드가 단 한 줄도 생기기 전에 "Preview Designs"에서 화면을 점검하고 빠진 부분을 바로잡았습니다.</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="요구사항: 코드 작성 전에 합의된 목표, 역할 및 기능" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">요구사항: 코드 작성 전에 합의된 목표, 역할 및 기능.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="Think4Ever의 블루프린트: 대시보드의 모든 화면과 블록" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever의 블루프린트: 대시보드의 모든 화면과 블록.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="검토 준비가 완료된 9개의 생성 화면" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">검토 준비가 완료된 9개의 생성 화면.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="Think4Ever에서 설계된 Data Sources 화면" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever에서 설계된 Data Sources 화면.</figcaption>
</figure>
<p class="mt-4">그 결과 모든 지표가 명확히 정의되고 모든 화면이 합의된 단일 진실 공급원을 확보했습니다. 바로 이 기반 덕분에 다음 단계가 압도적으로 빨라졌습니다.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">2단계: Cursor에 설계 전달하기</h2>
<p>설계가 승인된 후 Cursor가 코드를 작성하도록 했습니다. Cursor는 MCP를 통해 Think4Ever에서 설계를 직접 읽어 오므로, 명세를 복사해 붙여넣다가 내용이 유실될 일이 없습니다. Claude, Codex 및 Cursor 연결 방법은 <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP 문서</a>에서 확인하실 수 있습니다.</p>
<p class="mt-4"><strong>Cursor를 한 번만 연결하세요.</strong> 프로젝트에서 MCP &amp; Tools를 열어 액세스 토큰을 생성합니다. Cursor의 MCP 설정에 think4ever 서버를 추가한 뒤 Cursor를 재시작해 Think4Ever 도구가 정상 로드되는지 확인합니다. 절차는 <a href="/ko/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Think에서 설계하고 Codex에서 코딩하기</a> 튜토리얼과 동일합니다.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="Think4Ever가 제공하는 Cursor 설정 스니펫. 토큰은 단 한 번만 표시됩니다." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever가 제공하는 Cursor 설정 스니펫. 토큰은 단 한 번만 표시됩니다.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="Cursor에 연결된 Think4Ever" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor에 연결된 Think4Ever.</figcaption>
</figure>
<p class="mt-4"><strong>빌드 브리프 복사.</strong> UI Designs에서 Build UI를 클릭해 브리프를 복사하세요. 이 브리프는 에이전트에게 코드를 한 줄도 쓰기 전에 콘셉트, 기술 요구사항 및 화면 설계를 불러오도록 지시합니다.</p>
<p class="mt-4"><strong>빈 폴더에서 시작하기.</strong> Cursor에서 새 폴더를 열고 브리프를 붙여넣어 Cursor가 설계를 가져오도록 했습니다.</p>
<p class="mt-4">그다음 Cursor는 MySQL 데이터베이스와 순수 JavaScript 프론트엔드를 갖춘 Node.js 및 Express 앱을 구축했습니다. 데이터 소스를 연동하고 승인된 설계에 맞춰 각 화면을 구현했습니다. 빌드가 Cursor 내부에서 실행되므로 Think4Ever 크레딧은 전혀 소모되지 않습니다.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Think4Ever 설계를 바탕으로 대시보드를 구축 중인 Cursor" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever 설계를 바탕으로 대시보드를 구축 중인 Cursor.</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">코드 다시 가져오기</h3>
<p>설계와 코드가 발맞추도록 Think4Ever의 버전 관리를 통해 프로젝트를 GitHub에 연결했습니다. Cursor에서 한 번 push하고 Think4Ever에서 한 번 pull하자 Think4Ever가 코드를 읽어 들여 Cursor가 구축한 내용을 매핑했습니다.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="GitHub에 올라간 대시보드 코드" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">GitHub에 올라간 대시보드 코드.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="Think4Ever가 코드를 다시 읽어 설계에 매핑하는 모습" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever가 코드를 다시 읽어 설계에 매핑합니다.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="구조 연결: 대시보드가 읽기 전에 모든 소스가 하나의 데이터베이스로 모입니다." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">구조 연결: 대시보드가 읽기 전에 모든 소스가 하나의 데이터베이스로 모입니다.</figcaption>
</figure>
<p class="mt-4">Think4Ever는 또한 우리가 정한 빌드 규칙에 비추어 코드를 점검했습니다. 모든 API 라우트가 별도 폴더로 나뉘지 않고 하나의 서버 파일에 모여 있다는 점을 짚어 주었습니다. 당장은 내부 도구이므로 괜찮지만, 규모가 더 커지기 전에 분리해야 할지 여부는 프로덕션 하드닝 검토에서 판단할 수 있습니다.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">3단계: 설계와 대조 검증하기</h2>
<p>설계가 Think4Ever에 살아 있기 때문에 "완료되었는가?"라는 질문에는 명확한 답이 있습니다. 저희는 Cursor에게 블루프린트를 기준으로 작업 결과를 점검하도록 지시했습니다:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>설계상의 모든 화면마다 실제 페이지가 존재하는지</li>
<li>코드의 지표 정의가 우리가 합의한 정의와 일치하는지</li>
<li>역할이 제대로 강제되는지(Read 권한 사용자가 데이터를 편집하거나 소스를 동기화할 수 없는지)</li>
<li>모든 차트에 빈 상태, 로딩 상태 및 오류 상태가 있는지</li>
<li>클린 체크아웃 상태에서 테스트와 빌드가 모두 통과하는지</li>
</ul>
<p class="mt-4">코드가 설계에서 벗어났을 때 저희는 에이전트와 씨름하지 않았습니다. Think4Ever에서 해당 화면과 규칙을 다시 불러와 격차를 메우라고 지시했습니다. 변경이 필요할 때는 먼저 설계를 수정한 뒤 업데이트된 브리프로 Cursor가 다시 빌드하도록 했습니다.</p>
<p class="mt-4">첫 프롬프트부터 팀이 매일 사용하는 대시보드가 완성되기까지, 팀원들이 병행해 추가한 변경 사항을 모두 포함해 단 이틀이 걸렸습니다.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">하나의 설계, 여러 코딩 에이전트</h2>
<p>이 대시보드는 일회성 사례가 아닙니다. 저희가 만드는 모든 내부 도구는 동일한 루프를 따릅니다. Think4Ever에서 설계하고, 작업에 가장 잘 맞는 AI 코딩 에이전트로 구축하며, 설계와 대조해 결과를 검증합니다.</p>
<p class="mt-4">덕분에 작업 방식은 바꾸지 않은 채 프로젝트마다 알맞은 에이전트를 고를 수 있습니다. 편집기 안에 머물고 싶을 때는 Cursor, 긴 자율 실행에는 Codex, 도구를 검토하고 논리의 빈틈을 찾을 때는 Claude를 사용합니다. Claude Code를 빌더로 사용하는 방법은 <a href="/ko/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Think에서 설계하고 Claude에서 코딩하기</a> 튜토리얼을 참고하세요. 설계, 규칙, 체크리스트는 모두 동일합니다.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="Think4Ever의 하나의 설계가 모든 코딩 에이전트에 공급됩니다." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever의 하나의 설계가 모든 코딩 에이전트에 공급됩니다.</figcaption>
</figure>
<p class="mt-4">이 방식으로 구축한 다른 도구로는 초기 빌더 프로그램용 도구와 우리가 완료한 일과 아직 빠진 일을 추적하는 Research Hub 등이 있습니다.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">우리가 배운 점</h2>
<p><strong>코드보다 먼저 지표를 정의하세요.</strong> 대시보드 버그의 대부분은 정의 오류입니다. 요구사항 단계에서 활성 사용자의 기준을 확정해 둔 덕분에 재작업을 크게 줄였습니다.</p>
<p class="mt-4"><strong>프롬프트가 아니라 설계를 수정하세요.</strong> 바꿀 것이 있다면 Think4Ever에서 설계를 업데이트하고 다시 빌드하세요. 설계가 항상 단일 진실 공급원으로 남습니다.</p>
<p class="mt-4"><strong>브리프를 최신 상태로 유지하세요.</strong> 설계를 수정하거나 프로젝트를 전환할 때마다 브리프를 다시 복사하세요. 그렇지 않으면 에이전트가 예전 버전을 기준으로 작업하게 됩니다.</p>
<p class="mt-4"><strong>토큰은 비밀번호처럼 다루세요.</strong> 코드와 스크린샷에 절대 넣지 말고, 유출된 토큰은 즉시 폐기하세요.</p>
<p class="mt-4"><strong>각 도구를 가장 잘하는 일에 쓰세요.</strong> 그 어느 때보다 많은 AI 에이전트가 존재합니다. 핵심은 어떤 작업에 어떤 에이전트가 맞는지 알고 이를 연결하는 일입니다. Think4Ever는 그 연결을 쉽게 만들고 컨텍스트가 사라지지 않도록 지켜 줍니다.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">직접 시도해 보세요</h2>
<p>그동안 미뤄 두었던 내부 도구를 하나 골라 보세요. Think4Ever에서 설계하고, 선호하는 코딩 에이전트를 연결해 브리프로 구축하도록 맡겨 보세요. 500크레딧과 함께 <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">무료로 시작</a>하실 수 있습니다.</p>
<p class="mt-4">단계별 설정 안내가 필요하신가요? <a href="/ko/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Think에서 설계하고 Codex에서 코딩하기</a> 튜토리얼을 확인하세요. Cursor에도 동일한 절차가 그대로 적용됩니다.</p>
</section>
</div>
