---
title: "Xây bảng điều khiển chỉ số tăng trưởng cùng Cursor"
description: "Thiết kế hệ thống trong think4ever, trao bản tóm tắt xây dựng cho Cursor và đối chiếu kết quả. Cách chúng tôi dựng bảng chỉ số tăng trưởng trong hai ngày."
date: "17 tháng 11, 2026"
readTime: "8 phút đọc"
category: "Sản phẩm"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Mọi công cụ nội bộ tại think4ever đều bắt đầu từ một bản thiết kế trong think4ever và kết thúc bằng mã nguồn do một agent lập trình AI viết. Chúng tôi thiết kế hệ thống trong think4ever, sau đó trao bản tóm tắt xây dựng cho đúng agent phù hợp với công việc: Codex, Claude hoặc, như trong bài viết này, Cursor.</p>
<p class="mt-4">Dưới đây là một ví dụ thực tế: bảng điều khiển mà đội ngũ lãnh đạo của chúng tôi sử dụng để theo dõi mức độ tăng trưởng của think4ever. Quy trình này đi theo đúng mô hình trong hướng dẫn <a href="/vi/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Thiết kế trên Think, lập trình trên Codex</a>, chỉ khác ở chỗ Cursor là bên viết mã.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="Bảng điều khiển hoàn chỉnh: mọi nguồn dữ liệu quy tụ tại một nơi." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Bảng điều khiển hoàn chỉnh: mọi nguồn dữ liệu quy tụ tại một nơi.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vấn đề: số liệu của chúng tôi nằm rải rác ở tám nơi</h2>
<p>Dữ liệu tăng trưởng của chúng tôi bị phân tán qua tám công cụ khác nhau, mỗi công cụ đo một phần của phễu chuyển đổi với số liệu chồng chéo và không có cách dễ dàng để khử trùng lặp. Ban lãnh đạo muốn một góc nhìn thống nhất về hiệu quả thu hút người dùng, chuyển đổi và những điểm nghẽn lớn nhất, xuyên suốt từ lúc người dùng nhìn thấy quảng cáo tới lúc tạo dự án.</p>
<p class="mt-4">Vì vậy, chúng tôi đặt mục tiêu xây dựng một bảng điều khiển duy nhất có khả năng:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Theo dõi số tài khoản mới mỗi tháng và toàn bộ phễu, từ lượt hiển thị quảng cáo tới lượt tạo dự án</li>
<li>Hiển thị chi phí quảng cáo theo nền tảng và lượt truy cập trang đích theo từng kênh</li>
<li>Kéo dữ liệu từ HubSpot, Google Analytics 4, Google Tag Manager, PostHog, Microsoft Clarity, Meta, LinkedIn và Google Ads</li>
<li>Chỉ cho phép thành viên trong đội ngũ đăng nhập thông qua cơ chế đăng nhập một lần (SSO) của công ty</li>
</ul>
<p class="mt-4">Bên trong ứng dụng, mỗi người thuộc một trong ba vai trò sau:</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Vai trò</th><th class="py-3 px-4 font-bold border-b border-gray-200">Đối tượng</th><th class="py-3 px-4 font-bold border-b border-gray-200">Quyền hạn</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">Nhóm xây dựng bảng điều khiển</td><td class="py-3 px-4">Toàn quyền: kết nối và đồng bộ nguồn dữ liệu, chỉnh sửa dữ liệu và chuẩn bị chỉ số cho ban lãnh đạo</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Read</td><td class="py-3 px-4">Ban lãnh đạo và những ai cần xem số liệu</td><td class="py-3 px-4">Xem mọi chỉ số</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Ads</td><td class="py-3 px-4">Đội ngũ tiếp thị</td><td class="py-3 px-4">Mọi quyền của vai trò chỉ đọc, cộng thêm công cụ nạp quảng cáo: tải lên một lần và xuất bản đồng thời tới Meta, LinkedIn và Google Ads</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Bước 1: Thiết kế trong think4ever</h2>
<p>Chúng tôi không bắt đầu ngay trong trình soạn thảo mã. Chúng tôi bắt đầu trong think4ever bằng chế độ Design from intent (Thiết kế từ ý định).</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>Mô tả mục tiêu.</strong> Chúng tôi ghi ra các chỉ số cần theo dõi, cách chia nhóm hiển thị, đối tượng sử dụng bảng điều khiển và tiêu chí xác định “hoàn thành”.</li>
<li><strong>Chốt các quyết định lớn trước tiên.</strong> think4ever chủ động nêu ra các câu hỏi mở ngay từ đầu: tần suất làm mới dữ liệu, loại cơ sở dữ liệu sử dụng, định nghĩa người dùng hoạt động và cách kết nối từng nguồn dữ liệu.</li>
<li><strong>Trả lời các câu hỏi về yêu cầu.</strong> Qua ba vòng hỏi đáp, chúng tôi chốt định nghĩa chỉ số, khoảng ngày và quy tắc truy cập. Chúng tôi chỉ để AI tự quyết định ở những lựa chọn không quá quan trọng.</li>
<li><strong>Phê duyệt bản thiết kế.</strong> Chúng tôi rà soát mục tiêu, vai trò, quy tắc, quy trình làm việc và quyết định kỹ thuật, sau đó nhấn Approve &amp; Build (Phê duyệt &amp; Xây dựng).</li>
<li><strong>Rà soát các màn hình.</strong> think4ever sinh ra cả chín màn hình, từ đăng nhập tới ghi chú dòng thời gian. Chúng tôi kiểm tra trong Preview Designs (Xem trước thiết kế) và xử lý các thiếu sót trước khi có bất kỳ dòng mã nào.</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="Yêu cầu: mục tiêu, vai trò và tính năng được thống nhất trước khi viết mã." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Yêu cầu: mục tiêu, vai trò và tính năng được thống nhất trước khi viết mã.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="Bản thiết kế trong think4ever: từng màn hình và từng khối của bảng điều khiển." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Bản thiết kế trong think4ever: từng màn hình và từng khối của bảng điều khiển.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="Chín màn hình được tạo sẵn sàng để rà soát." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Chín màn hình được tạo sẵn sàng để rà soát.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="Màn hình Data Sources (Nguồn dữ liệu) như đã thiết kế trong think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Màn hình Data Sources (Nguồn dữ liệu) như đã thiết kế trong think4ever.</figcaption>
</figure>
<p class="mt-4">Kết quả là một nguồn chân lý duy nhất: mọi chỉ số đều được định nghĩa rõ và mọi màn hình đều đã thống nhất. Chính điều đó giúp bước tiếp theo diễn ra rất nhanh.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Bước 2: Trao bản thiết kế cho Cursor</h2>
<p>Khi thiết kế đã được phê duyệt, chúng tôi giao cho Cursor viết mã. Cursor đọc thiết kế trực tiếp từ think4ever qua MCP nên không có chi tiết nào bị thất lạc như khi sao chép dán đặc tả thủ công. Bộ <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">tài liệu Think MCP</a> của chúng tôi giải thích chi tiết cách kết nối Claude, Codex và Cursor.</p>
<p class="mt-4"><strong>Kết nối Cursor một lần duy nhất.</strong> Trong dự án, mở MCP &amp; Tools và tạo một access token. Thêm máy chủ think4ever vào phần cài đặt MCP của Cursor, khởi động lại Cursor và kiểm tra xem các công cụ think4ever đã tải lên chưa. Các bước giống hệt như trong hướng dẫn <a href="/vi/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Thiết kế trên Think, lập trình trên Codex</a>.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="think4ever cung cấp sẵn đoạn cấu hình cho Cursor. Token của quý vị chỉ hiển thị một lần." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever cung cấp sẵn đoạn cấu hình cho Cursor. Token của quý vị chỉ hiển thị một lần.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="think4ever đã kết nối trong Cursor." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever đã kết nối trong Cursor.</figcaption>
</figure>
<p class="mt-4"><strong>Sao chép bản tóm tắt xây dựng.</strong> Trong UI Designs, nhấp Build UI và sao chép bản tóm tắt. Bản tóm tắt chỉ dẫn agent tải bản khái niệm, yêu cầu kỹ thuật và thiết kế màn hình trước khi viết bất kỳ dòng mã nào.</p>
<p class="mt-4"><strong>Bắt đầu trong một thư mục trống.</strong> Chúng tôi mở một thư mục mới tinh trong Cursor, dán bản tóm tắt và để Cursor tự kéo bản thiết kế về.</p>
<p class="mt-4">Từ đó, Cursor xây dựng ứng dụng Node.js và Express với cơ sở dữ liệu MySQL cùng giao diện front-end bằng JavaScript thuần. Nó kết nối đầy đủ các nguồn dữ liệu và dựng từng màn hình bám sát các thiết kế đã phê duyệt. Quá trình xây dựng chạy trong Cursor nên không tiêu tốn credit think4ever nào.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Cursor đang xây dựng bảng điều khiển từ bản thiết kế think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor đang xây dựng bảng điều khiển từ bản thiết kế think4ever.</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">Đưa mã nguồn quay lại nền tảng</h3>
<p>Để giữ thiết kế và mã nguồn luôn đồng bộ, chúng tôi kết nối dự án với GitHub thông qua tính năng quản lý phiên bản của think4ever. Chỉ một lệnh push từ Cursor và một lượt pull trong think4ever, nền tảng liền đọc lại mã nguồn và lập bản đồ những gì Cursor đã xây dựng.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="Mã nguồn của bảng điều khiển trên GitHub." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Mã nguồn của bảng điều khiển trên GitHub.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="think4ever đọc lại mã nguồn và ánh xạ về bản thiết kế." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever đọc lại mã nguồn và ánh xạ về bản thiết kế.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="Cách các mảnh ghép kết nối: mọi nguồn dữ liệu đều đổ về một cơ sở dữ liệu chung trước khi bảng điều khiển đọc lên." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cách các mảnh ghép kết nối: mọi nguồn dữ liệu đều đổ về một cơ sở dữ liệu chung trước khi bảng điều khiển đọc lên.</figcaption>
</figure>
<p class="mt-4">think4ever cũng kiểm tra mã nguồn dựa trên bộ quy tắc xây dựng của riêng chúng tôi. Nó phát hiện toàn bộ các API route đang nằm trong một tệp máy chủ duy nhất thay vì tách thành các thư mục riêng. Điều đó tạm chấp nhận được đối với một công cụ nội bộ ở thời điểm hiện tại, và đợt rà soát tăng cường bảo mật (hardening) cho production sẽ cho chúng tôi biết khi nào cần tách chúng ra trước khi hệ thống phình to.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Bước 3: Đối chiếu kết quả với bản thiết kế</h2>
<p>Vì bản thiết kế nằm trong think4ever, câu hỏi “đã xong chưa?” luôn có câu trả lời rõ ràng. Chúng tôi yêu cầu Cursor kiểm tra lại thành quả của chính nó dựa trên bản thiết kế:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Mỗi màn hình trong phần thiết kế đều đã có trang tương ứng</li>
<li>Các định nghĩa chỉ số trong mã nguồn khớp với những gì đã thống nhất</li>
<li>Phân quyền được thực thi chuẩn xác: vai trò chỉ đọc không thể sửa dữ liệu hay đồng bộ nguồn</li>
<li>Mọi biểu đồ đều có trạng thái trống, đang tải và báo lỗi</li>
<li>Bộ kiểm thử và quá trình build đều thành công trên bản checkout sạch</li>
</ul>
<p class="mt-4">Khi mã nguồn bị lệch, chúng tôi không tranh cãi với agent. Chúng tôi chỉ yêu cầu nó tải lại các màn hình và quy tắc liên quan từ think4ever rồi vá đúng phần thiếu hụt. Khi muốn thay đổi yêu cầu, chúng tôi sửa trên bản thiết kế trước, sau đó để Cursor dựng lại từ bản tóm tắt mới.</p>
<p class="mt-4">Tính từ câu prompt đầu tiên cho tới khi có bảng điều khiển được cả đội sử dụng hằng ngày chỉ mất vỏn vẹn hai ngày, đã bao gồm những chỉnh sửa song song từ các thành viên khác.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Một thiết kế, nhiều agent lập trình</h2>
<p>Bảng điều khiển này không phải trường hợp ngoại lệ. Mọi công cụ nội bộ chúng tôi xây dựng đều đi theo cùng một vòng lặp: thiết kế trong think4ever, xây dựng bằng agent lập trình AI phù hợp nhất và đối chiếu kết quả với thiết kế.</p>
<p class="mt-4">Cách làm này cho phép chúng tôi chọn agent theo từng dự án mà không phải thay đổi quy trình làm việc: dùng Cursor khi muốn ở nguyên trong trình soạn thảo, Codex cho các phiên chạy tự động kéo dài, và Claude để rà soát công cụ nhằm tìm lỗ hổng logic. Để dùng Claude Code làm công cụ xây dựng thay thế, hãy xem hướng dẫn <a href="/vi/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Thiết kế trên Think, lập trình trên Claude</a>. Bản thiết kế, các quy tắc và danh mục kiểm tra vẫn giữ nguyên.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="Một bản thiết kế duy nhất trong think4ever nuôi dữ liệu cho mọi agent lập trình." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Một bản thiết kế duy nhất trong think4ever nuôi dữ liệu cho mọi agent lập trình.</figcaption>
</figure>
<p class="mt-4">Các công cụ khác chúng tôi xây dựng theo cách này bao gồm công cụ cho chương trình early builders và Research Hub dùng để theo dõi những gì đã hoàn thành và những gì còn thiếu.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Những bài học rút ra</h2>
<p><strong>Định nghĩa chỉ số trước khi viết mã.</strong> Phần lớn lỗi trên bảng điều khiển là lỗi do hiểu sai định nghĩa. Việc chốt rõ thế nào là một người dùng hoạt động ngay ở bước yêu cầu đã giúp chúng tôi tránh phải làm lại rất nhiều.</p>
<p class="mt-4"><strong>Thay đổi bản thiết kế, đừng sửa chắp vá qua prompt.</strong> Khi cần điều chỉnh điều gì, hãy cập nhật ngay trong think4ever và dựng lại. Bản thiết kế phải luôn là nguồn chân lý duy nhất.</p>
<p class="mt-4"><strong>Giữ bản tóm tắt xây dựng luôn mới.</strong> Hãy sao chép lại mỗi khi quý vị sửa thiết kế hoặc chuyển dự án, nếu không agent sẽ làm việc dựa trên phiên bản cũ.</p>
<p class="mt-4"><strong>Bảo vệ token như mật khẩu.</strong> Giữ chúng tách biệt khỏi mã nguồn và ảnh chụp màn hình, đồng thời thu hồi ngay mọi token bị rò rỉ.</p>
<p class="mt-4"><strong>Dùng mỗi công cụ cho đúng sở trường của nó.</strong> Hiện có nhiều AI agent hơn bao giờ hết. Mấu chốt là biết agent nào hợp với việc nào và kết nối chúng lại. think4ever giúp việc kết nối đó trở nên dễ dàng và giữ cho ngữ cảnh không bao giờ bị thất lạc.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tự mình trải nghiệm</h2>
<p>Hãy chọn một công cụ nội bộ mà quý vị vẫn còn trì hoãn lâu nay. Thiết kế nó trong think4ever, kết nối agent lập trình yêu thích và để nó xây dựng từ bản tóm tắt. Quý vị có thể <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">bắt đầu miễn phí</a> với 500 credit.</p>
<p class="mt-4">Muốn xem hướng dẫn từng bước chi tiết? Hãy xem bài hướng dẫn <a href="/vi/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Thiết kế trên Think, lập trình trên Codex</a>. Các bước thực hiện áp dụng tương tự cho Cursor.</p>
</section>
</div>