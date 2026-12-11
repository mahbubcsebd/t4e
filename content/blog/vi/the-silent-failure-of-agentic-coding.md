---
title: "Trôi đặc tả: Thất bại thầm lặng của lập trình agentic"
description: "Ngữ cảnh chưa đồng nghĩa với tuân thủ: vì sao agent lập trình cần thiết kế làm khung ràng buộc và cách Gap Analysis đưa mã nguồn về đúng ý định."
date: "23 tháng 11, 2026"
readTime: "6 phút đọc"
category: "Sản phẩm"
author: "Sunil Kishen"
image: "/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Việc cung cấp cho một agent lập trình ngữ cảnh chi tiết — thậm chí là cả một bản thiết kế hoàn chỉnh — không đồng nghĩa với việc nó sẽ xây dựng đúng ứng dụng mà quý vị mong muốn. Nó sẽ xây dựng một thứ chạy được, trong khi âm thầm trượt khỏi đặc tả. Chúng tôi gọi hiện tượng này là “trôi đặc tả” (spec drift), và agent sẽ không phải là bên chủ động báo cho quý vị biết điều đó.</p>
<p class="mt-4">Chúng tôi xây dựng think4ever Gap Analysis (Phân tích khoảng cách) — tính năng mới nhất của nền tảng — để phát hiện vấn đề này. Dưới đây là những gì công cụ đã tìm thấy trên một dự án thực tế.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Những gì chúng tôi phát hiện</h2>
<p>Chúng tôi kết nối một dự án khách hàng thực tế vào Claude Code thông qua máy chủ Think MCP. Toàn bộ bản thiết kế đã sẵn sàng để agent đọc: hơn 100 màn hình, 34 luồng nghiệp vụ, 92 quy tắc nghiệp vụ, 26 vai trò và 126 đối tượng dữ liệu. Claude Code đã đọc bản thiết kế và xây dựng ứng dụng theo từng giai đoạn.</p>
<p class="mt-4">Sau đó chúng tôi đo lường mã nguồn đối chiếu với bản thiết kế. Lượt phân tích đầu tiên của một giai đoạn chỉ tìm thấy 72% thiết kế nằm trong mã nguồn. Lượt phân tích đầu tiên của giai đoạn tiếp theo chỉ đạt 8%.</p>
<p class="mt-4">Đây không phải lỗi do prompt yếu hay thiếu đặc tả. Agent có đầy đủ mọi thông tin. Những khoảng trống lại thuộc loại trông như đã xong nhưng thực ra chưa xong:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Màn hình và trường dữ liệu bị thiếu, trong khi các màn hình chính vẫn chạy bình thường.</li>
<li>Các luồng nghiệp vụ chỉ dừng ở kịch bản lý tưởng; các ngoại lệ, bước phê duyệt và các bước sau đó hoàn toàn chưa được xây dựng.</li>
<li>Quy tắc nghiệp vụ không được thực thi, dù chúng nằm ngay trong bản thiết kế mà agent đã đọc.</li>
<li>Các hàm mang đúng tên nhưng phần thân rỗng, trông cứ như đã hoàn thiện trong bản tóm tắt.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vì sao hiện tượng này xảy ra</h2>
<p>Đây không phải khuyết điểm của riêng một công cụ nào. Đó là cách các agent lập trình hiện nay vận hành:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Chúng tối ưu cho trạng thái “chạy được”.</strong> Trình biên dịch, bài kiểm thử và trình duyệt báo cho agent biết mã chạy được. Không có gì báo cho nó biết mã đã đầy đủ hay chưa.</li>
<li><strong>Ngữ cảnh trôi đi khiến mã nguồn trượt khỏi đặc tả.</strong> Một bản thiết kế thực tế có kích thước rất lớn. Trong một phiên làm việc kéo dài, nhiều phần của thiết kế trôi khỏi bộ nhớ làm việc của agent, và các giả định nghe có vẻ hợp lý tự động lấp vào chỗ trống. Trôi ngữ cảnh là nguyên nhân; trôi đặc tả là kết quả.</li>
<li><strong>Trạng thái “hoàn thành” do chính agent tự báo cáo.</strong> Agent tự quyết định khi nào dừng lại và tự chấm điểm công việc của mình.</li>
</ul>
<p class="mt-4">Tốc độ và ngữ cảnh không phải là sự tuân thủ. Trôi đặc tả diễn ra âm thầm: nếu thiếu bước kiểm tra độc lập đối chiếu với bản thiết kế, khoảng cách giữa “chạy được” và “đúng như chúng ta dự định” sẽ ẩn đi cho đến khi chính người dùng phát hiện ra lỗi.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Thiết kế chính là khung ràng buộc (harness)</h2>
<p>Đây là lý lẽ thuyết phục nhất cho việc thiết kế trước. Khi không có bản thiết kế, lập trình agentic mang tính chắp vá: agent tự bịa màn hình, dữ liệu và luồng nghiệp vụ khi làm tới đâu, và không ai nói được thiếu gì vì không có gì định nghĩa những gì cần phải có.</p>
<p class="mt-4">Với một bản thiết kế trong think4ever, khái niệm “hoàn thành” có định nghĩa rõ ràng. Nhưng việc trao bản thiết kế cho agent mới chỉ cung cấp ngữ cảnh. Một khung ràng buộc thực thụ còn cần vòng phản hồi đo lường mã nguồn so với bản thiết kế rồi trả các khoảng trống về lại. Đó là phần Gap Analysis bổ sung.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Giới thiệu think4ever Gap Analysis</h2>
<p>Gap Analysis là tính năng mới nhất của think4ever. Công cụ này cho thấy phần nào đã xây dựng và phần nào còn thiếu: nó đối chiếu bản thiết kế think4ever với mã nguồn trong dự án và gán tỷ lệ phần trăm hoàn thiện cho từng hạng mục.</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Mọi thành phần của thiết kế đều được chấm điểm:</strong> từ màn hình xuống tới từng trường và nút bấm, luồng nghiệp vụ theo từng bước, đối tượng dữ liệu, quy tắc nghiệp vụ, API endpoint, vai trò và nhiều hạng mục khác. Màu đỏ là phần lớn còn thiếu, màu cam là mới làm một phần, màu xanh lá là đã hoàn thiện.</li>
<li><strong>Mọi điểm số đều đi kèm lý do:</strong> những gì đã tìm thấy, những gì còn thiếu và chính đoạn mã nguồn kèm đánh dấu khoảng trống.</li>
<li><strong>Phát hiện chuyển thành tác vụ:</strong> Nút “Create tasks from the findings” (Tạo tác vụ từ các phát hiện) đưa mọi khoảng trống lên bảng tác vụ kèm tác vụ con cho từng điểm thiếu sót.</li>
<li><strong>Hoạt động ngay từ agent lập trình của quý vị:</strong> Claude Code, Cursor hoặc Codex có thể khởi chạy phân tích, đọc khoảng trống và sửa trực tiếp qua MCP, ví dụ: “Close the gaps of this task and check it again.” (Khép kín các khoảng trống của tác vụ này và kiểm tra lại.)</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vòng lặp khép kín</h2>
<p class="rounded-xl bg-[#eaf1ff] px-5 py-4 text-center text-sm font-bold text-[#1b30a7] md:text-base">Thiết kế &rarr; Xây dựng &rarr; Đưa mã nguồn về &rarr; Gap Analysis &rarr; Tác vụ &rarr; Khắc phục &rarr; Kiểm tra lại</p>
<ol class="list-decimal pl-6 mt-6 space-y-3">
<li><strong>Thiết kế trong think4ever:</strong> khái niệm, luồng nghiệp vụ, dữ liệu, quy tắc và màn hình UI.</li>
<li><strong>Xây dựng</strong> bằng Claude Code qua MCP, hoặc Cursor, Codex hay các agent think4ever.</li>
<li><strong>Đưa mã nguồn quay lại</strong> think4ever và chạy Gap Analysis đối chiếu với thiết kế.</li>
<li><strong>Tạo danh sách tác vụ</strong> từ các phát hiện.</li>
<li><strong>Giao các tác vụ cho Claude Code</strong> để sửa, sau đó đưa mã đã sửa quay lại nền tảng.</li>
<li><strong>Kiểm tra lại</strong> và lặp tiếp cho đến khi mọi phần quan trọng chuyển sang màu xanh.</li>
</ol>
<p class="mt-4">Agent lập trình thực hiện công việc viết mã. Bản thiết kế quyết định khi nào công việc thực sự hoàn tất.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Trong thực tế: một dự án thật đi qua trọn chu trình</h2>
<p>Các ảnh chụp màn hình bên dưới đến từ một dự án khách hàng thực tế — một hệ thống ERP sản xuất được thiết kế trong think4ever và lập trình bởi Claude Code qua MCP — đi qua đúng chu trình này. Các thông tin nhận diện đã được làm mờ.</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Giai đoạn</th><th class="py-3 px-4 font-bold border-b border-gray-200">Phân tích lần đầu</th><th class="py-3 px-4 font-bold border-b border-gray-200">Sau khi khép kín khoảng trống</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Giai đoạn 2</td><td class="py-3 px-4">72%</td><td class="py-3 px-4">94% sau một ngày</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Giai đoạn 3</td><td class="py-3 px-4">8%</td><td class="py-3 px-4">87%, rồi đạt 95% sau hai ngày</td></tr>
</tbody>
</table>
</div>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg" alt="Gap Analysis trong think4ever: mọi lần phân tích đều được lưu theo ngày và giai đoạn kèm điểm số cho từng phần thiết kế." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Mọi lần phân tích đều được lưu theo ngày và giai đoạn: Giai đoạn 3 tăng từ 8% lên 87% rồi 95%, còn Giai đoạn 2 từ 72% lên 94%.</figcaption>
</figure>
<p class="mt-4">Ở mức 95%, toàn bộ 90 hạng mục trong giai đoạn đều đã được xây dựng. Thế nhưng phân tích vẫn chỉ ra điều quan trọng nhất: các quy tắc nghiệp vụ. Thao tác xác nhận kế hoạch cắt chưa thực sự khóa kế hoạch như đã thiết kế, và quy tắc “không pha trộn màu trong một lớp trải vải” chưa có nhánh từ chối trong mã nguồn. Đây là kiểu thiếu sót dễ dàng lọt qua bản demo nhưng sẽ hỏng ngoài thực tế, và cảm nhận “xong rồi” của chính agent đã không hề cảnh báo chúng.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-2.jpg" alt="Kết quả Gap Analysis 95%: kiểm tra 90 hạng mục kèm các khoảng trống quy tắc còn lại được nêu rõ trong bản tóm tắt." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Bản phân tích 95%: 90 hạng mục được đối chiếu với hơn 1.100 tệp mã nguồn, kèm các khoảng trống quy tắc còn lại được nêu rõ trong bản tóm tắt.</figcaption>
</figure>
<p class="mt-4">65 điểm mở còn lại đã chuyển thành 65 tác vụ cùng 53 tác vụ con mà không cần chạy agent hay tiêu tốn credit. Các tác vụ được chuyển cho Claude Code khắc phục, mã nguồn được đưa quay lại và Gap Analysis kiểm tra lại lần nữa.</p>
<figure class="my-8">
<div class="w-full md:max-w-md mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-3.jpg" alt="Hộp thoại Tạo tác vụ từ phát hiện, chuyển 65 điểm mở thành 65 tác vụ với 53 tác vụ con." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Tạo tác vụ từ các phát hiện: mỗi khoảng trống trở thành một tác vụ rõ ràng cho đội ngũ hoặc agent lập trình.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Điểm cốt lõi cần nhớ</h2>
<p>Đừng yêu cầu agent lập trình tự phán xét xem nó đã xây đúng thứ quý vị dự định hay chưa. Hãy trao cho nó một bản thiết kế, rồi luôn đo lường mã nguồn đối chiếu với chính bản thiết kế đó.</p>
<p class="mt-4">Agent lập trình rất nhanh và mạnh, và bản thiết kế truyền qua MCP giúp chúng làm việc tốt hơn nhiều. Nhưng ngay cả khi có đủ ngữ cảnh, chúng không tự bảo đảm tạo ra đúng ứng dụng mong muốn. Thiết kế định nghĩa thế nào là “hoàn thành”. Gap Analysis đo lường mức độ đó, biến các khoảng trống thành tác vụ và khép kín vòng lặp cho đến khi mã nguồn tuân thủ hoàn toàn bản thiết kế.</p>
<p class="mt-4">Dùng thử think4ever Gap Analysis ngay trên dự án của quý vị: <a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">think4ever.com/docs/gap_analysis/</a></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tìm hiểu thêm</h2>
<ul class="list-disc pl-6 space-y-2">
<li><a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Tài liệu Gap Analysis</a>: cách chạy phân tích, đọc kết quả và khép kín các khoảng trống</li>
<li><a href="/vi/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Hướng dẫn: Thiết kế trên Think, lập trình trên Claude</a>: kết nối Claude Code với bản thiết kế think4ever qua MCP</li>
<li><a href="https://think4ever.com/docs/mcp_claude_code/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP với Claude Code</a>: cài đặt và công cụ</li>
<li><a href="/vi/blog/white-paper-think-design-redefining-the-ai-coding-harness-for-enterprise-software-development/" class="text-[#1b30a7] hover:underline font-medium">Sách trắng: Think Design, Định nghĩa lại Harness lập trình AI</a>: vì sao thiết kế chính là khung ràng buộc</li>
<li><a href="/vi/blog/architecture-first-agentic-development-with-think4ever/" class="text-[#1b30a7] hover:underline font-medium">Phát triển agentic ưu tiên kiến trúc với think4ever</a></li>
<li><a href="/vi/tutorials/design-artifacts-guide/" class="text-[#1b30a7] hover:underline font-medium">Đưa bản thiết kế vào vận hành</a>: sử dụng tài liệu thiết kế think4ever xuyên suốt SDLC</li>
</ul>
</section>
</div>