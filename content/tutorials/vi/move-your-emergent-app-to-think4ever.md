---
title: 'Chuyển ứng dụng Emergent sang Think4Ever và nhận báo cáo Production Hardening'
seoTitle: 'Từ Emergent sang Think4Ever: Production Hardening'
date: '2026-12-17'
description: 'Xuất mã ứng dụng Emergent, nhập vào Think4Ever và nhận báo cáo Production Hardening gồm điểm số, phát hiện có dẫn chứng và cách khắc phục.'
author: 'Sunil'
category: 'Di chuyển hệ thống'
readTime: '6 phút đọc'
hideThumbnail: true
---

<section>
<p class="mt-4">Xuất mã một lần, nhập một lần và để chín agent đánh giá kiểm tra. Quý vị nhận được điểm sẵn sàng, kết luận cho từng mục kiểm tra và các tệp liên quan đến từng phát hiện.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-summary.png" width="1511" height="636" alt="Tóm tắt mức độ sẵn sàng cho production từ một báo cáo mẫu: điểm 33, hạng E, gồm 14 không đạt, 20 cảnh báo, 2 đạt và 3 không áp dụng" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trước khi bắt đầu</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Một dự án Emergent thuộc gói trả phí. Với gói miễn phí, Emergent hiển thị tệp nhưng không bàn giao.</li>
<li>Một tài khoản GitHub</li>
<li>Một tài khoản Think4Ever. <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Đăng ký tại think4ever.com</a>. Gói miễn phí Think Free không thu phí nền tảng, gồm 500 tín dụng và một dự án, dùng với khóa AI của riêng quý vị.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Những gì được chuyển</h2>

<p class="mt-4">Chỉ mã nguồn: phần web React và máy chủ Python. Không cần thiết lập cơ sở dữ liệu MongoDB để nhận báo cáo.</p>
<p class="mt-4">Bản ghi, tệp đã tải lên, khóa AI và trang đăng nhập của Emergent vẫn nằm ở Emergent.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 1: Lấy mã ra khỏi Emergent</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Trong Emergent, mở dự án.</li>
<li>Nhấn <strong>+</strong> ở góc dưới bên trái ô tin nhắn và chọn <strong>Save to GitHub</strong>.</li>
<li>Cho phép Emergent dùng tài khoản GitHub, chọn hoặc tạo kho mã, rồi nhấn <strong>Save</strong>. Ghi lại nhánh nếu được hỏi.</li>
<li>Mở kho mã trên GitHub. Nếu kho <strong>công khai</strong>, sao chép địa chỉ. Nếu kho <strong>riêng tư</strong>, chọn <strong>Code → Download ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-save-to-github.png" width="1234" height="421" alt="Menu dấu cộng trong ô tin nhắn Emergent với Save to GitHub được đánh dấu" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Save to GitHub nằm trong menu + của ô tin nhắn.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 2: Đưa mã vào Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Trong Think4Ever, tạo dự án mới. Ở màn hình đầu tiên, tìm <strong>Production hardening</strong> và chọn <strong>Harden a project</strong>.</li>
<li>Chọn nguồn mã:
<ul class="list-disc pl-6 mt-2 space-y-2">
<li><strong>Public GitHub URL</strong> cho kho công khai. Dán địa chỉ và chọn nhánh quý vị đã lưu.</li>
<li><strong>Upload a ZIP</strong> cho kho riêng tư. Chọn tệp ZIP ở Bước 1.</li>
</ul>
</li>
<li>Nhấn <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/think4ever-onboarding.png" width="1256" height="424" alt="Màn hình đầu tiên của Think4Ever với thẻ Production hardening được đánh dấu" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Chọn Production hardening, không phải Analyze existing code.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/hardening-import-options.png" width="1512" height="684" alt="Chọn codebase cần tăng cường bảo mật, với Upload a ZIP và Public GitHub URL được đánh dấu" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Chọn tệp ZIP hoặc địa chỉ GitHub công khai.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/upload-zip.png" width="852" height="330" alt="Tải dự án lên dạng ZIP, đã chọn tệp và nút Import được đánh dấu" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Với ZIP: chọn tệp, rồi Import.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 3: Để quá trình đánh giá chạy</h2>

<p class="mt-4">Việc đánh giá tự bắt đầu sau khi nhập. Trước tiên Think4Ever lập bản đồ ứng dụng: công nghệ (React, Python và MongoDB), luồng nghiệp vụ, vai trò, quyền và đối tượng dữ liệu.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/building-concept.png" width="724" height="160" alt="Thông báo: đang dựng concept từ codebase, sau đó quá trình đánh giá Production Hardening bắt đầu ngay" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sau đó chín agent đánh giá xử lý danh sách kiểm tra, mỗi agent một lĩnh vực: bảo mật, cấu hình và môi trường, độ tin cậy và xử lý lỗi, dữ liệu và cơ sở dữ liệu, khả năng quan sát, hiệu năng và khả năng mở rộng, build, triển khai và vận hành, kiểm thử và chất lượng, quyền riêng tư và tuân thủ.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/review-in-progress.png" width="1512" height="696" alt="Quá trình đánh giá đạt 44 phần trăm, các lĩnh vực đã xong được đánh dấu và kết quả hiện trong danh sách" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Các mục kiểm tra hiện ra khi từng lĩnh vực hoàn tất. Có thể đóng cửa sổ, việc đánh giá vẫn tiếp tục.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Giá trị trong .env không được đưa vào đánh giá.</strong> Agent đánh giá chỉ thấy tên biến. Toàn bộ kho mã không bao giờ được gửi đến mô hình.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 4: Đọc báo cáo</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Bắt đầu với phần tóm tắt ở trên cùng. Phần này cho biết điểm và hạng, số mục kiểm tra theo trạng thái và các vấn đề khẩn cấp nhất.</li>
<li>Dùng bộ lọc phía trên danh sách. Mở <strong>Failed</strong> trước, rồi <strong>Warnings</strong>.</li>
<li>Mở một mục kiểm tra để xem phát hiện, các tệp và dòng liên quan, cùng cách khắc phục đề xuất.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-checklist.png" width="890" height="758" alt="Danh sách kiểm tra của báo cáo với bộ lọc không đạt, cảnh báo, đạt và không áp dụng, hiển thị các mục bảo mật" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Danh sách kiểm tra từ báo cáo mẫu của một ứng dụng khác, bộ lọc ở trên cùng.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ý nghĩa từng trạng thái</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Passed (đạt)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Mã cho thấy mục kiểm tra được đáp ứng.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Warning (cảnh báo)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Đáp ứng một phần, kèm mức độ nghiêm trọng.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Failed (không đạt)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Không đáp ứng, kèm mức độ nghiêm trọng.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Not applicable (không áp dụng)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Không phù hợp với ứng dụng. Không tính vào điểm.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ý nghĩa từng hạng</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900">Hạng</th><th class="py-3 px-4 font-semibold text-gray-900">Điểm</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top">A</td>
<td class="py-3 px-4 text-gray-800 align-top">Từ 90 trở lên</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">B</td>
<td class="py-3 px-4 text-gray-800 align-top">75 đến 89</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">C</td>
<td class="py-3 px-4 text-gray-800 align-top">60 đến 74</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">D</td>
<td class="py-3 px-4 text-gray-800 align-top">40 đến 59</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">E</td>
<td class="py-3 px-4 text-gray-800 align-top">Dưới 40</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Cách tính điểm</h3>

<p class="mt-4">Mục đạt tính là một, cảnh báo tính nửa điểm, mục không đạt tính là không. Điểm là tổng đó theo phần trăm trên tất cả mục được chấm.</p>

<p class="mt-4">Báo cáo mẫu có 2 đạt, 20 cảnh báo và 14 không đạt: (2 + 10) ÷ 36 = <strong>33</strong>. Mức độ nghiêm trọng không làm thay đổi điểm. Hãy dùng nó để quyết định sửa gì trước.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Những điểm cần xem kỹ trong ứng dụng Emergent</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Truy cập cơ sở dữ liệu:</strong> coi là khẩn cấp các phát hiện về cách mã xử lý chuỗi kết nối hoặc mật khẩu MongoDB.</li>
<li><strong>Đăng nhập:</strong> nếu ứng dụng dùng trang đăng nhập của Emergent, hãy lên kế hoạch làm trang riêng. Phát hiện bảo mật cho biết trang và dữ liệu có được bảo vệ hay không.</li>
<li><strong>Tải tệp và tác vụ định kỳ:</strong> phát hiện về độ tin cậy và dữ liệu ở đây thường có nghĩa là cần thêm kho lưu tệp hoặc chuyển tác vụ sang nơi khác.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 5: Khắc phục các phát hiện</h2>

<p class="mt-4">Khắc phục một phát hiện bằng <strong>Fix this check</strong> ngay trong mục đang mở. Hoặc nhấn <strong>Fix findings</strong> ở cuối báo cáo để gửi tất cả mục không đạt cùng các cảnh báo nghiêm trọng và cao, tối đa 12 mục mỗi lần.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-this-check.png" width="754" height="630" alt="Mục kiểm tra đang mở với phát hiện, bằng chứng, khuyến nghị và nút Fix this check được đánh dấu" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Mục đang mở: phát hiện, bằng chứng, khuyến nghị và Fix this check.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-findings.png" width="1512" height="42" alt="Thanh ở cuối báo cáo với số phát hiện sẵn sàng sửa và nút Fix findings được đánh dấu" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Fix findings gửi cùng lúc những mục quan trọng nhất.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Chọn bên thực hiện sửa</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900"></th><th class="py-3 px-4 font-semibold text-gray-900">Agent Think4Ever (chế độ DEV)</th><th class="py-3 px-4 font-semibold text-gray-900">Công cụ lập trình của quý vị qua MCP</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Quý vị làm gì</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Đọc các thay đổi dự kiến, rồi nhấn <strong>Confirm &amp; Apply</strong> hoặc <strong>Reject</strong>.</td>
<td class="py-3 px-4 text-gray-800 align-top">Sao chép yêu cầu sửa vào Claude Code, Cursor, Codex hoặc công cụ MCP khác.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Mã thay đổi ở đâu</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Trong workspace Think4Ever</td>
<td class="py-3 px-4 text-gray-800 align-top">Trong bản sao cục bộ</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Chi phí</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Tín dụng Think4Ever</td>
<td class="py-3 px-4 text-gray-800 align-top">Gói thuê bao riêng, không tốn tín dụng</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Trước lần đánh giá tiếp theo</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Không cần làm gì</td>
<td class="py-3 px-4 text-gray-800 align-top">Nhập lại mã đã sửa, nếu không lần đánh giá sẽ chấm mã cũ.</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/choose-fixer.png" width="787" height="811" alt="Muốn sửa bằng cách nào: Claude Code, Cursor, Codex hay agent Think4Ever ở chế độ DEV" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Chọn công cụ riêng hoặc agent Think4Ever.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/confirm-and-apply.png" width="502" height="811" alt="Các thay đổi dự kiến theo từng tệp, với nút Reject và Confirm and Apply" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Kế hoạch liệt kê mọi tệp. Không có gì thay đổi cho đến khi quý vị xác nhận.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Bản sửa không tự xuất hiện trong Emergent.</strong> Agent không commit thay quý vị. Để lưu, hãy commit và push từ cửa sổ <strong>Version Control</strong>. Nếu vẫn phát triển trong Emergent, hãy kéo phiên bản mới nhất từ GitHub về đó trước khi dùng Save to GitHub lần nữa, để hai bản không xung đột.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 6: Chạy lại và xuất báo cáo</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Nhấn <strong>Run again</strong>. Lần đánh giá mới cho biết bản sửa có hiệu quả không.</li>
<li>So sánh điểm mới với các lần chạy trước trong lịch sử.</li>
<li>Lặp lại Bước 5 và 6 cho đến khi hài lòng với kết quả.</li>
<li>Nhấn <strong>PDF</strong> để xuất và chia sẻ báo cáo.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/run-again-pdf.png" width="766" height="290" alt="Phần đầu báo cáo với mũi tên đến Run again và nút PDF được đánh dấu" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Run again và PDF nằm ở góc trên bên phải báo cáo.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 7: Xuất bản ứng dụng</h2>

<p class="mt-4">Ứng dụng của bạn chưa trực tuyến. Mở <strong>Publish App</strong> (trong Dev Mode nằm ở menu <strong>Run</strong>; trong Design Mode nằm dưới <strong>MCP &amp; Tools</strong>), chọn một địa chỉ và nhấn <strong>Publish</strong>. Quá trình mất một đến hai phút và ứng dụng chạy với HTTPS. Nếu ứng dụng dùng Supabase, hãy kết nối ngay trong cùng cửa sổ. Mỗi dự án bạn giữ dùng 90 tín dụng mỗi tháng; Think Free gồm một dự án miễn phí.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Cần biết</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Việc đánh giá chỉ đọc mã.</strong> Không build, chạy hay kiểm thử ứng dụng và không thấy cài đặt cơ sở dữ liệu. Tệp trên 400 KB không được đọc.</li>
<li><strong>Đây không phải chứng nhận SOC 2.</strong> Đây là bằng chứng về những gì đã kiểm tra. SEC-03, SEC-09, PRIV-01 và PRIV-02 bao quát các biện pháp kiểm soát mà đánh giá SOC 2 và GDPR xem xét.</li>
<li><strong>Không thay thế quét bảo mật hay kiểm thử xâm nhập.</strong> Hãy dùng song song với báo cáo.</li>
<li><strong>Có thể tự động hóa.</strong> Gọi <code>POST /v1/projects/{id}/hardening/run</code> bằng token có scope <code>agents:submit</code>. Đọc kết quả cần <code>projects:read</code>.</li>
</ul>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Câu hỏi</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Một lần đánh giá mất bao lâu?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tùy vào mã nguồn. Báo cáo mẫu mất 3 phút 45 giây cho 86 tệp.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Nên chạy bao lâu một lần?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Sau mỗi đợt sửa và trước mỗi lần phát hành.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Có làm được với gói miễn phí của Emergent không?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Không. Save to GitHub yêu cầu gói Emergent trả phí.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bản ghi và tệp tải lên có được chuyển không?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Không. Chỉ mã được nhập.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever có liên kết với Emergent không?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Không.</p>
</div>
</details>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Đọc thêm</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><a href="https://think4ever.com/docs/production_hardening/" class="text-blue-600 hover:underline">Tài liệu Production Hardening</a></li>
<li><a href="/tutorials/add-co-developers-and-collaborators/" class="text-blue-600 hover:underline">Cách thêm nhà phát triển cộng tác và cộng tác viên vào dự án</a></li>
<li><a href="/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Cách xây dựng ứng dụng từ ý định trong Think4Ever</a></li>
<li><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">So sánh Think4Ever với các công cụ tạo ứng dụng AI khác</a></li>
</ul>

</section>
