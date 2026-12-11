---
title: "Đưa Bản Thiết Kế vào thực tế"
description: "Cách sử dụng các tài liệu thiết kế do Think4Ever tạo ra theo giai đoạn SDLC và vai trò: yêu cầu, luồng, quy tắc, dữ liệu, kiến trúc, UI và báo cáo sẵn sàng."
category: "Thiết kế & Xây dựng"
readTime: "8 phút đọc"
hideThumbnail: true
image: "/images/tutorials/design-artifacts-guide/concept-ready.jpg"
date: "2026-03-20"
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tổng quan</h2>
<p>Mỗi dự án Think4Ever đều tạo ra một Bản Thiết Kế Sống: yêu cầu, luồng xử lý, quy tắc, dữ liệu, kiến trúc và màn hình — tất cả đều liên kết chặt chẽ và có thể rà soát. <strong>Hướng dẫn này trình bày cách quý vị sử dụng các tài liệu thiết kế đó sau khi đã có chúng</strong>: tài liệu nào quan trọng ở từng giai đoạn bàn giao, ai nên mở tài liệu nào và điều đó giúp đội ngũ tiết kiệm được gì.</p>

<div class="my-6 p-4 rounded-xl bg-[#1D63E0]/5 border border-[#1D63E0]/15 flex flex-wrap gap-2 items-center text-sm text-gray-700">
<span class="font-semibold text-gray-900">Lộ trình bàn giao:</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Ý định nghiệp vụ</span>
<span class="text-gray-400">hoặc</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Mã nguồn hiện có</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-[#FF7A1A] text-white font-semibold text-xs shadow-sm">Bản Thiết Kế Sống</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Xây dựng với mọi agent</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Kiểm chứng &amp; tăng cường</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Thay đổi an toàn</span>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="why">
<h2 class="text-2xl font-bold text-gray-900 mb-4">AI giúp viết mã rẻ hơn. Bản thiết kế giúp giữ mã luôn đúng.</h2>

<p>Các agent lập trình làm việc dựa trên những gì nằm trong phiên làm việc của chúng. Mỗi thành viên lại nhìn thấy một lát cắt riêng của hệ thống. Các tài liệu thiết kế của Think4Ever là hồ sơ dùng chung mà cả người và agent cùng đọc, để quyết định được chốt trong buổi rà soát yêu cầu chính là điều mà agent lập trình bám theo ba tuần sau đó.</p>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Rõ ràng</h3>
<p class="text-sm text-gray-600">Mọi người cùng nhìn vào một hệ thống, dưới góc nhìn phù hợp với vai trò của mình: luồng xử lý cho chuyên viên phân tích, ERD cho kỹ sư, điểm sẵn sàng cho lãnh đạo.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Nhất quán</h3>
<p class="text-sm text-gray-600">Mọi agent và mọi lập trình viên đều xây dựng từ cùng một bản đặc tả đã được rà soát, tải qua MCP vào Claude Code, Cursor, Codex hoặc các agent riêng của Think4Ever.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Kiểm soát</h3>
<p class="text-sm text-gray-600">Mọi thay đổi được kiểm tra đối chiếu với các quy tắc và luồng đã phê duyệt trước tiên, nhờ đó xung đột lộ diện ngay trong bước rà soát thay vì trên môi trường production.</p>
</div>
</div>

<p class="mt-4">Cùng một bộ tài liệu thiết kế sẽ được tạo ra dù quý vị bắt đầu từ một câu mô tả ý định nghiệp vụ (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Design from intent</a>) hay từ một kho mã nguồn (<a href="/docs/analyze_code/" class="text-blue-600 hover:underline">Analyze existing code</a>). Đó là lý do chúng hữu ích xuyên suốt cả vòng đời phát triển: dự án xây mới và hệ thống kế thừa đều được mô tả theo cùng một chuẩn.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="catalog">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Bên trong bản thiết kế có gì, và mỗi tài liệu trả lời câu hỏi nào</h2>

<p>Mười ba tài liệu thuộc năm nhóm. Mỗi thẻ nêu rõ câu hỏi mà tài liệu đó giải quyết, cách sử dụng và đối tượng hưởng lợi nhiều nhất.</p>

<div class="space-y-8 mt-6">

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">1. Ý định <span class="text-sm font-normal text-gray-500 ml-2">Chúng ta đang xây dựng cái gì, và cho ai?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Yêu cầu (Requirements)</h4>
<span class="text-xs text-gray-500">thẻ &middot; Requirements</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Chúng ta đã thống nhất mục tiêu trước khi ai đó viết dòng mã nào chưa?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bao gồm</strong> Mục tiêu, vai trò người dùng, epic, tính năng và user story do ThinkBrain tạo từ mục tiêu và câu trả lời của quý vị, sau đó được quý vị phê duyệt.</div>
<div><strong class="text-gray-900 block font-semibold">Dùng để</strong> Bỏ chọn phần phạm vi không mong muốn, chốt MVP và tạo một nguồn gốc thống nhất cho mọi tài liệu về sau.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Đối tượng:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Quản lý nghiệp vụ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Lãnh đạo</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Bản đồ khái niệm (Concept map)</h4>
<span class="text-xs text-gray-500">thẻ &middot; Concept</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Những mảnh ghép lớn là gì, và chúng kết nối với nhau ra sao?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bao gồm</strong> Các khối khái niệm cho từng màn hình và khối chức năng, được nhóm theo mô-đun, mỗi khối kèm tóm tắt ngôn ngữ tự nhiên, các trường dữ liệu, thao tác, kết nối và giai đoạn lộ trình.</div>
<div><strong class="text-gray-900 block font-semibold">Dùng để</strong> Kiểm tra xem thiết kế đã đầy đủ về mặt chức năng chưa, lập bản đồ phụ thuộc và giúp thành viên mới nắm bắt mà không cần đọc mã nguồn.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Đối tượng:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Kiến trúc sư</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Lập trình viên</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Quản lý nghiệp vụ</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Kiến trúc chức năng</h4>
<span class="text-xs text-gray-500">thẻ &middot; Functional Architecture</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Ứng dụng này thực sự làm được những gì từ đầu đến cuối?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bao gồm</strong> Toàn bộ màn hình và luồng xử lý được ánh xạ xuyên suốt thành một khái niệm ứng dụng thống nhất.</div>
<div><strong class="text-gray-900 block font-semibold">Dùng để</strong> Trình bày tổng thể sản phẩm cho các bên liên quan trong một góc nhìn duy nhất, hoặc nắm bắt ứng dụng kế thừa mà không cần mở mã nguồn.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Đối tượng:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Quản lý nghiệp vụ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Kiến trúc sư</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Đối tác</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">2. Hành vi <span class="text-sm font-normal text-gray-500 ml-2">Ứng dụng vận hành ra sao, và điều gì phải luôn đúng?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Luồng nghiệp vụ</h4>
<span class="text-xs text-gray-500">thẻ &middot; Business Flows</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Điều gì xảy ra từng bước khi người dùng thực hiện thao tác này?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bao gồm</strong> Từng quy trình từ tác nhân kích hoạt đến kết quả: chủ thể tham gia, các bước đánh số, điểm quyết định, nhánh thành công/thất bại và dữ liệu bị tác động.</div>
<div><strong class="text-gray-900 block font-semibold">Dùng để</strong> Phát hiện lỗ hổng UX trước khi xây dựng và rút ra kịch bản kiểm thử trực tiếp từ các nhánh thành công và thất bại.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Đối tượng:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Quản lý nghiệp vụ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Lập trình viên</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Quy tắc nghiệp vụ</h4>
<span class="text-xs text-gray-500">thẻ &middot; Business Rules</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Logic nào chi phối nghiệp vụ, độc lập với mã nguồn?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bao gồm</strong> Mô tả bằng ngôn ngữ tự nhiên kèm biểu thức ngắn, loại quy tắc, mức độ nghiêm trọng, giai đoạn lộ trình, đối tượng/luồng liên kết và hành vi khi vi phạm.</div>
<div><strong class="text-gray-900 block font-semibold">Dùng để</strong> Rà soát với chủ nghiệp vụ, phát hiện các logic chưa từng được ghi chép và kiểm tra thay đổi đề xuất so với ý định đã phê duyệt.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Đối tượng:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Quản lý nghiệp vụ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Bảo mật</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Lập trình viên</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Vai trò &amp; quyền hạn</h4>
<span class="text-xs text-gray-500">thẻ &middot; Roles &amp; Permissions</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Ai được xem và được làm những gì?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bao gồm</strong> Các loại người dùng và thao tác được phép, tạo thành danh sách kiểm soát truy cập cho giao diện frontend và API.</div>
<div><strong class="text-gray-900 block font-semibold">Dùng để</strong> Chốt quyền truy cập trước khi có mã nguồn, rồi kiểm thử và kiểm toán dựa trên danh sách đó.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Đối tượng:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Bảo mật</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Kiến trúc sư</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">3. Cấu trúc <span class="text-sm font-normal text-gray-500 ml-2">Hệ thống gồm những gì, và dữ liệu đi về đâu?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Đối tượng dữ liệu</h4>
<span class="text-xs text-gray-500">thẻ &middot; Data Objects</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Những thực thể cốt lõi của hệ thống này là gì?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bao gồm</strong> Các thực thể kèm trường, kiểu dữ liệu, khóa và quan hệ (ví dụ: thú cưng thuộc về một danh mục; đơn hàng gắn với từng thú cưng).</div>
<div><strong class="text-gray-900 block font-semibold">Dùng để</strong> Cung cấp cho mọi agent lược đồ dữ liệu thực tế để không agent nào tự bịa ra cấu trúc riêng.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Đối tượng:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Lập trình viên</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Kiến trúc sư</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Bản đồ tích hợp &amp; API</h4>
<span class="text-xs text-gray-500">thẻ &middot; Integrations</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Chúng ta giao tiếp với hệ thống nào bên ngoài?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bao gồm</strong> Các hệ thống bên ngoài (thanh toán, mô hình AI, định danh), điểm trao đổi dữ liệu, điểm cuối API, sự kiện vòng đời và cấu hình.</div>
<div><strong class="text-gray-900 block font-semibold">Dùng để</strong> Phát hiện sớm rủi ro từ bên thứ ba cùng thay đổi giao thức, và hoạch định môi trường vận hành.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Đối tượng:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Kiến trúc sư</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Bảo mật</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Lập trình viên</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Kiến trúc kỹ thuật &amp; sơ đồ</h4>
<span class="text-xs text-gray-500">Technical Diagrams</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Hệ thống được xây dựng ra sao và dữ liệu di chuyển thế nào?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bao gồm</strong> Thành phần theo từng tầng liên kết với tệp mã nguồn, cộng thêm các sơ đồ (ERD, DFD, bảo mật, hạ tầng, trình tự, ngăn xếp công nghệ).</div>
<div><strong class="text-gray-900 block font-semibold">Dùng để</strong> Rà soát quyết định thiết kế, trình bày cho kiểm toán viên và giữ sơ đồ luôn đồng bộ với mã nguồn.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Đối tượng:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Kiến trúc sư</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Bảo mật</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Lãnh đạo</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">4. Trải nghiệm <span class="text-sm font-normal text-gray-500 ml-2">Người dùng sẽ nhìn thấy gì?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Thiết kế giao diện (UI designs)</h4>
<span class="text-xs text-gray-500">thẻ &middot; UI Designs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Đây có đúng là sản phẩm chúng ta đã duyệt trước khi bỏ tiền xây dựng không?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bao gồm</strong> Một màn hình cho mỗi khối khái niệm, xem trước tương tác toàn bộ màn hình, chế độ máy tính/máy tính bảng/di động, chỉnh sửa bằng cách chọn điểm và yêu cầu.</div>
<div><strong class="text-gray-900 block font-semibold">Dùng để</strong> Chốt giao diện và luồng trải nghiệm từ sớm; các agent lập trình sẽ xây dựng từng màn hình bám theo UI đã hoạch định.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Đối tượng:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Quản lý nghiệp vụ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Lập trình viên</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Lãnh đạo</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">5. Bàn giao &amp; đảm bảo chất lượng <span class="text-sm font-normal text-gray-500 ml-2">Phát hành gì, theo thứ tự nào và đã sẵn sàng chưa?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Tài liệu yêu cầu</h4>
<span class="text-xs text-gray-500">Requirements Docs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Tôi nên gửi gì cho bên liên quan không đăng nhập vào hệ thống?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bao gồm</strong> Tóm tắt khái niệm, Đặc tả chức năng, Đặc tả kỹ thuật và Thiết kế cơ sở dữ liệu, được tạo lại trực tiếp từ bản thiết kế sống.</div>
<div><strong class="text-gray-900 block font-semibold">Dùng để</strong> Gửi bộ đặc tả chính thức khớp đúng với sản phẩm thực tế cho nhà tài trợ, khách hàng và kiểm toán viên.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Đối tượng:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Lãnh đạo</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Đối tác</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Quản lý nghiệp vụ</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Giai đoạn lộ trình &amp; kế hoạch xây dựng</h4>
<span class="text-xs text-gray-500">Develop the app</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Chúng ta xây dựng phần nào trước, và ai sẽ làm?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bao gồm</strong> Các giai đoạn suy ra từ thiết kế, cùng kế hoạch có thể rà soát trong đó mỗi bước nêu rõ trang, API, agent phụ trách và màn hình đích.</div>
<div><strong class="text-gray-900 block font-semibold">Dùng để</strong> Phát hành theo từng lát cắt, phê duyệt kế hoạch trước khi chạy bất kỳ tác vụ nào và theo dõi tiến độ từng bước.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Đối tượng:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Quản lý nghiệp vụ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Kiến trúc sư</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Lãnh đạo</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Báo cáo sẵn sàng cho production</h4>
<span class="text-xs text-gray-500">Production Hardening</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Hệ thống này đã đủ an toàn để đưa đến người dùng thật chưa?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bao gồm</strong> 39 bước kiểm tra trên 9 trụ cột kèm các phát hiện, điểm sẵn sàng và xếp hạng từ A&ndash;E, cùng nút Fix findings bàn giao qua MCP.</div>
<div><strong class="text-gray-900 block font-semibold">Dùng để</strong> Kiểm soát cổng phát hành, sắp xếp thứ tự ưu tiên sửa lỗi theo mức độ nghiêm trọng và lưu giữ bằng chứng kiểm định.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Đối tượng:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Bảo mật</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Lãnh đạo</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Kiến trúc sư</span>
</div>
</div>

</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="map">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tài liệu nào phát huy tác dụng ở giai đoạn nào</h2>

<p>Bản thiết kế không phải là tài liệu chỉ làm ở giai đoạn thiết kế rồi cất vào ngăn kéo. Phần lớn tài liệu tiếp tục đồng hành xuyên suốt quá trình xây dựng, kiểm thử và thay đổi.</p>

<div class="flex flex-wrap items-center gap-6 my-4 p-3.5 bg-gray-50/80 rounded-xl border border-gray-200/80 text-sm">
<span class="text-xs font-bold uppercase tracking-wider text-gray-500">Chú giải:</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span>
<strong class="text-gray-900 font-semibold">Chính:</strong> tài liệu dẫn dắt các quyết định ở giai đoạn này
</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span>
<strong class="text-gray-900 font-semibold">Hỗ trợ:</strong> được tham khảo hoặc đối chiếu kiểm tra
</span>
</div>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="bg-gray-50/90 border-b border-gray-200">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 text-left border-r border-gray-200">Tài liệu thiết kế</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">1 &middot; Khám phá &amp; định nghĩa</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">2 &middot; Thiết kế</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">3 &middot; Xây dựng</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">4 &middot; Kiểm thử &amp; kiểm chứng</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">5 &middot; Phát hành &amp; tăng cường</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center">6 &middot; Vận hành &amp; thay đổi</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Yêu cầu</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Bản đồ khái niệm</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Kiến trúc chức năng</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Luồng nghiệp vụ</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Quy tắc nghiệp vụ</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Vai trò &amp; quyền hạn</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="text-gray-300 font-light">&mdash;</span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Đối tượng dữ liệu</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Bản đồ tích hợp &amp; API</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Kiến trúc kỹ thuật &amp; sơ đồ</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Thiết kế giao diện</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Tài liệu yêu cầu</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Lộ trình &amp; kế hoạch xây dựng</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Báo cáo sẵn sàng cho production</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Hỗ trợ"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Chính"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="phases">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Sáu thời điểm bản thiết kế phát huy giá trị</h2>

<p>Với mỗi giai đoạn: bối cảnh quý vị đang ở đó, các tài liệu cần mở, cách thao tác với chúng và giá trị cả nhóm nhận lại. Các ảnh màn hình được lấy từ những dự án Think4Ever thực tế; nhấp vào bất kỳ ảnh nào để phóng to.</p>

<div class="space-y-12 mt-8">

<!-- Phase 1 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Giai đoạn 1 &middot; Khám phá &amp; Định nghĩa</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Biến mục tiêu nghiệp vụ thành phạm vi được cả nhóm ký duyệt</h3>
<p class="text-sm italic text-gray-600 mb-4">Quý vị có một ý tưởng, một bản tóm tắt hoặc backlog trên Jira, cùng một phòng đầy những người đang hình dung mỗi người một kiểu.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Viết mục tiêu dưới dạng kết quả đầu ra.</strong> &ldquo;Khách hàng có thể yêu cầu hoàn tiền, quản lý xem xét các trường hợp ngoại lệ, mọi quyết định đều hiển thị rõ với khách hàng.&rdquo; Đính kèm tài liệu đặc tả hoặc nhập từ Jira nếu có.</li>
<li><strong>Trả lời các câu hỏi của ThinkBrain</strong> trong bước Requirements Analysis. Dùng <em>Let AI decide</em> ở những điểm chưa chắc chắn và xem lại lựa chọn của AI sau.</li>
<li><strong>Cùng nhau rà soát bộ Yêu cầu được tạo ra</strong>: mục tiêu, vai trò, epic, user story. Bỏ chọn những gì nằm ngoài phạm vi, rồi nhấn Approve &amp; Build.</li>
<li><strong>Đọc to các quy tắc nghiệp vụ</strong> cùng chủ sở hữu nghiệp vụ. Đây là những quyết định thường bị bỏ sót hoặc ngầm hiểu nhất.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Giá trị nhận được</span>
Một định nghĩa sản phẩm rõ ràng, đã được phê duyệt để mọi tài liệu và mọi agent về sau cùng dựa vào. Bất đồng lộ diện ngay trong buổi rà soát, không phải đợi đến buổi demo cuối sprint.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/intent-objective.jpg" alt="Màn hình thiết kế ứng dụng hỏi ứng dụng cần đạt được gì, với ô mục tiêu nghiệp vụ và các thiết kế giải pháp dựng sẵn" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Bắt đầu từ kết quả.</strong> Ô nhập mục tiêu, cộng thêm 299 thiết kế giải pháp dựng sẵn để khởi đầu.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-review.jpg" alt="Màn hình rà soát yêu cầu liệt kê các user story kèm hộp chọn và nút Approve and Build" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Phê duyệt trước khi xây dựng bất cứ thứ gì.</strong> Vai trò, epic và user story, từng mục đều có thể chọn hoặc bỏ.</figcaption>
</figure>
</div>

<!-- Phase 2 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Giai đoạn 2 &middot; Thiết kế</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Nhìn thấy toàn bộ hệ thống trước khi chi tiền xây dựng</h3>
<p class="text-sm italic text-gray-600 mb-4">Yêu cầu đã được phê duyệt. Câu hỏi bây giờ là thiết kế đã đầy đủ, nhất quán và đủ điều kiện để xây dựng hay chưa.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Mở bảng tóm tắt Concept Ready.</strong> Bảng này thống kê những gì đã được tạo: khối khái niệm, đối tượng dữ liệu, luồng xử lý, quy tắc, tích hợp và vai trò.</li>
<li><strong>Đi qua từng luồng nghiệp vụ</strong> cho các hành trình chính. Kiểm tra xem mỗi quyết định đã có đủ cả nhánh thành công lẫn nhánh thất bại chưa, và mỗi bước có chạm đúng dữ liệu không.</li>
<li><strong>Tạo các màn hình UI</strong>, mỗi khối khái niệm một màn hình, và nhấp Preview Designs để bấm thử toàn bộ sản phẩm dưới dạng mô hình tương tác.</li>
<li><strong>Rà soát kiến trúc và đối tượng dữ liệu</strong> cùng trưởng nhóm kỹ thuật. Chỉnh sửa mọi điểm chưa ổn ngay tại đây qua trò chuyện hoặc sửa trực tiếp, khi chi phí sửa vẫn còn thấp.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Giá trị nhận được</span>
Góc nhìn 360 độ về ứng dụng trước khi lập trình: ý định nghiệp vụ, đặc tả kỹ thuật, giao diện trực quan và quy trình vận hành, tất cả liên kết với nhau để thay đổi ở một nơi sẽ phản ánh sang những nơi khác.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-ready.jpg" alt="Hộp thoại Concept Ready trên bản đồ khái niệm liệt kê số lượng khối khái niệm, đối tượng dữ liệu, luồng, quy tắc, tích hợp và vai trò" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Concept Ready.</strong> Với ví dụ lập kế hoạch hưu trí, có 75 mục trong bản thiết kế được tạo từ một đoạn mô tả ý định.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-flows.jpg" alt="Khung vẽ luồng nghiệp vụ hiển thị các bước quy trình và nhánh rẽ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Luồng nghiệp vụ</strong> kèm điểm quyết định và dữ liệu ở từng bước.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/ui-designs.jpg" alt="Thẻ UI Designs với lưới các màn hình đã được tạo" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Thiết kế UI,</strong> mỗi khối khái niệm một màn hình.</figcaption>
</figure>
</div>
</div>

<!-- Phase 3 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Giai đoạn 3 &middot; Xây dựng</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Cung cấp cho mọi agent lập trình cùng một bản đặc tả đã rà soát</h3>
<p class="text-sm italic text-gray-600 mb-4">Mã nguồn sắp được viết ra, có thể bởi nhiều người và nhiều agent cùng lúc.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Chọn công cụ xây dựng.</strong> Dùng các agent của Think4Ever ngay trên nền tảng, hoặc Claude Code, Cursor, Codex và các công cụ MCP khác bằng gói đăng ký riêng của quý vị. Dù chọn cách nào, bản thiết kế vẫn là bản đặc tả mà máy có thể đọc được.</li>
<li><strong>Kết nối agent một lần</strong> qua MCP &amp; Tools. Sau đó agent sẽ đọc trực tiếp khái niệm, luồng, quy tắc, đối tượng dữ liệu và màn hình thay vì tự đoán.</li>
<li><strong>Lập kế hoạch theo từng giai đoạn lộ trình.</strong> Chỉ đánh dấu các giai đoạn cần xây dựng ngay, nhấp Draft plan, rồi kiểm tra trang, API, dữ liệu, agent và màn hình đích của từng bước trước khi nhấn Confirm and run.</li>
<li><strong>Xây dựng từng màn hình một</strong> bám theo giao diện UI đã hoạch định. Những nhóm bỏ qua bước thiết kế UI thường để công cụ lập trình tự nghĩ ra màn hình, và chất lượng thể hiện ngay lập tức.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Giá trị nhận được</span>
Các agent triển khai một hệ thống đã được đặc tả rõ ràng chứ không phải tự bịa ra hệ thống. Trong một phiên Claude Code, agent đã tải một sơ đồ ERD 23 thực thể cùng các quy tắc định danh từ Think4Ever và lập trình bám theo chúng mà không cần giải thích lại.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-plan.jpg" alt="Hộp thoại xem xét kế hoạch liệt kê các bước xây dựng cùng trang, API và agent" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Xem xét kế hoạch.</strong> Mỗi bước đều nêu rõ phần nào được xây dựng và agent nào thực hiện. Không có gì chạy cho đến khi quý vị xác nhận.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-choice.jpg" alt="Hộp thoại chọn cách xây dựng với Claude Code, Cursor, Codex và Think4Ever Agents" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Agent của quý vị, bản thiết kế của chúng tôi.</strong> Công cụ bên ngoài không tốn credit Think4Ever.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/think-mcp.jpg" alt="Think MCP Server kết nối tới Claude Code, Codex, Cursor, VS Code, Gemini CLI và Devin" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Think MCP</strong> cung cấp bản thiết kế cho bất kỳ trình khách MCP nào.</figcaption>
</figure>
</div>
</div>

<!-- Phase 4 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Giai đoạn 4 &middot; Kiểm thử &amp; Kiểm chứng</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Kiểm thử theo những gì đã duyệt, không phải theo những gì đã code</h3>
<p class="text-sm italic text-gray-600 mb-4">Ứng dụng đã chạy. Nhưng một ứng dụng chạy được chỉ là kết quả của bước xây dựng, chưa phải bằng chứng mọi yêu cầu đã được đáp ứng.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Biến các luồng thành kịch bản kiểm thử.</strong> Tác nhân kích hoạt, chủ thể, các bước và nhánh thất bại của mỗi luồng chính là dàn ý kiểm thử dựng sẵn.</li>
<li><strong>Kiểm thử từng nhánh vi phạm của quy tắc.</strong> Quy tắc nêu rõ điều gì phải xảy ra khi bị phá vỡ (trả lỗi 400, xác thực lại, định dạng lại), nên kết quả kỳ vọng đã được viết sẵn.</li>
<li><strong>Kiểm tra quyền truy cập theo Vai trò &amp; quyền hạn,</strong> từng vai trò một.</li>
<li><strong>So sánh màn hình đã xây dựng với thiết kế UI,</strong> và ghi nhận các sai lệch thành tác vụ có gắn ngữ cảnh từ bản thiết kế.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Giá trị nhận được</span>
Một đường truy vết rõ ràng từ quy tắc đã phê duyệt đến kết quả kiểm thử. Ví dụ thực tế trên chính trang Think4Ever: khung thời gian hoàn tiền được duyệt là 24 giờ nhưng lại triển khai thành 48 giờ sẽ bị phát hiện trước khi phát hành, chứ không đợi đến khi khách hàng khiếu nại.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-rules.jpg" alt="Danh sách quy tắc nghiệp vụ hiển thị loại quy tắc, mức độ nghiêm trọng, giai đoạn, biểu thức, đối tượng và luồng liên kết cùng hành vi khi vi phạm" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Quy tắc nghiệp vụ, Petstore.</strong> &ldquo;Tên đăng nhập là khóa nghiệp vụ duy nhất&rdquo;: biểu thức <code>!exists(user, user.username)</code>, liên kết với đăng ký và hồ sơ, từ chối bằng mã 400 khi vi phạm.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/flow-detail.jpg" alt="Bảng chi tiết luồng nghiệp vụ với tác nhân kích hoạt, chủ thể và các bước đánh số" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Chi tiết luồng.</strong> Tìm kiếm &amp; khám phá thú cưng (Pet Search &amp; Discovery): kiểm tra trạng thái, truy vấn, trả về danh sách hoặc mã lỗi 400. Đó chính là một ca kiểm thử.</figcaption>
</figure>
</div>

<!-- Phase 5 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Giai đoạn 5 &middot; Phát hành &amp; Tăng cường bảo mật</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Quyết định phát hành hay dừng dựa trên bằng chứng</h3>
<p class="text-sm italic text-gray-600 mb-4">Ai đó phải ký duyệt phát hành. Ngày nay quyết định đó thường dựa vào cảm tính trên phần mã nguồn chưa ai rà soát trọn vẹn.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Chạy Production Hardening.</strong> Mỗi trụ cột có một agent rà soát đọc mô hình khái niệm, cây thư mục và mã nguồn, sau đó chấm điểm 39 hạng mục kiểm tra.</li>
<li><strong>Đọc phần tóm tắt trước.</strong> Phần này chỉ ra bản sửa cấp bách nhất bằng ngôn ngữ dễ hiểu ngay phía trên danh sách kiểm tra.</li>
<li><strong>Nhấp Fix findings</strong> để chuyển các mục kiểm tra chưa đạt sang cho các agent của Think4Ever hoặc agent của riêng quý vị qua MCP, rồi chạy kiểm tra lại.</li>
<li><strong>Tạo lại bộ tài liệu yêu cầu</strong> để các bản đặc tả bàn giao cho nhà tài trợ, khách hàng hoặc kiểm toán viên khớp đúng với bản phát hành.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Giá trị nhận được</span>
Điểm số sẵn sàng, xếp hạng và danh sách phát hiện có thể xuất ra và lưu trữ, thay vì chỉ là lời trấn an bằng miệng trong cuộc họp.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/readiness-report.jpg" alt="Báo cáo sẵn sàng cho production của Natter với điểm 57, hạng D, 2 mục không đạt, 15 cảnh báo, 5 mục đạt và danh sách kiểm tra bảo mật" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Báo cáo sẵn sàng của Natter.</strong> 86 tệp được rà soát trong chưa đầy sáu phút: 57 điểm, Hạng D. Phát hiện hàng đầu, SEC-03, là thiếu phân quyền phía máy chủ: bất kỳ người dùng nào đã kết nối đều có thể mạo danh người khác.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-docs.jpg" alt="Trang Requirements Documents với các thẻ Concept Summary, Functional Specification, Technical Specification và Database Design" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Tài liệu yêu cầu</strong>, mỗi tài liệu đều có nút Open và Rebuild, được tạo lại từ bản thiết kế hiện tại.</figcaption>
</figure>
</div>

<!-- Phase 6 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Giai đoạn 6 &middot; Vận hành &amp; Thay đổi</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Thay đổi hệ thống hiện có mà không làm hỏng nó</h3>
<p class="text-sm italic text-gray-600 mb-4">Ứng dụng đang chạy thực tế, hoặc được bàn giao lại, và những người viết ra nó có thể đã rời đi. Mọi thay đổi đều tiềm ẩn rủi ro.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Lập bản đồ mã nguồn.</strong> Chọn Analyze existing code, trỏ tới kho mã nguồn và nhánh cần phân tích. Kho mã nguồn gốc không bị chỉnh sửa.</li>
<li><strong>Làm quen hệ thống bằng bản tóm tắt.</strong> Thành viên mới đọc phần tóm tắt màn hình và luồng nghiệp vụ trước, sau đó mới xem kiến trúc. Nhanh hơn rất nhiều so với việc đọc mã nguồn.</li>
<li><strong>Hoạch định thay đổi ngay trong bản thiết kế.</strong> Chỉnh sửa khối chức năng, các mục con, kết nối hoặc giai đoạn của khối đó, rồi kiểm tra xem thay đổi chạm tới những luồng, quy tắc và đối tượng nào.</li>
<li><strong>Quét lại sau các thay đổi bên ngoài.</strong> Nếu mã nguồn thay đổi bên ngoài Think4Ever, một lượt quét mới sẽ đưa bản thiết kế đồng bộ trở lại.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Giá trị nhận được</span>
Khôi phục tài liệu cho những hệ thống vốn không có tài liệu, rút ngắn thời gian tiếp nhận cho nhân sự mới và kiểm tra tác động của thay đổi trước khi hợp nhất mã nguồn.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-map.jpg" alt="Kiến trúc màn hình và khối của OpenAPI Petstore được nhóm theo mô-đun cùng hành trình khách hàng" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Petstore, được lập bản đồ từ mã nguồn.</strong> Bốn mô-đun và hành trình khách hàng: cấp quyền, duyệt xem, xem thú cưng, đặt và quản lý đơn hàng.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/tech-architecture.jpg" alt="Kiến trúc kỹ thuật ứng dụng với các thành phần được nhóm theo từng tầng" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Kiến trúc kỹ thuật</strong> theo từng tầng, mỗi khối liên kết trực tiếp tới tệp mã nguồn của nó.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/edit-block.jpg" alt="Hộp thoại Edit Block với giai đoạn, các mục và kết nối" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Chỉnh sửa một khối</strong>: giai đoạn, các mục và kết nối.</figcaption>
</figure>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="personas">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Cùng một bản thiết kế, cú nhấp đầu tiên khác nhau</h2>

<p>Các chân dung người dùng bám theo bản dự thảo Giá trị và Khác biệt hóa của dự án. Mỗi thẻ cho biết người đó thực sự đang muốn hỏi điều gì, nên mở tài liệu nào trước tiên, một thói quen kiểm tra ngắn gọn và kết quả họ có thể khẳng định sau đó.</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Lãnh đạo doanh nghiệp &middot; CEO, CIO, CTO, CFO</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Chúng ta có đang kiểm soát được chất lượng và thu hồi giá trị tương xứng với chi phí phát triển bằng AI không?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Mở trước tiên:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Báo cáo sẵn sàng cho production</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Tài liệu yêu cầu</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Giai đoạn lộ trình</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Kiểm tra điểm sẵn sàng và xếp hạng trên từng ứng viên phát hành.</li>
<li>Đọc Tóm tắt khái niệm đối với các chương trình do mình bảo trợ.</li>
<li>Yêu cầu cung cấp các giai đoạn lộ trình trước khi duyệt ngân sách, không phải sau đó.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Kết quả:</strong> Một hồ sơ được quản trị thống nhất xuyên suốt các nhóm, nhà cung cấp và agent; tri thức ở lại với công ty; bằng chứng sẵn sàng khi kiểm toán viên hoặc khách hàng yêu cầu.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Mở rộng phát triển bằng AI mà không đánh mất quyền kiểm soát đối với sản phẩm được tạo ra.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Quản lý nghiệp vụ &middot; Product owner, BA, quản lý bàn giao</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Sản phẩm phát hành có khớp với những gì chúng ta đã phê duyệt không?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Mở trước tiên:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Yêu cầu</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Luồng nghiệp vụ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Quy tắc nghiệp vụ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Thiết kế giao diện</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Phê duyệt yêu cầu và bỏ chọn những mục nằm ngoài phạm vi.</li>
<li>Đi qua các luồng chính và bấm thử bản xem trước UI cùng các bên liên quan.</li>
<li>Rà soát mức độ nghiêm trọng và hành vi khi vi phạm của từng quy tắc, rồi phê duyệt kế hoạch xây dựng theo giai đoạn.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Kết quả:</strong> Sản phẩm phát hành khớp với nội dung đã duyệt, giảm bất ngờ vào phút chót và có đường truy vết rõ từ quy tắc tới mã nguồn.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Phê duyệt ý định. Chắc chắn rằng nó đã được xây dựng đúng.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Kiến trúc sư &middot; Trưởng nhóm kỹ thuật</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Làm sao giữ thiết kế nguyên vẹn khi có tới mười agent đang cùng viết mã?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Mở trước tiên:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Kiến trúc kỹ thuật</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Đối tượng dữ liệu</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Bản đồ tích hợp</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Bản đồ khái niệm</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Rà soát kiến trúc theo tầng và sơ đồ ERD trước khi bắt đầu xây dựng.</li>
<li>Kết nối các agent của cả nhóm qua MCP để chúng đọc cùng một bộ giao ước.</li>
<li>Kiểm tra tác động trong bản thiết kế trước khi duyệt thay đổi; chạy tăng cường bảo mật (hardening) trước mỗi đợt phát hành.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Kết quả:</strong> Kiến trúc được thực thi thực chất chứ không chỉ nằm trên giấy, cùng quy trình tái cấu trúc và hiện đại hóa an toàn cho các hệ thống kế thừa.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Kiến trúc của quý vị, được tuân thủ đồng bộ trên mọi agent.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Lập trình viên</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Tại sao tôi cứ phải giải thích lại sản phẩm này cho từng agent một?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Mở trước tiên:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Bản đồ khái niệm &amp; tóm tắt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Đối tượng dữ liệu</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Quy tắc nghiệp vụ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Thiết kế giao diện</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Kết nối Claude Code, Cursor hoặc Codex với dự án một lần duy nhất.</li>
<li>Yêu cầu agent tải khái niệm, lược đồ dữ liệu và quy tắc trước khi viết mã.</li>
<li>Trên kho mã nguồn kế thừa, hãy đọc tóm tắt khối và các luồng trước.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Kết quả:</strong> Giảm việc nhắc lại yêu cầu và sửa đi sửa lại, agent ngừng tự bịa lược đồ dữ liệu và lập trình viên nhanh chóng nắm bắt mã nguồn lạ mà không cần đọc từng dòng.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Ngừng giải thích lại sản phẩm của quý vị cho từng agent.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">QA &middot; Bảo mật &middot; Rủi ro &amp; Tuân thủ</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Phần này vốn được thiết kế để làm gì, và tôi có chứng minh được nó hoạt động đúng không?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Mở trước tiên:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Luồng nghiệp vụ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Quy tắc nghiệp vụ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Vai trò &amp; quyền hạn</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Báo cáo sẵn sàng</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Rút ra ca kiểm thử từ các nhánh thất bại của luồng và các vi phạm quy tắc.</li>
<li>Kiểm thử quyền truy cập cho từng vai trò theo ma trận phân quyền.</li>
<li>Sử dụng sơ đồ DFD, sơ đồ bảo mật và báo cáo tăng cường bảo mật (hardening) làm bằng chứng rà soát.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Kết quả:</strong> Có sẵn tài liệu, luồng dữ liệu và quy tắc liên kết cho cả những phần mã không phải do họ viết, cùng các phát hiện được xếp hạng theo mức độ nghiêm trọng.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Rà soát toàn bộ hệ thống, không chỉ từng bản diff.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Đối tác tư vấn &amp; triển khai</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Làm sao tôi bàn giao một kết quả được quản trị chặt chẽ và chuyển giao gọn gàng?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Mở trước tiên:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Kiến trúc chức năng</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Tài liệu yêu cầu</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Kế hoạch xây dựng</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Lập bản đồ hệ thống hiện có của khách hàng ngay trong tuần đầu tiên.</li>
<li>Thống nhất phạm vi và các giai đoạn ngay trên bản thiết kế, không phải trên slide.</li>
<li>Bàn giao bản thiết kế cùng bộ đặc tả đã tạo lại đi kèm với mã nguồn.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Kết quả:</strong> Một phương pháp bàn giao có thể lặp lại và đóng gói thành kết quả đầu ra cho khách hàng, với tri thức được chuyển giao trọn vẹn.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Thấu hiểu, mã hóa thành thiết kế, xây dựng, quản trị.&rdquo;</p>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="examples">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ba dự án, từ đầu đến cuối</h2>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#1D63E0]/20">Từ ý định</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Ứng dụng lập kế hoạch hưu trí AI</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Một đoạn mô tả ngắn: ứng dụng lập kế hoạch hưu trí cá nhân tư vấn như một chuyên gia ngân hàng đầu tư chuyên nghiệp. Sau bước khám phá đầy đủ và một lần phê duyệt, ThinkBrain đã tạo ra bản thiết kế dưới đây.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">23</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">khối</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">20</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">đối tượng dữ liệu</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">luồng</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">9</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">quy tắc</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">8</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">tích hợp</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">vai trò</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">23 màn hình, từ Đăng nhập đến Mô hình hóa kịch bản và Bảng điều khiển quản trị qua ba giai đoạn lộ trình. Các agent đã hoàn thành kế hoạch 22 bước để ra mắt ứng dụng.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#FF7A1A]/20">Từ mã nguồn hiện có</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">OpenAPI Petstore</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Một API Spring Boot công khai cho thú cưng, đơn hàng và người dùng, được nhập từ GitHub (26 tệp). Chưa từng có tài liệu thiết kế nào được viết; Think4Ever đã khôi phục lại hoàn chỉnh.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">màn hình</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">luồng</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">quy tắc</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">6</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">đối tượng</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">vai trò</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">mô-đun</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Các quy tắc như &ldquo;Tên đăng nhập là duy nhất&rdquo; và &ldquo;Token phiên hết hạn sau 1 giờ&rdquo; được khôi phục trực tiếp thành ngôn ngữ tự nhiên để xác nhận.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">Production hardening</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Ứng dụng nhắn tin Natter</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Một giao diện nhắn tin React được xây dựng bằng Lovable. Nhìn bên ngoài tưởng chừng đã hoàn thiện. Nhưng kết quả đánh giá mức độ sẵn sàng cho thấy điều hoàn toàn ngược lại.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">57</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">mức sẵn sàng</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">D</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">xếp hạng</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">86</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">tệp</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">2</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">không đạt</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">15</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">cảnh báo</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">5</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">đạt</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Danh tính hoàn toàn do phía client gửi lên, nên bất kỳ ai cũng có thể mạo danh người khác. Vấn đề được giao thẳng cho một agent xử lý qua Fix findings.</p>
</div>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/structure-map.jpg" alt="Bản đồ cấu trúc dự án được điền dần theo từng miền nghiệp vụ khi phân tích mã nguồn" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Bản đồ cấu trúc</strong> được điền theo từng miền nghiệp vụ trong lúc Petstore đang được phân tích.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/block-summary.jpg" alt="Tóm tắt bằng ngôn ngữ tự nhiên của một màn hình: vị trí trong hệ thống và đối tượng sử dụng" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Tóm tắt khối</strong>: quý vị có thể làm gì ở đây, ai sử dụng nó và những điều cần biết.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/data-objects.jpg" alt="Các đối tượng dữ liệu Pet, User, Order, Category và Tag cùng các mối quan hệ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Đối tượng dữ liệu</strong>: Pet, User, Order, Category, Tag.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/technical-diagrams.jpg" alt="Thư viện Technical Diagrams gồm các thẻ sơ đồ ngăn xếp, bảo mật, hạ tầng, ERD, DFD và các sơ đồ khác" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Thư viện <strong>sơ đồ kỹ thuật</strong> (Dev mode).</figcaption>
</figure>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="value">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Điều gì thay đổi khi các tài liệu thiết kế luôn sống</h2>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200/90 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="border-b border-gray-200 bg-gray-50/90">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 border-r border-gray-200 w-1/5">Thời điểm</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-700 border-r border-gray-200 w-2/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-gray-400"></span>
<span>Khi không có bản thiết kế sống</span>
</div>
</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-[#1D63E0] w-2/5 bg-[#1D63E0]/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-[#1D63E0]"></span>
<span>Khi có tài liệu thiết kế của Think4Ever</span>
</div>
</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Khởi động</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Yêu cầu nằm rải rác trong slide và ticket, mỗi nhóm hiểu một kiểu</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Mục tiêu, vai trò, epic và story được phê duyệt làm gốc cho mọi tài liệu về sau</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Rà soát thiết kế</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Sơ đồ vẽ một lần rồi lỗi thời ngay ở sprint kế tiếp</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Mô hình khái niệm, luồng, dữ liệu và màn hình được tạo đồng bộ và luôn kết nối với nhau</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Phiên làm việc của agent</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Phần đầu mỗi phiên phải mất công mô tả lại mô hình dữ liệu và các quy tắc</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Agent tải lược đồ, quy tắc và màn hình qua MCP rồi xây dựng bám theo chúng</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Kiểm thử</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Ca kiểm thử được suy ngược lại từ phần mã nguồn đã viết</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Ca kiểm thử lấy trực tiếp từ các luồng đã duyệt và các nhánh vi phạm quy tắc</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Phát hành</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Quyết định phát hành dựa trên cảm giác yên tâm</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Điểm sẵn sàng, xếp hạng và danh sách phát hiện có thứ tự, kèm tác vụ sửa chuyển thẳng cho agent</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Thay đổi &amp; tiếp nhận</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Đọc mã nguồn rồi hỏi những người còn lại trong dự án</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Đọc tóm tắt và luồng xử lý, kiểm tra tác động trong bản thiết kế và quét lại để luôn đồng bộ</td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Nguồn và ghi chú</h2>

<ul class="list-disc pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Mô tả tài liệu:</strong> tài liệu think4ever.com (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Tạo dự án mới</a>, <a href="/docs/introduction/" class="text-blue-600 hover:underline">Giới thiệu Designer</a>), Sổ tay người dùng Think4Ever v1.1 và các hướng dẫn thực hành <a href="/vi/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Xây dựng ứng dụng từ ý định</a>, <a href="/vi/tutorials/turn-existing-code-into-a-living-blueprint/" class="text-blue-600 hover:underline">Biến mã nguồn hiện có thành Bản Thiết Kế Sống</a> và <a href="/vi/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Thiết kế trong Think, lập trình trong Claude</a>.</li>
<li><strong>Ví dụ và số liệu:</strong> Trích từ các hướng dẫn trên, sách trắng Production Hardening (Natter) và sách trắng <em>Một bản đặc tả, mọi agent</em> (phiên làm việc Claude Code). Ví dụ hoàn tiền 24 giờ so với 48 giờ được lấy từ trang Cách hoạt động của think4ever.com.</li>
<li><strong>Chân dung, kết quả và thông điệp:</strong> Lấy từ bản dự thảo Giá trị và Khác biệt hóa của dự án. Thói quen sử dụng theo vai trò và bản đồ theo giai đoạn là các khuyến nghị được biên soạn cho hướng dẫn này, không phải hành vi tự động của sản phẩm.</li>
<li><strong>Ảnh chụp màn hình:</strong> Ảnh chụp sơ đồ kỹ thuật và tài liệu yêu cầu được lấy từ sổ tay người dùng và hiển thị giao diện Dev mode trước đây.</li>
</ul>
</section>

</div>
