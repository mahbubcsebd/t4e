---
title: "Ngữ cảnh chưa phải ý định: Bản Thiết Kế Sống cho AI"
seoTitle: "Ngữ cảnh chưa phải ý định: Bản Thiết Kế Sống | Think4Ever"
description: "Cách bản thiết kế sống đã phê duyệt bổ trợ cho agent lập trình AI và lý do nó khác biệt với tìm mã hay wiki tự động: tài liệu sống cho phần mềm AI."
date: "20 tháng 10, 2026"
readTime: "8 phút đọc"
category: "Kiến trúc"
author: "Sunil Kishen"
image: "/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ngữ cảnh không phải ý định: Bản Thiết Kế Sống như một Hệ thống lưu trữ chuẩn cho phần mềm do AI xây dựng</h2>
<p class="text-lg font-medium text-gray-700 mb-6">Cách một bản thiết kế sống đã phê duyệt bổ trợ cho agent lập trình AI, và vì sao nó thuộc một phạm trù khác hẳn so với công cụ tìm kiếm mã nguồn hay wiki tự động từ kho lưu trữ. Hãy coi đó là tài liệu sống cho phần mềm do AI xây dựng</p>

<p>AI đã làm cho việc viết mã trở nên rẻ đi. Nhưng AI không tự làm cho mã nguồn trở nên đúng đắn.</p>

<p class="mt-4">Ngày nay, một lập trình viên có thể yêu cầu Claude Code hoặc Cursor thêm tính năng giảm giá trên màn hình đơn hàng và có ngay endpoint hoạt động, giao diện UI cùng bài kiểm thử chỉ trong một phiên làm việc. Phần khó đã dịch chuyển. Câu hỏi không còn là &ldquo;chúng ta có viết được tính năng này không?&rdquo; mà là &ldquo;đây có đúng là thứ chúng ta đã thống nhất xây dựng không, nó có ăn khớp với phần còn lại của hệ thống không, và liệu chúng ta có chứng minh được là an toàn để phát hành không?&rdquo; Các agent lập trình chỉ làm việc dựa trên những gì có trong phiên hiện tại. Con người lại chỉ nhìn thấy lát cắt riêng của mình trong hệ thống. Cả hai đều thiếu một hồ sơ dùng chung đã được phê duyệt về việc hệ thống vốn phải vận hành ra sao.</p>

<p class="mt-4">Hồ sơ đó chính là thứ Think4Ever gọi là <strong>Bản Thiết Kế Sống (Living Blueprint)</strong>. Bài viết này giải thích bên trong bản thiết kế có gì, từng vai trò trong đội ngũ bàn giao sử dụng nó ra sao, cách nó kết nối vào các agent lập trình mà đội ngũ đang dùng, và vì sao nó thuộc một nhóm hoàn toàn khác với các công cụ phân tích mã nguồn như Sourcegraph và DeepWiki, dù cả ba đều có thể trả lời câu hỏi về một codebase.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Bản Thiết Kế Sống là gì</h2>
<p>Mỗi dự án Think4Ever đều tạo ra cùng một bộ tài liệu liên kết và có thể rà soát, bất kể dự án bắt đầu từ một câu ý định kinh doanh (<strong>Design from intent</strong>) hay từ một kho lưu trữ hiện có (<strong>Analyze existing code</strong>). Bộ tài liệu gồm mười ba thành phần thuộc năm nhóm chính:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Nhóm</th>
<th class="px-6 py-3 border border-gray-200">Tài liệu thiết kế</th>
<th class="px-6 py-3 border border-gray-200">Câu hỏi được giải đáp</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Ý định</td>
<td class="px-6 py-4 border border-gray-200">Yêu cầu, Bản đồ khái niệm, Kiến trúc chức năng</td>
<td class="px-6 py-4 border border-gray-200">Chúng ta đang xây dựng gì và cho ai?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Hành vi</td>
<td class="px-6 py-4 border border-gray-200">Luồng nghiệp vụ, Quy tắc nghiệp vụ, Vai trò và phân quyền</td>
<td class="px-6 py-4 border border-gray-200">Hệ thống phải vận hành ra sao và điều gì phải luôn giữ đúng?</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Cấu trúc</td>
<td class="px-6 py-4 border border-gray-200">Đối tượng dữ liệu, Bản đồ tích hợp và API, Kiến trúc kỹ thuật và sơ đồ</td>
<td class="px-6 py-4 border border-gray-200">Hệ thống gồm những thành phần nào và dữ liệu đi đâu?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Trải nghiệm</td>
<td class="px-6 py-4 border border-gray-200">Thiết kế UI</td>
<td class="px-6 py-4 border border-gray-200">Người dùng sẽ nhìn thấy những gì?</td>
</tr>
<tr class="bg-white hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Bàn giao và bảo chứng</td>
<td class="px-6 py-4 border border-gray-200">Tài liệu yêu cầu, Lộ trình và kế hoạch xây dựng, Báo cáo sẵn sàng production</td>
<td class="px-6 py-4 border border-gray-200">Chúng ta phát hành gì, theo thứ tự nào và đã sẵn sàng chưa?</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Ba đặc tính khiến nó vượt trội hơn tài liệu tĩnh thông thường:</p>

<ul class="list-disc pl-5 space-y-3">
<li><strong>Được phê duyệt, không chỉ sinh ra tự động.</strong> Các yêu cầu do ThinkBrain tạo ra từ mục tiêu và câu trả lời của quý vị, sau đó được con người rà soát, tinh gọn và phê duyệt. Các quy tắc nghiệp vụ được phát biểu bằng ngôn ngữ tự nhiên kèm một biểu thức ngắn, phân loại, mức độ nghiêm trọng và hành vi xử lý khi vi phạm. Một quy tắc như &ldquo;Username is the unique business key&rdquo; mang biểu thức <code>!exists(user, user.username)</code>, liên kết tới luồng đăng ký và hồ sơ, đồng thời quy định trả về lỗi từ chối 400 nếu vi phạm. Đó là thứ chủ sở hữu nghiệp vụ có thể ký duyệt và kiểm thử viên có thể thực thi kiểm chứng.</li>
<li><strong>Có tính kết nối chặt chẽ.</strong> Các khối khái niệm liên kết trực tiếp tới màn hình, luồng nghiệp vụ, đối tượng dữ liệu và quy tắc. Thay đổi một khối và quý vị thấy ngay những luồng, quy tắc và đối tượng nào bị chạm tới trước khi viết bất kỳ dòng mã nào.</li>
<li><strong>Sống động theo cả hai chiều.</strong> Bắt đầu từ mã nguồn giúp khôi phục bản thiết kế cho những hệ thống chưa từng có tài liệu. Bắt đầu từ ý định giúp tạo ra bản thiết kế trước khi có mã. Dù theo chiều nào, một lượt quét lại sau khi mã thay đổi bên ngoài sẽ đồng bộ bản thiết kế trở lại, và tài liệu yêu cầu được sinh lại từ trạng thái hiện tại chỉ bằng một nút Rebuild.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg" alt="Tóm tắt Concept Ready: một đoạn mô tả ý định đã tạo ra 75 hạng mục bản thiết kế cho ứng dụng hoạch định hưu trí AI" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Tóm tắt Concept Ready: một đoạn mô tả ý định đã tạo ra 75 hạng mục bản thiết kế cho ứng dụng hoạch định hưu trí AI.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Một bản thiết kế, sáu vai trò</h2>
<p>Cùng một bộ tài liệu phục vụ những con người rất khác nhau. Điều khác biệt nằm ở thao tác mở đầu tiên.</p>

<div class="space-y-6 mt-6">
<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Lập trình viên: &ldquo;Ngừng giải thích lại sản phẩm cho từng agent.&rdquo;</h3>
<p>Nỗi vất vả của lập trình viên nằm ở hai mươi phút đầu tiên của mỗi phiên làm việc với agent: mô tả lại mô hình dữ liệu, các quy tắc và màn hình, rồi phải canh chừng agent mỗi khi nó tự bịa lược đồ hoặc làm gãy hàm gọi. Khi bản thiết kế được kết nối qua MCP, agent kéo thẳng khái niệm, đối tượng dữ liệu, quy tắc và UI đã thiết kế thay vì tự đoán. Trên một kho lưu trữ tiếp nhận lại, lập trình viên đọc bản tóm tắt khối và các luồng nghiệp vụ trước khi đọc mã.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Mở trước tiên:</strong> Bản đồ khái niệm và tóm tắt, Đối tượng dữ liệu, Quy tắc nghiệp vụ, Thiết kế UI. <strong>Kết quả:</strong> ít phải viết lại prompt và sửa lại việc hơn, agent ngừng tự bịa lược đồ dữ liệu và làm quen mã mới nhanh hơn ngay trong trình soạn thảo quen thuộc.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Kiến trúc sư và trưởng nhóm kỹ thuật: &ldquo;Kiến trúc của quý vị, được thực thi trên mọi agent.&rdquo;</h3>
<p>Khi mười agent cùng viết mã song song, kiến trúc bị trôi dần qua từng phiên làm việc, còn các sơ đồ vẽ một lần sẽ lỗi thời ngay ở sprint tiếp theo. Bản thiết kế biến sơ đồ ERD, hợp đồng API, bản đồ tích hợp và các quy tắc đặt tên thành nguồn chân lý chung mà mọi agent đều đọc. Tác động được kiểm tra ngay trong bản thiết kế trước khi phê duyệt thay đổi, và bước tăng cường bảo mật cho production chạy trước mỗi đợt phát hành.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Mở trước tiên:</strong> Kiến trúc kỹ thuật, Đối tượng dữ liệu, Bản đồ tích hợp, Bản đồ khái niệm. <strong>Kết quả:</strong> kiến trúc được thực thi thay vì chỉ nằm trên giấy, đồng thời tái cấu trúc và hiện đại hóa hệ thống kế thừa an toàn hơn.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Quản lý sản phẩm và nghiệp vụ: &ldquo;Phê duyệt ý định. Nắm chắc những gì đã được xây dựng.&rdquo;</h3>
<p>Yêu cầu dễ lệch pha giữa slide, ticket và mã nguồn, và hiếm có cách nào kiểm tra xem sản phẩm phát hành có khớp với điều đã duyệt hay không. Quản lý làm việc bằng ngôn ngữ thông thường: mục tiêu, luồng nghiệp vụ kèm nhánh thành công và thất bại, quy tắc kèm mức độ nghiêm trọng và bản xem trước UI nhấp chuột được. Họ phê duyệt kế hoạch xây dựng theo từng giai đoạn, và mỗi quy tắc đều truy xuất được xuống đúng đoạn mã thực thi.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Mở trước tiên:</strong> Yêu cầu, Luồng nghiệp vụ, Quy tắc nghiệp vụ, Thiết kế UI. <strong>Kết quả:</strong> sản phẩm phát hành khớp với những gì đã phê duyệt, giảm hẳn bất ngờ vào phút chót.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">QA, bảo mật, rủi ro và tuân thủ: &ldquo;Rà soát toàn hệ thống, không chỉ từng bản diff.&rdquo;</h3>
<p>Người rà soát ngày càng thường xuyên phải ký duyệt cho mã nguồn do AI viết mà không ai lập tài liệu. Bản thiết kế cung cấp sẵn luồng nghiệp vụ có nhánh lỗi làm dàn bài kiểm thử, quy tắc có hành vi vi phạm làm kết quả kỳ vọng, ma trận vai trò và phân quyền để kiểm thử lần lượt từng vai trò, sơ đồ luồng dữ liệu và bảo mật cùng báo cáo sẵn sàng xếp hạng phát hiện theo mức độ nghiêm trọng.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Mở trước tiên:</strong> Luồng nghiệp vụ, Quy tắc nghiệp vụ, Vai trò và phân quyền, Báo cáo sẵn sàng. <strong>Kết quả:</strong> đầy đủ bằng chứng cho rà soát và kiểm toán, cùng tầm nhìn rõ ràng vào cả phần mã nguồn mình không trực tiếp viết.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Lãnh đạo doanh nghiệp: &ldquo;Mở rộng phát triển AI mà không mất quyền kiểm soát.&rdquo;</h3>
<p>Các CIO, CTO và CFO rót ngân sách cho công cụ AI và đội ngũ thuê ngoài nhưng thiếu góc nhìn rõ ràng về việc sản phẩm đầu ra có nhất quán hay an toàn không, trong khi tri thức hệ thống bị khóa chặt trong con người, nhà cung cấp và lịch sử chat. Bản thiết kế là một hồ sơ quản trị thống nhất xuyên suốt các nhóm, đối tác và agent. Lãnh đạo kiểm tra điểm sẵn sàng và xếp hạng trên từng bản phát hành, đọc Tóm tắt khái niệm và yêu cầu các giai đoạn lộ trình trước khi duyệt ngân sách thay vì làm sau.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Mở trước tiên:</strong> Báo cáo sẵn sàng production, Tài liệu yêu cầu, Các giai đoạn lộ trình. <strong>Kết quả:</strong> hiệu quả đầu tư AI đi kèm kiểm soát chặt chẽ, và tri thức ở lại với công ty.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Đối tác tư vấn và triển khai: &ldquo;Thấu hiểu, mã hóa tri thức, xây dựng, quản trị.&rdquo;</h3>
<p>Các đối tác thường phải làm lại bước khảo sát ở mỗi hợp đồng và đánh mất ngữ cảnh giữa nhóm tư vấn với nhóm triển khai. Nhờ bản thiết kế, họ lập bản đồ hệ thống hiện có của khách hàng ngay trong tuần đầu tiên, thống nhất phạm vi trên chính bản thiết kế thay vì trên slide, rồi bàn giao bản thiết kế cùng đặc tả dựng lại đi kèm mã nguồn.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Mở trước tiên:</strong> Kiến trúc chức năng, Tài liệu yêu cầu, Kế hoạch xây dựng. <strong>Kết quả:</strong> phương pháp triển khai lặp lại được bán dưới dạng kết quả đầu ra, kèm chuyển giao tri thức trọn vẹn cho khách hàng.</p>
</div>
</div>

<div class="mt-8 p-6 rounded-xl bg-blue-50/50 border border-blue-100">
<h3 class="text-lg font-bold text-gray-900 mb-2">Một thay đổi, mọi vai trò cùng trong vòng kiểm soát</h3>
<p class="text-sm leading-relaxed text-gray-700">Mọi vai trò hội tụ trên cùng một thay đổi. Một quản lý vận hành kinh doanh phê duyệt quy tắc: bất kỳ đơn hàng nào chiết khấu vượt quá 15% đều cần phê duyệt của quản lý bán hàng và lịch sử phê duyệt được ghi vào đơn hàng. Vài tuần sau, một lập trình viên yêu cầu Claude Code thêm chiết khấu số lượng lớn cho đơn hàng đối tác qua API; agent đọc quy tắc qua Think MCP. Đề xuất của nó tự động áp dụng mức chiết khấu tới 25% trên nhánh API, vì vậy Think4Ever lập tức cảnh báo xung đột và chỉ rõ tác động lên API định giá, màn hình đơn hàng, thông báo phê duyệt và các bài kiểm thử. Kiến trúc sư rà soát tác động, điều chỉnh và phê duyệt. Lãnh đạo và bảo mật thấy quyết định được lưu lại trên hồ sơ, còn quy trình tăng cường bảo mật (hardening) chạy lại trước khi phát hành. Không gì phải giải thích lại, và không gì được phát hành khi chưa phê duyệt.</p>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Cách bản thiết kế bổ trợ cho Claude Code và Cursor</h2>
<p>Think4Ever không cố gắng thay thế agent lập trình. Claude Code trả lời câu hỏi &ldquo;làm sao viết đoạn mã này?&rdquo; Think4Ever trả lời &ldquo;hệ thống này phải là gì?&rdquo; Hai công cụ kết nối thông qua Model Context Protocol, chuẩn mở mà cả <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a> lẫn <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> đều dùng để kết nối công cụ và nguồn dữ liệu bên ngoài [<a href="#source-1" aria-label="1 – Anthropic: Connect Claude Code to tools via MCP" class="text-blue-600 hover:underline">1</a>, <a href="#source-2" aria-label="2 – Grok Build (Cursor): Model Context Protocol (MCP)" class="text-blue-600 hover:underline">2</a>].</p>

<p class="mt-4"><strong>Cơ chế hoạt động.</strong> Quý vị kết nối agent với dự án một lần duy nhất qua <em>MCP &amp; Tools</em>. Think MCP sau đó phục vụ bản thiết kế cho bất kỳ máy khách MCP nào: Claude Code, Cursor, Codex, Windsurf và các công cụ khác. Agent đọc khái niệm, luồng nghiệp vụ, quy tắc, đối tượng dữ liệu và màn hình dưới dạng dữ liệu có cấu trúc. Agent bên ngoài chạy trên gói thuê bao riêng của quý vị và không tiêu tốn credit Think4Ever.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm bg-white p-4">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-2.jpg" alt="Think MCP phục vụ bản thiết kế cho mọi máy khách MCP" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Think MCP phục vụ bản thiết kế cho mọi máy khách MCP.</figcaption>
</figure>

<p><strong>Điều thay đổi trong thực tế.</strong> Trong một phiên Claude Code được ghi nhận, lập trình viên yêu cầu agent dựng phần UI ở máy cục bộ. Agent không phải tự thiết kế gì cả: nó kéo 21 màn hình hoàn chỉnh dưới dạng dữ liệu có cấu trúc kèm mã đánh dấu trang, bảng kiểu toàn cục và hợp đồng thiết kế bằng văn bản, và có ngay một ứng dụng điều hướng được trên localhost. Khi được yêu cầu làm tiếp các phương thức máy chủ, nó kéo tiếp sơ đồ ERD 23 thực thể cùng các quy tắc nghiệp vụ đã đặt tên để lập trình bám sát theo đó mà không cần giải thích lại bất kỳ điều gì. Phiên bản rút gọn và mô phỏng của phiên này xuất hiện trong <a href="/blog/one-spec-every-agent-unifying-the-agentic-developer-ecosystem-via-think4ever-and-mcp/" class="text-[#1b30a7] hover:underline font-bold">Một đặc tả, mọi agent: Thống nhất hệ sinh thái qua MCP</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mt-8 mb-4">Thế mạnh riêng của từng công cụ</h3>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Khía cạnh</th>
<th class="px-6 py-3 border border-gray-200">Claude Code / Cursor</th>
<th class="px-6 py-3 border border-gray-200">Bản Thiết Kế Sống Think4Ever</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Viết, tái cấu trúc và kiểm thử mã nguồn</td>
<td class="px-6 py-4 border border-gray-200">Vai trò chính</td>
<td class="px-6 py-4 border border-gray-200">Cung cấp bản đặc tả để lập trình bám theo</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Bộ nhớ về sản phẩm</td>
<td class="px-6 py-4 border border-gray-200">Ngữ cảnh mới ở mỗi phiên, cộng với tệp chỉ dẫn do lập trình viên viết: <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">CLAUDE.md</a> cho Claude Code, <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">.cursor/rules</a> cho Cursor [<a href="#source-3" aria-label="3 – Anthropic: How Claude remembers your project (CLAUDE.md and auto memory)" class="text-blue-600 hover:underline">3</a>, <a href="#source-4" aria-label="4 – Grok Build (Cursor): Rules" class="text-blue-600 hover:underline">4</a>]</td>
<td class="px-6 py-4 border border-gray-200">Một mô hình bền vững, đã rà soát được chia sẻ bởi mọi agent và con người</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Ai có thể đọc và sửa đổi</td>
<td class="px-6 py-4 border border-gray-200">Lập trình viên</td>
<td class="px-6 py-4 border border-gray-200">Lập trình viên, kiến trúc sư, quản lý, QA, bảo mật, lãnh đạo, đối tác</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Quy tắc nghiệp vụ và tiêu chí nghiệm thu</td>
<td class="px-6 py-4 border border-gray-200">Bất kỳ gì nằm trong prompt hoặc mã nguồn</td>
<td class="px-6 py-4 border border-gray-200">Các quy tắc được đặt tên và phê duyệt, kèm mức độ nghiêm trọng và hành vi khi vi phạm</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Lập kế hoạch công việc</td>
<td class="px-6 py-4 border border-gray-200">Agent tự lên kế hoạch theo từng tác vụ</td>
<td class="px-6 py-4 border border-gray-200">Kế hoạch xây dựng theo giai đoạn lộ trình, mỗi bước ghi rõ trang, API, dữ liệu, agent và màn hình đích; không gì chạy trước khi xác nhận</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Mức độ sẵn sàng phát hành</td>
<td class="px-6 py-4 border border-gray-200">Các bài kiểm thử do agent viết</td>
<td class="px-6 py-4 border border-gray-200">39 mục kiểm tra trên 9 trụ cột, chấm hạng A đến E, với Fix findings chuyển ngược về agent qua MCP</td>
</tr>
</tbody>
</table>
</div>

<p>Vòng lặp này vận hành theo cả hai chiều. Các phát hiện tăng cường bảo mật (hardening) được gửi sang Claude Code hoặc Cursor qua nút <em>Fix findings</em>. Mã nguồn thay đổi bên ngoài Think4Ever được quét lại để bản thiết kế luôn bắt kịp thực tế. Đội ngũ giữ nguyên trình soạn thảo, agent và mô hình ưa thích; bản thiết kế chính là thứ giữ ổn định khi những công cụ đó thay đổi.</p>

<p class="mt-4"><strong>Mẹo thực tế từ tài liệu hướng dẫn:</strong> hãy xây dựng từng màn hình bám sát UI đã thiết kế. Những đội ngũ bỏ qua bước thiết kế UI thường để công cụ lập trình tự bịa màn hình, và sản phẩm sẽ bộc lộ ngay sự thiếu đồng bộ đó.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Điểm khác biệt so với tìm kiếm mã nguồn và wiki kho lưu trữ</h2>
<p>Sourcegraph và DeepWiki đều là những sản phẩm tốt và trả lời những câu hỏi thực tế. Điều đáng làm rõ là chúng trả lời những câu hỏi nào.</p>

<p class="mt-4"><strong>Sourcegraph</strong> là nền tảng tìm kiếm mã nguồn và thấu hiểu mã quy mô doanh nghiệp. <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Gói Enterprise</a> của nền tảng này bao gồm &ldquo;tìm kiếm và điều hướng trên toàn bộ codebase&rdquo;, <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a> (&ldquo;công cụ tìm kiếm mã agentic hiểu câu hỏi ngôn ngữ tự nhiên về codebase&rdquo;), <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a> cho &ldquo;thay đổi mã quy mô lớn trên nhiều kho lưu trữ và máy chủ mã nguồn&rdquo;, cùng một <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">máy chủ MCP</a> kết nối các agent như <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a>, Codex và <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> vào trình tìm kiếm mã của hệ thống, triển khai đám mây đơn thuê hoặc tự lưu trữ, từ $16K mỗi năm [<a href="#source-5" aria-label="5 – Sourcegraph: Pricing (Enterprise plan)" class="text-blue-600 hover:underline">5</a>&ndash;<a href="#source-8" aria-label="8 – Sourcegraph: Sourcegraph MCP Server" class="text-blue-600 hover:underline">8</a>]. Nếu câu hỏi là &ldquo;hàm này được gọi ở đâu trên 4.000 kho lưu trữ?&rdquo; hoặc &ldquo;đổi lệnh gọi API này ở mọi nơi,&rdquo; Sourcegraph được sinh ra cho việc đó.</p>

<p class="mt-4"><strong>DeepWiki</strong>, sản phẩm từ Cognition (đội ngũ đứng sau Devin), <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">ra mắt vào tháng 5 năm 2025</a> nhằm &ldquo;biến bất kỳ kho GitHub công khai nào thành tài liệu cập nhật mà bạn có thể trò chuyện cùng, hoàn toàn miễn phí&rdquo; [<a href="#source-9" aria-label="9 – Cognition: DeepWiki (announcement, May 2025)" class="text-blue-600 hover:underline">9</a>]. Theo <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">tài liệu của Devin</a>, công cụ này &ldquo;tự động sinh sơ đồ kiến trúc, tài liệu và liên kết tới mã nguồn&rdquo; [<a href="#source-10" aria-label="10 – Devin Docs: DeepWiki" class="text-blue-600 hover:underline">10</a>]. <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Máy chủ MCP</a> của nó cung cấp cho agent ba công cụ (<code>read_wiki_structure</code>, <code>read_wiki_contents</code> và <code>ask_question</code>) và miễn phí cho kho công khai; kho riêng tư đi qua tài khoản Devin [<a href="#source-11" aria-label="11 – Devin Docs: DeepWiki MCP" class="text-blue-600 hover:underline">11</a>]. Nếu câu hỏi là &ldquo;giúp tôi nhanh chóng hiểu kho lưu trữ này,&rdquo; DeepWiki rất khó có đối thủ.</p>

<p class="mt-6">Cả hai đều là <strong>công cụ ngữ cảnh (context engine)</strong>. Chúng đọc phần mã đang tồn tại và truy xuất hoặc tóm tắt nó. Ngược lại, Bản Thiết Kế Sống là một <strong>hệ thống lưu trữ chuẩn cho ý định (system of record for intent)</strong>. Sự khác biệt thể hiện ở năm điểm sau.</p>

<ol class="list-decimal pl-5 space-y-4 mt-6">
<li><strong>Mô tả thực trạng so với chuẩn mực quy định.</strong> Công cụ ngữ cảnh cho quý vị biết mã nguồn đang làm gì. Bản thiết kế còn cho biết hệ thống phải làm gì theo sự phê duyệt của những người chịu trách nhiệm. Khi mã nguồn tự động duyệt chiết khấu đối tác tới 25% trong khi quy tắc đã phê duyệt giới hạn ở mức 15% nếu thiếu chữ ký quản lý, công cụ ngữ cảnh sẽ báo cáo trung thực là 25%. Còn bản thiết kế sẽ phát cờ cảnh báo xung đột.</li>
<li><strong>Sinh suy xuất so với quyền sở hữu.</strong> Một wiki sinh từ mã nguồn sẽ được tái tạo lại từ mã nguồn; nó không thể lưu giữ một quyết định mà mã chưa phản ánh. Các tài liệu của bản thiết kế được chủ sở hữu nghiệp vụ, kiến trúc sư và bảo mật rà soát, chỉnh sửa và phê duyệt, đồng thời tồn tại bền vững ngay cả khi mã thay đổi.</li>
<li><strong>Chỉ cho hệ thống có sẵn so với cả hai chiều.</strong> Công cụ hiểu mã cần phải có mã nguồn trước. Bản thiết kế có thể bắt đầu từ một đoạn mô tả ý định trước khi có dòng mã nào (như ví dụ ứng dụng hưu trí: 23 khối khái niệm, 20 đối tượng dữ liệu, 11 luồng nghiệp vụ, 9 quy tắc nghiệp vụ, 8 tích hợp và 4 vai trò), hoặc từ một kho lưu trữ hiện có. Cả hai đều hội tụ vào cùng một mô hình.</li>
<li><strong>Phục vụ lập trình viên so với phục vụ mọi vai trò.</strong> Kết quả tìm kiếm và wiki gắn mã được viết cho kỹ sư. Bản thiết kế trình bày cùng một hệ thống dưới dạng luồng nghiệp vụ cho nhà phân tích, quy tắc cho chủ sở hữu nghiệp vụ, ma trận phân quyền cho bảo mật, ERD cho kỹ sư và xếp hạng sẵn sàng cho lãnh đạo.</li>
<li><strong>Trả lời câu hỏi so với quản trị.</strong> Công cụ ngữ cảnh giúp trả lời câu hỏi hoặc thực hiện thay đổi. Bản thiết kế bổ sung các bước bao quanh thay đổi đó: hiển thị tác động trước khi thực thi, phê duyệt kế hoạch xây dựng trước khi agent chạy và cổng kiểm soát sẵn sàng production kèm bằng chứng xuất được trước khi phát hành.</li>
</ol>

<p class="text-xs italic text-gray-500 mt-6">Các cột Sourcegraph và DeepWiki tóm tắt từ trang sản phẩm của nhà cung cấp được trích dẫn ở trên [<a href="#sources" class="text-blue-600 hover:underline">5&ndash;11</a>], kiểm tra ngày 19 tháng 10 năm 2026. &ldquo;Không&rdquo; có nghĩa các trang đó không mô tả năng lực tương ứng.</p>

<div class="overflow-x-auto mt-4 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Tiêu chí</th>
<th class="px-6 py-3 border border-gray-200">Sourcegraph</th>
<th class="px-6 py-3 border border-gray-200">DeepWiki</th>
<th class="px-6 py-3 border border-gray-200">Bản Thiết Kế Sống Think4Ever</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Điểm khởi đầu</td>
<td class="px-6 py-4 border border-gray-200">Mã nguồn hiện có ở quy mô doanh nghiệp</td>
<td class="px-6 py-4 border border-gray-200">Một kho lưu trữ hiện có</td>
<td class="px-6 py-4 border border-gray-200">Ý định kinh doanh hoặc mã nguồn hiện có</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Đầu ra cốt lõi</td>
<td class="px-6 py-4 border border-gray-200">Kết quả tìm kiếm, đồ thị mã, chỉnh sửa hàng loạt quy mô lớn</td>
<td class="px-6 py-4 border border-gray-200">Wiki tự sinh, sơ đồ, hỏi đáp gắn kết mã nguồn</td>
<td class="px-6 py-4 border border-gray-200">13 tài liệu liên kết: yêu cầu, luồng, quy tắc, vai trò, dữ liệu, kiến trúc, UI, kế hoạch, báo cáo sẵn sàng</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Nguồn chân lý</td>
<td class="px-6 py-4 border border-gray-200">Mã nguồn</td>
<td class="px-6 py-4 border border-gray-200">Mã nguồn</td>
<td class="px-6 py-4 border border-gray-200">Ý định đã phê duyệt, luôn giữ đồng bộ với mã nguồn</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Quy tắc nghiệp vụ</td>
<td class="px-6 py-4 border border-gray-200">Tìm thấy trong mã nếu chủ động tìm kiếm</td>
<td class="px-6 py-4 border border-gray-200">Được giải thích nếu hiện diện trong mã</td>
<td class="px-6 py-4 border border-gray-200">Thực thể hạng nhất, đã phê duyệt, kèm mức độ nghiêm trọng và hành vi vi phạm</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Người dùng chính</td>
<td class="px-6 py-4 border border-gray-200">Lập trình viên, nhóm nền tảng</td>
<td class="px-6 py-4 border border-gray-200">Lập trình viên</td>
<td class="px-6 py-4 border border-gray-200">Mọi vai trò trong quá trình bàn giao</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Phục vụ agent qua MCP</td>
<td class="px-6 py-4 border border-gray-200">Có</td>
<td class="px-6 py-4 border border-gray-200">Có</td>
<td class="px-6 py-4 border border-gray-200">Có</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Phê duyệt và xem tác động trước khi đổi</td>
<td class="px-6 py-4 border border-gray-200">Không</td>
<td class="px-6 py-4 border border-gray-200">Không</td>
<td class="px-6 py-4 border border-gray-200">Có</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Cổng kiểm soát sẵn sàng phát hành</td>
<td class="px-6 py-4 border border-gray-200">Không</td>
<td class="px-6 py-4 border border-gray-200">Không</td>
<td class="px-6 py-4 border border-gray-200">39 mục kiểm tra, 9 trụ cột, xếp hạng A đến E</td>
</tr>
</tbody>
</table>
</div>

<p>Việc phục vụ ngữ cảnh cho agent qua MCP hiện nay đã phổ biến, và bản thiết kế không tự nhận đó là điểm độc nhất. Giá trị nó bổ sung là ngữ cảnh mà agent nhận được chính là ngữ cảnh đã được doanh nghiệp phê duyệt.</p>

<p class="mt-4">Những công cụ này cũng phối hợp nhịp nhàng với nhau. Một doanh nghiệp có thể dùng Sourcegraph để tìm kiếm trên kho mã khổng lồ, dùng DeepWiki để nhanh chóng nắm một thư viện mã nguồn mở phụ thuộc, và dùng Bản Thiết Kế Sống làm đặc tả được quản trị cho các sản phẩm mình trực tiếp xây dựng và thay đổi. Tìm kiếm cho biết hiện trạng đang có gì. Bản thiết kế cho biết lẽ ra phải có gì, và kiểm tra sự sai lệch trước khi sản phẩm ra mắt.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vận hành xuyên suốt vòng đời phần mềm ra sao</h2>
<p>Bản thiết kế không phải là tài liệu giai đoạn thiết kế làm xong rồi cất tủ. Phần lớn tài liệu tiếp tục phát huy tác dụng xuyên suốt giai đoạn xây dựng, kiểm thử và thay đổi.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Thời điểm</th>
<th class="px-6 py-3 border border-gray-200">Khi thiếu bản thiết kế sống</th>
<th class="px-6 py-3 border border-gray-200">Với bộ tài liệu của Think4Ever</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Khởi động dự án</td>
<td class="px-6 py-4 border border-gray-200">Yêu cầu nằm trong slide và ticket, mỗi nhóm diễn giải một kiểu</td>
<td class="px-6 py-4 border border-gray-200">Mục tiêu, vai trò, epic và user story được phê duyệt làm gốc cho mọi tài liệu về sau</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Rà soát thiết kế</td>
<td class="px-6 py-4 border border-gray-200">Sơ đồ vẽ một lần rồi lỗi thời ngay ở sprint kế tiếp</td>
<td class="px-6 py-4 border border-gray-200">Khái niệm, luồng, dữ liệu và màn hình được tạo đồng bộ và giữ kết nối với nhau</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Phiên làm việc của agent</td>
<td class="px-6 py-4 border border-gray-200">Đầu mỗi phiên đều mất công mô tả lại mô hình dữ liệu và quy tắc</td>
<td class="px-6 py-4 border border-gray-200">Agent kéo lược đồ, quy tắc và màn hình qua MCP và lập trình bám theo chúng</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Kiểm thử</td>
<td class="px-6 py-4 border border-gray-200">Ca kiểm thử bị suy ngược từ phần mã đã viết ra</td>
<td class="px-6 py-4 border border-gray-200">Ca kiểm thử lấy trực tiếp từ các luồng đã duyệt và các nhánh vi phạm quy tắc</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Phát hành</td>
<td class="px-6 py-4 border border-gray-200">Quyết định phát hành dựa trên cảm tính tin tưởng</td>
<td class="px-6 py-4 border border-gray-200">Có điểm sẵn sàng, xếp hạng và danh sách phát hiện theo thứ tự, kèm bản sửa giao cho agent</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Thay đổi và làm quen dự án</td>
<td class="px-6 py-4 border border-gray-200">Đọc mã nguồn, hỏi bất kỳ ai còn ở lại nhóm</td>
<td class="px-6 py-4 border border-gray-200">Đọc bản tóm tắt và luồng, kiểm tra tác động trong bản thiết kế, quét lại để luôn đồng bộ</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Hai ví dụ từ hướng dẫn tài liệu thiết kế minh họa cụ thể điều này:</p>

<div class="space-y-4">
<p><strong>Khôi phục bản thiết kế từ mã nguồn.</strong> Dự án công khai OpenAPI Petstore, một Spring Boot API không có tài liệu thiết kế, đã được nhập từ GitHub (26 tệp). Think4Ever khôi phục ra 10 màn hình, 10 luồng nghiệp vụ, 11 quy tắc nghiệp vụ, 6 đối tượng dữ liệu, 4 vai trò và 4 mô-đun. Những quy tắc như &ldquo;Session token expires one hour after issue&rdquo; hiện ra bằng ngôn ngữ dễ hiểu, sẵn sàng để chủ sở hữu nghiệp vụ xác nhận hoặc chỉnh sửa. Kho lưu trữ gốc không bị chỉnh sửa gì.</p>

<p><strong>Kiểm soát phát hành dựa trên bằng chứng.</strong> Natter, một ứng dụng nhắn tin React tạo bằng Lovable, trông có vẻ đã hoàn thiện. Đợt rà soát sẵn sàng đọc 86 tệp trong chưa đầy sáu phút và chấm 57 điểm, Hạng D. Phát hiện hàng đầu là thiếu phân quyền phía máy chủ: danh tính do máy khách gửi lên, nên bất kỳ người dùng nào cũng có thể mạo danh người khác. Phát hiện này được đưa sang agent qua nút Fix findings thay vì đưa thẳng ra môi trường production.</p>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-3.jpg" alt="Báo cáo sẵn sàng production cho Natter: 86 tệp, 57 điểm, Hạng D" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Báo cáo sẵn sàng production cho Natter: 86 tệp, 57 điểm, Hạng D.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Bắt đầu thực hiện</h2>
<ol class="list-decimal pl-5 space-y-3 mt-4">
<li><strong>Chọn điểm xuất phát.</strong> Bắt đầu từ ý định đối với sản phẩm mới, hoặc trỏ mục <em>Analyze existing code</em> tới một kho lưu trữ và nhánh cho hệ thống hiện có.</li>
<li><strong>Rà soát và phê duyệt.</strong> Đi qua các yêu cầu, luồng và quy tắc cùng những người chịu trách nhiệm cho chúng. Hãy đọc to các quy tắc cùng chủ sở hữu nghiệp vụ; đó thường là những quyết định dễ bị để ngầm nhất.</li>
<li><strong>Kết nối agent của quý vị.</strong> Thêm Think MCP vào Claude Code, Cursor hoặc Codex một lần và yêu cầu agent kéo khái niệm, lược đồ cùng quy tắc trước khi viết mã.</li>
<li><strong>Kiểm soát cổng phát hành.</strong> Chạy Tăng cường bảo mật cho production, chuyển các mục chưa đạt về agent để xử lý và tạo lại tài liệu yêu cầu để bộ đặc tả luôn khớp với phiên bản phát hành.</li>
</ol>

<p class="mt-6">Hướng dẫn chi tiết kèm ảnh chụp màn hình cho từng giai đoạn và vai trò nằm trong <a href="/vi/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">hướng dẫn sử dụng tài liệu thiết kế</a>.</p>

<p class="mt-4 font-semibold text-gray-800">Các AI agent viết mã nguồn. Bản Thiết Kế Sống giữ cho mã nguồn nhất quán và được quản trị.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Nguồn tham khảo</h2>
<p class="text-xs text-gray-400 mb-4">Các trang của nhà cung cấp được kiểm tra vào ngày 19 tháng 10, 2026.</p>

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
<li id="source-12">Think4Ever, &ldquo;<a href="/vi/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">Putting the blueprint to work (design artifacts guide)</a>&rdquo; &mdash; <a href="/vi/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">https://think4ever.com/tutorials/design-artifacts-guide/</a></li>
</ol>
</section>

</div>