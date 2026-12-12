---
title: 'NSA, 국가 안보 시스템 보호를 위한 포스트 퀀텀 암호 즉시 전환 권고'
seoTitle: '포스트 퀀텀 보안 마이그레이션: NSA PQC 권고안 즉시 대응 가이드'
date: '2026-12-07'
description: '양자 컴퓨터에 의해 해독될 수 있는 코드 내 암호화 사용 위치를 찾아 NIST 및 CNSA 2.0 표준에 따른 변경 대상과 전환 일정을 파악하고, 모든 변경 사유와 함께 원본과 나란히 변환된 안전한 코드를 받아보세요.'
author: 'Sunil'
category: '보안'
readTime: '약 8분'
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">출처: <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">NSA 보도자료: NSA Advises Immediate Transition to Post-Quantum Cryptography</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>FORT MEADE, Md. — NSA는 국가 안보 시스템(NSS) 소유자, 운영자 및 벤더들에게 포스트 퀀텀 암호(PQC)로의 전환을 즉시 가속화할 것을 권고합니다. 현대화를 지연하면 민감 정보가 노출되고 비용이 증가하며 핵심 임무 시스템이 중단될 수 있습니다.</p>
<p class="mt-4">Frontier SI 기업들은 현재 사용 중인 일부 암호화 시스템의 보안에 영향을 미치는 최근 발견 사항을 책임 있게 공개하기 위해 미국 정부와 협력해 왔습니다. 양자 컴퓨팅에 대한 기존 우려와 더불어 이 위협은 민감한 정보를 보호하는 암호화 시스템에 중대한 위협이 됩니다. NSS, 핵심 기반 시설 및 현대 기술의 거의 모든 영역은 안전한 통신과 신뢰할 수 있는 시스템을 위해 암호화에 의존합니다. 적대 세력은 해독 역량이 확보되는 즉시 복호화하기 위해 이미 암호화된 정보를 수집하고 있습니다.</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">위 문구는 NSA 보도자료에서 인용한 내용입니다. Think4Ever는 NSA와 제휴하거나 보증을 받지 않았습니다.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Ever의 포스트 퀀텀 보안 마이그레이션</h2>

<p class="mt-4">양자 컴퓨터에 의해 해독되는 코드 내 암호화를 찾아내고, 무엇을 언제까지 바꿔야 하는지 확인하며, 모든 변경 사유와 함께 원본 코드 옆에 나란히 변경된 코드를 받아보세요.</p>

<p class="mt-4">RSA, Diffie-Hellman 및 모든 타원 곡선 알고리즘은 키 크기와 무관하게 대규모 양자 컴퓨터에 의해 해독될 수 있습니다. 오늘 기록된 트래픽과 파일은 나중에 복호화될 수 있고, 서명도 나중에 위조될 수 있습니다. 이를 대체하는 표준이 이미 발표되었으며(키 교환용 ML-KEM, 서명용 ML-DSA 및 SLH-DSA), NIST는 일정도 확정했습니다. 기존 알고리즘은 2030년 이후 사용 중단(deprecated)되며 2035년 이후에는 허용되지 않습니다.</p>

<p class="mt-4">마이그레이션 기능은 코드베이스와 설정을 읽어 다음 네 가지 질문에 답합니다:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>파일과 줄 번호 기준으로 암호화가 어디에 사용되고 있는가?</li>
<li>그중 양자 컴퓨터에 의해 해독되는 것은 무엇이며, 오늘날 이미 취약한 것은 무엇인가?</li>
<li>보유한 언어와 라이브러리에서 각 사용처를 무엇으로 대체해야 하는가?</li>
<li>변경 후 코드는 어떤 모습인가?</li>
</ul>

<p class="mt-4">이 작업은 세 단계로 진행됩니다. 먼저 스캔이 모든 참조를 나열하며, 동일한 코드는 항상 동일한 목록을 산출합니다. 그런 다음 검토 에이전트가 발견 지점 주변 코드를 읽어 목록만으로는 보여 줄 수 없는 내용—각 키가 무엇을 보호하는지, 반대편 당사자가 누구인지, 무엇이 더 이상 맞지 않게 되는지—을 정리합니다. 마지막으로 사용자가 요청할 때만 변환 에이전트가 코드를 변경합니다. <strong>지시하기 전까지 워크스페이스는 전혀 수정되지 않습니다.</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">1단계: 기능 켜기</h2>

<p class="mt-4">마이그레이션은 선택 기능으로, 켜기 전까지는 꺼져 있습니다. 프로젝트 목록을 열고 <strong>API Keys &amp; Usage</strong>로 이동해 <strong>Additional capabilities</strong> 카드를 찾으세요. <strong>Post-Quantum Security Migration</strong>을 켭니다. 설정은 즉시 저장되며 계정에 귀속됩니다.</p>

<p class="mt-4">이 순간부터 마이그레이션 기능이 두 곳에 나타납니다. 새 프로젝트를 생성할 때의 시작 경로로 하나, 그리고 모든 프로젝트 내부의 <strong>MCP &amp; Tools → Quality → Migration Assessment</strong>에 하나 표시됩니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="Post-Quantum Security Migration이 켜진 Additional capabilities 카드" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">2단계: 새 프로젝트로 시작하기</h2>

<p class="mt-4">프로젝트를 만듭니다. 시작 화면에서 무엇을 하려는지 물으면 <strong>Migration assessment</strong>를 선택하세요. 카드에는 현재 켜 둔 마이그레이션 목록이 표시됩니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="Migration assessment 경로가 있는 새 프로젝트 시작 화면" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">다음으로 코드의 출처를 지정합니다: GitHub 리포지토리, ZIP 파일 또는 자체 버전 관리 중 하나를 고릅니다. GitHub의 경우 주소와 브랜치를 붙여넣고 버튼을 누르세요.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="GitHub 주소 및 브랜치를 입력하는 코드 출처 단계" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">더 이상 입력할 것이 없습니다. 코드가 가져오기 되고, 프로젝트가 코드를 읽어 블루프린트를 구축한 뒤, 기본 선택값으로 마이그레이션 평가가 자동으로 시작됩니다. 스캔이 끝나면 창이 열리고 검토 에이전트들이 작업하는 동안 내용이 하나씩 채워집니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="가져오기 후 자동으로 시작된 마이그레이션 평가" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">3단계: 또는 이미 보유한 프로젝트에서 시작하기</h2>

<p class="mt-4">이미 코드가 들어 있는 프로젝트에서는 <strong>MCP &amp; Tools</strong>를 열고 <strong>Quality</strong> 그룹의 <strong>Migration Assessment</strong>를 선택하세요.</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="MCP and Tools의 Quality 그룹에 있는 Migration Assessment" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">첫 실행 전에 창이 두 가지를 묻습니다. <strong>Policy</strong>는 코드를 검증할 기준 규칙 세트입니다. 각 기관의 기준이 서로 다르므로 하나를 선택합니다:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong> (기본값): ML-KEM-768 및 ML-DSA-65, 하이브리드 키 교환, AES-128 및 SHA-256이 계속 허용됩니다.</li>
<li><strong>CNSA 2.0</strong> (미국 국가 안보 시스템용): ML-KEM-1024 및 ML-DSA-87만 허용하며 AES-256, SHA-384를 요구합니다.</li>
<li><strong>European profile</strong>: 포스트 퀀텀 알고리즘을 항상 기존 고전 알고리즘과 함께(하이브리드) 사용합니다.</li>
</ul>

<p class="mt-4">두 번째는 코드에서 읽어낼 수 없는 정보인 <strong>데이터가 기밀로 유지되어야 하는 기간</strong>입니다. 10년 뒤에도 데이터가 민감하다면 오늘 수집되는 트래픽이 주된 위험이므로 키 교환이 최우선 순위가 됩니다. 잘 모를 때는 기본값을 그대로 두세요.</p>

<p class="mt-4"><strong>Start the assessment</strong>를 누릅니다. 몇 분 정도 걸리며 코드에는 아무 변경도 가하지 않습니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="두 가지 선택 항목과 시작 버튼이 있는 첫 실행 전 화면" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">4단계: 결과 읽기</h2>

<p class="mt-4">왼쪽은 종합 판정입니다. 숫자는 0에서 100까지의 준비 점수이고 알파벳은 등급이며, 그 옆에는 예상 공수와 이번 실행에 적용된 선택 사항이 표시됩니다. 색상이 들어간 타일은 발견된 모든 항목을 전환 난이도(가벼운 것부터 무거운 것 순)별로 분류합니다:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum:</strong> 표준 포스트 퀀텀 또는 하이브리드 알고리즘, 그리고 이를 이미 지원하는 런타임.</li>
<li><strong>Not affected:</strong> 대칭 암호와 해시. 전체 목록의 완전성을 위해 표시되지만 준비 점수 계산에서는 제외됩니다.</li>
<li><strong>Tests &amp; docs:</strong> 테스트, 예제 및 문서. 제품 코드와 분리해 표시됩니다.</li>
<li><strong>Waits:</strong> 공개 웹 인증서, 아직 완료된 표준이 없는 프로토콜, 하드웨어, 서드파티 코드. 찾아서 목록에는 올리지만 변경하지 않습니다.</li>
<li><strong>Settings:</strong> 고정된 곡선 목록, TLS 버전 제한. 한 줄만 바꾸거나 제거하면 해결됩니다.</li>
<li><strong>Upgrade:</strong> 런타임이나 라이브러리의 최신 버전에서 이미 포스트 퀀텀을 지원합니다.</li>
<li><strong>Replace:</strong> 표준 대응 알고리즘이 있는 서명 및 키 합의.</li>
<li><strong>Weak today:</strong> 구형 프로토콜 버전, 깨진 해시, 짧은 키, 코드에 하드코딩된 키. 양자 컴퓨터와 무관하게 가장 먼저 해결해야 합니다.</li>
<li><strong>Redesign:</strong> 공개키 암호화 및 키 래핑. 1:1 드롭인 대체가 불가능하므로 설계 자체의 변경이 필요합니다.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="왼쪽에 판정, 오른쪽에 모듈 목록이 표시된 완료된 평가 화면" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">5단계: 같은 발견 항목을 보는 세 가지 관점</h2>

<p class="mt-4"><strong>Quantum status</strong>는 발견된 항목 중 양자 컴퓨터가 해독할 수 있는 비율, 오늘날 이미 취약한 비율, 이미 안전한 비율을 보여 줍니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="Quantum status 카드" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What it protects</strong>는 동일한 발견 항목을 보호 목적(연결, 저장 데이터, 서명, 토큰, 키 및 인증서, 라이브러리)별로 분류합니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="What it protects 카드" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What comes when</strong>은 선택한 정책의 일정표 위에 항목을 배치합니다. 오늘 수집된 데이터는 나중에 복호화될 수 있으므로 키 교환과 암호화가 가장 먼저 오고, 그다음 서명이 따르며, 아직 표준이 없는 항목이 마지막에 놓입니다. 이 카드들에서 어떤 줄이든 클릭하면 오른쪽 목록에 일치하는 발견 항목만 걸러져 표시됩니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when: 선택한 정책 날짜 기준 발견 항목" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">6단계: 라이브러리, 전환 계획 및 크기 비교</h2>

<p class="mt-4"><strong>Libraries and tools</strong>는 발견된 모든 암호 라이브러리, 런타임 및 서버의 이름을 나열하고 포스트 퀀텀 지원을 확보하기 위해 무엇으로 전환해야 하는지(대개 버전 번호) 알려 줍니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="각각의 전환 대상이 표시된 Libraries and tools" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Migration plan</strong>은 작업 순서를 정리합니다. 오늘날 취약한 항목 제거, 설정 업그레이드 및 제약 해제, 키 교환과 서명 교체, 공개키 암호화 재설계, 테스트 및 문서 업데이트 순으로 진행합니다. 마지막 단계인 인증서, 하드웨어 및 공급업체 전환은 코드 밖에서 결정됩니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="What it protects 및 What comes when 카드" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">포스트 퀀텀 키와 서명은 기존 알고리즘보다 크기가 훨씬 큽니다. <strong>How much larger keys and signatures become</strong> 표에서 정확한 수치를 제공하므로 데이터베이스 컬럼, 토큰 및 버퍼 크기를 사전에 점검할 수 있습니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="정책 날짜가 포함된 What comes when 카드" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">7단계: 모듈 및 발견 목록</h2>

<p class="mt-4">오른쪽에는 코드베이스의 모듈들이 가장 어려운 모듈부터 순서대로 나열됩니다. 하나를 열어 검토 에이전트의 노트를 읽어 보세요. 해당 모듈이 암호화를 어떻게 사용하는지, 코드에서 발견된 위험의 파일과 줄 번호, 그리고 작업 순서를 확인할 수 있습니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="열린 모듈 화면: 파일·줄 번호가 포함된 위험과 조치 사항" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What was found</strong> 탭은 전체 인벤토리입니다. 모든 항목마다 그것이 무엇인지, 무엇으로 바뀌는지, 몇 번 나타나는지, 어디에 있는지를 보여 줍니다. 이름으로 검색하거나 그룹·모듈별로 필터링하거나 앞의 세 가지 관점 카드에서 바로 넘어올 수 있습니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="일정표의 특정 줄로 필터링된 What was found 화면" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">8단계: 코드 변경하기</h2>

<p class="mt-4">판정 결과 아래에 <strong>Convert the code</strong> 버튼이 있습니다. 변환 과정은 먼저 새 키 형식과 이를 정의할 파일 등 여러 파일이 공통으로 의존하는 결정을 확정합니다. 그런 다음 파일당 하나씩 에이전트가 변경을 적용하고, 마지막 패스에서 수정된 파일들이 서로 문제없이 맞물리는지 검증합니다.</p>

<p class="mt-4"><strong>Converted code</strong> 탭에서 결과를 볼 수 있습니다. 상단에는 프로젝트 전체에 대해 내려진 결정이, 왼쪽에는 파일 목록이, 오른쪽에는 원본과 변경 버전이 나란히 표시됩니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="Converted code: 전체 프로젝트 결정, 파일 목록 및 비교 화면" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="나란히 비교한 원본 코드와 변환된 코드" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">비교 화면 위쪽에는 모든 변경 사항이 그 사유와 함께 나열되며, 검토 노트에는 사람의 판단을 위해 남겨 둔 사항과 그 이유가 설명되어 있습니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="사유가 포함된 모든 변경 사항과 검토 노트" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">이 시점까지도 워크스페이스는 전혀 바뀌지 않았습니다. 두 버전 중 하나를 ZIP으로 다운로드하거나, <strong>Use the converted code</strong>를 눌러 변경된 파일을 워크스페이스에 반영하세요. <strong>Put the original back</strong>을 누르면 되돌릴 수 있습니다.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">9단계: 결과물 내보내기</h2>

<p class="mt-4">상단의 <strong>PDF</strong> 버튼은 전체 평가를 하나의 보고서로 내보냅니다. 계획 아래의 <strong>Take the inventory with you</strong>에서는 두 가지 파일을 제공합니다. 모든 항목의 파일과 줄 번호가 담긴 CycloneDX 형식의 암호화 자재 명세서(CBOM)와 동일한 인벤토리의 스프레드시트 파일입니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="Libraries and tools 표, 토큰 및 런타임 행" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">다른 정책 기준으로 코드를 다시 점검하려면 <strong>Assess again with other choices</strong>에서 정책을 선택한 뒤 <strong>Run again</strong>을 누르세요. 이전 평가 결과도 하단 목록에 그대로 보관됩니다.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="Libraries and tools 표, 첫 번째 행들" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">다루는 범위와 직접 판단해야 할 영역</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>프로젝트 내부의 소스 코드와 설정을 읽습니다. 비공개 서드파티 제품 내부, 하드웨어 모듈 또는 실시간 네트워크 트래픽까지는 들여다보지 않습니다.</li>
<li>공개 웹 인증서는 당분간 기존 고전 알고리즘을 유지합니다. 아직 웹 서버용 포스트 퀀텀 인증서를 발급하는 공인 인증 기관이 없기 때문입니다. 자체 기관의 인증서는 전환할 수 있습니다.</li>
<li>SAML, WebAuthn, DNSSEC 및 Kerberos는 아직 완료된 포스트 퀀텀 표준이 없습니다. 찾아서 목록에는 올리지만 변경하지는 않습니다.</li>
<li>언어나 라이브러리에 아직 출시된 포스트 퀀텀 지원이 없는 경우, 변경 대신 안내 메모가 제공됩니다.</li>
<li>교환의 상대방(파트너, 다른 팀, 기기)이 프로젝트 밖에 있는 경우 코드는 그대로 유지되며 어느 쪽이 먼저 전환해야 하는지 노트로 안내합니다.</li>
<li>변환된 코드를 실제 운영에 반영하기 전에 다른 코드 변경과 마찬가지로 검토 노트를 시작으로 꼼꼼히 리뷰하세요.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">점검 항목 전체</h2>

<p class="mt-4">10개 그룹에 걸친 64개 점검 항목:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>코드 내 공개키 알고리즘:</strong> RSA, Diffie-Hellman, 타원 곡선; 곡선 및 키 크기; 각 사용 목적.</li>
<li><strong>대칭 암호, 해시, 난수 생성:</strong> 취약한 암호와 해시, 운용 모드, 키 생성용 난수 소스.</li>
<li><strong>이미 존재하는 포스트 퀀텀 코드:</strong> 사전 표준 Kyber 및 Dilithium, 매개변수 세트, 하이브리드 구성 방식.</li>
<li><strong>프로토콜 및 토큰:</strong> TLS 버전 및 그룹, SSH, VPN, JWT, SAML, 이메일 및 파일 암호화.</li>
<li><strong>설정, 인프라, 종속성:</strong> 웹 서버, 데이터베이스, 메일 서버, 클라우드 키, 컨테이너, 라이브러리 버전.</li>
<li><strong>리포지토리 내 키 및 인증서:</strong> 키 파일, 키 생성 명령, 코드에 직접 적힌 키, 키 래핑.</li>
<li><strong>노출 위험과 우선순위:</strong> 선 수집 후 해독(harvest now, decrypt later), 향후 서명 위조 위험, 선택된 정책 기한.</li>
<li><strong>변경 시 호환이 깨지는 부분:</strong> 필드 및 버퍼 크기, 쿠키 내 토큰, 저장 데이터, 외부 당사자, 하드웨어.</li>
<li><strong>향후 재전환 용이성:</strong> 한곳에 모인 알고리즘 이름 정의, 데이터와 함께 저장된 알고리즘 식별자.</li>
<li><strong>점검 중 발견되는 기존 취약점:</strong> 짧은 키, 구버전 TLS, SHA-1, 서명 없는 토큰.</li>
</ul>

<p class="mt-8 text-gray-600"><strong>코드를 점검할 준비가 되셨나요?</strong> <a href="/ko/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>에서 무료로 시작하고 <strong>Post-Quantum Security Migration</strong>을 켠 뒤 첫 번째 평가를 실행해 보세요.</p>
</section>