---
unlisted: true
title: 'Hướng dẫn: Chuyển ứng dụng Emergent sang Think4Ever và tạo báo cáo Production Hardening'
seoTitle: "Đưa ứng dụng Emergent sang Think4Ever: Production Hardening"
date: '2026-12-09'
description: "Đưa ứng dụng tạo bằng Emergent sang Think4Ever: kết nối cơ sở dữ liệu MongoDB riêng, xuất bản HTTPS rồi chạy rà soát Production Hardening."
author: 'Sunil'
category: 'Di chuyển hệ thống'
readTime: '11 phút đọc'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tổng quan</h2>

<p class="mt-4">Quý vị hiện đã có thể đưa ứng dụng mình xây dựng bằng Emergent sang Think4Ever. Đây là một ứng dụng web có máy chủ riêng và cơ sở dữ liệu MongoDB. <strong>Quý vị chỉ cần mang mã nguồn tới, nhập địa chỉ cơ sở dữ liệu riêng rồi nhấn Publish.</strong> Khoảng một phút sau, ứng dụng sẽ trực tuyến tại địa chỉ riêng với cả phần trang web lẫn máy chủ hoạt động đồng thời, và từ đó về sau quý vị tiếp tục chỉnh sửa ngay tại đây.</p>

<p class="mt-4">Hướng dẫn này theo sát một ví dụ cụ thể: bảng quản lý công việc dành cho một nhóm làm việc.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Những gì quý vị cần:</strong> mã nguồn ứng dụng của quý vị trong một kho GitHub (Emergent lưu mã nguồn tại đó) và một cơ sở dữ liệu MongoDB của riêng quý vị. Gói miễn phí trên MongoDB Atlas là đủ.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Những gì Think4Ever tự động xử lý</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Tự động nhận diện ứng dụng được tạo bằng Emergent, bao gồm cả phần web và phần máy chủ.</li>
<li>Tìm ra các gói thư viện mà phần máy chủ thực sự sử dụng rồi cài đặt đúng những gói đó.</li>
<li>Chạy phần máy chủ ở cùng địa chỉ với các trang giao diện, giống hệt cách vận hành trong Emergent.</li>
<li>Chọn tên cơ sở dữ liệu và tạo khóa bí mật dùng để ký phiên đăng nhập của ứng dụng.</li>
<li>Kiểm tra địa chỉ cơ sở dữ liệu của quý vị trước khi bắt đầu xây dựng bất kỳ thành phần nào.</li>
<li>Biên dịch ứng dụng, cấp cho ứng dụng một địa chỉ có HTTPS và đưa lên trực tuyến.</li>
<li>Kiểm tra xem phần máy chủ của ứng dụng vừa xuất bản đã khởi động và cơ sở dữ liệu có phản hồi hay chưa, rồi báo lại cho quý vị.</li>
</ul>

<p class="mt-4">Hãy đăng ký tài khoản Think4Ever tại <a href="/vi/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> trước khi bắt đầu.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Phần nào đi theo, phần nào ở lại</h2>

<p class="mt-4">Một số thành phần của ứng dụng sẽ đi theo mã nguồn. Những phần khác nằm lại trên Emergent và quý vị sẽ thay thế chúng bằng dịch vụ của riêng mình.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Thành phần của ứng dụng</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Sau khi di chuyển</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Mã nguồn ứng dụng, phần web và phần máy chủ</td>
<td class="py-3 px-4 text-gray-800">Nằm trong dự án Think4Ever của quý vị. Từ nay quý vị chỉnh sửa ngay tại đây.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Cơ sở dữ liệu</td>
<td class="py-3 px-4 text-gray-800">Một cơ sở dữ liệu MongoDB của riêng quý vị. Ứng dụng sẽ tự thiết lập các cấu trúc cần thiết bên trong đó.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Các bản ghi và tệp tải lên đang nằm trên Emergent</td>
<td class="py-3 px-4 text-gray-800">Chúng nằm lại bên Emergent: Emergent không cho phép truy cập cơ sở dữ liệu của họ từ bên ngoài. Cơ sở dữ liệu mới sẽ bắt đầu ở trạng thái trống.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Khóa AI của Emergent</td>
<td class="py-3 px-4 text-gray-800">Khóa này chỉ hoạt động bên trong Emergent. Quý vị cần nhập khóa riêng từ dịch vụ AI mà ứng dụng sử dụng; cửa sổ sẽ chỉ rõ đó là dịch vụ nào.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Đăng nhập qua trang riêng của Emergent</td>
<td class="py-3 px-4 text-gray-800">Trang đó thuộc về Emergent và không được chuyển theo. Hãy yêu cầu agent tại đây bổ sung hệ thống đăng nhập của riêng quý vị.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 1: Lấy mã nguồn ra khỏi Emergent</h2>

<p class="mt-4">Emergent bàn giao toàn bộ dự án thông qua GitHub. Quý vị chỉ cần thực hiện thao tác này một lần.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Trong Emergent, mở dự án của quý vị. Nhấn nút <strong>+</strong> ở góc dưới bên trái khung nhập tin nhắn và chọn <strong>Save to GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="Trình đơn + trong Emergent với mục Save to GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Cấp quyền cho Emergent sử dụng tài khoản GitHub của quý vị, chọn hoặc tạo một kho mã nguồn rồi nhấn <strong>Save</strong>.</li>
</ol>

<p class="mt-4">Kho mã nguồn lúc này đã nằm trong tài khoản GitHub của quý vị. Quý vị sẽ cần địa chỉ của kho này ở bước 3. Nếu muốn dùng tệp nén, hãy mở kho mã nguồn trên GitHub và chọn <strong>Code</strong>, rồi <strong>Download ZIP</strong>.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong> nằm trong các gói trả phí của Emergent. Trên gói miễn phí, Emergent cho xem tệp nhưng không bàn giao mã nguồn.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 2: Chuẩn bị cơ sở dữ liệu</h2>

<p class="mt-4">Bên trong Emergent, cơ sở dữ liệu của ứng dụng do Emergent lưu giữ. Tại đây, ứng dụng dùng một cơ sở dữ liệu MongoDB thuộc quyền sở hữu của quý vị. Nếu đã có sẵn, hãy lấy chuỗi kết nối rồi chuyển sang bước 3. Nếu chưa, chỉ mất vài phút để tạo miễn phí:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Tại <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a>, tạo một tài khoản và một cluster, rồi chọn <strong>Free</strong>. MongoDB Atlas sẽ tạo một người dùng cơ sở dữ liệu cho quý vị và hiển thị mật khẩu một lần: hãy lưu lại cẩn thận.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Mở <strong>Network Access</strong>, nhấn <strong>Add IP Address</strong>, nhập <code>0.0.0.0/0</code> rồi nhấn <strong>Confirm</strong>. Ứng dụng của quý vị chạy trên máy chủ không có địa chỉ IP cố định, nên cơ sở dữ liệu cần chấp nhận kết nối từ mọi nơi; tên người dùng và mật khẩu chính là lớp bảo vệ cơ sở dữ liệu.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="Thêm mục IP Access List trong MongoDB Atlas với 0.0.0.0/0" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Mở cluster của quý vị, nhấn <strong>Connect</strong>, chọn <strong>Drivers</strong> và sao chép chuỗi kết nối. Thay mật khẩu người dùng cơ sở dữ liệu vào vị trí <code>&lt;db_password&gt;</code>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Kết nối tới cluster bằng chuỗi kết nối Drivers" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 3: Đưa mã nguồn vào Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Trong Think4Ever, nhấn <strong>Create New Project</strong>. Trên màn hình đầu tiên, chọn <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Chọn Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Chọn nguồn lấy mã: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> đối với kho riêng tư, hoặc <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="Chọn nguồn lấy mã nguồn" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Dán địa chỉ kho mã nguồn hoặc chọn tệp ZIP, rồi nhấn <strong>Import</strong>. Quá trình nhập chỉ mất vài giây.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="Tải dự án lên dưới dạng ZIP" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 4: Xuất bản (Publish)</h2>

<p class="mt-4">Khi mã nguồn đã được nhập vào, cửa sổ <strong>Publish App</strong> sẽ tự động mở ra. Dòng đầu tiên cho biết hệ thống nhận diện được gì: một ứng dụng React với máy chủ Python, được tạo bằng Emergent, sử dụng MongoDB. Bên dưới, cửa sổ liệt kê những gì không đi theo. Nó chỉ yêu cầu một thông tin duy nhất.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="Cửa sổ Publish App trước khi nhập chuỗi kết nối" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Chọn địa chỉ ứng dụng. Một tên đã được điền sẵn; quý vị có thể đổi nếu muốn. Dòng ngay dưới ô nhập cho biết ngay địa chỉ đó còn trống hay không.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Dán chuỗi kết nối từ bước 2 vào ô <strong>MongoDB connection string</strong>. Chuỗi này đi thẳng tới nơi ứng dụng của quý vị vận hành; Think4Ever không lưu giữ nó.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Nhấn <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="Cửa sổ Publish App đã nhập chuỗi kết nối" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Chuỗi kết nối được kiểm tra trước khi hệ thống biên dịch bất cứ thứ gì. Nếu bên trong vẫn còn chuỗi giữ chỗ mật khẩu, hoặc đó là địa chỉ nội bộ mà Emergent từng dùng trong máy riêng của họ, cửa sổ sẽ báo ngay lập tức và chưa có gì được xuất bản.</p>

<p class="mt-4">Cửa sổ hiển thị từng bước thực hiện. Quá trình mất khoảng một phút. Quý vị có thể đóng cửa sổ; việc xuất bản vẫn tiếp tục chạy nền.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="Tiến trình xuất bản: chuẩn bị, đọc mã, gửi lên, biên dịch, trực tuyến" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 5: Ứng dụng của quý vị đã trực tuyến</h2>

<p class="mt-4">Cửa sổ hiển thị địa chỉ ứng dụng. Bên dưới, Think4Ever báo cáo kết quả kiểm tra ứng dụng vừa xuất bản: phần máy chủ phản hồi, và cơ sở dữ liệu cũng phản hồi.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="Ứng dụng đã trực tuyến, máy chủ và cơ sở dữ liệu đang phản hồi" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Nếu cơ sở dữ liệu không phản hồi, ngay tại vị trí đó sẽ chỉ rõ lý do và thông tin cần sửa — phổ biến nhất là quy tắc ở bước 2 trong mục <strong>Network Access</strong>, hoặc mật khẩu trong chuỗi kết nối.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="Bảng quản lý công việc tại địa chỉ mới" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Ứng dụng tại địa chỉ mới của mình.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 6: Chỉnh sửa ứng dụng</h2>

<p class="mt-4">Nhấn nút <strong>Dev Mode</strong>. Các tệp của ứng dụng nằm bên phải, khung trò chuyện với agent lập trình nằm bên trái, và phần đầu trang hiển thị địa chỉ ứng dụng đang chạy trực tuyến.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Dev Mode với khung trò chuyện agent lập trình và các tệp ứng dụng" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Hãy yêu cầu thay đổi bằng ngôn ngữ tự nhiên của quý vị, giống như khi làm trên Emergent. Nêu rõ thay đổi cần thực hiện và yêu cầu đưa lên trực tuyến ngay trong cùng một tin nhắn:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Thêm mức độ ưu tiên cho công việc: Low, Normal hoặc High. Cho phép chọn mức này khi thêm công việc (mặc định là Normal), lưu kèm với công việc và hiển thị bên cạnh người phụ trách trong danh sách. Sau đó cập nhật ứng dụng trực tuyến.</p>
</blockquote>

<p class="mt-4">Trước tiên agent sẽ trình bày những gì nó dự định thực hiện. <strong>Không có gì thay đổi cho đến khi quý vị nhấn Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="Kế hoạch của agent kèm nút Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sau đó agent sửa mã nguồn và cập nhật ứng dụng trực tuyến. Thay đổi này tác động tới cả hai phần của ứng dụng: phần máy chủ lưu mức ưu tiên cùng từng công việc, còn phần web cho phép nhập và hiển thị trường đó. Trong ví dụ này, toàn bộ quá trình chỉ mất khoảng hai phút.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="Agent báo cáo các thay đổi ở phần máy chủ và phần web" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="Bảng công việc với trường mức ưu tiên mới" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Ứng dụng tại địa chỉ của mình cùng thay đổi mới.</figcaption>
</figure>

<p class="mt-4">Nếu quý vị yêu cầu chỉnh sửa mà chưa yêu cầu đưa lên trực tuyến, agent sẽ chỉ sửa mã nguồn. Quý vị có thể đưa lên trực tuyến sau bằng nút <strong>Update the app</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 7: Kiểm thử ứng dụng</h2>

<p class="mt-4">Yêu cầu ngay trong cùng khung trò chuyện:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Kiểm thử ứng dụng trực tuyến: thêm một công việc với tiêu đề "Call the supplier", người phụ trách "Anna", hạn chót bất kỳ và mức ưu tiên High. Kiểm tra xem công việc có xuất hiện trong danh sách kèm mức ưu tiên không, sau đó đánh dấu hoàn thành và kiểm tra xem nó có được tính vào mục Done không.</p>
</blockquote>

<p class="mt-4">Agent kiểm thử mở ứng dụng đã xuất bản trong trình duyệt riêng của mình, nhấp qua từng màn hình như người dùng thật rồi báo cáo phần nào hoạt động và phần nào lỗi. Bất kỳ vấn đề nào phát hiện được đều được lưu thành một vấn đề (issue) để quý vị chuyển thẳng cho agent lập trình xử lý.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="Agent kiểm thử thao tác trên ứng dụng trực tuyến và báo cáo kết quả" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Agent kiểm thử làm việc trên phiên bản ứng dụng đang trực tuyến, vì vậy hãy xuất bản thay đổi trước khi yêu cầu kiểm thử.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 8: Khởi chạy, dừng và cập nhật</h2>

<p class="mt-4">Mọi thao tác nằm trong một cửa sổ duy nhất: <strong>Publish App</strong>. Trong Dev Mode, cửa sổ này nằm ở trình đơn <strong>Run</strong>; trong Design Mode, nằm trong mục <strong>MCP &amp; Tools</strong>.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Quý vị muốn</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Hãy thực hiện</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Khởi chạy ứng dụng (đưa lên trực tuyến)</td>
<td class="py-3 px-4 text-gray-800">Nhấn <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Đưa một thay đổi mã nguồn lên trực tuyến</td>
<td class="py-3 px-4 text-gray-800">Nhấn <strong>Update the app</strong>, hoặc nhắn cho agent: "update the live app"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Dừng ứng dụng</td>
<td class="py-3 px-4 text-gray-800">Nhấn <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Khởi chạy lại sau khi đã dừng</td>
<td class="py-3 px-4 text-gray-800">Dán lại chuỗi kết nối và nhấn <strong>Publish</strong>. Địa chỉ và tên cơ sở dữ liệu được ghi nhớ, nên toàn bộ bản ghi của quý vị vẫn còn nguyên</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Quay lại trạng thái tệp trước đó</td>
<td class="py-3 px-4 text-gray-800">Nhấn <strong>Versions</strong> và chọn phiên bản quý vị muốn</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Xem lý do bản cập nhật chưa hoàn tất</td>
<td class="py-3 px-4 text-gray-800">Cửa sổ sẽ hiển thị nguyên nhân. Nút <strong>Show the build log</strong> mở toàn bộ nhật ký biên dịch</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Dùng tên miền riêng của quý vị</td>
<td class="py-3 px-4 text-gray-800">Nhập tên miền vào mục <strong>Your own domain</strong> và nhấn <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Thay đổi cơ sở dữ liệu hoặc khóa của dịch vụ khác</td>
<td class="py-3 px-4 text-gray-800">Mở <strong>Settings</strong>, sau đó chọn <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> sẽ hỏi xác nhận trước. Địa chỉ sẽ ngừng phản hồi sau khoảng nửa phút. Dự án, mã nguồn và các bản ghi trong cơ sở dữ liệu của quý vị hoàn toàn không bị đụng tới.</p>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="Hộp thoại xác nhận Take the app offline?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Để khởi chạy lại ứng dụng, hãy dán chuỗi kết nối rồi nhấn <strong>Publish</strong>. Think4Ever không lưu chuỗi kết nối, vì vậy hệ thống hỏi lại một lần nữa; địa chỉ ứng dụng đã được ghi nhớ sẵn.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Publish App sau khi ứng dụng đã được đưa ngoại tuyến" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 9: Những điểm vận hành khác biệt tại đây</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Phần máy chủ của ứng dụng chỉ xử lý trong lúc phản hồi một yêu cầu. Tác vụ chạy định kỳ theo bộ hẹn giờ riêng hoặc kết nối trực tiếp mở liên tục sẽ không chạy tại đây; cửa sổ sẽ thông báo điều đó trước khi quý vị xuất bản nếu ứng dụng có sử dụng chúng.</li>
<li>Các tệp mà ứng dụng lưu trên ổ đĩa máy chủ là tạm thời. Những tệp tải lên cần lưu giữ lâu dài phải dùng dịch vụ lưu trữ; agent có thể tích hợp thêm dịch vụ đó.</li>
<li>Nếu phần máy chủ cần đọc khóa cấu hình nào lúc khởi động, khóa đó sẽ hiển thị thành một ô nhập riêng trong cửa sổ. Hãy nhập đầy đủ trước khi xuất bản: thiếu khóa này phần máy chủ có thể không khởi động được, và cửa sổ sẽ nêu rõ tên khóa đang thiếu.</li>
</ul>

<p class="mt-4">Phần máy chủ chứa các thư viện quá nặng (học máy, trình duyệt) có thể vượt quá dung lượng cho phép để chạy tại đây. Cửa sổ sẽ thông báo rõ điều này kèm dung lượng cụ thể.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 10: Tăng cường bảo mật (hardening) ứng dụng cho production</h2>

<p class="mt-4">Ứng dụng của quý vị đã trực tuyến và quý vị đã kiểm thử xong. Trước khi gửi địa chỉ cho người dùng thật, hãy kiểm tra xem mã nguồn đã sẵn sàng phục vụ họ hay chưa. Emergent giúp quý vị nhanh chóng có một ứng dụng chạy được; Production Hardening cho quý vị biết cần làm gì để vận hành ứng dụng một cách an toàn và tin cậy.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Production Hardening làm gì</h3>

<p class="mt-4">Tính năng này rà soát mã nguồn của quý vị theo danh sách kiểm tra mức độ sẵn sàng cho production gồm chín trụ cột: Bảo mật; Cấu hình &amp; Môi trường; Độ tin cậy &amp; Xử lý lỗi; Dữ liệu &amp; Cơ sở dữ liệu; Khả năng quan sát; Hiệu năng &amp; Khả năng mở rộng; Xây dựng, Triển khai &amp; Vận hành; Kiểm thử &amp; Chất lượng; và Quyền riêng tư &amp; Tuân thủ. Quý vị nhận lại ba kết quả:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Điểm sẵn sàng cho production (Production Readiness Score) và xếp hạng,</li>
<li>Kết luận cho từng mục kiểm tra, kèm bằng chứng tìm thấy trong mã nguồn của quý vị,</li>
<li>Các yêu cầu sửa lỗi mà quý vị có thể giao cho agent lập trình của Think4Ever hoặc agent lập trình riêng của quý vị.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Báo cáo Production Hardening: điểm sẵn sàng, công nghệ phát hiện được và những mục kiểm tra đầu tiên của trụ cột Bảo mật" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Đọc thêm về báo cáo, các trụ cột và các mục kiểm tra trong <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">tài liệu Production Hardening</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 Bắt đầu rà soát</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Trên màn hình khởi đầu của Think4Ever, chọn <strong>Production Hardening</strong>.</li>
<li>Nhập lại đúng mã nguồn quý vị đã chuyển vào trước đó: dán URL GitHub công khai (có thể chọn nhánh) hoặc tải lên tệp ZIP. Nếu kho mã nguồn Emergent tạo cho quý vị là riêng tư, hãy tải xuống dưới dạng ZIP từ GitHub (<strong>Code → Download ZIP</strong>) rồi tải tệp đó lên. Các kho mã nguồn riêng tư phải được nhập qua tệp ZIP.</li>
<li>Think4Ever nhận diện tech stack (với ứng dụng này là phần web React kèm máy chủ Python và MongoDB) rồi phân tích mã nguồn để lập bản đồ luồng nghiệp vụ, vai trò và quyền hạn cùng các đối tượng dữ liệu. Quá trình rà soát bắt đầu ngay khi bản đồ này hoàn tất.</li>
<li>Mỗi trụ cột có một agent rà soát thực hiện các mục kiểm tra của mình, và quý vị có thể theo dõi tiến độ theo từng trụ cột. Quý vị có thể đóng cửa sổ; quá trình rà soát vẫn tiếp tục chạy.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Những gì các agent rà soát xem xét</h3>

<p class="mt-4">Mỗi agent rà soát nhận được bản tóm tắt khái niệm, hồ sơ công nghệ, cây thư mục không gian làm việc và các tệp trọng yếu như danh sách thư viện phụ thuộc, Dockerfile, cấu hình CI, README và các điểm vào hệ thống. Agent có thể yêu cầu thêm tệp, tối đa ba vòng, mỗi vòng tám tệp. Giá trị trong tệp <code>.env</code> được rút gọn chỉ còn tên biến, các tệp trên 400 KB không bao giờ được đọc, và toàn bộ kho mã nguồn không bao giờ được gửi tới mô hình AI.</p>

<p class="mt-4">Quá trình rà soát chỉ thao tác trên bản sao mã nguồn trong không gian làm việc Think4Ever của quý vị. Hệ thống không bao giờ kết nối tới máy tính hay kho mã nguồn gốc của quý vị. Bản tóm tắt lượt chạy cùng mọi kết luận, bằng chứng và khuyến nghị đều được lưu cùng dự án của quý vị.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Bí mật của quý vị luôn đứng ngoài quá trình rà soát.</strong> Chuỗi kết nối MongoDB của quý vị không bao giờ được Think4Ever lưu trữ, và mọi khóa trong tệp <code>.env</code> đều được rút gọn chỉ còn tên biến trước khi gửi bất kỳ dữ liệu nào tới mô hình.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 Đọc báo cáo</h3>

<p class="mt-4">Mỗi mục kiểm tra kết thúc ở một trong bốn trạng thái:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Trạng thái</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Ý nghĩa</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed (Đạt)</strong></td>
<td class="py-3 px-4 text-gray-800">Agent rà soát tìm thấy bằng chứng mục kiểm tra đã được đáp ứng.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning (Cảnh báo)</strong></td>
<td class="py-3 px-4 text-gray-800">Mới đáp ứng một phần. Đi kèm mức độ nghiêm trọng cho biết mức độ khẩn cấp cần xử lý.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed (Không đạt)</strong></td>
<td class="py-3 px-4 text-gray-800">Chưa đáp ứng. Đi kèm mức độ nghiêm trọng (mức mặc định của mục kiểm tra, agent rà soát có thể điều chỉnh cho phát hiện cụ thể đó).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable (Không áp dụng)</strong></td>
<td class="py-3 px-4 text-gray-800">Mục kiểm tra không áp dụng được cho ngăn xếp công nghệ phát hiện được, nên được bỏ qua trước khi agent nào chạy. Mục nào kết thúc mà không có kết luận cũng được ghi nhận là lỗi và liệt kê tại đây.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Mỗi kết quả đều giải thích lập luận và trích dẫn chính xác tệp cùng khoảng dòng làm căn cứ, giúp quý vị mở mã nguồn lên và tự kiểm chứng vấn đề. Sử dụng bộ lọc phía trên danh sách kiểm tra để chỉ hiển thị các mục không đạt, cảnh báo, đạt hoặc không áp dụng. Hãy bắt đầu với mục <strong>Failed</strong>.</p>

<p class="mt-4">Phần đầu báo cáo tóm tắt lượt chạy: điểm số và xếp hạng, số lượng theo từng trạng thái, tóm tắt bằng ngôn ngữ tự nhiên các vấn đề cấp bách nhất, thời điểm bắt đầu và thời lượng chạy, ngăn xếp công nghệ phát hiện được, số tệp đã quét, cùng mô hình và số lượt gọi mô hình đã sử dụng.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Cách tính điểm</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Score = 100 × (Passed + 0.5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">Kết quả được làm tròn thành số nguyên. Các mục không áp dụng và các mục chưa có kết luận được loại ra ngoài, để ứng dụng nhỏ không bị trừ điểm cho những tính năng mình không có. Mức độ nghiêm trọng không làm thay đổi điểm số; nó chỉ quyết định thứ tự ưu tiên sửa lỗi. Ví dụ: 25 mục đạt, 6 cảnh báo và 4 mục không đạt cho điểm số 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 Khắc phục các phát hiện</h3>

<p class="mt-4">Quý vị có thể sửa tất cả cùng lúc hoặc sửa từng phát hiện một:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> chuyển giao toàn bộ các mục không đạt cùng các cảnh báo mức nghiêm trọng và cao, tối đa 12 mục mỗi lần.</li>
<li><strong>Fix this check</strong>, nằm bên cạnh mỗi kết quả, chỉ chuyển giao duy nhất phát hiện đó.</li>
</ul>

<p class="mt-4">Dù chọn cách nào, bước tiếp theo quý vị sẽ chọn bên thực hiện việc sửa lỗi.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Tùy chọn 1: Agent lập trình của Think4Ever</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Agent đọc các tệp được trích dẫn làm bằng chứng.</li>
<li>Trước khi sửa bất kỳ thứ gì, agent trình bày một kế hoạch: từng tệp sẽ tạo, cập nhật hoặc xóa, mỗi thay đổi làm gì và thay đổi đó xử lý mục kiểm tra nào.</li>
<li>Nhấn <strong>Confirm &amp; Apply</strong> để thực hiện, hoặc <strong>Reject</strong> để hủy bỏ kế hoạch. Không có gì thay đổi cho đến khi quý vị xác nhận.</li>
</ol>

<p class="mt-4">Tùy chọn này sử dụng credit của nền tảng. Agent ghi trực tiếp vào các tệp trong không gian làm việc Think4Ever của quý vị và chạy các bài kiểm thử hoặc lint sẵn có của dự án ngay sau đó nếu có. Agent không tự mở pull request hay commit giúp quý vị; hãy commit và push từ cửa sổ Version Control (GitHub, GitLab hoặc Bitbucket). Sau đó nhấn <strong>Update the app</strong> trong cửa sổ <strong>Publish App</strong> (hoặc yêu cầu agent đưa thay đổi lên trực tuyến) để các bản sửa lỗi có hiệu lực tại địa chỉ đang chạy.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Tùy chọn 2: Agent lập trình của riêng quý vị (MCP)</h3>

<p class="mt-4">Sao chép yêu cầu sửa lỗi vào Claude Code, Cursor hoặc Codex. Yêu cầu này chứa các phát hiện, bằng chứng, khuyến nghị sửa lỗi và những lệnh gọi thinkMCP mà công cụ của quý vị có thể dùng để tải đầy đủ kết quả cùng quy tắc chấm điểm. Công cụ chỉnh sửa bản sao mã nguồn cục bộ trên gói đăng ký riêng của quý vị, nên không tiêu tốn credit Think4Ever.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Quan trọng:</strong> quy trình rà soát luôn kiểm toán bản sao mã nguồn nằm trong không gian làm việc Think4Ever của quý vị. Nếu quý vị sửa lỗi cục bộ, hãy nhập lại mã nguồn hoặc ghi lại qua files API trước khi chạy rà soát lại. Nếu không, lần chạy kế tiếp sẽ chấm điểm trên mã nguồn cũ.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 Kiểm chứng và duy trì trạng thái đã tăng cường bảo mật</h3>

<p class="mt-4">Không có bước kiểm chứng tách rời: lần rà soát tiếp theo chính là bước kiểm chứng. Nhấn <strong>Run again</strong> sau mỗi vòng sửa lỗi và trước mọi đợt phát hành. Thao tác này giúp phát hiện sớm các lỗi hồi quy, chẳng hạn như khóa bí mật vô tình quay lại mã nguồn hoặc bước kiểm tra phân quyền bị xóa bỏ. Các lượt chạy trước vẫn nằm trong lịch sử rà soát để quý vị so sánh điểm số theo thời gian, và nút <strong>PDF</strong> xuất bất kỳ báo cáo nào để chia sẻ với đội ngũ hoặc khách hàng.</p>

<p class="mt-4">Production Hardening chỉ đọc mã nguồn chứ không biên dịch, chạy hay kiểm thử ứng dụng. Có hai hoạt động bổ trợ cho nó:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Agent kiểm thử (xem mục Kiểm thử ứng dụng) thao tác trực tiếp trên ứng dụng đang chạy sau khi các bản sửa lỗi được xuất bản.</li>
<li>Kiểm thử xâm nhập trước một đợt phát hành lớn, vì kiểm thử xâm nhập tấn công trực tiếp vào ứng dụng đang chạy — điều mà rà soát tĩnh không làm được.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Những điểm cần xem kỹ trong một ứng dụng Emergent</h3>

<p class="mt-4">Một số thành phần trong quá trình chuyển đổi này cần được chú ý kỹ hơn khi quý vị đọc báo cáo:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Cơ sở dữ liệu.</strong> Quy tắc mạng MongoDB của quý vị đang mở cho <code>0.0.0.0/0</code>, vì vậy tên người dùng và mật khẩu cơ sở dữ liệu là tuyến bảo vệ trực tiếp. Hãy coi mọi phát hiện liên quan đến cách xử lý chuỗi kết nối hoặc thông tin xác thực là khẩn cấp.</li>
<li><strong>Đăng nhập.</strong> Trang đăng nhập của Emergent không chuyển sang cùng ứng dụng. Nếu quý vị đã yêu cầu agent lập trình thêm hệ thống đăng nhập riêng, các phát hiện trong mục Bảo mật sẽ cho biết các route và dữ liệu đã thực sự được bảo vệ bởi hệ thống đó hay chưa.</li>
<li><strong>Tệp tải lên và tác vụ nền.</strong> Tệp lưu trên ổ đĩa máy chủ chỉ mang tính tạm thời, và tác vụ định kỳ theo bộ hẹn giờ sẽ không chạy (Bước 9). Các phát hiện thuộc trụ cột Độ tin cậy và Dữ liệu ở khu vực này thường đồng nghĩa với việc cần thêm dịch vụ lưu trữ hoặc chuyển phần việc đó ra dịch vụ phù hợp.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Thông tin hữu ích</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Không thay thế trình quét bảo mật riêng của nền tảng cũ. Hãy tiếp tục sử dụng nó; Production Hardening bổ sung tám trụ cột còn lại và hoạt động với mã nguồn từ mọi nguồn.</li>
<li>Báo cáo không phải là chứng nhận SOC 2. Đây là bằng chứng ghi nhận những gì đã được kiểm tra và phát hiện. SOC 2 là chứng thực của kiểm toán viên độc lập. Các mục kiểm tra SEC-03, SEC-09, PRIV-01 và PRIV-02 bao phủ những cơ chế kiểm soát mà các đợt đánh giá SOC 2 và GDPR thường kiểm tra.</li>
<li>Tự động hóa quy trình. Kích hoạt một lượt chạy bằng <code>POST /v1/projects/{id}/hardening/run</code> với access token có phạm vi <code>agents:submit</code> (để đọc kết quả rà soát cần <code>projects:read</code>). Token có thể được giới hạn cho từng dự án cụ thể. Lệnh gọi <code>get_hardening_checklist</code> kèm <code>include_instructions</code> sẽ trả về danh sách kiểm tra và quy tắc chấm điểm qua API hoặc MCP.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Mẹo và câu hỏi thường gặp</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Tôi có thể chuyển ứng dụng Emergent trên gói miễn phí không?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tính năng <strong>Save to GitHub</strong> của Emergent thuộc các gói trả phí. Trên gói miễn phí, Emergent hiển thị tệp nhưng không bàn giao mã nguồn, nên quý vị không thể đưa mã ra ngoài qua GitHub.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Các bản ghi và tệp đã tải lên của tôi có được chuyển theo không?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Không. Emergent không cho phép kết nối tới cơ sở dữ liệu của họ từ bên ngoài, nên các bản ghi và tệp tải lên vẫn ở lại đó. Cơ sở dữ liệu MongoDB mới sẽ bắt đầu ở trạng thái trống, và ứng dụng tự thiết lập những cấu trúc cần thiết bên trong.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Vì sao cơ sở dữ liệu lại chấp nhận kết nối từ 0.0.0.0/0?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ứng dụng của quý vị chạy trên máy chủ không có địa chỉ IP cố định, vì vậy cơ sở dữ liệu cần chấp nhận kết nối từ mọi nơi. Tên người dùng và mật khẩu cơ sở dữ liệu là yếu tố bảo vệ nó.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever có lưu chuỗi kết nối của tôi không?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Không. Chuỗi này được chuyển thẳng tới nơi ứng dụng của quý vị vận hành. Đó là lý do Think4Ever hỏi lại chuỗi kết nối khi quý vị khởi chạy lại ứng dụng sau khi đã dừng.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hệ thống đăng nhập của tôi trước đây dùng từ Emergent. Giờ làm thế nào?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Trang đăng nhập của Emergent thuộc về Emergent và không được chuyển theo. Hãy yêu cầu agent lập trình trong Think4Ever bổ sung hệ thống đăng nhập của riêng quý vị.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>Sẵn sàng mang ứng dụng của quý vị sang đây?</strong> Bắt đầu miễn phí tại <a href="/vi/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, chọn <strong>Analyze existing code</strong> và đưa dự án Emergent của quý vị sang.</p>
</section>
