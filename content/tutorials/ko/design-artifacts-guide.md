---
title: "블루프린트 실전 활용하기"
description: "요구사항, 비즈니스 플로우, 규칙, 데이터 객체, 아키텍처, UI 설계와 프로덕션 준비 보고서까지 Think4Ever가 생성하는 살아 있는 블루프린트 설계 아티팩트를 SDLC 각 단계와 역할별로 어떻게 활용하는지 자세히 안내합니다."
category: "설계 및 구축"
readTime: "약 8분"
hideThumbnail: true
image: "/images/tutorials/design-artifacts-guide/concept-ready.jpg"
date: "2026-03-20"
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">개요</h2>
<p>모든 Think4Ever 프로젝트는 요구사항, 플로우, 규칙, 데이터, 아키텍처, 화면이 하나로 연결되고 모두 검토할 수 있는 살아 있는 블루프린트를 생성합니다. <strong>이 가이드는 아티팩트를 확보한 뒤 실제로 무엇을 해야 하는지</strong> 다룹니다. 즉, 제공 단계별로 어떤 아티팩트가 중요한지, 누가 무엇을 먼저 열어야 하는지, 그리고 이를 통해 팀이 무엇을 절약할 수 있는지 설명합니다.</p>

<div class="my-6 p-4 rounded-xl bg-[#1D63E0]/5 border border-[#1D63E0]/15 flex flex-wrap gap-2 items-center text-sm text-gray-700">
<span class="font-semibold text-gray-900">전달 경로:</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">비즈니스 의도</span>
<span class="text-gray-400">또는</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">기존 코드</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-[#FF7A1A] text-white font-semibold text-xs shadow-sm">살아 있는 블루프린트</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">모든 에이전트로 구축</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">검증 및 하드닝</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">안전한 변경</span>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="why">
<h2 class="text-2xl font-bold text-gray-900 mb-4">AI가 코드를 저렴하게 만들었습니다. 블루프린트는 코드를 올바르게 유지합니다.</h2>

<p>코딩 에이전트는 세션 안에 담긴 내용만을 바탕으로 작업합니다. 사람은 각자 시스템의 일부만 봅니다. Think4Ever의 설계 아티팩트는 사람과 에이전트가 함께 읽는 공유 기록이므로, 요구사항 검토에서 내린 결정이 3주 뒤 에이전트가 구축할 때 기준으로 삼는 결정과 동일하게 유지됩니다.</p>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">명확성</h3>
<p class="text-sm text-gray-600">모두가 같은 시스템을 각자의 역할에 맞는 뷰로 봅니다. 분석가는 플로우를, 엔지니어는 ERD를, 리더는 준비 점수를 확인합니다.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">일관성</h3>
<p class="text-sm text-gray-600">모든 에이전트와 모든 개발자가 MCP를 통해 Claude Code, Cursor, Codex 또는 Think4Ever 자체 에이전트로 가져온 동일한 검토 완료 사양을 바탕으로 구축합니다.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">통제력</h3>
<p class="text-sm text-gray-600">변경 사항은 먼저 승인된 규칙과 플로우에 비추어 점검되므로, 충돌이 프로덕션이 아닌 검토 단계에서 드러납니다.</p>
</div>
</div>

<p class="mt-4">비즈니스 의도를 담은 한 문장에서 시작하든(<a href="/docs/create_project/" class="text-blue-600 hover:underline">의도에서 설계하기</a>) 저장소에서 시작하든(<a href="/docs/analyze_code/" class="text-blue-600 hover:underline">기존 코드 분석하기</a>) 동일한 아티팩트가 도출됩니다. 덕분에 신규 구축과 물려받은 시스템이 같은 방식으로 기술되어 전체 수명 주기 전반에서 유용하게 활용할 수 있습니다.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="catalog">
<h2 class="text-2xl font-bold text-gray-900 mb-4">블루프린트에 담긴 아티팩트와 각 아티팩트가 답하는 질문</h2>

<p>다섯 개 계열에 속한 열세 가지 아티팩트입니다. 각 카드는 그 아티팩트가 해결하는 질문, 활용 방법, 그리고 가장 큰 혜택을 얻는 대상을 안내합니다.</p>

<div class="space-y-8 mt-6">

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">1. 의도 <span class="text-sm font-normal text-gray-500 ml-2">무엇을, 누구를 위해 구축하는가?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">요구사항</h4>
<span class="text-xs text-gray-500">탭 &middot; Requirements</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;누군가 코드를 작성하기 전에 목표에 합의했는가?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">포함 내용</strong> 목표, 사용자 역할, 에픽, 기능 및 사용자 스토리로, ThinkBrain이 목적과 답변을 바탕으로 생성하고 사용자가 승인합니다.</div>
<div><strong class="text-gray-900 block font-semibold">활용 방법</strong> 원치 않는 범위의 체크를 해제하고 MVP를 확정한 뒤, 이후의 모든 아티팩트가 파생되는 단일 출처를 제공합니다.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">대상:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">비즈니스 관리자</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">리더</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">콘셉트 맵</h4>
<span class="text-xs text-gray-500">탭 &middot; Concept</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;큰 구성 요소는 무엇이며, 서로 어떻게 연결되는가?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">포함 내용</strong> 모듈별로 묶인 모든 화면과 빌딩 블록의 콘셉트 블록이며, 각 블록에는 쉬운 설명 요약, 필드, 동작, 연결, 로드맵 단계가 포함됩니다.</div>
<div><strong class="text-gray-900 block font-semibold">활용 방법</strong> 설계의 기능적 완전성을 점검하고, 종속성을 파악하며, 코드를 읽지 않고도 새 팀원을 온보딩합니다.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">대상:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">아키텍트</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">개발자</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">비즈니스 관리자</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">기능 아키텍처</h4>
<span class="text-xs text-gray-500">탭 &middot; Functional Architecture</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;이 애플리케이션이 처음부터 끝까지 실제로 무엇을 하는가?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">포함 내용</strong> 하나의 애플리케이션 콘셉트로 처음부터 끝까지 매핑된 모든 화면과 플로우입니다.</div>
<div><strong class="text-gray-900 block font-semibold">활용 방법</strong> 한눈에 보이는 뷰에서 이해관계자에게 전체 제품을 설명하거나, 코드를 열지 않고도 인수인계받은 앱을 파악합니다.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">대상:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">비즈니스 관리자</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">아키텍트</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">파트너</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">2. 동작 <span class="text-sm font-normal text-gray-500 ml-2">어떻게 작동해야 하며, 항상 참이어야 하는 조건은 무엇인가?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">비즈니스 플로우</h4>
<span class="text-xs text-gray-500">탭 &middot; Business Flows</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;사용자가 이 작업을 하면 단계별로 무슨 일이 일어나는가?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">포함 내용</strong> 트리거부터 결과까지 각 프로세스의 행위자, 번호가 매겨진 단계, 분기 결정, 성공 및 실패 경로, 처리되는 데이터입니다.</div>
<div><strong class="text-gray-900 block font-semibold">활용 방법</strong> 구축 전에 UX 공백을 찾고, 성공 및 실패 경로에서 곧바로 테스트 시나리오를 도출합니다.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">대상:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">비즈니스 관리자</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">개발자</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">비즈니스 규칙</h4>
<span class="text-xs text-gray-500">탭 &middot; Business Rules</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;코드와 무관하게 비즈니스를 지배하는 로직은 무엇인가?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">포함 내용</strong> 쉬운 자연어 설명과 짧은 표현식, 규칙 유형, 심각도, 로드맵 단계, 연결된 객체/플로우 및 위반 시 동작입니다.</div>
<div><strong class="text-gray-900 block font-semibold">활용 방법</strong> 비즈니스 책임자와 검토하여 아무도 문서화하지 않은 로직을 포착하고, 제안된 변경이 승인된 의도에 부합하는지 확인합니다.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">대상:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">비즈니스 관리자</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">보안</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">개발자</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">역할 및 권한</h4>
<span class="text-xs text-gray-500">탭 &middot; Roles &amp; Permissions</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;누가 무엇을 보고 실행할 수 있는가?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">포함 내용</strong> 사용자 유형과 허용된 작업으로, 프론트엔드와 API의 접근 제어 목록을 구성합니다.</div>
<div><strong class="text-gray-900 block font-semibold">활용 방법</strong> 코드가 작성되기 전에 접근 권한을 확정한 뒤, 이를 기준으로 테스트하고 감사합니다.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">대상:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">보안</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">아키텍트</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">3. 구조 <span class="text-sm font-normal text-gray-500 ml-2">무엇으로 구성되며, 데이터는 어디로 흐르는가?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">데이터 객체</h4>
<span class="text-xs text-gray-500">탭 &middot; Data Objects</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;이 시스템을 이루는 핵심 대상은 무엇인가?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">포함 내용</strong> 필드, 타입, 키 및 관계(예: 반려동물은 카테고리에 속함, 반려동물별 주문)를 갖춘 엔터티입니다.</div>
<div><strong class="text-gray-900 block font-semibold">활용 방법</strong> 모든 에이전트에게 실제 스키마를 제공하여 어느 에이전트도 임의로 스키마를 만들어내지 않게 합니다.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">대상:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">개발자</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">아키텍트</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">연동 맵 및 API</h4>
<span class="text-xs text-gray-500">탭 &middot; Integrations</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;시스템 외부의 어떤 대상과 통신하는가?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">포함 내용</strong> 외부 시스템(결제, AI 모델, 신원 인증), 데이터 교환 지점, API 엔드포인트, 수명 주기 이벤트 및 설정입니다.</div>
<div><strong class="text-gray-900 block font-semibold">활용 방법</strong> 서드파티 위험과 계약 변경을 조기에 파악하고 환경을 계획합니다.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">대상:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">아키텍트</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">보안</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">개발자</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">기술 아키텍처 및 다이어그램</h4>
<span class="text-xs text-gray-500">Technical Diagrams</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;어떻게 구축되었으며 데이터는 어떻게 이동하는가?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">포함 내용</strong> 소스 파일에 연결된 계층별 컴포넌트와 다이어그램(ERD, DFD, 보안, 인프라, 시퀀스, 스택)입니다.</div>
<div><strong class="text-gray-900 block font-semibold">활용 방법</strong> 설계 결정을 검토하고, 감사자에게 설명하며, 다이어그램을 코드와 항상 일치하도록 유지합니다.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">대상:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">아키텍트</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">보안</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">리더</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">4. 경험 <span class="text-sm font-normal text-gray-500 ml-2">사용자에게 무엇이 보일 것인가?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">UI 설계</h4>
<span class="text-xs text-gray-500">탭 &middot; UI Designs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;구축 비용을 지불하기 전에 확인한 바로 그 제품이 맞는가?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">포함 내용</strong> 콘셉트 블록당 하나의 화면, 모든 화면의 인터랙티브 미리보기, 데스크톱/태블릿/모바일 뷰, 클릭 후 요청 방식의 수정 기능입니다.</div>
<div><strong class="text-gray-900 block font-semibold">활용 방법</strong> 화면 모양과 흐름에 대한 승인을 조기에 확보하며, 코딩 에이전트는 계획된 UI를 기준으로 화면별 구축을 진행합니다.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">대상:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">비즈니스 관리자</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">개발자</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">리더</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">5. 전달 및 보증 <span class="text-sm font-normal text-gray-500 ml-2">무엇을, 어떤 순서로 출시하며, 준비가 되었는가?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">요구사항 문서</h4>
<span class="text-xs text-gray-500">Requirements Docs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;로그인하지 않는 이해관계자에게 무엇을 보내야 하는가?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">포함 내용</strong> 살아 있는 블루프린트에서 재생성되는 Concept Summary, Functional Spec, Technical Spec, Database Design입니다.</div>
<div><strong class="text-gray-900 block font-semibold">활용 방법</strong> 실제로 구축된 내용과 일치하는 공식 사양서를 스폰서, 클라이언트 및 감사자에게 전달합니다.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">대상:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">리더</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">파트너</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">비즈니스 관리자</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">로드맵 단계 및 빌드 계획</h4>
<span class="text-xs text-gray-500">Develop the app</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;무엇을 먼저 구축하고, 누가 구축하는가?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">포함 내용</strong> 설계에서 도출된 단계와, 각 단계마다 페이지, API, 에이전트, 대상 화면을 명시한 검토 가능한 계획입니다.</div>
<div><strong class="text-gray-900 block font-semibold">활용 방법</strong> 단계별로 나누어 출시하고, 실행 전에 계획을 승인하며, 진행 상황을 한 단계씩 추적합니다.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">대상:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">비즈니스 관리자</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">아키텍트</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">리더</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">프로덕션 준비 보고서</h4>
<span class="text-xs text-gray-500">Production Hardening</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;실제 사용자에게 공개해도 안전한가?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">포함 내용</strong> 9개 영역에 걸친 39개 점검 항목의 발견 사항, 준비 점수, A&ndash;E 등급, 그리고 MCP를 통한 Fix findings 인계 기능입니다.</div>
<div><strong class="text-gray-900 block font-semibold">활용 방법</strong> 릴리스 게이트를 통과할지 판단하고, 심각도별로 수정 우선순위를 정하며, 감사 내역 증빙을 보관합니다.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">대상:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">보안</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">리더</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">아키텍트</span>
</div>
</div>

</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="map">
<h2 class="text-2xl font-bold text-gray-900 mb-4">단계별로 제 몫을 다하는 아티팩트</h2>

<p>블루프린트는 설계 단계가 끝나면 서랍에 넣어 두는 산출물이 아닙니다. 대부분의 아티팩트는 구축, 테스트, 변경 단계 전반에서 계속 활용됩니다.</p>

<div class="flex flex-wrap items-center gap-6 my-4 p-3.5 bg-gray-50/80 rounded-xl border border-gray-200/80 text-sm">
<span class="text-xs font-bold uppercase tracking-wider text-gray-500">범례:</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span>
<strong class="text-gray-900 font-semibold">주 활용:</strong> 해당 단계의 의사결정을 이끄는 아티팩트
</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span>
<strong class="text-gray-900 font-semibold">보조 활용:</strong> 참조하거나 대조 검증에 활용
</span>
</div>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="bg-gray-50/90 border-b border-gray-200">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 text-left border-r border-gray-200">아티팩트</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">1 &middot; 탐색 및 정의</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">2 &middot; 설계</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">3 &middot; 구축</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">4 &middot; 테스트 및 검증</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">5 &middot; 릴리스 및 하드닝</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center">6 &middot; 운영 및 변경</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">요구사항</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">콘셉트 맵</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">기능 아키텍처</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">비즈니스 플로우</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">비즈니스 규칙</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">역할 및 권한</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="text-gray-300 font-light">&mdash;</span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">데이터 객체</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">연동 맵 및 API</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">기술 아키텍처 및 다이어그램</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">UI 설계</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">요구사항 문서</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">로드맵 및 빌드 계획</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">프로덕션 준비 보고서</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="보조 활용"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="주 활용"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="phases">
<h2 class="text-2xl font-bold text-gray-900 mb-4">블루프린트가 빛을 발하는 여섯 가지 순간</h2>

<p>각 단계마다 지금 놓인 상황, 열어야 할 아티팩트, 아티팩트로 수행할 작업, 그리고 팀이 얻는 결과를 정리했습니다. 화면은 실제 Think4Ever 프로젝트에서 가져온 것이며, 아무 이미지나 클릭하면 크게 볼 수 있습니다.</p>

<div class="space-y-12 mt-8">

<!-- Phase 1 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">1단계 &middot; 탐색 및 정의</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">비즈니스 목적을 모두가 서명하는 범위로 전환하기</h3>
<p class="text-sm italic text-gray-600 mb-4">아이디어, 브리프 또는 Jira 백로그는 있지만, 회의실 안의 사람들은 저마다 다른 모습을 머릿속에 그리고 있습니다.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>결과 중심으로 목적을 작성하세요.</strong> &ldquo;고객이 환불을 요청하고, 관리자가 예외 건을 검토하며, 모든 결정 내역이 고객에게 투명하게 표시됩니다.&rdquo; 사양서가 있다면 첨부하거나 Jira에서 가져오세요.</li>
<li>Requirements Analysis에서 <strong>ThinkBrain의 질문에 답하세요.</strong> 확신이 없는 부분은 <em>Let AI decide</em>를 사용하고 나중에 AI의 선택을 검토할 수 있습니다.</li>
<li><strong>생성된 요구사항을 함께 검토하세요.</strong> 목표, 역할, 에픽, 사용자 스토리를 살핀 뒤 범위 밖 항목은 체크 해제하고 Approve &amp; Build를 클릭합니다.</li>
<li><strong>비즈니스 규칙을 소리 내어 읽으며</strong> 비즈니스 책임자와 확인하세요. 가장 자주 암묵적인 상태로 남겨지는 결정이 바로 규칙입니다.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">얻게 되는 결과</span>
이후 모든 아티팩트와 모든 에이전트가 기준으로 삼는, 승인된 쉬운 자연어 제품 정의를 확보합니다. 의견 차이는 스프린트 데모가 아니라 검토 단계에서 드러납니다.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/intent-objective.jpg" alt="비즈니스 목적 입력란과 기성 솔루션 설계가 표시된 애플리케이션 설계 화면" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>결과부터 시작하기.</strong> 비즈니스 목적 입력란과 함께 바로 시작할 수 있는 299개의 솔루션 설계를 제공합니다.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-review.jpg" alt="체크박스와 Approve and Build 버튼이 포함된 생성된 사용자 스토리 목록의 요구사항 검토 화면" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>구축 전에 먼저 승인하기.</strong> 역할, 에픽, 사용자 스토리를 각각 체크하여 선택할 수 있습니다.</figcaption>
</figure>
</div>

<!-- Phase 2 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">2단계 &middot; 설계</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">구축 비용을 들이기 전에 전체 시스템 살펴보기</h3>
<p class="text-sm italic text-gray-600 mb-4">요구사항은 승인되었습니다. 이제 중요한 질문은 이 설계가 완전하고, 일관되며, 실제로 구축 가능한지입니다.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Concept Ready 요약을 여세요.</strong> 생성된 콘셉트 블록, 데이터 객체, 플로우, 규칙, 연동 및 역할의 개수를 확인할 수 있습니다.</li>
<li>주요 여정에 대해 <strong>비즈니스 플로우를 따라가며 확인하세요.</strong> 각 분기 결정에 성공 경로와 실패 경로가 모두 있는지, 그리고 각 단계가 올바른 데이터를 다루는지 점검합니다.</li>
<li>콘셉트 블록당 하나씩 <strong>UI 화면을 생성하고</strong> Preview Designs를 클릭해 목업 상태의 제품을 직접 클릭하며 탐색하세요.</li>
<li>기술 리드와 함께 <strong>아키텍처와 데이터 객체를 검토하세요.</strong> 비용이 아직 적게 들 때 채팅이나 직접 편집을 통해 여기에서 바로 수정합니다.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">얻게 되는 결과</span>
개발 전에 비즈니스 의도, 기술 사양, 화면 디자인, 운영 워크플로우를 360도 전방위로 조망할 수 있으며, 모두 연결되어 있어 한 곳을 변경하면 다른 곳에도 반영됩니다.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-ready.jpg" alt="콘셉트 맵 위에 콘셉트 블록, 데이터 객체, 플로우, 규칙, 연동, 역할 개수를 나열한 Concept Ready 대화창" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Concept Ready.</strong> 은퇴 설계 예시에서는 단 한 문단의 의도에서 75개의 블루프린트 항목이 생성되었습니다.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-flows.jpg" alt="프로세스 단계와 분기를 보여 주는 비즈니스 플로우 캔버스" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">단계별 결정과 데이터가 포함된 <strong>비즈니스 플로우</strong>입니다.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/ui-designs.jpg" alt="생성된 화면들이 그리드로 배치된 UI Designs 탭" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">콘셉트 블록마다 하나씩 생성되는 <strong>UI 설계</strong>입니다.</figcaption>
</figure>
</div>
</div>

<!-- Phase 3 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">3단계 &middot; 구축</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">모든 코딩 에이전트에게 동일한 검토 완료 사양 제공하기</h3>
<p class="text-sm italic text-gray-600 mb-4">곧 코드가 작성되며, 어쩌면 여러 사람과 여러 에이전트가 동시에 코드를 작성할 수도 있습니다.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>구축 주체를 선택하세요.</strong> 플랫폼 내 Think4Ever 에이전트를 쓰거나, 보유한 요금제로 Claude Code, Cursor, Codex 등 다른 MCP 도구를 사용할 수 있습니다. 어느 쪽이든 블루프린트는 기계가 읽을 수 있는 사양입니다.</li>
<li>MCP &amp; Tools를 통해 <strong>에이전트를 한 번 연결하세요.</strong> 그러면 에이전트가 콘셉트, 플로우, 규칙, 데이터 객체, 화면을 추측하는 대신 직접 읽어 들입니다.</li>
<li><strong>로드맵 단계별로 계획하세요.</strong> 지금 구축할 단계만 체크하고 Draft plan을 클릭한 다음, Confirm and run을 누르기 전에 각 단계의 페이지, API, 데이터, 에이전트 및 대상 화면을 검토합니다.</li>
<li>계획된 UI를 기준으로 <strong>화면별로 구축하세요.</strong> UI 설계를 건너뛴 팀은 코딩 도구가 화면을 임의로 만들어 내도록 방치하게 되며, 그 차이는 결과물에 고스란히 드러납니다.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">얻게 되는 결과</span>
에이전트가 시스템을 임의로 생성하는 대신 명시된 시스템을 구현합니다. 실제 한 Claude Code 세션에서 에이전트는 Think4Ever로부터 23개 엔터티로 구성된 ERD와 이름이 지정된 규칙을 불러와 다시 설명할 필요 없이 그에 맞춰 코딩했습니다.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-plan.jpg" alt="페이지, API, 에이전트가 포함된 빌드 단계를 나열하는 계획 검토 대화창" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>계획 검토하기.</strong> 모든 단계에 무엇을 구축하고 어떤 에이전트가 수행하는지 명시되어 있습니다. 확정하기 전까지는 아무것도 실행되지 않습니다.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-choice.jpg" alt="Claude Code, Cursor, Codex, Think4Ever 에이전트 선택지가 표시된 구축 방식 선택 대화창" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>여러분의 에이전트, 우리의 블루프린트.</strong> 외부 도구는 Think4Ever 크레딧을 소모하지 않습니다.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/think-mcp.jpg" alt="Claude Code, Codex, Cursor, VS Code, Gemini CLI, Devin과 연결되는 Think MCP 서버" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Think MCP</strong>는 모든 MCP 클라이언트에 블루프린트를 제공합니다.</figcaption>
</figure>
</div>
</div>

<!-- Phase 4 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">4단계 &middot; 테스트 및 검증</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">코딩된 결과가 아니라 승인된 기준에 맞춰 테스트하기</h3>
<p class="text-sm italic text-gray-600 mb-4">앱이 실행됩니다. 하지만 앱이 실행된다는 사실은 빌드의 결과일 뿐, 모든 요구사항이 충족되었다는 증거는 아닙니다.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>플로우를 테스트 시나리오로 전환하세요.</strong> 각 플로우의 트리거, 행위자, 단계, 실패 경로가 곧바로 활용 가능한 테스트 개요가 됩니다.</li>
<li><strong>모든 규칙의 위반 경로를 테스트하세요.</strong> 규칙에는 위반 시 어떤 일이 일어나야 하는지(400 오류 거부, 재인증, 재포맷) 정확히 적혀 있으므로 기대 결과가 이미 작성되어 있는 셈입니다.</li>
<li><strong>역할 및 권한과 대조해 접근 제어를 확인하세요.</strong> 한 번에 한 역할씩 점검합니다.</li>
<li><strong>구축된 화면을 UI 설계와 비교하고,</strong> 불일치 항목은 블루프린트 컨텍스트가 첨부된 작업으로 등록하세요.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">얻게 되는 결과</span>
승인된 규칙에서 테스트 결과까지 추적 가능한 연결선을 얻습니다. Think4Ever 사이트 자체 사례에서도, 24시간으로 승인되었으나 48시간으로 구현된 환불 기간이 고객 불만이 접수된 뒤가 아니라 릴리스 전에 포착되었습니다.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-rules.jpg" alt="규칙 유형, 심각도, 단계, 표현식, 연결된 객체 및 플로우, 위반 시 동작을 보여 주는 비즈니스 규칙 목록" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Petstore 비즈니스 규칙.</strong> &ldquo;Username is the unique business key&rdquo;: 표현식 <code>!exists(user, user.username)</code>, 회원가입 및 프로필과 연결되어 있으며 위반 시 400으로 거부됩니다.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/flow-detail.jpg" alt="트리거, 행위자, 번호가 매겨진 단계가 포함된 비즈니스 플로우 상세 패널" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>플로우 상세.</strong> Pet Search &amp; Discovery: 상태를 검증하고 쿼리한 뒤 목록 또는 400을 반환합니다. 그 자체가 하나의 테스트 케이스입니다.</figcaption>
</figure>
</div>

<!-- Phase 5 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">5단계 &middot; 릴리스 및 하드닝</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">근거를 바탕으로 출시 여부를 결정하기</h3>
<p class="text-sm italic text-gray-600 mb-4">누군가는 최종 승인을 내려야 합니다. 오늘날에는 아무도 완전히 검토하지 않은 코드에 대해 감에 의존해 결정하는 경우가 많습니다.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>프로덕션 하드닝을 실행하세요.</strong> 영역당 한 명의 리뷰어 에이전트가 콘셉트, 파일 트리, 코드를 읽은 뒤 39개 점검 항목을 채점합니다.</li>
<li><strong>요약을 먼저 읽으세요.</strong> 체크리스트 앞에서 가장 시급한 수정 사항을 쉬운 말로 짚어 줍니다.</li>
<li><strong>Fix findings를 클릭해</strong> 실패한 점검 항목을 Think4Ever 에이전트나 MCP로 연결된 자체 에이전트에 넘긴 뒤 다시 실행하세요.</li>
<li><strong>요구사항 문서를 다시 생성하여</strong> 스폰서, 클라이언트 또는 감사자에게 건네는 사양서가 이번 릴리스와 일치하도록 만드세요.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">얻게 되는 결과</span>
회의에서의 막연한 안심 발언 대신, 내보내어 보관할 수 있는 준비 점수, 등급, 발견 사항 목록을 확보합니다.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/readiness-report.jpg" alt="점수 57점, D등급, 실패 2건, 경고 15건, 통과 5건 및 보안 체크리스트가 담긴 Natter 프로덕션 준비 보고서" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Natter 준비 보고서.</strong> 86개 파일을 6분 이내에 검토해 57점, D등급을 받았습니다. 최우선 발견 사항인 SEC-03은 서버 측 인가 누락으로, 연결된 사용자라면 누구나 다른 사용자로 사칭할 수 있는 문제였습니다.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-docs.jpg" alt="Concept Summary, Functional Specification, Technical Specification, Database Design 카드가 있는 Requirements Documents 페이지" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">각각 Open과 Rebuild가 제공되며 현재 블루프린트에서 다시 생성되는 <strong>요구사항 문서</strong>입니다.</figcaption>
</figure>
</div>

<!-- Phase 6 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">6단계 &middot; 운영 및 변경</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">기존 시스템을 망가뜨리지 않고 변경하기</h3>
<p class="text-sm italic text-gray-600 mb-4">앱이 이미 운영 중이거나 물려받은 시스템이고, 이를 작성한 사람은 이미 떠났을 수 있습니다. 모든 변경이 곧 리스크입니다.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>코드를 매핑하세요.</strong> Analyze existing code를 선택하고 저장소와 브랜치를 지정합니다. 원본 저장소는 변경되지 않습니다.</li>
<li><strong>요약으로 온보딩하세요.</strong> 새 팀원은 먼저 화면 요약과 비즈니스 플로우를 읽은 다음 아키텍처를 봅니다. 코드를 직접 읽는 것보다 훨씬 빠릅니다.</li>
<li><strong>블루프린트에서 변경을 계획하세요.</strong> 블록과 그 항목, 연결 또는 단계를 수정한 뒤, 어떤 플로우, 규칙, 객체에 영향을 미치는지 확인합니다.</li>
<li><strong>외부 변경 후 다시 스캔하세요.</strong> Think4Ever 밖에서 코드가 바뀌었다면 새로 스캔해 블루프린트를 최신 코드와 다시 맞춥니다.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">얻게 되는 결과</span>
문서가 전혀 없던 시스템의 문서를 복구하고, 온보딩 속도를 높이며, 변경 사항이 반영되기 전에 영향도를 미리 점검할 수 있습니다.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-map.jpg" alt="고객 여정과 함께 모듈로 묶인 OpenAPI Petstore 화면 및 블록 아키텍처" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>코드에서 매핑한 Petstore.</strong> 네 개의 모듈과 고객 여정(인증, 탐색, 반려동물 상세 보기, 주문 접수 및 관리)을 보여 줍니다.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/tech-architecture.jpg" alt="계층별로 컴포넌트가 묶인 애플리케이션 기술 아키텍처" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">각 블록이 해당 파일에 연결된 계층별 <strong>기술 아키텍처</strong>입니다.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/edit-block.jpg" alt="단계, 항목, 연결이 표시된 Edit Block 대화창" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>블록 편집</strong>: 단계, 항목 및 연결 수정.</figcaption>
</figure>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="personas">
<h2 class="text-2xl font-bold text-gray-900 mb-4">같은 블루프린트, 역할마다 다른 첫 클릭</h2>

<p>페르소나는 프로젝트의 가치 및 차별화 초안을 따릅니다. 각 패널은 해당 담당자가 실제로 묻는 질문, 가장 먼저 열어야 할 아티팩트, 짧은 실무 루틴, 그리고 이후 보장할 수 있는 결과를 정리합니다.</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">비즈니스 리더 &middot; CEO, CIO, CTO, CFO</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;AI 개발에 투자하는 비용만큼 통제력과 성과를 얻고 있는가?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">먼저 열어 볼 항목:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">프로덕션 준비 보고서</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">요구사항 문서</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">로드맵 단계</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>각 릴리스 후보의 준비 점수와 등급을 확인합니다.</li>
<li>후원하는 프로그램의 Concept Summary를 읽습니다.</li>
<li>예산 편성 후가 아니라 편성 전에 로드맵 단계를 요청합니다.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>성과:</strong> 팀, 벤더, 에이전트를 아우르는 단일 거버넌스 기록, 기업 내부에 축적되는 지식, 감사자나 고객이 요구할 때 바로 제출할 수 있는 증빙.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;무엇이 구축되는지 통제력을 잃지 않고 AI 개발을 확장하세요.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">비즈니스 관리자 &middot; 프로덕트 오너, BA, 딜리버리 매니저</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;출시되는 결과물이 우리가 승인한 내용과 일치할까?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">먼저 열어 볼 항목:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">요구사항</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">비즈니스 플로우</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">비즈니스 규칙</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI 설계</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>요구사항을 승인하고 범위에 포함되지 않는 항목은 체크 해제합니다.</li>
<li>이해관계자와 함께 주요 플로우를 따라가고 UI 미리보기를 직접 클릭해 봅니다.</li>
<li>각 규칙의 심각도와 위반 시 동작을 검토한 뒤, 단계별로 빌드 계획을 승인합니다.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>성과:</strong> 출시되는 결과물이 승인된 내용과 일치하여 막판 변수가 줄어들고, 규칙에서 코드까지 추적 가능한 연결선을 확보합니다.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;의도를 승인하고, 그대로 구축되었음을 확인하세요.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">아키텍트 &middot; 테크 리드</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;열 개의 에이전트가 동시에 코드를 작성할 때 설계를 어떻게 온전히 유지할 수 있을까?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">먼저 열어 볼 항목:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">기술 아키텍처</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">데이터 객체</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">연동 맵</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">콘셉트 맵</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>구축이 시작되기 전에 계층별 아키텍처와 ERD를 검토합니다.</li>
<li>팀의 에이전트들을 MCP로 연결해 모두가 같은 계약을 읽도록 합니다.</li>
<li>변경을 승인하기 전에 블루프린트에서 영향도를 확인하고, 매 릴리스 전 하드닝을 실행합니다.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>성과:</strong> 문서화에만 그치지 않고 실제로 강제되는 아키텍처, 그리고 레거시 시스템의 안전한 리팩터링과 현대화.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;모든 에이전트 전반에서 일관되게 지켜지는 아키텍처.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">개발자</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;왜 모든 에이전트에게 이 제품을 매번 다시 설명해야 하는가?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">먼저 열어 볼 항목:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">콘셉트 맵 및 요약</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">데이터 객체</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">비즈니스 규칙</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI 설계</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Claude Code, Cursor 또는 Codex를 프로젝트에 한 번 연결합니다.</li>
<li>코드를 작성하기 전에 에이전트에게 콘셉트, 스키마, 규칙을 먼저 불러오라고 지시합니다.</li>
<li>인수인계받은 저장소에서는 블록 요약과 플로우부터 읽습니다.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>성과:</strong> 반복 프롬프트와 재작업 감소, 임의로 스키마를 만들어 내는 에이전트 문제 해소, 그리고 코드를 한 줄씩 읽지 않고도 낯선 코드베이스에 빠르게 적응.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;모든 에이전트에게 제품을 반복 설명하는 일을 끝내세요.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">QA &middot; 보안 &middot; 리스크 및 컴플라이언스</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;원래 무엇을 하도록 설계되었으며, 실제로 그렇게 동작함을 증명할 수 있는가?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">먼저 열어 볼 항목:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">비즈니스 플로우</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">비즈니스 규칙</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">역할 및 권한</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">준비 보고서</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>플로우의 실패 경로와 규칙 위반에서 테스트 케이스를 도출합니다.</li>
<li>권한 매트릭스를 기준으로 한 번에 한 역할씩 접근 제어를 테스트합니다.</li>
<li>DFD, 보안 다이어그램 및 하드닝 보고서를 검토 증빙으로 활용합니다.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>성과:</strong> 직접 작성하지 않은 코드에 대한 문서, 데이터 플로우 및 연결된 규칙 확보, 그리고 심각도 순으로 정렬된 발견 사항.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;diff만이 아니라 시스템 전체를 검토하세요.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">컨설팅 및 딜리버리 파트너</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;어떻게 거버넌스가 적용된 결과를 제공하고 깔끔하게 인계할 수 있을까?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">먼저 열어 볼 항목:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">기능 아키텍처</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">요구사항 문서</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">빌드 계획</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>첫 주에 고객의 기존 시스템을 매핑합니다.</li>
<li>슬라이드가 아니라 블루프린트 위에서 범위와 단계에 합의합니다.</li>
<li>코드와 함께 블루프린트 및 재생성된 사양서를 인계합니다.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>성과:</strong> 고객에게 깔끔하게 지식을 이전하면서 성과 중심으로 제안할 수 있는 재현 가능한 딜리버리 방식.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;이해하고, 코드화하고, 구축하고, 거버넌스하세요.&rdquo;</p>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="examples">
<h2 class="text-2xl font-bold text-gray-900 mb-4">처음부터 끝까지 살펴보는 세 가지 프로젝트</h2>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#1D63E0]/20">의도에서 시작</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">AI 은퇴 설계 플래너</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">단 한 문단: 전문 투자은행가처럼 조언해 주는 개인 은퇴 설계 앱. 전체 탐색과 한 번의 승인을 거친 뒤, ThinkBrain이 아래 블루프린트를 생성했습니다.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">23</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">블록</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">20</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">데이터 객체</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">플로우</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">9</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">규칙</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">8</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">연동</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">역할</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">세 개의 로드맵 단계에 걸쳐 로그인부터 시나리오 모델링, 관리자 콘솔까지 23개 화면으로 구성되었습니다. 에이전트가 22단계 계획을 완료해 출시했습니다.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#FF7A1A]/20">기존 코드에서 시작</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">OpenAPI Petstore</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">반려동물, 주문, 사용자를 다루는 공개 Spring Boot API를 GitHub(26개 파일)에서 가져왔습니다. 누구도 설계 문서를 쓰지 않았지만, Think4Ever가 문서를 복구해 냈습니다.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">화면</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">플로우</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">규칙</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">6</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">객체</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">역할</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">모듈</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">&ldquo;Username is unique&rdquo;, &ldquo;Session token expires after 1h&rdquo; 같은 규칙을 곧바로 확인 가능한 쉬운 자연어로 복구했습니다.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">프로덕션 하드닝</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Natter 메시징 앱</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Lovable로 만든 React 메시징 프론트엔드입니다. 겉보기에는 완성된 것처럼 보였지만, 준비 검토 결과는 달랐습니다.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">57</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">준비 점수</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">D</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">등급</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">86</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">파일</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">2</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">실패</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">15</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">경고</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">5</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">통과</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">신원 정보가 전적으로 클라이언트에서 전달되어 누구나 다른 사람으로 사칭할 수 있었습니다. Fix findings를 통해 곧바로 에이전트에게 넘겨 수정했습니다.</p>
</div>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/structure-map.jpg" alt="코드 분석 중 도메인별로 채워지는 프로젝트 구조 맵" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Petstore 분석 중 도메인별로 채워지는 <strong>구조 맵</strong>입니다.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/block-summary.jpg" alt="화면이 어디에 속하고 누가 사용하는지를 쉽게 설명한 요약" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>블록 요약</strong>: 여기에서 할 수 있는 작업, 사용자, 알아 둘 점.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/data-objects.jpg" alt="관계를 갖춘 Pet, User, Order, Category, Tag 데이터 객체" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>데이터 객체</strong>: Pet, User, Order, Category, Tag.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/technical-diagrams.jpg" alt="스택, 보안, 인프라, ERD, DFD 및 기타 다이어그램 카드가 있는 기술 다이어그램 갤러리" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>기술 다이어그램</strong> 갤러리(Dev 모드).</figcaption>
</figure>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="value">
<h2 class="text-2xl font-bold text-gray-900 mb-4">설계 아티팩트가 살아 움직일 때 달라지는 점</h2>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200/90 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="border-b border-gray-200 bg-gray-50/90">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 border-r border-gray-200 w-1/5">시점</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-700 border-r border-gray-200 w-2/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-gray-400"></span>
<span>살아 있는 블루프린트가 없을 때</span>
</div>
</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-[#1D63E0] w-2/5 bg-[#1D63E0]/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-[#1D63E0]"></span>
<span>Think4Ever 아티팩트가 있을 때</span>
</div>
</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">킥오프</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">슬라이드와 티켓에 흩어진 요구사항을 팀마다 다르게 해석</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">이후 모든 아티팩트가 파생되는 승인된 목표, 역할, 에픽 및 스토리</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">설계 검토</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">한 번 그려 두고 다음 스프린트면 낡아 버리는 다이어그램</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">함께 생성되고 계속 연결된 상태로 유지되는 콘셉트, 플로우, 데이터 및 화면</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">에이전트 세션</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">모든 세션 초반마다 데이터 모델과 규칙을 다시 설명하는 데 시간 소모</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">에이전트가 MCP를 통해 스키마, 규칙, 화면을 불러와 그에 맞춰 구축</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">테스트</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">이미 작성된 코드에서 역으로 추출한 테스트 케이스</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">승인된 플로우와 규칙 위반 경로에서 가져온 테스트 케이스</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">릴리스</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">자신감에 의존한 출시 여부 결정</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">준비 점수, 등급, 심각도순 발견 사항, 그리고 에이전트에게 전달되는 수정 작업</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">변경 및 온보딩</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">코드를 직접 읽고 남아 있는 사람에게 물어보기</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">요약과 플로우를 읽고, 블루프린트에서 영향도를 점검하며, 재스캔으로 일치 상태 유지</td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">출처 및 참고 사항</h2>

<ul class="list-disc pl-5 space-y-2 text-sm text-gray-600">
<li><strong>아티팩트 설명:</strong> think4ever.com 문서(<a href="/docs/create_project/" class="text-blue-600 hover:underline">새 프로젝트 만들기</a>, <a href="/docs/introduction/" class="text-blue-600 hover:underline">디자이너 소개</a>), Think4Ever 사용자 매뉴얼 v1.1 및 실전 가이드(<a href="/ko/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">의도에서 애플리케이션 구축하기</a>, <a href="/ko/tutorials/turn-existing-code-into-a-living-blueprint/" class="text-blue-600 hover:underline">기존 코드를 살아 있는 블루프린트로 전환하기</a>, <a href="/ko/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Think에서 설계하고 Claude에서 코딩하기</a>).</li>
<li><strong>사례 및 수치:</strong> 해당 가이드와 프로덕션 하드닝 백서(Natter), <em>One Spec, Every Agent</em> 백서(Claude Code 세션)에서 발췌했습니다. 24시간 대 48시간 환불 사례는 think4ever.com 작동 방식 페이지에서 가져왔습니다.</li>
<li><strong>페르소나, 성과 및 메시지:</strong> 프로젝트의 가치 및 차별화 초안에서 가져왔습니다. 페르소나 루틴과 단계 매핑은 이 가이드를 위해 작성된 권장 사항이며 자동화된 제품 동작이 아닙니다.</li>
<li><strong>스크린샷:</strong> 기술 다이어그램과 요구사항 문서 스크린샷은 사용자 매뉴얼에서 발췌한 것으로, 이전 Dev 모드 인터페이스를 보여 줍니다.</li>
</ul>
</section>

</div>
