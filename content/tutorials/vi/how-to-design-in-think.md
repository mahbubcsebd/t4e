---
title: 'Hướng dẫn: Thiết kế trong Think, lập trình trong Claude'
date: '2026-10-07'
description: 'Tìm hiểu cách kết nối Claude Code với Think4Ever qua Think MCP để đọc bản thiết kế, viết mã nguồn và chạy ứng dụng ngay trên đám mây.'
author: 'Sunil'
category: 'Phát triển'
readTime: '5 phút đọc'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tổng quan</h2>
<p>Think4Ever lưu giữ thiết kế dự án của quý vị: khái niệm, yêu cầu, luồng xử lý, màn hình UI và tác vụ. Claude Code viết mã nguồn. Máy chủ Think MCP kết nối hai hệ thống lại với nhau, giúp Claude Code đọc thiết kế trong Think và xây dựng bám sát thiết kế đó.</p>

<p class="mt-4">Hướng dẫn này chỉ cho quý vị cách:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Kết nối một dự án Claude Code với Think4Ever trong khoảng hai phút</li>
<li>Chọn cách thức và nơi mã nguồn được xây dựng</li>
<li>Xây dựng, kiểm thử và chạy ứng dụng trên một URL công khai của Think4Ever</li>
<li>Giữ Think4Ever và mã nguồn luôn đồng bộ</li>
</ul>

<p class="mt-4">Các bước tương tự cũng hoạt động với bất kỳ agent lập trình nào hỗ trợ MCP, chẳng hạn như Cursor hoặc OpenAI Codex.</p>

<p class="mt-4"><strong>Dành cho ai.</strong> Nếu quý vị làm việc một mình trên một dự án nhỏ, riêng Claude Code có thể đã đủ. Hãy dùng Think4Ever cùng Claude Code khi nhiều lập trình viên dùng chung một dự án, hoặc khi quý vị cần nhìn rõ và kiểm soát các luồng nghiệp vụ đằng sau hệ thống. Think4Ever giữ phần "bộ não" dùng chung của dự án, nhờ vậy các thành viên trong nhóm có thể làm việc song song từ những phiên Claude Code riêng.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="Cách các thành phần kết nối với nhau" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Cách các thành phần kết nối với nhau</figcaption>
</figure>

<p>Claude Code đọc thiết kế từ dự án Think4Ever của quý vị và ghi mã nguồn vào không gian làm việc Think4Ever, nơi ứng dụng vận hành.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Trước khi bắt đầu</h2>
<p>Quý vị cần chuẩn bị:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Một tài khoản Think4Ever và một dự án đã hoàn thiện mô hình khái niệm (yêu cầu, luồng xử lý và lý tưởng nhất là cả các màn hình UI)</li>
<li>Claude Code đã cài đặt trên Windows hoặc macOS</li>
<li>Một thư mục trống trên máy tính cho dự án này</li>
<li>Tùy chọn: Git hoặc một hệ thống quản lý phiên bản khác, nếu quý vị muốn lưu mã nguồn trong kho riêng của mình</li>
</ul>

<p class="mt-4"><strong>Mẹo:</strong> hãy thiết kế các màn hình UI trong Think4Ever trước khi bắt đầu lập trình. Ứng dụng minh họa trước đây đã bỏ qua bước này, nên Claude Code tự thiết kế các màn hình. Khi màn hình được hoạch định trước trong Think4Ever, ứng dụng được xây dựng từng màn hình bám theo thiết kế đó và kết quả đẹp hơn nhiều.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Bước 1: Kết nối Claude Code với Think4Ever</h2>
<p>Quý vị chỉ kết nối một lần cho mỗi dự án. Việc này mất khoảng hai phút.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Tạo một thư mục cho dự án trên máy tính, mở cửa sổ dòng lệnh, <code>cd</code> vào thư mục đó và khởi động Claude Code.</li>
<li>Trong Think4Ever, mở dự án của quý vị và chọn <strong>MCP &amp; Tools → Claude Code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="Trình đơn MCP and Tools" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Nhấp <strong>Create token</strong> và sao chép token ngay lập tức. Token chỉ hiển thị một lần. Quý vị có thể quản lý hoặc thu hồi token sau đó tại mục <strong>API → Access Tokens</strong>.</li>
<li>Sao chép lệnh <strong>Add the server</strong> trên cùng trang đó. Lệnh có dạng như sau:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>claude mcp add think4ever \
  --transport http https://&lt;your-think4ever-cell&gt;/mcp \
  --header "Authorization: Bearer &lt;your-token&gt;"</code></pre>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-3.jpg" alt="Trang MCP Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li>Dán lệnh đó vào cửa sổ dòng lệnh của quý vị, hoặc vào thẳng Claude Code để công cụ tự chạy. Claude Code sẽ xác nhận máy chủ MCP Think4Ever đã được thêm và kết nối.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="Thiết lập dòng lệnh Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>Khởi động lại Claude Code trong cùng thư mục đó. Các công cụ từ máy chủ MCP mới chỉ được nạp trong một phiên làm việc mới. Quý vị cũng có thể chạy <code>/mcp</code> để xác nhận chúng đã được nạp.</li>
<li>Kiểm tra kết nối. Hỏi Claude Code một câu như <em>"Do you see my Think4Ever project?"</em> Công cụ sẽ nêu đúng tên dự án của quý vị.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="Kiểm tra kết nối với Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Để chia sẻ thiết lập này với cả nhóm, trên cùng trang đó cũng cung cấp tùy chọn <code>--scope user</code> (dùng được trong mọi dự án) và một tệp <code>.mcp.json</code> quý vị có thể commit vào kho mã nguồn. Không bao giờ đặt token của bạn trong tệp mà bạn commit. Hãy để tệp dùng chung đọc token từ một biến môi trường, và mỗi người tự tạo token của riêng mình.</p>

<p class="mt-4">Sau khi kết nối, Claude Code có thể dùng các công cụ Think MCP để đọc và chỉnh sửa dự án của quý vị:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">Khu vực</th><th class="px-6 py-3 border border-gray-200">Agent có thể làm gì</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Projects (Dự án)</td><td class="px-6 py-4 border border-gray-200">Liệt kê, lấy thông tin, tạo mới và cập nhật dự án</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Concept (Khái niệm)</td><td class="px-6 py-4 border border-gray-200">Lấy mô hình khái niệm đang hoạt động, liệt kê các tùy chọn công nghệ</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Tasks (Tác vụ)</td><td class="px-6 py-4 border border-gray-200">Liệt kê các tác vụ, lấy chi tiết một tác vụ</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Files (Tệp)</td><td class="px-6 py-4 border border-gray-200">Lấy cây thư mục tệp, tìm kiếm tệp, tìm kiếm bên trong tệp, tìm và thay thế, xóa tệp</td></tr>
</tbody>
</table>
</div>

<p>Để xem toàn bộ công cụ, mở <strong>MCP &amp; Tools → Tools &amp; Test</strong> trong dự án Think4Ever và nhấp <strong>List MCP tools</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="Danh sách công cụ MCP" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Bước 2: Chọn cách thức xây dựng</h2>
<p>Hỏi Claude Code xem quý vị có thể phát triển dự án này bằng những cách nào, ví dụ: <em>"Which development options do we have?"</em> Quý vị không cần nói rõ cục bộ hay đám mây. Máy chủ Think MCP đã thông báo sẵn các tùy chọn cho Claude Code, và công cụ sẽ liệt kê chúng cho quý vị.</p>

<p class="mt-4">Trong mọi kịch bản, quý vị đều thiết kế trong Think4Ever. Điểm khác biệt là ai xây dựng mã nguồn và ứng dụng chạy ở đâu.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Kịch bản</th>
<th class="px-6 py-3 border border-gray-200">Ai xây dựng</th>
<th class="px-6 py-3 border border-gray-200">Chạy ở đâu</th>
<th class="px-6 py-3 border border-gray-200">Mức dùng AI</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. Thiết kế trong Think4Ever, xây dựng trong Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Các agent của Think4Ever (Developer, Database, Security, Test Cases và các agent khác) viết mã từ thiết kế của quý vị</td>
<td class="px-6 py-4 border border-gray-200">Đám mây Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Credit AI của Think4Ever</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. Thiết kế trong Think4Ever, xây dựng cục bộ bằng Claude Code</td>
<td class="px-6 py-4 border border-gray-200">Claude Code đọc thiết kế qua MCP và xây dựng ứng dụng trong thư mục cục bộ của quý vị</td>
<td class="px-6 py-4 border border-gray-200">Máy của quý vị. Quý vị tự chạy máy chủ ứng dụng, cơ sở dữ liệu và dịch vụ cục bộ (ví dụ Node và MySQL)</td>
<td class="px-6 py-4 border border-gray-200">Gói Claude Code của quý vị</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. Thiết kế trong Think4Ever, xây dựng trên đám mây Think4Ever qua Claude Code (khuyên dùng)</td>
<td class="px-6 py-4 border border-gray-200">Claude Code đọc thiết kế và ghi mã nguồn trực tiếp vào không gian làm việc Think4Ever của quý vị</td>
<td class="px-6 py-4 border border-gray-200">Công cụ đám mây Think4Ever: máy chủ ứng dụng, cơ sở dữ liệu, dịch vụ và một URL công khai</td>
<td class="px-6 py-4 border border-gray-200">Gói Claude Code của quý vị</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Claude Code có thể dùng tên gọi riêng cho các kịch bản này. Trong bản demo, công cụ gọi chúng là "Develop inside Think4Ever" (kịch bản 1), "Develop locally with me" (kịch bản 2) và "Hybrid" (kịch bản 3).</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="Các tùy chọn phát triển của Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Khuyên dùng: kịch bản 3.</strong> Claude Code thực hiện việc lập trình bằng gói đăng ký của riêng quý vị, còn Think4Ever lưu giữ thiết kế, ứng dụng được lưu trữ và cơ sở dữ liệu ở một nơi dùng chung cho cả nhóm.</p>

<p class="mt-4">Với kịch bản 3, Claude Code tiếp tục hỏi <strong>cách thức xây dựng mã nguồn bên trong Think4Ever</strong>. Hãy chọn <strong>I write it into Think4Ever</strong>. Claude Code sau đó sẽ ghi từng tệp trực tiếp vào không gian làm việc Think4Ever của quý vị. Các lựa chọn còn lại sẽ chuyển phần lập trình sang cho agent của Think4Ever, tức là kịch bản 1 và sử dụng credit AI của Think4Ever.</p>

<p class="mt-4">Nếu Claude Code vẫn bắt đầu ghi tệp cục bộ, hãy nói với công cụ <em>"not locally"</em>. Công cụ sẽ hỏi có xóa bộ khung cục bộ không và chuyển sang ghi trực tiếp vào Think4Ever.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="Chọn cách thức xây dựng mã nguồn" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Bước 3: Xây dựng, kiểm thử và chạy ứng dụng</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Bắt đầu phát triển.</strong> Yêu cầu Claude Code bắt đầu xây dựng. Công cụ sẽ ghi các tệp vào dự án Think4Ever của quý vị, và quý vị có thể theo dõi chúng xuất hiện trong trình duyệt tệp của dự án ngay khi được tạo.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="Theo dõi các tệp xuất hiện trong Think4Ever" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Khởi chạy dịch vụ.</strong> Yêu cầu Claude Code khởi chạy dịch vụ. Think4Ever lưu trữ ứng dụng và cấp cho quý vị một URL công khai mà ai cũng có thể mở. Hãy chia sẻ URL đó với Claude Code.</li>
<li><strong>Để Claude Code tự kiểm thử.</strong> Claude Code mở URL công khai trong trình duyệt, kiểm tra các trang và sửa những lỗi phát hiện được. Toàn bộ việc gỡ lỗi diễn ra trong Claude Code.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="Claude Code kiểm thử ứng dụng" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Thêm dữ liệu mẫu.</strong> Một ứng dụng mới tạo sẽ trống dữ liệu. Hãy yêu cầu Claude Code <em>"also add demo data"</em>. Trong bản demo, công cụ đã thêm một kịch bản khởi tạo dữ liệu mẫu gồm nghệ sĩ và bản nhạc kèm ảnh bìa minh họa.</li>
<li><strong>Để Think4Ever cùng hỗ trợ sửa lỗi.</strong> Agent của Think4Ever có thể phát hiện vấn đề trong mã nguồn mà Claude Code vừa gửi lên. Quý vị có thể giao các vấn đề đó để sửa ngay từ Think4Ever. Ở đây, hai agent cùng làm việc trên một dự án.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="Think4Ever và Claude Code phối hợp cùng nhau" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Rà soát và lặp lại.</strong> Mở URL công khai, kiểm tra ứng dụng và yêu cầu Claude Code thực hiện mọi thay đổi về thiết kế hoặc tính năng.</li>
</ol>

<p class="mt-4"><strong>Kiểm soát mức độ suy luận của Claude Code.</strong> Trong Claude Code, quý vị có thể đặt mức nỗ lực (ví dụ: high, medium hoặc max). Mức càng cao thì thời gian suy luận ở mỗi bước càng lâu và lượng token tiêu thụ càng nhiều.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Mẹo và khắc phục sự cố</h2>

<p class="mt-4"><strong>Claude Code vẫn xây dựng cục bộ dù tôi đã bảo xây dựng trong Think4Ever.</strong> Claude Code không phải lúc nào cũng tuân thủ đúng hướng dẫn ngay. Công cụ có thể xây dựng và kiểm thử trên máy của quý vị trước rồi mới đẩy lên Think4Ever. Nếu không muốn điều này, hãy nói rõ ngay từ đầu: <em>"Do not run anything locally. Build and run only inside Think4Ever."</em> Nhắc lại nếu thấy công cụ làm lệch hướng.</p>

<p class="mt-4"><strong>Hai agent ghi đè mã nguồn của nhau.</strong> Không để Claude Code và agent Think4Ever sửa cùng một nhóm tệp tại cùng một thời điểm. Hãy đợi một bên xong, hoặc dừng một bên lại trước khi bên kia bắt đầu.</p>

<p class="mt-4"><strong>Ứng dụng trong Think4Ever chưa hiển thị thay đổi mới nhất của tôi.</strong> Có thể Claude Code vẫn đang triển khai, hoặc mới xây dựng cục bộ chứ chưa đẩy lên. Hãy đợi quá trình triển khai hoàn tất rồi chạy lại ứng dụng trong Think4Ever.</p>

<p class="mt-4"><strong>Đường dẫn vẫn trỏ tới cơ sở dữ liệu cục bộ sau khi chuyển mã nguồn.</strong> Mã nguồn ban đầu viết cho máy cá nhân (đường dẫn cơ sở dữ liệu, chuỗi kết nối) cần được cập nhật trước khi chạy trong Think4Ever. Hãy yêu cầu Claude Code sửa chúng cho đúng môi trường Think4Ever.</p>

<p class="mt-4"><strong>Mô hình khái niệm trong Think4Ever bị lỗi thời sau khi lập trình.</strong> Yêu cầu Think4Ever quét lại mã nguồn. Hệ thống sẽ cập nhật cấu trúc dự án và các khái niệm cho khớp trở lại.</p>

<p class="mt-4"><strong>Quản lý phiên bản.</strong> Quý vị có hai lựa chọn: giữ mã nguồn cục bộ và kết nối Git hoặc SVN từ máy của mình, hoặc dùng tính năng quản lý phiên bản của Think4Ever. Hãy chọn cách phù hợp với đội ngũ của quý vị.</p>

<p class="mt-4"><strong>Làm việc nhóm.</strong> Cấp quyền truy cập dự án Think4Ever cho đồng đội. Mỗi người kết nối phiên Claude Code riêng của mình (Bước 1) và làm việc song song mà không làm hỏng phần việc của người khác.</p>

<p class="mt-4"><strong>Các agent lập trình khác.</strong> Cursor, OpenAI Codex và các agent khác hỗ trợ MCP đều kết nối theo cách tương tự và sử dụng cùng bộ công cụ Think MCP.</p>
</section>

</div>