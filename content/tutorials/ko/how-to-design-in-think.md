---
title: '방법: Think에서 설계하고 Claude에서 코딩하기'
date: '2026-10-07'
description: 'Think MCP 서버를 통해 Claude Code를 Think4Ever에 손쉽게 연결하고, 승인된 살아 있는 블루프린트를 읽어 로컬 또는 Think4Ever 클라우드에서 프로젝트를 구축·테스트·실행하는 전체 절차를 안내합니다.'
author: 'Sunil'
category: '개발'
readTime: '약 5분'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">개요</h2>
<p>Think4Ever는 콘셉트, 요구사항, 흐름, UI 화면 및 작업 등 프로젝트의 설계를 보관합니다. Claude Code는 코드를 작성합니다. Think MCP 서버가 이 둘을 연결하므로, Claude Code가 여러분의 Think 설계를 읽고 그에 맞춰 구축할 수 있습니다.</p>

<p class="mt-4">이 가이드는 다음 방법을 안내합니다:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>약 2분 만에 Claude Code 프로젝트를 Think4Ever에 연결하기</li>
<li>코드가 어디에서 어떻게 구축될지 선택하기</li>
<li>공개 Think4Ever URL에서 앱을 빌드, 테스트 및 실행하기</li>
<li>Think4Ever와 코드의 정합성 유지하기</li>
</ul>

<p class="mt-4">Cursor나 OpenAI Codex처럼 MCP를 지원하는 다른 코딩 에이전트에서도 동일한 단계가 작동합니다.</p>

<p class="mt-4"><strong>대상 사용자.</strong> 작은 프로젝트에서 혼자 작업한다면 Claude Code만으로도 충분할 수 있습니다. 반면 여러 개발자가 하나의 프로젝트를 공유하거나 그 배후의 비즈니스 흐름을 보고 통제해야 한다면 Claude Code와 함께 Think4Ever를 사용하세요. Think4Ever가 프로젝트의 공유 "두뇌"를 유지하므로 팀원들이 각자의 Claude Code 세션에서 병렬로 협업할 수 있습니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="각 요소가 연결되는 방식" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">각 요소가 연결되는 방식</figcaption>
</figure>

<p>Claude Code가 Think4Ever 프로젝트에서 설계를 읽어 들이고, 앱이 실행되는 Think4Ever 워크스페이스에 직접 코드를 작성합니다.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">시작하기 전에</h2>
<p>다음이 필요합니다:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Think4Ever 계정과 콘셉트(요구사항, 흐름 및 가급적 UI 화면)가 갖춰진 프로젝트</li>
<li>Windows 또는 macOS에 설치된 Claude Code</li>
<li>이 프로젝트를 위한 내 컴퓨터의 빈 폴더</li>
<li>선택 사항: 자체 리포지토리에 코드를 보관하려는 경우 Git 또는 다른 버전 관리 시스템</li>
</ul>

<p class="mt-4"><strong>팁:</strong> 코딩을 시작하기 전에 Think4Ever에서 UI 화면을 먼저 설계하세요. 데모 앱은 이 단계를 건너뛰었기 때문에 Claude Code가 화면을 직접 설계해야 했습니다. Think4Ever에서 화면을 먼저 계획해 두면 화면 단위로 설계에 맞춰 앱이 구축되어 결과물이 훨씬 완성도 있게 나옵니다.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">1단계: Claude Code를 Think4Ever에 연결하기</h2>
<p>프로젝트당 한 번만 연결하면 됩니다. 약 2분 정도 걸립니다.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>컴퓨터에 프로젝트용 폴더를 만들고 터미널을 열어 <code>cd</code>로 이동한 뒤 Claude Code를 시작합니다.</li>
<li>Think4Ever에서 프로젝트를 열고 <strong>MCP & Tools → Claude Code</strong>를 선택합니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="MCP and Tools 메뉴" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Create token</strong>을 클릭하고 즉시 토큰을 복사하세요. 토큰은 단 한 번만 표시됩니다. 나중에 <strong>API → Access Tokens</strong>에서 관리하거나 폐기할 수 있습니다.</li>
<li>같은 페이지에서 <strong>Add the server</strong> 명령을 복사합니다. 명령은 다음과 같은 형태입니다:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>claude mcp add think4ever \
  --transport http https://&lt;your-think4ever-cell&gt;/mcp \
  --header "Authorization: Bearer &lt;your-token&gt;"</code></pre>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-3.jpg" alt="MCP Claude Code 페이지" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li>명령을 터미널이나 Claude Code에 붙여넣어 실행합니다. Claude Code가 Think4Ever MCP 서버가 추가 및 연결되었음을 확인해 줍니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="Claude Code 터미널 설정" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>같은 폴더에서 Claude Code를 재시작합니다. 새 MCP 서버의 도구는 새 세션에서만 로드됩니다. <code>/mcp</code>를 실행해 정상 로드되었는지 확인할 수도 있습니다.</li>
<li>연결을 확인하세요. Claude Code에 <em>"내 Think4Ever 프로젝트가 보이나요?"</em>처럼 질문하면 여러분의 프로젝트 이름을 답해야 합니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="Claude Code로 연결 확인" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">팀과 설정을 공유하려면 같은 페이지에 제공되는 <code>--scope user</code>(모든 프로젝트에서 사용 가능) 및 리포지토리에 커밋할 수 있는 <code>.mcp.json</code> 파일을 활용할 수도 있습니다. 커밋하는 파일에 토큰을 넣지 마세요. 공유 파일이 환경 변수에서 토큰을 읽도록 하고, 각자 자신의 토큰을 만들도록 하세요.</p>

<p class="mt-4">연결되면 Claude Code가 Think MCP 도구를 사용해 프로젝트를 읽고 수정할 수 있습니다:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">영역</th><th class="px-6 py-3 border border-gray-200">에이전트가 수행할 수 있는 작업</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">프로젝트</td><td class="px-6 py-4 border border-gray-200">프로젝트 나열, 조회, 생성 및 업데이트</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">콘셉트</td><td class="px-6 py-4 border border-gray-200">활성 콘셉트 조회, 기술 옵션 나열</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">작업</td><td class="px-6 py-4 border border-gray-200">작업 나열, 특정 작업 조회</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">파일</td><td class="px-6 py-4 border border-gray-200">파일 트리 조회, 파일 검색, 파일 내용 검색, 찾아 바꾸기, 파일 삭제</td></tr>
</tbody>
</table>
</div>

<p>모든 도구를 보려면 Think4Ever 프로젝트에서 <strong>MCP & Tools → Tools & Test</strong>를 열고 <strong>List MCP tools</strong>를 클릭하세요.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="MCP 도구 목록" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">2단계: 구축 방법 선택하기</h2>
<p>Claude Code에게 이 프로젝트를 어떻게 개발할 수 있는지 물어보세요. 예: <em>"Which development options do we have?"</em> 로컬인지 클라우드인지 굳이 말할 필요가 없습니다. Think MCP 서버가 이미 선택지를 Claude Code에 알려 주어 바로 목록을 보여 줍니다.</p>

<p class="mt-4">모든 시나리오에서 설계는 Think4Ever에서 진행합니다. 달라지는 것은 누가 코드를 작성하고 어디에서 실행되는가뿐입니다.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">시나리오</th>
<th class="px-6 py-3 border border-gray-200">구축 주체</th>
<th class="px-6 py-3 border border-gray-200">실행 위치</th>
<th class="px-6 py-3 border border-gray-200">AI 사용량</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. Think4Ever에서 설계, Think4Ever에서 구축</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever 에이전트(Developer, Database, Security, Test Cases 등)가 설계를 바탕으로 코드를 작성</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever 클라우드</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever AI 크레딧</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. Think4Ever에서 설계, Claude Code로 로컬 구축</td>
<td class="px-6 py-4 border border-gray-200">Claude Code가 MCP를 통해 설계를 읽고 로컬 폴더에 앱을 구축</td>
<td class="px-6 py-4 border border-gray-200">내 컴퓨터. 앱 서버, 데이터베이스 및 서비스를 로컬에서 실행(예: Node 및 MySQL)</td>
<td class="px-6 py-4 border border-gray-200">본인의 Claude Code 요금제</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. Think4Ever에서 설계, Claude Code를 통해 Think4Ever 클라우드에서 구축(권장)</td>
<td class="px-6 py-4 border border-gray-200">Claude Code가 설계를 읽고 Think4Ever 워크스페이스에 직접 코드를 작성</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever 클라우드 도구: 앱 서버, 데이터베이스, 서비스 및 공개 URL</td>
<td class="px-6 py-4 border border-gray-200">본인의 Claude Code 요금제</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Claude Code가 각 시나리오를 자체 명칭으로 부를 수 있습니다. 데모에서는 "Develop inside Think4Ever"(시나리오 1), "Develop locally with me"(시나리오 2), "Hybrid"(시나리오 3)라고 표시했습니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="Claude Code 개발 옵션" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>권장: 시나리오 3.</strong> Claude Code는 여러분의 요금제로 코딩을 수행하고, Think4Ever는 설계와 호스팅된 앱 및 데이터베이스를 팀이 공유하는 한곳에 유지합니다.</p>

<p class="mt-4">시나리오 3을 고르면 Claude Code가 <strong>Think4Ever 내부에서 코드를 어떻게 구축할지</strong> 묻습니다. <strong>I write it into Think4Ever</strong>를 선택하세요. 그러면 Claude Code가 모든 파일을 Think4Ever 워크스페이스에 직접 씁니다. 다른 선택지는 코딩을 Think4Ever 에이전트에 넘기는 시나리오 1이므로 Think4Ever AI 크레딧을 사용하게 됩니다.</p>

<p class="mt-4">만약 Claude Code가 로컬에 파일을 쓰기 시작하면 <em>"not locally"</em>라고 지시하세요. 그러면 로컬 스캐폴딩을 삭제할지 묻고 Think4Ever에 직접 쓰는 방식으로 전환합니다.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="코드 구축 방식 선택" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">3단계: 앱 빌드, 테스트 및 실행하기</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>개발 시작.</strong> Claude Code에게 구축을 시작하라고 지시합니다. Think4Ever 프로젝트에 파일을 쓰기 시작하며, 작성되는 대로 프로젝트의 파일 탐색기에서 바로 확인할 수 있습니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="Think4Ever에 파일이 생성되는 모습 확인" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>서비스 시작.</strong> Claude Code에게 서비스를 시작하라고 요청합니다. Think4Ever가 앱을 호스팅하고 누구나 열 수 있는 공개 URL을 생성해 줍니다. 그 URL을 Claude Code에 공유하세요.</li>
<li><strong>Claude Code가 테스트하도록 하기.</strong> Claude Code가 브라우저에서 공개 URL을 열어 페이지를 점검하고 발견한 버그를 수정합니다. 모든 디버깅이 Claude Code 안에서 이루어집니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="앱을 테스트 중인 Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>데모 데이터 추가.</strong> 새 앱은 비어 있습니다. Claude Code에게 <em>"also add demo data"</em>라고 요청하세요. 데모에서는 데모 아티스트와 커버 아트가 포함된 트랙용 시드 스크립트를 추가했습니다.</li>
<li><strong>Think4Ever에서도 이슈 수정.</strong> Claude Code가 제출한 코드에서도 Think4Ever 에이전트가 문제를 찾아낼 수 있습니다. Think4Ever에서 수정 요청을 제출하세요. 이처럼 두 에이전트가 같은 프로젝트 위에서 함께 일합니다.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="함께 작업하는 Think4Ever와 Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>검토 및 반복 개선.</strong> 공개 URL을 열어 앱을 확인하고, 필요한 디자인이나 기능 변경 사항을 Claude Code에 요청하세요.</li>
</ol>

<p class="mt-4"><strong>Claude Code의 추론 강도 조절.</strong> Claude Code에서는 노력 수준(effort level, 예: high, medium, max)을 설정할 수 있습니다. 수준이 높을수록 각 단계에서 더 길게 추론하며 토큰도 더 많이 사용합니다.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">팁 및 문제 해결</h2>

<p class="mt-4"><strong>Think4Ever에서 빌드하라고 했는데 Claude Code가 로컬에서 빌드할 때.</strong> Claude Code가 항상 지시를 따르지 않을 수 있으며 내 컴퓨터에서 먼저 빌드·테스트한 뒤 Think4Ever에 푸시하려 할 수도 있습니다. 이를 원치 않는다면 시작할 때 분명히 말씀하세요: <em>"Do not run anything locally. Build and run only inside Think4Ever."</em> 흐름이 벗어나면 다시 상기시켜 주세요.</p>

<p class="mt-4"><strong>두 에이전트가 서로의 코드를 덮어쓸 때.</strong> Claude Code와 Think4Ever 에이전트가 동시에 같은 파일을 수정하지 않도록 하세요. 한쪽이 끝나거나 중지될 때까지 기다린 뒤 다른 쪽을 시작하세요.</p>

<p class="mt-4"><strong>Think4Ever의 앱에 최신 변경 사항이 보이지 않을 때.</strong> Claude Code가 아직 배포 중이거나 로컬에 빌드하고 아직 푸시하지 않았을 수 있습니다. 배포가 완료될 때까지 기다린 다음 Think4Ever에서 앱을 다시 실행하세요.</p>

<p class="mt-4"><strong>코드를 옮긴 후 링크가 로컬 데이터베이스를 가리킬 때.</strong> 처음 내 컴퓨터용으로 작성된 코드(데이터베이스 링크, 연결 문자열)는 Think4Ever에서 실행하기 전에 업데이트해야 합니다. Claude Code에게 Think4Ever 환경에 맞게 수정해 달라고 요청하세요.</p>

<p class="mt-4"><strong>코딩 후 Think4Ever 콘셉트가 최신이 아닐 때.</strong> Think4Ever에 코드 새로 스캔을 시작해 달라고 요청하세요. 프로젝트 구조와 콘셉트가 최신 코드와 일치하도록 업데이트됩니다.</p>

<p class="mt-4"><strong>버전 관리.</strong> 두 가지 선택지가 있습니다. 코드를 로컬에 두고 내 컴퓨터에서 Git이나 SVN을 연결하거나, Think4Ever의 버전 관리를 사용하는 것입니다. 팀에 맞는 방식을 고르세요.</p>

<p class="mt-4"><strong>팀으로 협업하기.</strong> 팀원들에게 Think4Ever 프로젝트 접근 권한을 부여하세요. 각 팀원이 자신만의 Claude Code 세션을 연결(1단계)하면 서로의 작업을 망가뜨리지 않고 병렬로 개발할 수 있습니다.</p>

<p class="mt-4"><strong>다른 코딩 에이전트.</strong> Cursor, OpenAI Codex 등 MCP를 지원하는 다른 에이전트도 동일한 방식으로 연결되어 똑같은 Think MCP 도구를 사용할 수 있습니다.</p>
</section>

</div>