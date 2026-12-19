---
title: '방법: Think에서 설계하고 Codex에서 코딩하기'
date: '2026-10-15'
description: 'MCP를 통해 OpenAI Codex를 Think4Ever에 한 번 연결하고, 승인된 살아 있는 블루프린트와 프로젝트별 빌드 브리프를 전달해 로컬에서 애플리케이션을 구축·검증·관리하는 전체 절차를 단계별로 안내합니다.'
category: '개발'
readTime: '약 5분'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">개요</h2>
<p>비즈니스 의도에서 승인된 블루프린트와 UI 화면까지 Think4Ever에서 먼저 애플리케이션을 설계합니다. 그런 다음 OpenAI Codex가 MCP를 통해 Think4Ever에서 설계를 읽어 내 컴퓨터에서 앱을 구축합니다. Think4Ever가 설계의 단일 진실 공급원으로 유지되는 동안 Codex는 여러분 본인의 OpenAI 구독으로 코드를 작성하고 테스트합니다.</p>

<p class="mt-4">이 가이드는 고객, 서비스 제공자 및 관리자용 대시보드가 각각 분리되어 있고 고객과 서비스 제공자를 연결해 주는 예약 시스템인 실제 예시 <strong>AppointFlow</strong>를 따라가며 다음 내용을 다룹니다:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>의도에서 출발해 앱을 설계하고 블루프린트 승인하기</li>
<li>테마를 선택하고 UI 화면 생성하기</li>
<li>Codex를 Think4Ever에 연결하기</li>
<li>Codex에 빌드 브리프를 전달하고 구축 결과를 검증하기</li>
</ul>

<p class="mt-4">동일한 접근 방식이 Claude Code에서도 작동합니다. <a href="/ko/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">방법: Think에서 설계하고 Claude에서 코딩하기</a>를 참고하세요.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">시작하기 전에</h2>
<p>다음이 필요합니다:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Think4Ever 계정</li>
<li>설치되어 OpenAI 계정으로 로그인된 Codex</li>
<li>Codex가 Think4Ever에 연결하는 npx 브리지를 실행할 수 있도록 설치된 Node.js</li>
<li>애플리케이션을 위한 내 컴퓨터의 빈 폴더</li>
</ul>

<p class="mt-4">액세스 토큰이 스크린샷과 소스 관리에 절대 포함되지 않도록 주의하세요.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">1단계: Think4Ever에서 앱 설계하기</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Design from intent 선택.</strong> 프로젝트를 만들고 <strong>Design from intent &rarr; Design a system</strong>을 선택합니다. 이 경로는 코드를 단 한 줄도 작성하기 전에 비즈니스 성과를 검토 가능한 시스템 설계로 전환합니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-1.jpg" alt="Think4Ever에서 Design from intent 선택" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>비즈니스 목표 설명.</strong> 애플리케이션이 무엇을 달성해야 하는지 적습니다. 사용자, 주요 워크플로우, 비즈니스 제약 조건, 선호 기술 스택, 연동 대상 및 성공 기준을 설명하세요. 중요하다면 명세서나 목업을 첨부합니다. 그런 다음 <strong>Continue</strong>를 클릭합니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-2.jpg" alt="비즈니스 목표 설명" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>첫 번째 결정 사항 확정.</strong> Think4Ever가 기술 스택 불일치, ORM, 결제 모델 및 알림 채널처럼 설명 속 충돌과 미결 선택지를 짚어 줍니다. 설계가 숨겨진 가정 위에 세워지지 않도록 각각 의도한 옵션을 선택한 뒤 <strong>Submit</strong>을 클릭합니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-3.jpg" alt="첫 번째 결정 사항 확정" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>요구사항 분석 라운드 진행.</strong> 라운드가 진행될수록 예약 슬롯 생성 방식, 보증금 처리 방식, 비회원 예약 허용 여부 등 더 구체적인 질문이 이어집니다. 맞는 옵션을 고르거나 <strong>Add new item</strong>으로 직접 답변을 추가하고, 선택이 정말 중요하지 않을 때만 <strong>Let AI decide</strong>를 체크하세요. 각 라운드 후 <strong>Submit Answers</strong>를 클릭합니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-4.jpg" alt="요구사항 분석 1라운드" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-5.jpg" alt="요구사항 분석 2라운드" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li><strong>블루프린트 승인.</strong> 취합된 목표, 역할, 규칙, 워크플로우 및 기술 결정을 검토합니다. 미완성이거나 모순되는 부분을 바로잡은 뒤 <strong>Approve &amp; Build</strong>를 클릭하세요. 이것이 제품 정의에서 생성된 설계로 넘어가는 전환점입니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-6.jpg" alt="블루프린트 승인" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>테마 선택.</strong> 제품에 어울리는 시각적 테마를 고릅니다. <strong>Full Demo</strong>를 클릭해 테마를 미리 탐색한 뒤 <strong>Select Theme</strong>을 선택하세요.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-7.jpg" alt="테마 선택" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="7">
<li><strong>UI 생성.</strong> UI 빌드를 시작하고 완료될 때까지 기다립니다. 화면이 완성되는 대로 하나씩 나타납니다. AppointFlow는 고객, 제공자 및 관리자 흐름을 포괄하는 21개 화면을 얻었습니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-8.jpg" alt="UI 화면 생성" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="8">
<li><strong>화면 검토.</strong> <strong>UI Designs</strong>를 열어 갤러리와 인터랙티브 <strong>Preview Designs</strong> 목업으로 모든 주요 흐름을 점검하세요. 코딩을 시작하기 전에 Think4Ever에서 누락된 화면이나 제품 결정을 먼저 수정합니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-9.jpg" alt="UI 화면 검토" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">2단계: Codex를 Think4Ever에 연결하기</h2>

<p>한 번만 연결하면 됩니다. 그 이후로는 내 컴퓨터의 모든 Codex 세션이 Think4Ever 설계를 읽을 수 있습니다.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever 프로젝트에서 <strong>MCP &amp; Tools &rarr; Codex</strong>를 엽니다.</li>
<li><strong>Create token</strong>을 클릭하고 즉시 복사하세요. 토큰은 단 한 번만 표시됩니다. 나중에 <strong>API &rarr; Access Tokens</strong>에서 관리하거나 폐기할 수 있습니다.</li>
<li>생성된 구성 블록을 Codex 설정 파일 <code>~/.codex/config.toml</code>에 복사해 넣습니다. Codex는 mcp-remote 브리지를 통해 Think4Ever의 HTTP 서버에 연결합니다. 본인의 서버 주소와 토큰을 넣으면 다음과 같은 형태가 됩니다:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>[mcp_servers.think4ever]
command = "npx"
args = [
  "-y", "mcp-remote",
  "https://YOUR_THINK_CELL/mcp",
  "--header", "Authorization: Bearer tf_YOUR_TOKEN"
]</code></pre>
</div>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li>파일을 저장하고 Codex를 재시작합니다. 새 세션에서 Think4Ever 도구가 로드됩니다.</li>
<li>연결을 확인하세요. Codex에 Think4Ever 도구 목록을 나열하거나 활성 프로젝트 이름을 말해 달라고 요청합니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-10.jpg" alt="Think4Ever의 MCP and Tools — Codex 패널" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">토큰은 절대로 리포지토리에 커밋하지 마세요.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">3단계: Codex에 빌드 브리프 전달하기</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Build with Codex 선택.</strong> UI Designs에서 <strong>Build UI</strong>를 클릭합니다. <strong>How do you want to build it?</strong>에서 <strong>Codex</strong>를 선택하세요. Codex는 본인의 OpenAI 구독으로 내 컴퓨터에서 빌드하므로 Think4Ever 크레딧이 사용되지 않습니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-11.jpg" alt="UI Designs에서 Build with Codex 선택" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>브리프 복사.</strong> Codex 패널에는 일회성 연결 요약(<strong>Open the connection guide</strong> 링크 포함)과 프로젝트별 빌드 브리프가 표시됩니다. <strong>Copy the brief</strong>를 클릭하세요. 브리프에는 프로젝트와 콘셉트 이름이 포함되어 있으며, 코드를 작성하기 전에 활성 콘셉트, 기술 요구사항, 모든 콘셉트 블록 및 모든 UI 디자인을 불러오도록 Codex에 지시합니다. 프로젝트를 전환하거나 콘셉트를 다시 빌드할 때마다 브리프를 새로 복사하세요.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-12.jpg" alt="Codex 패널에서 빌드 브리프 복사" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>빈 프로젝트 폴더 열기.</strong> Codex에서 빈 폴더를 만들거나 선택해 프로젝트 루트로 엽니다. Codex가 그곳에 애플리케이션과 프로젝트 지침을 작성합니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-13.jpg" alt="Codex에서 빈 프로젝트 폴더 열기" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>브리프를 붙여넣고 전송.</strong> 새 작업을 시작하고 브리프 전체를 붙여넣은 뒤 전송하세요. Codex가 파일을 생성하기 전에 Think4Ever에서 설계를 먼저 불러오도록 합니다. 이 브리프에는 명세가 불분명할 때 추측하지 말고 질문하며, 빌드를 완료라고 선언하기 전에 Think4Ever의 하드닝 체크리스트에 비추어 코드를 점검하라는 지시도 담겨 있습니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-14.jpg" alt="Codex에 브리프 붙여넣고 전송" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">4단계: 앱 빌드 및 검증하기</h2>

<p>Codex가 애플리케이션 스캐폴딩을 만들고 종속성을 설치한 뒤 자체 점검을 실행하고 결과를 Think4Ever 설계와 비교합니다. 각 명령은 프로젝트와 환경에 적합한 경우에만 승인하세요.</p>

<p class="mt-4">완료되면 다음 항목을 확인하세요:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>기술 스택이 Think4Ever 기술 요구사항과 일치하는지</li>
<li>Think4Ever의 모든 중요 화면마다 라우트 또는 앱 상태가 존재하는지</li>
<li>역할, 권한, 유효성 검사, 오류 상태 및 비즈니스 규칙이 코드에서 강제되는지</li>
<li>레이아웃, 폼, 내비게이션 및 반응형 동작이 UI 디자인과 일치하는지</li>
<li>테스트와 프로덕션 빌드가 통과하고 클린 체크아웃 상태에서 앱이 정상 시작되는지</li>
</ul>

<h3 class="text-lg font-bold text-gray-900 mt-6 mb-3">유용한 후속 프롬프트</h3>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><em>"Compare the current app with every Think UI design and list the remaining differences before changing code."</em></li>
<li><em>"Run the tests and production build, fix failures, then summarize the commands and results."</em></li>
<li><em>"Reload the Think role definitions and check every route for missing permission enforcement."</em></li>
</ul>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">문제 해결</h2>

<p class="mt-4"><strong>Codex에 Think4Ever 도구가 보이지 않을 때.</strong> <code>config.toml</code>을 수정한 후에는 Codex를 재시작하세요. 브리지가 시작되지 않으면 Node.js와 npx가 설치되어 있는지 확인하세요.</p>

<p class="mt-4"><strong>인증 오류가 발생할 때.</strong> Think4Ever에서 새 토큰을 생성하고 <code>config.toml</code>의 기존 토큰을 교체한 뒤 Codex를 재시작하세요. 노출된 토큰은 반드시 폐기하세요.</p>

<p class="mt-4"><strong>Codex가 잘못된 설계를 열 때.</strong> 새로운 빌드 브리프를 다시 복사하고 그 안의 프로젝트 ID와 콘셉트 ID가 맞는지 확인하세요.</p>

<p class="mt-4"><strong>앱이 설계에서 벗어났을 때.</strong> Codex가 코드를 더 수정하기 전에 관련 Think4Ever 화면과 비즈니스 규칙을 다시 불러오라고 요청하세요.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">참고 자료</h2>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><a href="/ko/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">방법: Think에서 설계하고 Claude에서 코딩하기</a> — Claude Code를 사용한 동일한 워크플로우</li>
<li><a href="https://learn.chatgpt.com/docs/extend/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">OpenAI Codex MCP 문서</a></li>
</ul>
</section>

</div>
