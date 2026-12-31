---
title: "컨텍스트는 의도가 아닙니다: AI 구축 소프트웨어의 기록 시스템"
seoTitle: "컨텍스트는 의도가 아닙니다: AI 소프트웨어의 살아 있는 블루프린트"
description: "승인된 살아 있는 블루프린트가 어떻게 AI 코딩 에이전트의 구조적 한계를 보완하며, 일반 코드 검색 도구나 자동 생성 저장소 위키와는 왜 전혀 다른 범주의 의도 기록 시스템으로 작동하는지 지금 바로 하나씩 자세히 살펴봅니다."
date: "2026년 10월 20일"
readTime: "약 8분"
category: "아키텍처"
author: "Sunil Kishen"
image: "/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">컨텍스트는 의도가 아닙니다: AI로 구축된 소프트웨어의 기록 시스템으로서의 살아 있는 블루프린트</h2>
<p class="text-lg font-medium text-gray-700 mb-6">살아 있는 승인된 블루프린트가 어떻게 AI 코딩 에이전트를 보완하며, 코드 검색 및 자동 생성 리포지토리 위키와는 왜 다른 범주에 속하는지 알아봅니다. AI로 구축된 소프트웨어를 위한 살아 있는 문서라고 생각하시면 됩니다.</p>

<p>AI는 코드를 저렴하게 만들었습니다. 하지만 코드를 올바르게 만들지는 않았습니다.</p>

<p class="mt-4">이제 개발자는 Claude Code나 Cursor에 주문 화면의 할인 기능을 요청해 한 세션 만에 작동하는 엔드포인트, UI 및 테스트를 얻을 수 있습니다. 어려운 문제는 다른 곳으로 옮겨갔습니다. 질문은 더 이상 &ldquo;이것을 작성할 수 있는가?&rdquo;가 아니라 &ldquo;이것이 우리가 구축하기로 합의한 바인가, 나머지 시스템과 들어맞는가, 그리고 출시해도 안전하다고 입증할 수 있는가?&rdquo;입니다. 코딩 에이전트는 자기 세션에 들어 있는 내용만을 기준으로 일합니다. 사람들은 각자 시스템의 자기 담당 조각만 바라봅니다. 어느 쪽에도 시스템이 어떠해야 하는지에 대한 승인된 공유 기록이 없습니다.</p>

<p class="mt-4">바로 그 기록이 Think4Ever가 부르는 <strong>살아 있는 블루프린트(Living Blueprint)</strong>입니다. 이 글에서는 블루프린트 안에 무엇이 담기는지, 납품 팀의 각 역할이 이를 가지고 무엇을 하는지, 팀이 이미 사용하는 코딩 에이전트와 어떻게 연결되는지, 그리고 왜 세 도구 모두 코드베이스에 관한 질문에 답할 수 있음에도 Sourcegraph나 DeepWiki 같은 코드 인텔리전스 도구와는 전혀 다른 범주인지 설명합니다.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">살아 있는 블루프린트란 무엇인가</h2>
<p>모든 Think4Ever 프로젝트는 한 문장의 비즈니스 의도(<strong>의도에서 설계</strong>)로 시작하든 기존 리포지토리(<strong>기존 코드 분석</strong>)에서 시작하든, 서로 연결되고 검토 가능한 동일한 산출물 세트를 생성합니다. 다섯 개 범주에 총 13개의 산출물이 있습니다:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">범주</th>
<th class="px-6 py-3 border border-gray-200">산출물</th>
<th class="px-6 py-3 border border-gray-200">해결하는 질문</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">의도</td>
<td class="px-6 py-4 border border-gray-200">요구사항, 콘셉트 지도, 기능 아키텍처</td>
<td class="px-6 py-4 border border-gray-200">무엇을, 누구를 위해 만들고 있는가?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">동작</td>
<td class="px-6 py-4 border border-gray-200">비즈니스 흐름, 비즈니스 규칙, 역할 및 권한</td>
<td class="px-6 py-4 border border-gray-200">어떻게 작동해야 하며, 무엇이 항상 참이어야 하는가?</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">구조</td>
<td class="px-6 py-4 border border-gray-200">데이터 객체, 연동 지도 및 API, 기술 아키텍처 및 다이어그램</td>
<td class="px-6 py-4 border border-gray-200">무엇으로 구성되어 있고 데이터는 어디로 가는가?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">경험</td>
<td class="px-6 py-4 border border-gray-200">UI 디자인</td>
<td class="px-6 py-4 border border-gray-200">사용자에게 무엇이 보이는가?</td>
</tr>
<tr class="bg-white hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">납품 및 보증</td>
<td class="px-6 py-4 border border-gray-200">요구사항 문서, 로드맵 및 빌드 계획, 프로덕션 준비 보고서</td>
<td class="px-6 py-4 border border-gray-200">무엇을 어떤 순서로 출시하며, 준비가 완료되었는가?</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">단순한 문서 이상으로 만드는 세 가지 특성:</p>

<ul class="list-disc pl-5 space-y-3">
<li><strong>단순 생성이 아니라 승인된 문서입니다.</strong> 요구사항은 사용자의 목표와 답변을 바탕으로 ThinkBrain이 작성한 뒤 사람이 직접 검토, 정리 및 승인합니다. 비즈니스 규칙은 평이한 언어와 짧은 표현식으로 작성되며 유형, 심각도 및 위반 시 동작까지 포함합니다. 예를 들어 &ldquo;사용자 이름은 고유 비즈니스 키입니다&rdquo;라는 규칙은 <code>!exists(user, user.username)</code> 표현식을 지니며 가입 및 프로필 흐름과 연결되고, 위반 시 400 거부 응답을 명시합니다. 이는 비즈니스 책임자가 서명하고 테스터가 실제로 실행해 볼 수 있는 기준입니다.</li>
<li><strong>모두 연결되어 있습니다.</strong> 콘셉트 블록은 화면, 흐름, 데이터 객체 및 규칙과 연결됩니다. 블록 하나를 수정하면 코드를 한 줄도 바꾸기 전에 어떤 흐름, 규칙, 객체에 영향을 미치는지 미리 볼 수 있습니다.</li>
<li><strong>양방향으로 살아 움직입니다.</strong> 코드에서 시작하면 설계 문서가 없던 시스템의 블루프린트를 복원할 수 있고, 의도에서 시작하면 코드 작성 전에 블루프린트를 먼저 만들 수 있습니다. 어느 쪽이든 외부에서 코드를 수정한 뒤 다시 스캔하면 블루프린트가 보조를 맞추며, Rebuild 한 번으로 현재 상태에 맞춰 요구사항 문서가 재생성됩니다.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg" alt="Concept Ready 요약: 한 문단의 의도에서 AI 은퇴 설계기를 위한 75개의 블루프린트 항목 생성" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Concept Ready 요약: 한 문단의 의도에서 AI 은퇴 설계기를 위한 75개의 블루프린트 항목이 생성되었습니다.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">하나의 블루프린트, 여섯 가지 페르소나</h2>
<p>동일한 산출물이 전혀 다른 역할의 사람들에게 모두 쓰입니다. 다른 점은 첫 클릭뿐입니다.</p>

<div class="space-y-6 mt-6">
<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">개발자: &ldquo;모든 에이전트에게 제품을 매번 다시 설명하지 마세요.&rdquo;</h3>
<p>개발자의 가장 큰 고통은 매 에이전트 세션의 첫 20분입니다. 데이터 모델, 규칙 및 화면을 다시 설명한 뒤 에이전트가 임의로 스키마를 지어내거나 호출 지점을 망가뜨리는 것을 잡아내야 합니다. MCP로 블루프린트를 연결하면 에이전트가 추측하는 대신 콘셉트, 데이터 객체, 규칙 및 계획된 UI를 직접 가져옵니다. 인수받은 리포지토리에서는 코드를 읽기 전에 블록 요약과 비즈니스 흐름부터 먼저 살펴볼 수 있습니다.</p>
<p class="mt-2 text-sm text-gray-500"><strong>가장 먼저 여는 항목:</strong> 콘셉트 지도 및 요약, 데이터 객체, 비즈니스 규칙, UI 디자인. <strong>결과:</strong> 반복 프롬프트와 재작업 감소, 스키마를 임의로 만드는 에이전트 방지, 이미 사용 중인 편집기에서의 빠른 온보딩.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">아키텍트 및 기술 리드: &ldquo;모든 에이전트에 걸쳐 아키텍처를 일관되게 강제합니다.&rdquo;</h3>
<p>에이전트 열 대가 병렬로 코드를 작성하면 세션이 쌓일 때마다 아키텍처가 조금씩 틀어지고, 한 번 그려 둔 다이어그램은 다음 스프린트면 낡아 버립니다. 블루프린트는 ERD, API 계약, 연동 지도 및 명명된 규칙을 모든 에이전트가 읽는 단일 진실 공급원으로 만듭니다. 변경이 승인되기 전에 블루프린트에서 영향을 점검하고, 매 릴리스 전에는 프로덕션 하드닝을 실행합니다.</p>
<p class="mt-2 text-sm text-gray-500"><strong>가장 먼저 여는 항목:</strong> 기술 아키텍처, 데이터 객체, 연동 지도, 콘셉트 지도. <strong>결과:</strong> 단순 문서화에 그치지 않고 실제로 강제되는 아키텍처, 그리고 레거시 시스템의 더 안전한 리팩토링 및 현대화.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">제품 및 비즈니스 관리자: &ldquo;의도를 승인하고, 그대로 구축되었는지 확인하세요.&rdquo;</h3>
<p>요구사항은 슬라이드, 티켓 및 코드 사이에서 변질되기 쉽고, 출시된 결과가 승인된 내용과 일치하는지 확인할 방법도 드뭅니다. 관리자는 목표, 성공·실패 경로가 포함된 흐름, 심각도가 표시된 규칙 및 클릭 가능한 UI 미리보기처럼 평이한 언어로 일할 수 있습니다. 빌드 계획을 단계별로 승인하고, 각 규칙이 자신이 제어하는 코드까지 추적됩니다.</p>
<p class="mt-2 text-sm text-gray-500"><strong>가장 먼저 여는 항목:</strong> 요구사항, 비즈니스 흐름, 비즈니스 규칙, UI 디자인. <strong>결과:</strong> 승인된 내용과 일치하는 출시 결과물, 후반부의 예기치 못한 문제 감소.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">QA, 보안, 리스크 및 규정 준수: &ldquo;diff만이 아니라 시스템 전체를 검토하세요.&rdquo;</h3>
<p>검토자들은 아무도 문서화하지 않은 AI 구축 코드를 승인해 달라는 요청을 갈수록 많이 받습니다. 블루프린트는 실패 경로가 곧바로 테스트 개요가 되는 비즈니스 흐름, 위반 동작이 기대 결과로 명시된 규칙, 역할별 순차 테스트를 위한 역할 및 권한 매트릭스, 데이터 흐름 및 보안 다이어그램, 그리고 심각도 순으로 정렬된 발견 사항이 담긴 준비 보고서를 제공합니다.</p>
<p class="mt-2 text-sm text-gray-500"><strong>가장 먼저 여는 항목:</strong> 비즈니스 흐름, 비즈니스 규칙, 역할 및 권한, 준비 상태 보고서. <strong>결과:</strong> 검토와 감사를 위한 증적 확보, 직접 쓰지 않은 코드에 대한 가시성.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">비즈니스 리더: &ldquo;통제력을 잃지 않고 AI 개발을 확장하세요.&rdquo;</h3>
<p>CIO, CTO, CFO는 결과물이 일관되고 안전한지 명확히 알지 못한 채, 그리고 시스템 지식이 개인·벤더·채팅 기록에 갇힌 상태로 AI 도구와 외주 납품에 예산을 투입하고 있습니다. 블루프린트는 팀, 벤더 및 에이전트 전반을 아우르는 단 하나의 거버넌스 기록입니다. 리더는 각 릴리스 후보의 준비 점수와 등급을 확인하고, 콘셉트 요약을 읽으며, 예산 집행 후가 아니라 집행 전에 로드맵 단계를 요청할 수 있습니다.</p>
<p class="mt-2 text-sm text-gray-500"><strong>가장 먼저 여는 항목:</strong> 프로덕션 준비 보고서, 요구사항 문서, 로드맵 단계. <strong>결과:</strong> 통제가 유지되는 AI 투자 수익률(ROI), 회사에 남는 지식 자산.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">컨설팅 및 납품 파트너: &ldquo;이해하고, 인코딩하고, 구축하고, 거버넌스하세요.&rdquo;</h3>
<p>파트너는 매 프로젝트마다 현황 파악을 반복하고 자문 팀과 납품 팀 사이에서 컨텍스트를 잃습니다. 블루프린트를 활용하면 첫 주 안에 고객의 기존 시스템을 매핑하고, 슬라이드가 아니라 블루프린트 위에서 범위를 합의하며, 코드와 함께 블루프린트 및 재구축된 명세를 고객에게 인계할 수 있습니다.</p>
<p class="mt-2 text-sm text-gray-500"><strong>가장 먼저 여는 항목:</strong> 기능 아키텍처, 요구사항 문서, 빌드 계획. <strong>결과:</strong> 성과 중심으로 판매 가능한 반복 가능 방법론과 고객에게의 확실한 지식 이전.</p>
</div>
</div>

<div class="mt-8 p-6 rounded-xl bg-blue-50/50 border border-blue-100">
<h3 class="text-lg font-bold text-gray-900 mb-2">단 하나의 변경, 모든 페르소나가 루프에 참여</h3>
<p class="text-sm leading-relaxed text-gray-700">모든 페르소나는 단 하나의 변경 지점에서 만납니다. 영업 운영 관리자가 15%를 초과해 할인되는 모든 주문은 영업 관리자의 승인이 필요하며 승인 이력이 주문에 기록된다는 규칙을 승인합니다. 몇 주 뒤 한 개발자가 Claude Code에 API로 들어오는 파트너 주문에 대량 할인을 추가해 달라고 요청하고, 에이전트는 Think MCP로 규칙을 읽습니다. 그런데 에이전트의 제안이 API 경로에서 최대 25% 할인을 자동 적용하도록 되어 있자, Think4Ever가 충돌을 포착하고 가격 API, 주문 화면, 승인 알림 및 테스트에 미치는 영향을 보여 줍니다. 아키텍트가 영향을 검토해 바로잡고 승인합니다. 리더와 보안 담당자는 기록된 결정을 확인하고, 출시 전 하드닝이 다시 실행됩니다. 아무것도 다시 설명할 필요가 없으며, 승인 없이 출시되는 것도 없습니다.</p>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">블루프린트가 Claude Code와 Cursor를 보완하는 방식</h2>
<p>Think4Ever는 코딩 에이전트를 대체하려 하지 않습니다. Claude Code가 &ldquo;이 코드를 어떻게 작성할까?&rdquo;에 답한다면, Think4Ever는 &ldquo;이 시스템은 무엇이어야 하는가?&rdquo;에 답합니다. 두 도구는 <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a>와 <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> 모두가 외부 도구와 데이터 소스에 연결할 때 사용하는 개방형 표준인 Model Context Protocol(MCP)을 통해 연결됩니다 [<a href="#source-1" aria-label="1 – Anthropic: Connect Claude Code to tools via MCP" class="text-blue-600 hover:underline">1</a>, <a href="#source-2" aria-label="2 – Grok Build (Cursor): Model Context Protocol (MCP)" class="text-blue-600 hover:underline">2</a>].</p>

<p class="mt-4"><strong>작동 메커니즘.</strong> <em>MCP &amp; Tools</em>를 통해 프로젝트에 에이전트를 한 번만 연결하면 됩니다. 그다음 Think MCP가 Claude Code, Cursor, Codex, Windsurf 등 모든 MCP 클라이언트에 블루프린트를 제공합니다. 에이전트는 콘셉트, 흐름, 규칙, 데이터 객체 및 화면을 구조화된 데이터로 읽습니다. 외부 에이전트는 사용자 본인의 구독으로 실행되므로 Think4Ever 크레딧을 소모하지 않습니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm bg-white p-4">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-2.jpg" alt="Think MCP가 모든 MCP 클라이언트에 블루프린트를 제공합니다" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Think MCP가 모든 MCP 클라이언트에 블루프린트를 제공합니다.</figcaption>
</figure>

<p><strong>실무에서 달라지는 점.</strong> 기록된 한 Claude Code 세션에서 개발자는 에이전트에게 로컬에서 UI를 구축해 달라고 요청했습니다. 에이전트는 아무것도 새로 설계하지 않고 페이지 마크업, 전역 스타일시트 및 명문화된 설계 계약이 포함된 21개의 완성된 화면을 구조화된 데이터로 가져와 localhost에 탐색 가능한 앱을 바로 띄웠습니다. 이어서 서버 메서드를 요청하자 23개 엔티티 ERD와 명명된 비즈니스 규칙을 가져와 별도의 재설명 없이 그 기준에 맞춰 코딩했습니다. 이 세션을 요약하고 시뮬레이션한 버전은 <a href="/blog/one-spec-every-agent-unifying-the-agentic-developer-ecosystem-via-think4ever-and-mcp/" class="text-[#1b30a7] hover:underline font-bold">하나의 명세, 모든 에이전트: Think4Ever와 MCP로 에이전트 개발 생태계 통합</a>에 실려 있습니다.</p>

<h3 class="text-xl font-bold text-gray-900 mt-8 mb-4">각 도구가 가장 뛰어난 영역</h3>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">영역</th>
<th class="px-6 py-3 border border-gray-200">Claude Code / Cursor</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever 살아 있는 블루프린트</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">코드 작성, 리팩토링 및 테스트</td>
<td class="px-6 py-4 border border-gray-200">주 담당</td>
<td class="px-6 py-4 border border-gray-200">구현의 기준이 되는 명세를 공급</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">제품에 대한 기억</td>
<td class="px-6 py-4 border border-gray-200">세션마다 새 컨텍스트 + 개발자가 작성하는 지침 파일(Claude Code용 <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">CLAUDE.md</a>, Cursor용 <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">.cursor/rules</a> [<a href="#source-3" aria-label="3 – Anthropic: How Claude remembers your project (CLAUDE.md and auto memory)" class="text-blue-600 hover:underline">3</a>, <a href="#source-4" aria-label="4 – Grok Build (Cursor): Rules" class="text-blue-600 hover:underline">4</a>])</td>
<td class="px-6 py-4 border border-gray-200">모든 에이전트와 사람이 공유하는 영구적이고 검토된 모델</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">열람 및 수정 주체</td>
<td class="px-6 py-4 border border-gray-200">개발자</td>
<td class="px-6 py-4 border border-gray-200">개발자, 아키텍트, 관리자, QA, 보안, 리더, 파트너</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">비즈니스 규칙 및 수용 기준</td>
<td class="px-6 py-4 border border-gray-200">프롬프트나 코드에 우연히 들어 있는 수준</td>
<td class="px-6 py-4 border border-gray-200">심각도와 위반 시 동작이 명시된 명명·승인 규칙</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">작업 계획</td>
<td class="px-6 py-4 border border-gray-200">에이전트가 작업 단위로 계획</td>
<td class="px-6 py-4 border border-gray-200">페이지, API, 데이터, 에이전트 및 대상 화면을 명시한 로드맵 단계별 빌드 계획(확인 전까지 미실행)</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">릴리스 준비 상태</td>
<td class="px-6 py-4 border border-gray-200">에이전트가 작성한 테스트</td>
<td class="px-6 py-4 border border-gray-200">9대 기둥 39개 점검, A–E 등급 산정 및 MCP로 에이전트에게 수정 전달</td>
</tr>
</tbody>
</table>
</div>

<p>이 루프는 양방향으로 돌아갑니다. 하드닝 발견 항목은 <em>Fix findings</em>를 통해 Claude Code나 Cursor로 전달됩니다. Think4Ever 외부에서 변경된 코드는 블루프린트가 최신 상태를 유지하도록 다시 스캔됩니다. 팀은 선호하는 편집기, 에이전트, 모델을 자유롭게 바꿀 수 있고, 그 도구들이 바뀌어도 블루프린트는 변함없이 남습니다.</p>

<p class="mt-4"><strong>가이드의 실용적 팁:</strong> 계획된 UI를 기준으로 화면 단위로 구축하세요. UI 설계를 건너뛰는 팀은 코딩 도구가 화면을 임의로 만들어 내도록 방치하게 되며, 그 차이는 곧바로 드러납니다.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">코드 검색 및 리포지토리 위키와의 차이점</h2>
<p>Sourcegraph와 DeepWiki는 훌륭한 제품이며 실질적인 질문에 답을 줍니다. 다만 정확히 어떤 질문에 답하는지 구분할 필요가 있습니다.</p>

<p class="mt-4"><strong>Sourcegraph</strong>는 엔터프라이즈 코드 검색 및 코드 인텔리전스 플랫폼입니다. <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Enterprise 요금제</a>(연 $16K부터, 단일 테넌트 클라우드 또는 자체 호스팅 배포 지원)는 &ldquo;전체 코드베이스 검색 및 탐색&rdquo;, &ldquo;코드베이스에 대한 자연어 질문을 이해하는 에이전트 코드 검색 도구&rdquo;인 <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a>, &ldquo;수많은 리포지토리와 코드 호스트 전반에 걸친 대규모 코드 변경&rdquo;용 <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a>, 그리고 인스턴스의 코드 검색에 연결하는 <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP 서버</a>를 포함해 <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a>, Codex, <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> 같은 에이전트를 연동합니다 [<a href="#source-5" aria-label="5 – Sourcegraph: Pricing (Enterprise plan)" class="text-blue-600 hover:underline">5</a>&ndash;<a href="#source-8" aria-label="8 – Sourcegraph: Sourcegraph MCP Server" class="text-blue-600 hover:underline">8</a>]. 질문이 &ldquo;이 함수가 4,000개 리포지토리 중 어디에서 호출되는가?&rdquo;이거나 &ldquo;이 API 호출을 모든 곳에서 일괄 변경하자&rdquo;라면 Sourcegraph가 정확히 그 용도에 맞게 만들어졌습니다.</p>

<p class="mt-4">Devin 개발사 Cognition이 선보인 <strong>DeepWiki</strong>는 <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">2025년 5월 출시</a>되어 &ldquo;모든 공개 GitHub 저장소를 대화할 수 있는 최신 문서로 무료 전환&rdquo;해 줍니다 [<a href="#source-9" aria-label="9 – Cognition: DeepWiki (announcement, May 2025)" class="text-blue-600 hover:underline">9</a>]. <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Devin 문서</a>에 따르면 &ldquo;아키텍처 다이어그램, 문서 및 소스 코드 링크를 자동으로 생성&rdquo;합니다 [<a href="#source-10" aria-label="10 – Devin Docs: DeepWiki" class="text-blue-600 hover:underline">10</a>]. <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP 서버</a>는 에이전트에게 세 가지 도구(<code>read_wiki_structure</code>, <code>read_wiki_contents</code>, <code>ask_question</code>)를 제공하며 공개 리포지토리는 무료이고 비공개 리포지토리는 Devin 계정을 통해 이용합니다 [<a href="#source-11" aria-label="11 – Devin Docs: DeepWiki MCP" class="text-blue-600 hover:underline">11</a>]. 질문이 &ldquo;이 리포지토리를 빠르게 이해하도록 도와줘&rdquo;라면 DeepWiki를 따라오기 어렵습니다.</p>

<p class="mt-6">두 도구 모두 <strong>컨텍스트 엔진</strong>입니다. 이미 존재하는 코드를 읽어 조회하거나 요약합니다. 반면 살아 있는 블루프린트는 <strong>의도를 위한 기록 시스템(System of Record)</strong>입니다. 그 차이는 다섯 가지 지점에서 드러납니다.</p>

<ol class="list-decimal pl-5 space-y-4 mt-6">
<li><strong>서술형 vs. 규범형.</strong> 컨텍스트 엔진은 코드가 현재 무엇을 하는지 알려 줍니다. 블루프린트는 책임 있는 사람들이 승인한 대로 시스템이 무엇을 해야 하는지도 함께 말합니다. 코드가 파트너 할인을 최대 25%까지 자동 승인하고 있는데 승인된 규칙이 관리자 서명 없이는 15%를 상한으로 정해 두었다면, 컨텍스트 엔진은 충실하게 25%라고 보고합니다. 블루프린트는 그 충돌을 짚어 냅니다.</li>
<li><strong>파생물 vs. 소유 자산.</strong> 코드로부터 생성된 위키는 코드에서 다시 생성되므로 코드가 아직 반영하지 못한 결정은 담을 수 없습니다. 블루프린트 산출물은 비즈니스 책임자, 아키텍트 및 보안 담당자가 검토·편집·승인하며 코드가 바뀌어도 그대로 유지됩니다.</li>
<li><strong>기존 코드 전용 vs. 양방향 출발.</strong> 코드 인텔리전스는 코드가 있어야 작동합니다. 블루프린트는 단 한 줄의 코드도 없는 상태에서 의도 한 문단으로 시작할 수도 있고(은퇴 설계기 예: 콘셉트 블록 23개, 데이터 객체 20개, 비즈니스 흐름 11개, 비즈니스 규칙 9개, 연동 8개, 역할 4개), 기존 리포지토리에서 시작할 수도 있습니다. 두 경로 모두 같은 모델로 귀결됩니다.</li>
<li><strong>개발자 대상 vs. 모든 역할.</strong> 검색 결과와 코드 연결 위키는 엔지니어를 위해 쓰입니다. 블루프린트는 동일한 시스템을 분석가에게는 흐름으로, 비즈니스 책임자에게는 규칙으로, 보안 팀에는 권한 매트릭스로, 엔지니어에게는 ERD로, 리더에게는 준비 등급으로 보여 줍니다.</li>
<li><strong>단순 답변 vs. 거버넌스.</strong> 컨텍스트 엔진은 질문에 답하거나 변경을 수행하도록 돕습니다. 블루프린트는 그 변경 전후의 단계, 즉 실행 전 영향 표시, 에이전트 실행 전 빌드 계획 승인, 출시 전 내보내기 가능한 증적을 갖춘 프로덕션 준비 관문을 더합니다.</li>
</ol>

<p class="text-xs italic text-gray-500 mt-6">Sourcegraph와 DeepWiki 열은 위에 인용한 벤더 페이지를 2026년 10월 19일 기준으로 확인하여 요약한 것입니다 [<a href="#sources" class="text-blue-600 hover:underline">5&ndash;11</a>]. &ldquo;아니요&rdquo;는 해당 페이지에 그러한 기능이 기술되어 있지 않음을 뜻합니다.</p>

<div class="overflow-x-auto mt-4 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">비교 항목</th>
<th class="px-6 py-3 border border-gray-200">Sourcegraph</th>
<th class="px-6 py-3 border border-gray-200">DeepWiki</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever 살아 있는 블루프린트</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">출발점</td>
<td class="px-6 py-4 border border-gray-200">엔터프라이즈 규모의 기존 코드</td>
<td class="px-6 py-4 border border-gray-200">기존 리포지토리</td>
<td class="px-6 py-4 border border-gray-200">비즈니스 의도 또는 기존 코드</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">핵심 산출물</td>
<td class="px-6 py-4 border border-gray-200">검색 결과, 코드 그래프, 대규모 일괄 편집</td>
<td class="px-6 py-4 border border-gray-200">자동 생성 위키, 다이어그램, 소스 연결 Q&amp;A</td>
<td class="px-6 py-4 border border-gray-200">연결된 13개 산출물: 요구사항, 흐름, 규칙, 역할, 데이터, 아키텍처, UI, 계획, 준비 상태</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">단일 진실 공급원</td>
<td class="px-6 py-4 border border-gray-200">코드</td>
<td class="px-6 py-4 border border-gray-200">코드</td>
<td class="px-6 py-4 border border-gray-200">코드와 동기화되는 승인된 의도</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">비즈니스 규칙</td>
<td class="px-6 py-4 border border-gray-200">검색하면 코드 속에서 찾을 수 있음</td>
<td class="px-6 py-4 border border-gray-200">코드에 존재할 경우 설명됨</td>
<td class="px-6 py-4 border border-gray-200">심각도와 위반 시 동작을 갖춘 일급 승인 항목</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">주요 사용자</td>
<td class="px-6 py-4 border border-gray-200">개발자, 플랫폼 팀</td>
<td class="px-6 py-4 border border-gray-200">개발자</td>
<td class="px-6 py-4 border border-gray-200">납품에 참여하는 모든 역할</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">MCP로 에이전트에 제공</td>
<td class="px-6 py-4 border border-gray-200">예</td>
<td class="px-6 py-4 border border-gray-200">예</td>
<td class="px-6 py-4 border border-gray-200">예</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">변경 전 승인 및 영향 파악</td>
<td class="px-6 py-4 border border-gray-200">아니요</td>
<td class="px-6 py-4 border border-gray-200">아니요</td>
<td class="px-6 py-4 border border-gray-200">예</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">릴리스 준비 관문</td>
<td class="px-6 py-4 border border-gray-200">아니요</td>
<td class="px-6 py-4 border border-gray-200">아니요</td>
<td class="px-6 py-4 border border-gray-200">9대 기둥 39개 점검, A–E 등급</td>
</tr>
</tbody>
</table>
</div>

<p>MCP를 통해 에이전트에 컨텍스트를 제공하는 일은 이제 흔해졌으며, 블루프린트 역시 그것을 독점 기능이라 주장하지 않습니다. 블루프린트가 더하는 가치는 에이전트가 전달받는 컨텍스트가 바로 비즈니스가 승인한 컨텍스트라는 점입니다.</p>

<p class="mt-4">이 도구들은 함께 쓰일 때도 잘 어울립니다. 기업은 대규모 코드 자산을 검색할 때 Sourcegraph를, 오픈 소스 종속성을 빠르게 파악할 때 DeepWiki를, 그리고 직접 구축하고 변경하는 제품의 거버넌스 명세로는 살아 있는 블루프린트를 사용할 수 있습니다. 검색은 지금 무엇이 있는지를 알려 줍니다. 블루프린트는 무엇이 있어야 하는지를 정의하고 출시 전에 그 차이를 점검합니다.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">수명 주기 전반에서의 모습</h2>
<p>블루프린트는 설계 단계가 끝나면 서랍에 넣어 두는 산출물이 아닙니다. 대부분의 산출물이 구축, 테스트 및 변경 과정 전반에서 계속 살아 움직입니다.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">시점</th>
<th class="px-6 py-3 border border-gray-200">살아 있는 블루프린트 없이</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever 산출물과 함께</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">킥오프</td>
<td class="px-6 py-4 border border-gray-200">슬라이드와 티켓에 담긴 요구사항을 팀마다 다르게 해석</td>
<td class="px-6 py-4 border border-gray-200">이후 모든 산출물이 파생되는 승인된 목표, 역할, 에픽 및 스토리</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">설계 검토</td>
<td class="px-6 py-4 border border-gray-200">한 번 그린 뒤 다음 스프린트면 낡아 버리는 다이어그램</td>
<td class="px-6 py-4 border border-gray-200">함께 생성되고 계속 연결 상태를 유지하는 콘셉트, 흐름, 데이터 및 화면</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">에이전트 세션</td>
<td class="px-6 py-4 border border-gray-200">매 세션 앞부분을 데이터 모델과 규칙을 다시 설명하는 데 허비</td>
<td class="px-6 py-4 border border-gray-200">에이전트가 MCP로 스키마, 규칙 및 화면을 가져와 그 기준으로 구축</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">테스트</td>
<td class="px-6 py-4 border border-gray-200">작성된 코드를 거꾸로 추론해 만든 테스트 케이스</td>
<td class="px-6 py-4 border border-gray-200">승인된 흐름과 규칙 위반 경로에서 도출된 테스트 케이스</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">릴리스</td>
<td class="px-6 py-4 border border-gray-200">감에 의존한 출시/보류 결정</td>
<td class="px-6 py-4 border border-gray-200">준비 점수, 등급 및 순위가 매겨진 발견 항목과 에이전트로 전달되는 수정 작업</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">변경 및 온보딩</td>
<td class="px-6 py-4 border border-gray-200">코드를 직접 읽고 남아 있는 담당자에게 물어봄</td>
<td class="px-6 py-4 border border-gray-200">요약과 흐름을 읽고 블루프린트에서 영향을 확인한 뒤 재스캔으로 정합성 유지</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">설계 산출물 가이드의 두 사례가 이를 구체적으로 보여 줍니다:</p>

<div class="space-y-4">
<p><strong>코드에서 블루프린트 복원.</strong> 설계 문서가 전혀 없던 Spring Boot API인 공개 OpenAPI Petstore를 GitHub(26개 파일)에서 가져왔습니다. Think4Ever는 10개 화면, 10개 비즈니스 흐름, 11개 비즈니스 규칙, 6개 데이터 객체, 4개 역할 및 4개 모듈을 복원했습니다. &ldquo;세션 토큰은 발급 1시간 후 만료됩니다&rdquo; 같은 규칙이 평이한 언어로 정리되어 비즈니스 책임자가 바로 확인하거나 바로잡을 수 있었습니다. 원본 리포지토리는 전혀 수정되지 않았습니다.</p>

<p><strong>증적 기반 릴리스 관문 통과.</strong> Lovable로 구축된 React 메시징 앱 Natter는 겉보기엔 완성된 듯했습니다. 준비 상태 검토는 6분 만에 86개 파일을 읽고 57점(D등급)으로 판정했습니다. 가장 큰 발견 사항은 서버 측 인가 누락이었습니다. 신원이 클라이언트에서 제공되어 어떤 사용자든 다른 사람을 사칭할 수 있었습니다. 이 발견 항목은 프로덕션이 아니라 Fix findings를 통해 에이전트에게 전달되었습니다.</p>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-3.jpg" alt="Natter의 프로덕션 준비 보고서: 86개 파일, 57점, D등급" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Natter의 프로덕션 준비 보고서: 86개 파일, 57점, D등급.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">시작하기</h2>
<ol class="list-decimal pl-5 space-y-3 mt-4">
<li><strong>시작점을 고르세요.</strong> 새 제품은 의도에서 시작하고, 기존 제품은 리포지토리와 브랜치에 <em>기존 코드 분석(Analyze existing code)</em>을 지정하세요.</li>
<li><strong>검토하고 승인하세요.</strong> 요구사항, 흐름 및 규칙을 책임 있는 담당자들과 함께 살펴보세요. 특히 비즈니스 책임자와 규칙을 소리 내어 함께 검토하세요. 암묵적으로 남아 있기 가장 쉬운 결정들이기 때문입니다.</li>
<li><strong>에이전트를 연결하세요.</strong> Claude Code, Cursor 또는 Codex에 Think MCP를 한 번만 추가하고, 코드를 작성하기 전에 콘셉트, 스키마 및 규칙을 가져오도록 요청하세요.</li>
<li><strong>릴리스를 통제하세요.</strong> 프로덕션 하드닝을 실행하고, 실패한 점검 항목을 에이전트로 돌려보내며, 명세가 실제 출시되는 내용과 일치하도록 요구사항 문서를 다시 빌드하세요.</li>
</ol>

<p class="mt-6">각 단계와 페르소나별 스크린샷이 포함된 전체 안내는 <a href="/ko/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">설계 산출물 가이드</a>에서 확인하실 수 있습니다.</p>

<p class="mt-4 font-semibold text-gray-800">코드는 AI 에이전트가 작성합니다. 살아 있는 블루프린트는 그 코드가 일관되고 거버넌스되도록 지켜 줍니다.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">출처</h2>
<p class="text-xs text-gray-400 mb-4">벤더 페이지는 2026년 10월 19일 기준으로 확인되었습니다.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-500">
<li id="source-1">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Connect Claude Code to tools via MCP</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/mcp</a></li>
<li id="source-2">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Model Context Protocol (MCP)</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/mcp</a></li>
<li id="source-3">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">How Claude remembers your project (CLAUDE.md and auto memory)</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/memory</a></li>
<li id="source-4">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Rules</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/rules</a></li>
<li id="source-5">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Pricing (Enterprise plan)</a>&rdquo; &mdash; <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/pricing</a></li>
<li id="source-6">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/deep-search</a></li>
<li id="source-7">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/batch-changes</a></li>
<li id="source-8">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sourcegraph MCP Server</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/api/mcp</a></li>
<li id="source-9">Cognition, &ldquo;<a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki (announcement, May 2025)</a>&rdquo; &mdash; <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://cognition.com/blog/deepwiki</a></li>
<li id="source-10">Devin Docs, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki</a></li>
<li id="source-11">Devin Docs, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki MCP</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki-mcp</a></li>
<li id="source-12">Think4Ever, &ldquo;<a href="/ko/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">Putting the blueprint to work (design artifacts guide)</a>&rdquo; &mdash; <a href="/ko/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">https://think4ever.com/tutorials/design-artifacts-guide/</a></li>
</ol>
</section>

</div>
