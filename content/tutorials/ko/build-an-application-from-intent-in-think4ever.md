---
title: "방법: Think4Ever에서 의도로 애플리케이션 구축하기"
date: '2026-10-10'
description: "비즈니스 성과와 의도에서 출발해 Think4Ever가 이를 살아 있는 블루프린트로 전환하고, 모든 UI 화면을 설계하며 빌드 계획을 승인해 실제 작동하는 웹 애플리케이션을 실행하는 전 과정을 실전 예시로 배워 보세요."
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">개요</h2>
<p>작동하는 앱이라도 비즈니스 요구를 놓칠 수 있습니다. 그렇기 때문에 구축 전에 사용자, 비즈니스 규칙 및 릴리스 범위에 먼저 합의하는 것이 중요합니다. Think4Ever에서는 빈 코딩 프롬프트가 아니라 비즈니스 성과에서 시작합니다. 원하는 결과를 평이한 언어로 설명하면, Think4Ever가 이를 <strong>살아 있는 블루프린트</strong>—화면을 설계하고 빌드를 계획하며 앱을 실행하는 데 활용되는 애플리케이션의 단일 통합 설계—로 전환해 줍니다.</p>

<p class="mt-4">출발점은 비즈니스 의도와 기존 코드 두 가지입니다. 두 경로 모두 동일한 살아 있는 블루프린트로 이어집니다. 이 가이드에서는 의도에서 출발합니다.</p>

<p class="mt-4">블루프린트에는 코딩 전에 팀이 합의해야 할 모든 요소가 담깁니다:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>요구사항 명세, 사용자 역할, 에픽 및 사용자 스토리</li>
<li>비즈니스 흐름 및 비즈니스 규칙</li>
<li>콘셉트 지도 및 데이터 객체</li>
<li>기능 아키텍처, API 엔드포인트 및 연동 지도</li>
<li>사용자 인터페이스(UI) 디자인</li>
</ul>

<p class="mt-4">코드는 블루프린트로부터 구축되므로 앱이 성장해도 설계가 단일 진실 공급원으로 유지됩니다.</p>

<p class="mt-4">이 가이드에서는 처음부터 끝까지 실제 예시 하나, 즉 전문 투자은행가처럼 조언하는 AI 은퇴 설계 앱을 따라갑니다.</p>

<p class="mt-4"><strong>먼저 영상으로 확인하기:</strong> 2분 분량의 <a href="https://www.youtube.com/watch?v=FY68DuwOf4Q" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Design &rarr; Code 영상</a>에서 전체 흐름을 확인하세요. <a href="/ko/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> 홈페이지에서도 보실 수 있습니다.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">여정 한눈에 보기</h2>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-1.jpg" alt="여정 한눈에 보기" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">의도에서 실행 중인 앱까지 &middot; 6단계</p>

<p class="mt-4">의도가 살아 있는 블루프린트가 될 때까지 구체화합니다. 화면, 빌드 계획 및 실행 중인 앱이 모두 이 블루프린트에서 나옵니다.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">1단계: 의도 설명하기</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>Design from intent 선택.</strong> 시작할 때 Think4Ever가 <em>"What do you need to understand or change?"</em>라고 묻습니다. <strong>Design from intent &rarr; Design a system</strong>을 선택하세요. 이미 코드베이스가 있다면 <strong>Analyze existing code</strong>를 선택하세요.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-2.jpg" alt="무엇을 이해하거나 변경해야 하나요?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="2">
<li><strong>비즈니스 목표 명시.</strong> 애플리케이션이 달성해야 할 바를 비즈니스 용어로 설명합니다. 예: <em>"고객이 환불을 요청할 수 있고, 관리자가 예외 건을 검토할 수 있으며, 모든 결정 내역이 고객에게 투명하게 표시됩니다."</em> 다음 작업도 함께 수행할 수 있습니다:
<ul class="list-disc pl-6 mt-2 space-y-1">
<li>명세서나 목업 같은 <strong>파일 첨부</strong></li>
<li><strong>Jira 및 기타 도구에서 가져오기</strong></li>
<li>Teletherapy Session Hub 또는 Class Scheduling System 등 299가지 기성 솔루션 설계 중 하나에서 시작</li>
</ul>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-3.jpg" alt="이 애플리케이션이 무엇을 달성해야 하나요?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="3">
<li><strong>Continue 클릭.</strong> 입력한 의도가 Think4Ever의 AI 어시스턴트 ThinkBrain으로 전달됩니다. 예시 입력: <em>"이 프로젝트는 AI 기반의 개인 은퇴 설계 애플리케이션으로, 전문 투자은행가의 자문을 모방합니다."</em></li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-4.jpg" alt="ThinkBrain과 채팅" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>ThinkBrain의 질문에 답변.</strong> ThinkBrain이 채팅에서 몇 가지 질문을 합니다. 예를 들어 개인용 도구인지 아니면 각 사용자가 고유 계정을 갖는지, 기존 코드나 명세가 있는지, 코딩 전에 얼마나 깊이 탐색할지 등을 묻습니다. 중요한 프로젝트라면 전체 상세 탐색을 선택하세요.</li>
<li><strong>요구사항 분석 완료.</strong> 이어서 ThinkBrain이 앱에 관한 구체적인 질문을 제시합니다. 해당하는 옵션을 체크하거나 <strong>Add new item</strong>으로 직접 추가하고, 또는 <strong>Let AI decide</strong>를 체크한 뒤 <strong>Submit Answers</strong>를 클릭합니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-5.jpg" alt="요구사항 분석 질문" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="6">
<li><strong>요구사항 검토 및 승인.</strong> ThinkBrain이 목표, 사용자 역할, 에픽, 기능 및 사용자 스토리를 생성합니다. 요약을 검토하고 원하지 않는 항목은 체크 해제한 뒤 <strong>Approve &amp; Build</strong>를 클릭해 방향을 확정합니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-6.jpg" alt="요구사항 분석 요약" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">2단계: 애플리케이션 블루프린트 검토하기</h2>
<p>ThinkBrain이 승인된 요구사항을 바탕으로 콘셉트를 구축합니다. 완료되면 무엇이 생성되었는지 보여 주는 <strong>Concept Ready</strong> 요약이 나타납니다. 은퇴 설계 앱에서는 총 75개 항목이 생성되었습니다:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/2">블루프린트 구성 영역</th>
<th class="py-3 px-4 font-semibold text-gray-900 w-1/2">항목 수</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">콘셉트 블록</td>
<td class="py-3 px-4 text-gray-800">23</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">데이터 객체</td>
<td class="py-3 px-4 text-gray-800">20</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">비즈니스 흐름</td>
<td class="py-3 px-4 text-gray-800">11</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">비즈니스 규칙</td>
<td class="py-3 px-4 text-gray-800">9</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">연동 매핑</td>
<td class="py-3 px-4 text-gray-800">8</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">역할 및 권한</td>
<td class="py-3 px-4 text-gray-800">4</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-7.jpg" alt="Concept Ready 요약" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">프로젝트 상단의 탭(<strong>Requirements</strong>, <strong>Functional Architecture</strong>, <strong>Concept</strong>, <strong>Business Flows</strong>, <strong>Roles &amp; Permissions</strong>, <strong>Business Rules</strong>, <strong>UI Designs</strong>)에서 각 영역을 검토하세요. 예를 들어 비즈니스 흐름은 의사결정, 성공·실패 경로 및 각 단계가 다루는 데이터까지 포함해 모든 프로세스를 단계별로 보여 줍니다.</p>
</section>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-8.jpg" alt="비즈니스 흐름 지도" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">이 산출물들이 함께 모여 개발 시작 전에 팀에게 애플리케이션의 비즈니스 의도, 기술 명세, 외관 및 운영 워크플로우에 대한 360도 시야를 제공합니다. 다음 단계로 넘어가기 전에 잘못된 부분이 있으면 채팅으로 ThinkBrain에 요청하거나 직접 편집해 수정하세요. 지금 설계를 바로잡아 두면 나중에 큰 재작업을 줄일 수 있습니다.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">3단계: UI 화면 설계하기</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>Concept Ready</strong> 요약에서 <strong>Start UI screens creation</strong>을 클릭합니다. 진행 상황을 추적하는 <strong>What's next?</strong> 체크리스트(Create the concept &rarr; Create the UI screens &rarr; Develop the app &rarr; Run the app &rarr; Improve &amp; maintain)를 따라가도 됩니다.</li>
<li>ThinkBrain이 각 콘셉트 블록마다 화면을 하나씩 설계하고 생성될 때마다 채팅에 보고합니다. 은퇴 설계 앱은 Login과 Onboarding Wizard부터 Portfolio Allocation, Scenario Modeling 및 Admin Console까지 총 23개의 화면을 얻었습니다.</li>
<li><strong>UI Designs</strong> 탭을 열어 모든 화면을 확인하세요. 전체 화면의 인터랙티브 목업을 보려면 <strong>Preview Designs</strong>를, 특정 화면을 자세히 보려면 <strong>Open</strong>을 클릭합니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-9.jpg" alt="UI Designs 탭" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">필요한 디자인 변경은 ThinkBrain에 요청하세요. 준비가 되면 <strong>What's next?</strong>에서 <strong>Develop the app</strong>을 선택합니다. 살아 있는 블루프린트가 시스템 설계와 각 화면 뒤의 동작을 개발 단계로 그대로 전달합니다.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">4단계: 앱 구축 및 실행하기</h2>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">구축 방법 선택</h3>
<p>설계는 기계가 판독할 수 있는 완전한 명세이므로, Think4Ever 안에서 구축할 수도 있고 이미 사용 중인 코딩 도구로 넘겨줄 수도 있습니다:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3">옵션</th>
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3">작동 방식</th>
<th class="py-3 px-4 font-semibold text-gray-900 w-1/3">사용 비용/플랜</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Think4Ever Agents</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Think4Ever 에이전트가 플랫폼에서 전체 앱(데이터베이스, 서비스 및 UI)을 구축한 뒤 실행하고 테스트합니다</td>
<td class="py-3 px-4 text-gray-800">Think4Ever 크레딧</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Claude Code</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">MCP를 통해 설계를 읽고 내 컴퓨터에서 구축합니다</td>
<td class="py-3 px-4 text-gray-800">본인의 Claude 요금제</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Cursor</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">MCP로 한 번 연결하면 Cursor가 IDE 안에서 설계를 바탕으로 구축합니다</td>
<td class="py-3 px-4 text-gray-800">본인의 Cursor 구독</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Codex</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">MCP를 통해 설계를 가져와 로컬에서 구축합니다</td>
<td class="py-3 px-4 text-gray-800">본인의 OpenAI 구독</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Claude Desktop, VS Code, Windsurf, Gemini CLI, Amazon Q, Kiro 등 다른 MCP 플랫폼도 모두 작동합니다. 외부 도구는 Think4Ever 크레딧을 소모하지 않습니다.</p>

<p class="mt-4"><strong>Claude Code 또는 다른 MCP 도구로 구축하시나요?</strong> 설계는 Think4Ever에 그대로 유지됩니다. 프로젝트당 한 번만 도구를 연결하세요. <strong>MCP &amp; Tools &rarr; Claude Code</strong>를 열어 <strong>Create token</strong>을 클릭하고 <strong>Add the server</strong> 명령을 실행한 뒤 Claude Code를 재시작합니다. 그러면 Claude Code가 내 컴퓨터에서 앱을 빌드하거나, Think4Ever의 앱 서버와 데이터베이스에서 공개 URL로 실행되는 Think4Ever 워크스페이스에 직접 코드를 쓸 수 있습니다. 전체 안내는 <a href="/ko/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">방법: Think에서 설계하고 Claude에서 코딩하기</a>를 참고하세요.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-10.jpg" alt="어떻게 구축하시겠습니까?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">이 단계의 나머지 부분에서는 <strong>Think4Ever Agents</strong>를 사용합니다.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">빌드 계획 세우기</h3>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>From Design &mdash; audit and plan</strong>에서 지금 구축할 단계를 체크합니다. 로드맵 단계는 설계에서 가져옵니다. 은퇴 설계 앱에는 세 단계(MVP; AI Advice, Advisor Portal &amp; Monitoring; Monetization, Documents &amp; Compliance Depth)가 있었습니다.</li>
<li>선택적으로 기술 스택 선택, 필수 기능 또는 건너뛸 항목 등 Think4Ever가 집중해야 할 내용을 지정할 수 있습니다.</li>
<li><strong>Draft plan</strong>을 클릭합니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-11.jpg" alt="From Design 감사 및 계획" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>계획 검토.</strong> 모든 단계마다 구축할 페이지, API 및 데이터, 담당 에이전트(예: Developer 또는 Database) 및 구현할 UI 화면이 나열됩니다. 원하지 않는 단계는 체크를 해제한 다음 <strong>Confirm and run</strong>을 클릭합니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-12.jpg" alt="계획 검토" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">빌드 과정 지켜보기</h3>
<p>에이전트가 단계별로 계획을 실행합니다. 채팅에 <strong>22/22</strong> 같은 진행 카운트가 표시되고, 파일이 작성되는 대로 <strong>Explorer</strong>에 나타납니다. 빌드가 완료되고 앱이 실행되면 <strong>What's next?</strong> 체크리스트에서 <strong>Develop the app</strong>과 <strong>Run the app</strong>이 완료로 표시됩니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-13.jpg" alt="코드 생성 IDE" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">실행 및 개선하기</h3>
<p>실행 중인 애플리케이션을 사용하려면 <strong>Open App</strong>을 클릭하세요. 은퇴 설계 앱은 About You, Assets &amp; Debts, Import &amp; Link, Your Goals의 4단계 온보딩 안내 화면으로 열렸습니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-14.jpg" alt="실행 중인 앱" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">앱이 실행된다는 것은 빌드의 결과이지 모든 요구사항이 충족되었다는 증명은 아닙니다. 프로덕션에 배포하기 전에 생성된 파일을 점검하고 주요 흐름을 직접 시험하며 기능·품질 테스트를 실행하세요.</p>

<p class="mt-4">이 지점부터 <strong>Improve &amp; maintain</strong>을 사용해 이슈를 보고하고 기능을 추가하세요. 먼저 설계를 변경하면 Think4Ever가 코드도 그에 맞춰 일관되게 유지해 줍니다.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">팁 및 자주 묻는 질문</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>목표는 성과 형태로 작성하세요.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>어떤 프레임워크를 쓸지가 아니라 사용자가 무엇을 할 수 있어야 하고 무엇이 항상 참이어야 하는지 적으세요. ThinkBrain이 성과를 역할, 워크플로우, 규칙 및 수용 기준으로 전환합니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>확실하지 않을 때는 'Let AI decide'를 사용하세요.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>요구사항 분석에서 어떤 질문이든 ThinkBrain이 선택하도록 맡기고 나중에 그 선택을 검토할 수 있습니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>구축하기 전에 검토하세요.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>모든 단계가 여러분의 승인을 기다립니다. 요구사항을 승인하고, 콘셉트를 검토하고, 화면을 확인한 뒤 빌드 계획을 확정하세요. 지시하기 전까지는 아무것도 실행되지 않습니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>코딩하기 전에 화면을 설계하세요.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>계획된 UI를 기준으로 화면 단위로 구축하면 코딩 도구가 화면을 임의로 만들어 내도록 맡기는 것보다 훨씬 뛰어난 결과를 얻습니다. 이는 Think4Ever 에이전트가 코드를 쓰든 외부 도구가 쓰든 마찬가지입니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>기존 코드나 명세서가 꼭 필요한가요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>아니요. 단 한 문장으로도 시작할 수 있습니다. 명세서, 목업 또는 Jira 항목이 있다면 첨부해 주세요. ThinkBrain이 이를 근거로 설계를 단단히 다집니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>앱의 일부만 먼저 구축할 수 있나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>네. 빌드를 계획할 때 지금 원하는 로드맵 단계만 체크하고 나머지는 나중에 추가하면 됩니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>내 코딩 도구를 그대로 쓸 수 있나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>네. Claude Code, Cursor, Codex 및 기타 MCP 도구가 Think4Ever 크레딧을 쓰지 않고 여러분의 구독으로 동일한 블루프린트로부터 구축합니다. <a href="/ko/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">방법: Think에서 설계하고 Claude에서 코딩하기</a>를 참고하세요.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever 외부에서 코드를 변경했다면 어떻게 하나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Think4Ever에 코드 새로 스캔을 요청하세요. 블루프린트가 다시 코드와 일치하도록 프로젝트 구조와 콘셉트를 업데이트합니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>이미 코드베이스가 있는 경우에는 어떻게 하나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>시작 시 <strong>Analyze existing code</strong>를 선택하세요. Think4Ever가 프로젝트를 시각적이고 검토 가능한 시스템 지도로 전환해 줍니다.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600">직접 시험해 볼 준비가 되셨나요? <a href="/ko/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline font-medium">think4ever.com</a>에서 무료로 시작하고 <strong>Design from intent</strong>를 선택하세요.</p>
</section>
