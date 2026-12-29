---
title: 'Emergent 앱을 Think4Ever로 옮기고 Production Hardening 보고서 받기'
seoTitle: 'Emergent에서 Think4Ever로: Production Hardening'
date: '2026-12-17'
description: 'Emergent 앱 코드를 내보내 Think4Ever로 가져오면 점수, 근거가 있는 발견 사항, 수정안이 담긴 Production Hardening 보고서를 받을 수 있습니다.'
author: 'Sunil'
category: '마이그레이션'
readTime: '약 6분'
hideThumbnail: true
---

<section>
<p class="mt-4">코드를 한 번 내보내고 한 번 가져오면 아홉 개의 검토 에이전트가 점검합니다. 준비 점수, 항목별 판정, 각 발견 사항의 근거 파일을 확인할 수 있습니다.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-summary.png" width="1511" height="636" alt="샘플 보고서의 프로덕션 준비 요약: 점수 33, 등급 E, 실패 14건, 경고 20건, 통과 2건, 해당 없음 3건" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">시작하기 전에</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>유료 플랜의 Emergent 프로젝트. 무료 플랜에서는 Emergent가 파일을 보여 주기만 하고 넘겨주지 않습니다.</li>
<li>GitHub 계정</li>
<li>Think4Ever 계정. <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com에서 가입하세요</a>. 무료 플랜인 Think Free는 플랫폼 이용료가 없고 500 크레딧과 프로젝트 1개가 포함되며, 본인의 AI 키로 사용합니다.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">옮겨지는 항목</h2>

<p class="mt-4">코드만 옮겨집니다(React 웹 부분과 Python 서버). 보고서를 받기 위해 MongoDB 데이터베이스를 설정할 필요는 없습니다.</p>
<p class="mt-4">레코드, 업로드한 파일, Emergent의 AI 키와 로그인 페이지는 Emergent에 남습니다.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">1단계: Emergent에서 코드 가져오기</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Emergent에서 프로젝트를 여세요.</li>
<li>메시지 입력창 왼쪽 아래의 <strong>+</strong>를 누르고 <strong>Save to GitHub</strong>를 선택하세요.</li>
<li>Emergent가 GitHub 계정을 사용하도록 허용하고 저장소를 선택하거나 만든 뒤 <strong>Save</strong>를 누르세요. 브랜치를 묻는 경우 기록해 두세요.</li>
<li>GitHub에서 저장소를 여세요. <strong>공개</strong> 저장소이면 주소를 복사하고, <strong>비공개</strong>이면 <strong>Code → Download ZIP</strong>을 선택하세요.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-save-to-github.png" width="1234" height="421" alt="Save to GitHub가 표시된 Emergent 메시지 입력창의 더하기 메뉴" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Save to GitHub는 메시지 입력창의 + 메뉴에 있습니다.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">2단계: 코드를 Think4Ever로 가져오기</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Think4Ever에서 새 프로젝트를 만드세요. 첫 화면에서 <strong>Production hardening</strong>을 찾아 <strong>Harden a project</strong>를 선택하세요.</li>
<li>코드를 가져올 위치를 선택하세요.
<ul class="list-disc pl-6 mt-2 space-y-2">
<li>공개 저장소는 <strong>Public GitHub URL</strong>. 주소를 붙여 넣고 저장한 브랜치를 선택하세요.</li>
<li>비공개 저장소는 <strong>Upload a ZIP</strong>. 1단계의 ZIP 파일을 선택하세요.</li>
</ul>
</li>
<li><strong>Import</strong>를 누르세요.</li>
</ol>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/think4ever-onboarding.png" width="1256" height="424" alt="Production hardening 카드가 표시된 Think4Ever 첫 화면" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Analyze existing code가 아니라 Production hardening을 선택하세요.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/hardening-import-options.png" width="1512" height="684" alt="Upload a ZIP과 Public GitHub URL이 표시된 강화 대상 코드 선택 화면" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">ZIP 파일 또는 공개 GitHub 주소를 선택하세요.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/upload-zip.png" width="852" height="330" alt="파일을 선택하고 Import 버튼이 표시된 ZIP 업로드 화면" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">ZIP의 경우 파일을 선택한 뒤 Import를 누르세요.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">3단계: 검토 실행 기다리기</h2>

<p class="mt-4">가져오기가 끝나면 검토가 자동으로 시작됩니다. Think4Ever는 먼저 기술 스택(React, Python, MongoDB), 업무 흐름, 역할, 권한, 데이터 객체 등 앱의 구조를 파악합니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/building-concept.png" width="724" height="160" alt="메시지: 코드베이스로 콘셉트를 구성하는 중이며 곧바로 Production Hardening 검토가 시작됩니다" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">이어서 아홉 개의 검토 에이전트가 영역별로 체크리스트를 점검합니다. 보안, 구성 및 환경, 안정성 및 오류 처리, 데이터 및 데이터베이스, 관측 가능성, 성능 및 확장성, 빌드·배포·운영, 테스트 및 품질, 개인정보 보호 및 규정 준수입니다.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/review-in-progress.png" width="1512" height="696" alt="진행률 44%의 검토 화면. 완료된 영역에 체크 표시가 되고 결과가 목록에 나타납니다" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">영역이 끝날 때마다 점검 항목이 나타납니다. 창을 닫아도 검토는 계속됩니다.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>.env 값은 검토에서 제외됩니다.</strong> 검토 에이전트는 변수 이름만 봅니다. 저장소 전체가 모델로 전송되는 일은 없습니다.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">4단계: 보고서 읽기</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>상단 요약부터 확인하세요. 점수와 등급, 상태별 항목 수, 가장 시급한 문제가 표시됩니다.</li>
<li>체크리스트 위의 필터를 사용하세요. 먼저 <strong>Failed</strong>, 그다음 <strong>Warnings</strong>를 여세요.</li>
<li>항목을 열면 발견 사항, 관련 파일과 줄, 권장 수정 방법을 볼 수 있습니다.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-checklist.png" width="890" height="758" alt="실패, 경고, 통과, 해당 없음 필터가 있는 보고서 체크리스트(보안 항목)" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">다른 앱의 샘플 보고서 체크리스트. 상단에 필터가 있습니다.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">각 상태의 의미</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Passed(통과)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">코드에서 요건 충족이 확인됩니다.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Warning(경고)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">일부만 충족하며 심각도가 표시됩니다.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Failed(실패)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">충족하지 않으며 심각도가 표시됩니다.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Not applicable(해당 없음)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">앱에 해당하지 않습니다. 점수에서 제외됩니다.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">각 등급의 의미</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900">등급</th><th class="py-3 px-4 font-semibold text-gray-900">점수</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top">A</td>
<td class="py-3 px-4 text-gray-800 align-top">90점 이상</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">B</td>
<td class="py-3 px-4 text-gray-800 align-top">75~89</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">C</td>
<td class="py-3 px-4 text-gray-800 align-top">60~74</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">D</td>
<td class="py-3 px-4 text-gray-800 align-top">40~59</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">E</td>
<td class="py-3 px-4 text-gray-800 align-top">40점 미만</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">점수 계산 방식</h3>

<p class="mt-4">통과는 1, 경고는 0.5, 실패는 0으로 계산합니다. 점수는 그 합계를 채점 대상 전체 항목에 대한 백분율로 나타낸 값입니다.</p>

<p class="mt-4">샘플 보고서는 통과 2건, 경고 20건, 실패 14건입니다. (2 + 10) ÷ 36 = <strong>33</strong>. 심각도는 점수에 영향을 주지 않습니다. 무엇을 먼저 고칠지 정할 때 사용하세요.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Emergent 앱에서 자세히 살펴볼 항목</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>데이터베이스 접근:</strong> 코드가 MongoDB 연결 문자열이나 비밀번호를 다루는 방식에 관한 발견 사항은 긴급하게 처리하세요.</li>
<li><strong>로그인:</strong> 앱이 Emergent의 로그인 페이지를 사용한다면 자체 로그인 페이지를 계획하세요. 보안 발견 사항에서 페이지와 데이터가 보호되는지 확인할 수 있습니다.</li>
<li><strong>업로드와 예약 작업:</strong> 여기의 안정성 및 데이터 발견 사항은 보통 파일 저장소를 추가하거나 작업을 다른 곳으로 옮겨야 함을 뜻합니다.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">5단계: 발견 사항 수정하기</h2>

<p class="mt-4">열린 항목의 <strong>Fix this check</strong>로 하나씩 수정하세요. 또는 보고서 아래의 <strong>Fix findings</strong>를 눌러 모든 실패 항목과 심각·높음 경고를 한 번에 최대 12개까지 보낼 수 있습니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-this-check.png" width="754" height="630" alt="발견 사항, 근거, 권장 사항과 Fix this check 버튼이 표시된 열린 항목" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">열린 항목: 발견 사항, 근거, 권장 사항, Fix this check.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-findings.png" width="1512" height="42" alt="수정 가능한 발견 사항 수와 Fix findings 버튼이 표시된 보고서 하단 바" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Fix findings는 가장 중요한 항목을 함께 보냅니다.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">수정 주체 선택</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900"></th><th class="py-3 px-4 font-semibold text-gray-900">Think4Ever 에이전트(DEV 모드)</th><th class="py-3 px-4 font-semibold text-gray-900">MCP로 연결한 본인의 코딩 도구</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>해야 할 일</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">예정된 변경 사항을 읽고 <strong>Confirm &amp; Apply</strong> 또는 <strong>Reject</strong>를 누르세요.</td>
<td class="py-3 px-4 text-gray-800 align-top">수정 요청을 Claude Code, Cursor, Codex 또는 다른 MCP 도구에 복사하세요.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>코드가 바뀌는 곳</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Think4Ever 워크스페이스</td>
<td class="py-3 px-4 text-gray-800 align-top">로컬 사본</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>비용</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Think4Ever 크레딧</td>
<td class="py-3 px-4 text-gray-800 align-top">본인의 구독, 크레딧 없음</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>다음 검토 전에</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">할 일 없음</td>
<td class="py-3 px-4 text-gray-800 align-top">변경한 코드를 다시 가져오세요. 그러지 않으면 검토가 이전 코드를 채점합니다.</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/choose-fixer.png" width="787" height="811" alt="수정 방법 선택: Claude Code, Cursor, Codex 또는 DEV 모드의 Think4Ever 에이전트" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">본인의 도구나 Think4Ever 에이전트를 선택하세요.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/confirm-and-apply.png" width="502" height="811" alt="파일별 예정 변경 사항과 Reject, Confirm and Apply 버튼" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">계획에는 모든 파일이 표시됩니다. 확인하기 전에는 아무것도 바뀌지 않습니다.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>수정 사항은 Emergent에 자동으로 나타나지 않습니다.</strong> 에이전트는 대신 커밋하지 않습니다. 저장하려면 <strong>Version Control</strong> 창에서 커밋하고 푸시하세요. Emergent에서도 계속 개발한다면 Save to GitHub를 다시 사용하기 전에 그곳에서 GitHub의 최신 버전을 가져와 두 사본이 충돌하지 않게 하세요.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">6단계: 다시 실행하고 보고서 내보내기</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li><strong>Run again</strong>을 누르세요. 새 검토에서 수정이 효과가 있었는지 확인할 수 있습니다.</li>
<li>기록에서 새 점수를 이전 실행과 비교하세요.</li>
<li>결과가 만족스러울 때까지 5단계와 6단계를 반복하세요.</li>
<li><strong>PDF</strong>를 눌러 보고서를 내보내고 공유하세요.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/run-again-pdf.png" width="766" height="290" alt="Run again을 가리키는 화살표와 PDF 버튼이 표시된 보고서 상단" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Run again과 PDF는 보고서 오른쪽 위에 있습니다.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">7단계: 앱 게시하기</h2>

<p class="mt-4">앱은 아직 온라인에 올라가 있지 않습니다. <strong>Publish App</strong>을 열고(Dev Mode에서는 <strong>Run</strong> 메뉴, Design Mode에서는 <strong>MCP &amp; Tools</strong> 아래에 있습니다) 주소를 고른 뒤 <strong>Publish</strong>를 누르세요. 1~2분 걸리며 앱은 HTTPS로 실행됩니다. 앱이 Supabase를 사용한다면 같은 창에서 연결하세요. 유지하는 프로젝트마다 매달 90크레딧이 사용되며, Think Free에는 프로젝트 하나가 무료로 포함됩니다.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">알아 두면 좋은 점</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>검토는 코드만 읽습니다.</strong> 앱을 빌드, 실행, 테스트하지 않으며 데이터베이스 설정도 볼 수 없습니다. 400 KB를 넘는 파일은 읽지 않습니다.</li>
<li><strong>SOC 2 인증이 아닙니다.</strong> 무엇을 점검했는지 보여 주는 증거입니다. SEC-03, SEC-09, PRIV-01, PRIV-02는 SOC 2와 GDPR 심사에서 살펴보는 통제를 다룹니다.</li>
<li><strong>보안 스캔이나 침투 테스트를 대신하지 않습니다.</strong> 보고서와 함께 사용하세요.</li>
<li><strong>자동화할 수 있습니다.</strong> <code>agents:submit</code> 권한이 있는 토큰으로 <code>POST /v1/projects/{id}/hardening/run</code>을 호출하세요. 결과를 읽으려면 <code>projects:read</code>가 필요합니다.</li>
</ul>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">질문</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>검토에는 시간이 얼마나 걸리나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>코드에 따라 다릅니다. 샘플 보고서는 파일 86개에 3분 45초가 걸렸습니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>얼마나 자주 실행해야 하나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>수정을 마칠 때마다, 그리고 릴리스 전에 실행하세요.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Emergent 무료 플랜에서도 가능한가요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>아니요. Save to GitHub에는 Emergent 유료 플랜이 필요합니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>레코드와 업로드 파일도 옮겨지나요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>아니요. 코드만 가져옵니다.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever는 Emergent와 제휴 관계인가요?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>아니요.</p>
</div>
</details>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">더 읽어 보기</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><a href="https://think4ever.com/docs/production_hardening/" class="text-blue-600 hover:underline">Production Hardening 문서</a></li>
<li><a href="/tutorials/add-co-developers-and-collaborators/" class="text-blue-600 hover:underline">프로젝트에 공동 개발자와 협력자를 추가하는 방법</a></li>
<li><a href="/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Think4Ever에서 의도로부터 애플리케이션을 만드는 방법</a></li>
<li><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Think4Ever와 다른 AI 앱 빌더 비교하기</a></li>
</ul>

</section>
