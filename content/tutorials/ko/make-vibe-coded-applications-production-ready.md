---
title: '방법: vibe-coded 앱을 프로덕션 준비 완료 상태로 만들기'
date: '2026-10-15'
seoTitle: "vibe-coded 앱을 프로덕션 준비 완료 상태로 만드는 방법 (체크리스트)"
description: 'Lovable, Emergent 또는 AI 코딩 에이전트로 생성된 애플리케이션을 보안, 설정, 안정성, 데이터, 가관측성 및 배포 등 9개 영역 39개 체크리스트로 정밀 감사하고 출시 전에 누락된 핵심 요소를 안전하게 수정하세요.'
category: '개발'
readTime: '약 6분'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<p class="mb-6"><a href="#step-by-step" class="text-blue-600 hover:underline font-medium">이유는 이미 알고 계신가요? 단계별 안내로 바로 건너뛰기 &rarr;</a></p>

<h2 class="text-2xl font-bold text-gray-900 mb-4">vibe-coded 앱이 아직 엔터프라이즈 준비를 갖추지 못한 이유</h2>

<p>Lovable이나 Emergent 같은 AI 앱 빌더는 아이디어를 단 몇 시간 만에 작동하는 앱으로 탈바꿈시킬 수 있습니다. 이러한 속도는 모든 사용자가 규칙을 지키고, 모든 서비스가 정상 응답하며, 트래픽이 낮게 유지되는 <strong>정상 경로(happy path)</strong>만을 구축하는 데서 나옵니다. 반면 엔터프라이즈 애플리케이션은 오용, 종속성 장애 및 트래픽 급증을 견뎌 내야 하며 이를 물려받는 엔지니어가 계속 유지보수할 수 있어야 합니다.</p>

<p class="mt-4">데모를 빠르게 작동시키기 위해 "vibe-coded" 앱은 엔터프라이즈 시스템에는 맞지 않는 지름길을 택하는 경우가 많습니다:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>프론트엔드가 데이터베이스와 직접 통신합니다.</strong> 비즈니스 로직을 강제하거나 권한을 확인하고 입력을 검증할 서버 계층 없이, 브라우저가 데이터베이스 행 수준 규칙에만 의지해 데이터를 직접 읽고 씁니다.</li>
<li><strong>신뢰가 브라우저에 놓여 있습니다.</strong> 신원, 역할 또는 가격 정보를 클라이언트가 전달하므로 사용자가 이를 임의로 바꿀 수 있습니다.</li>
<li><strong>비밀 키와 설정이 하드코딩되어 있습니다.</strong> API 키가 코드 안에 그대로 들어 있고 환경별 설정 분리도 되어 있지 않습니다.</li>
<li><strong>오류가 처리되지 않습니다.</strong> 재시도, 폴백 또는 친절한 오류 안내가 없고 스택 트레이스가 사용자에게 그대로 노출됩니다.</li>
<li><strong>무슨 일이 일어나는지 아무도 볼 수 없습니다.</strong> 구조화된 로그, 오류 추적 또는 메트릭이 없습니다.</li>
<li><strong>단일 사용자 기준으로 구축되어 있습니다.</strong> 인메모리 상태는 여러 서버에서 실행될 때 깨지며 목록에는 페이지네이션이 적용되지 않았습니다.</li>
<li><strong>프로덕션으로 가는 경로가 없습니다.</strong> 버전 관리되는 데이터베이스 마이그레이션, CI 파이프라인, 백업, 테스트 또는 런북이 전혀 없습니다.</li>
</ul>

<p class="mt-4">앱 빌더 자체의 게시 전 스캔도 도움이 되긴 하지만 한 플랫폼의 보안 설정만 점검합니다. 설정, 안정성, 데이터, 가관측성, 성능, 배포, 테스트 및 개인정보 같은 더 넓은 엔터프라이즈 요구사항까지는 다루지 못합니다.</p>

<p class="mt-4"><strong>Think4Ever 프로덕션 하드닝(Production Hardening)</strong>이 그 격차를 메웁니다. Lovable, Emergent, 코딩 에이전트 또는 기존 개발 팀 어디에서 온 코드베이스든 프로덕션 준비 체크리스트에 비추어 감사합니다. 점수와 모든 발견 사항의 인용된 근거를 확인하고, 실제 코드가 변경되기 전에 수정 계획을 직접 승인할 수 있습니다.</p>

<p class="mt-4">더 읽어보기: <a href="/ko/blog/from-prototype-to-production-think4ever-hardening/" class="text-blue-600 hover:underline">프로토타입에서 프로덕션까지</a> 및 <a href="/docs/production_hardening/" class="text-blue-600 hover:underline">프로덕션 하드닝 문서</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">프로덕션 하드닝이 점검하는 항목</h2>

<p>검토는 아홉 가지 기둥(pillar)을 포괄합니다. 각 기둥마다 전담 검토 에이전트와 점검 세트가 있습니다.</p>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200">기둥</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">점검 수</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">vibe-coded 앱의 대표적인 격차</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">보안</td>
<td class="p-3 border border-gray-200">11</td>
<td class="p-3 border border-gray-200">느슨한 행 수준 보안(RLS), 서버 측 인가 부재, 취약한 세션, 노출된 비밀 키, 속도 제한 또는 보안 헤더 부재</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">데이터 및 데이터베이스</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">버전 관리되는 마이그레이션 부재, 무제한 연결, 제약 조건 및 인덱스 누락, 백업 부재</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">가관측성</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">구조화된 로깅, 상관관계 ID, 오류 추적 또는 메트릭 부재</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">안정성 및 오류 처리</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">처리되지 않은 예외, 유출된 스택 트레이스, 종속성 장애 시 폴백 부재</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">성능 및 확장성</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">다중 인스턴스에서 깨지는 인메모리 상태, 페이지네이션 없는 목록, N+1 쿼리, 요청 내 느린 작업</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">빌드, 배포 및 운영</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">고정되지 않은 런타임, CI 파이프라인 부재, 비밀 값이 포함된 root 실행 컨테이너, 런북 부재</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">설정 및 환경</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">하드코딩된 매개변수, 검증되지 않은 환경 변수, 설정 편차</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">테스트 및 품질</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">자동화된 테스트 커버리지가 거의 없거나 전혀 없음</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">개인정보 및 규정 준수</td>
<td class="p-3 border border-gray-200">2</td>
<td class="p-3 border border-gray-200">최소화·암호화되지 않은 개인정보, 삭제 경로 부재, 민감 작업 감사 추적 부재</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">각 기둥에는 ID, 요구 조건 및 기본 심각도가 정의된 전용 체크리스트가 있습니다. 보안 기둥이 가장 큽니다:</p>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-1.jpg" alt="보안 기둥 체크리스트 (SEC-01 ~ SEC-11)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">아홉 기둥 전체의 체크리스트는 <strong>Full checklist</strong> 탭에서 확인할 수 있습니다.</p>

<p class="mt-4">각 점검은 판단 사유와 근거가 된 파일 및 줄 범위와 함께 네 가지 결과 중 하나를 받습니다:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Passed:</strong> 점검 기준을 충족했습니다.</li>
<li><strong>Warning:</strong> 심각도가 표시된 부분적 격차입니다.</li>
<li><strong>Failed:</strong> 심각도가 표시된 명확한 격차입니다.</li>
<li><strong>Not applicable:</strong> 기술 스택에 해당하지 않는 항목입니다(예: 클라이언트에 노출된 데이터베이스가 없을 때의 행 수준 보안).</li>
</ul>

<p class="mt-6"><strong>프로덕션 준비 점수(Production Readiness Score)</strong>는 해당 점검 항목 중 통과한 비율(경고는 절반으로 계산)이며 A부터 E까지 등급이 매겨집니다:</p>

<div class="my-6 p-4 bg-gray-50 rounded-xl border border-gray-200 font-mono text-sm text-gray-800 overflow-x-auto whitespace-pre-wrap">
\text{score} = 100 \times \frac{\text{passed} + 0.5 \times
\text{warnings}}{\text{passed} + \text{warnings} + \text{failed}}
</div>

<p class="mt-4">심각도는 점수를 바꾸지 않으며, 무엇부터 수정해야 하는지 우선순위를 정합니다.</p>

<figure class="my-8 max-w-md mx-auto">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-2.jpg" alt="프로덕션 준비 등급 척도 (A ~ E)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-6"><strong>블로그의 실제 사례:</strong> Lovable로 구축된 React 메시징 앱 <strong>Natter</strong>(86개 파일)는 6분 이내에 검토되었고 <strong>57점, D등급</strong>을 받았습니다. 가장 시급한 발견 사항은 사용자 신원이 전적으로 브라우저에서 공급되어 아무 사용자나 다른 사람을 사칭할 수 있다는 점이었습니다. 데이터베이스가 없는 앱이었기에 행 수준 보안에만 초점을 맞춘 스캔에서는 아무것도 찾지 못했을 것입니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-3.jpg" alt="Natter의 프로덕션 하드닝 검토" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8" id="step-by-step"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-6">단계별 안내</h2>

<h3 class="text-xl font-bold text-gray-900 mb-4">1단계: 하드닝 프로젝트 시작하기</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever 온보딩 화면(<em>"What do you need to understand or change?"</em>)에서 <strong>Production hardening &rarr; Harden a project</strong>를 선택합니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-4.jpg" alt="온보딩 화면에서 Production hardening 선택" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>
<strong>세 가지 방법 중 하나로 코드베이스를 가져옵니다:</strong>
<ul class="list-disc pl-5 space-y-2 mt-2">
<li><strong>Upload a ZIP:</strong> 소스 제어 계정을 연결하지 않고 로컬 프로젝트를 바로 업로드합니다</li>
<li><strong>Public GitHub URL:</strong> 공개 리포지토리 링크를 붙여넣고 브랜치를 선택합니다</li>
<li><strong>Connect a repository:</strong> 인증 정보를 입력해 GitHub, GitLab, Bitbucket, Git 또는 SVN 리포지토리를 연결합니다</li>
</ul>
<p class="mt-2">Lovable이나 Emergent 앱이라면 동기화된 GitHub 리포지토리를 연결하거나 코드를 ZIP으로 내보내 업로드하세요.</p>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-5.jpg" alt="하드닝할 코드베이스 가져오기" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">2단계: Think4Ever가 시스템을 매핑하도록 두기</h3>

<p>Think4Ever가 기술 스택을 탐지하고 프로젝트의 콘셉트—비즈니스 흐름(각 단계별 역할, 화면 및 데이터 포함), 역할 및 권한, 데이터 객체—를 구축합니다. 점검 항목은 이 지도를 기준으로 평가되므로, 검토가 코드의 겉모습뿐 아니라 앱이 의도하는 바까지 이해한 상태에서 진행됩니다. 지도가 완성될 때까지 검토는 잠시 대기합니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-6.jpg" alt="코드베이스로부터 콘셉트 구축 중" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">3단계: 검토 실행하기</h3>

<p>기둥당 하나씩 배치된 검토 에이전트가 각 점검 항목을 수행합니다. 각 에이전트는 콘셉트 요약, 파일 트리, 그리고 종속성 매니페스트, Dockerfile, CI 설정, README, 진입점 등 주요 파일을 읽으며 필요 시 추가 소스 파일을 요청합니다. 진행 상황이 실시간으로 업데이트되며 실행 중에는 창을 닫아 두어도 됩니다.</p>

<p class="mt-4">이 검토는 <strong>소스 코드에 대한 정적 판독</strong>입니다. 앱을 빌드하거나 실행하거나 테스트하지 않습니다. <code>.env</code> 파일의 값은 검토 에이전트에게 가려지며 변수 이름만 표시됩니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-7.jpg" alt="프로덕션 기준 코드베이스 검토 중" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">4단계: 보고서 읽기</h3>

<p>보고서 상단에는 점수와 등급, 각 상태별 점검 항목 수, 가장 시급한 이슈에 대한 평이한 요약, 탐지된 스택, 스캔된 파일 수 및 사용된 모델이 표시됩니다. <strong>Report Filters</strong>를 사용해 failed, warning, passed 또는 not-applicable 항목만 골라 보세요. 모든 결과는 근거가 된 파일과 줄 번호를 인용합니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-8.jpg" alt="프로덕션 준비 점수 및 발견 사항 요약" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">팀이나 감사인에게 전달할 보고서를 내보내려면 <strong>PDF</strong>를 사용하세요. 이전 실행 기록은 검토 이력에 그대로 남습니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-9.jpg" alt="전체 검토 보고서 및 Run again" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">5단계: 발견 항목 수정하기</h3>

<p>실패한 모든 점검 항목과 치명적·높은 심각도의 경고를 한 번에 최대 12개까지 수정하려면 <strong>Fix findings</strong>를, 단일 항목만 수정하려면 <strong>Fix this check</strong>를 클릭하세요. 그런 다음 누가 작업을 수행할지 고릅니다:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-10.jpg" alt="Fix findings 클릭" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-11.jpg" alt="발견 항목 수정 방법 선택" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200"></th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Think4Ever 개발자 에이전트</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">사용자 본인의 코딩 에이전트</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">방식</td>
<td class="p-3 border border-gray-200">Think4Ever 내부의 DEV 모드에서 실행됩니다</td>
<td class="p-3 border border-gray-200">수정 요청을 Claude Code, Cursor 또는 Codex로 복사해 전달합니다</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">통제</td>
<td class="p-3 border border-gray-200">생성, 수정 또는 삭제할 모든 파일과 각 변경이 해결하는 점검 항목을 나열한 계획을 먼저 보여 줍니다. <strong>Confirm &amp; Apply</strong>를 클릭하기 전까지는 아무것도 변경되지 않습니다</td>
<td class="p-3 border border-gray-200">사용자의 도구가 자체 승인 규칙에 따라 로컬 사본을 수정합니다</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">비용</td>
<td class="p-3 border border-gray-200">Think4Ever 크레딧을 사용합니다</td>
<td class="p-3 border border-gray-200">본인의 구독을 사용하므로 Think4Ever 크레딧이 들지 않습니다</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">결과 저장</td>
<td class="p-3 border border-gray-200">워크스페이스 파일에 기록됩니다. <strong>Version Control</strong>에서 커밋하고 푸시하세요</td>
<td class="p-3 border border-gray-200">검토를 다시 실행하기 전에 수정된 코드를 Think4Ever로 다시 가져오세요</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-12.jpg" alt="계획된 변경 검토 후 Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">외부 도구용 수정 요청에는 발견 항목, 근거, 권고 사항과 함께 전체 결과 및 평가 규칙을 가져오는 Think MCP 호출이 포함되어 있습니다.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">6단계: 매 릴리스 전에 다시 실행하기</h3>

<p>수정 작업을 마칠 때마다, 그리고 매 릴리스 전에 <strong>Run again</strong>을 클릭하세요. 새 실행은 수정 사항을 검증하고 다시 스며든 비밀 키나 제거된 인가 검사 같은 회귀 오류를 잡아냅니다. REST API(<code>POST /v1/projects/{id}/hardening/run</code>)나 MCP를 통해—예를 들어 CI 파이프라인에서—실행을 시작할 수도 있습니다.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">권장 프로덕션 전환 경로</h2>

<ol class="list-decimal pl-6 space-y-2 mt-4">
<li>빌더 자체의 보안 스캔(예: Lovable의 게시 전 점검)을 실행합니다.</li>
<li>Think4Ever로 9대 기둥 전반에 걸쳐 앱을 하드닝합니다.</li>
<li>매 릴리스 전에 Think4Ever 검토를 다시 실행합니다.</li>
<li>주요 릴리스 전에는 모의 침투 테스트를 실행합니다.</li>
</ol>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">자주 묻는 질문</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>이 기능이 빌더의 내장 스캔을 대체하나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>아니요. 계속 함께 사용하세요. 프로덕션 하드닝은 보안만이 아니라 9대 기둥 전체를 포괄하며 모든 출처의 코드에서 작동합니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>이 보고서는 SOC 2 인증서인가요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>아니요. 무엇을 점검하고 무엇이 발견되었는지에 관한 증적이므로 SOC 2 및 GDPR 심사에는 큰 도움이 되지만, 독립 감사인의 인증 의견은 아닙니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>모의 침투 테스트를 대체하나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>아니요. 앱을 실행하지 않고 소스 코드를 읽는 분석입니다. 주요 릴리스 전에는 반드시 모의 침투 테스트를 진행하세요.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>내 코드는 어떻게 처리되나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>검토는 Think4Ever 워크스페이스로 가져온 사본만 읽습니다. 내 컴퓨터나 원본 리포지토리에 직접 접속하지 않습니다. 검토 에이전트는 요약, 파일 트리 및 제한된 파일 집합만 보며 <code>.env</code> 값은 가려집니다. 400 KB를 초과하는 파일은 읽지 않습니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>모든 수정을 Think4Ever 안에서 해야 하나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>아니요. 발견 항목을 Claude Code, Cursor 또는 Codex로 보내 Think4Ever 크레딧을 쓰지 않고 본인 환경에서 수정할 수 있습니다. 도구 연결 방법은 <a href="/ko/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">방법: Think에서 설계하고 Claude에서 코딩하기</a>를 참고하세요.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>문제를 수정하면 점수가 올라가나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>검토를 다시 실행하세요. 매 실행이 고유한 점수와 판정 결과와 함께 저장되므로 개선 추이를 추적하고 회귀 오류를 바로 파악할 수 있습니다.</p>
</div>
</details>
</div>
</section>

</div>