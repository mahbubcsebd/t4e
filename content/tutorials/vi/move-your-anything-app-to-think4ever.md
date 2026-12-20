---
title: 'Hướng dẫn: Chuyển ứng dụng Anything sang Think4Ever'
seoTitle: 'Anything đóng cửa: Chuyển ứng dụng Anything sang Think4Ever'
date: '2026-12-10'
description: 'Anything sắp ngừng hoạt động. Chuyển ứng dụng sang Think4Ever: xuất mã nguồn, nối cơ sở dữ liệu Neon Postgres, xuất bản HTTPS rồi tiếp tục phát triển.'
author: 'Sunil'
category: 'Di chuyển hệ thống'
readTime: '10 phút đọc'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tổng quan</h2>

<p class="mt-4">Quý vị hiện đã có thể đưa ứng dụng mình xây dựng bằng Anything (anything.com) sang Think4Ever. Đây là một ứng dụng web gồm các trang giao diện, các hàm xử lý riêng và một cơ sở dữ liệu Postgres. <strong>Quý vị chỉ cần mang bản xuất ứng dụng của mình, nhập địa chỉ cơ sở dữ liệu riêng rồi nhấn Publish.</strong> Khoảng một phút sau, ứng dụng sẽ trực tuyến tại địa chỉ riêng với đầy đủ các trang, hàm xử lý và bản ghi dữ liệu, và từ đó về sau quý vị tiếp tục chỉnh sửa ngay tại đây.</p>
<p class="mt-4">Hướng dẫn này minh họa qua một ví dụ cụ thể: trang web của một quỹ cộng đồng gồm các dự án, khoản đóng góp và tình nguyện viên.</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Những gì quý vị cần:</strong> bản xuất ứng dụng từ Anything (một tệp ZIP) và một cơ sở dữ liệu Postgres riêng của quý vị trên Neon. Gói miễn phí là đủ. Anything sẽ tắt dịch vụ lưu trữ vào ngày 4 tháng 1, 2027 và xóa bỏ những dữ liệu chưa được xuất vào ngày 4 tháng 3, 2027.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Những gì Think4Ever tự động xử lý</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Tự động nhận diện ứng dụng được tạo bằng Anything, bất kể tệp được đặt ở đâu trong bản xuất.</li>
<li>Biên dịch các trang và hàm xử lý của ứng dụng rồi chạy đồng thời trên cùng một địa chỉ, giống hệt cách chúng từng chạy trên Anything.</li>
<li>Kiểm tra địa chỉ cơ sở dữ liệu của quý vị trước khi bắt đầu xây dựng bất kỳ thành phần nào.</li>
<li>Nạp toàn bộ bản ghi của ứng dụng vào cơ sở dữ liệu của quý vị từ bản xuất cơ sở dữ liệu của Anything.</li>
<li>Tạo sẵn các bảng đăng nhập khi ứng dụng có tài khoản người dùng, cùng khóa bí mật dùng để ký phiên đăng nhập.</li>
<li>Cấp cho ứng dụng một địa chỉ có HTTPS và đưa ứng dụng lên trực tuyến.</li>
<li>Kiểm tra xem ứng dụng vừa xuất bản đã khởi động và cơ sở dữ liệu có phản hồi hay chưa, rồi báo lại cho quý vị.</li>
<li>Tự động chạy các thay đổi cơ sở dữ liệu do agent viết về sau mỗi khi quý vị cập nhật ứng dụng.</li>
</ul>
<p class="mt-4">Hãy đăng ký tài khoản Think4Ever tại <a href="/vi/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> trước khi bắt đầu.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Phần nào đi theo, phần nào ở lại</h2>

<p class="mt-4">Một số thành phần của ứng dụng sẽ đi theo mã nguồn. Những phần khác nằm lại trên Anything và quý vị sẽ thay thế chúng bằng dịch vụ của riêng mình.</p>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Mã nguồn ứng dụng, các trang và hàm xử lý</td>
<td class="py-3 px-4 text-gray-800">Nằm trong dự án Think4Ever của quý vị. Từ nay quý vị chỉnh sửa ngay tại đây.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Cơ sở dữ liệu</td>
<td class="py-3 px-4 text-gray-800">Một cơ sở dữ liệu Postgres riêng của quý vị trên Neon. Anything cũng dùng cùng loại này, nên ứng dụng tương thích nguyên trạng.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Các bản ghi dữ liệu</td>
<td class="py-3 px-4 text-gray-800">Được chuyển theo đầy đủ: tệp <code>production.sql</code> trong bản xuất sẽ được nạp vào cơ sở dữ liệu của quý vị trong lần xuất bản đầu tiên.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tài khoản người dùng của quý vị</td>
<td class="py-3 px-4 text-gray-800">Cũng là các bản ghi dữ liệu nên được chuyển theo. Người dùng vẫn đăng nhập bằng email và mật khẩu cũ của họ.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Các dịch vụ tích hợp sẵn của Anything (AI và các tích hợp khác)</td>
<td class="py-3 px-4 text-gray-800">Các dịch vụ này do máy chủ của Anything phản hồi và sẽ ngừng khi Anything tắt dịch vụ. Cửa sổ sẽ liệt kê những dịch vụ ứng dụng đang dùng; agent tại đây có thể thay thế chúng bằng dịch vụ riêng của quý vị.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tệp do người dùng tải lên</td>
<td class="py-3 px-4 text-gray-800">Các tệp đã tải lên trước đó vẫn giữ nguyên nơi liên kết trỏ tới. Các lượt tải lên mới cần dịch vụ lưu trữ riêng của quý vị; agent có thể tích hợp thêm.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Thanh toán</td>
<td class="py-3 px-4 text-gray-800">Nhập khóa bí mật tài khoản Stripe của riêng quý vị trong phần cài đặt. Chỉ ngắt tài khoản Stripe bên Anything sau khi ứng dụng đã chạy trực tuyến tại đây.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ứng dụng di động</td>
<td class="py-3 px-4 text-gray-800">Publish App chỉ đưa ứng dụng web lên trực tuyến. Ứng dụng di động không được xây dựng bởi công cụ này.</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 1: Xuất ứng dụng ra khỏi Anything</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Đăng nhập tại <strong>anything.com/migrate</strong>, chọn <strong>Export</strong> và nhấn <strong>Continue to export</strong>.</li>
<li>Chọn dự án của quý vị và nhấn <strong>Export selected</strong>. Anything sẽ gửi qua email một liên kết tải về một tệp ZIP duy nhất chứa mã nguồn, cơ sở dữ liệu, tài nguyên và khóa bí mật của ứng dụng.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Nếu quý vị chỉ có mã nguồn của ứng dụng</strong> (<strong>Code → Download Project</strong>), hãy lấy các bản ghi dữ liệu riêng: mở trình xem cơ sở dữ liệu trong Anything và nhấn <strong>Export database</strong>. Tệp ZIP nhận được chứa hai tệp; <code>production.sql</code> là tệp chứa dữ liệu của ứng dụng đang chạy thực tế. Bước 4 sẽ chỉ nơi thêm tệp này.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 2: Chuẩn bị cơ sở dữ liệu</h2>

<p class="mt-4">Bên trong Anything, cơ sở dữ liệu của ứng dụng do Anything lưu giữ. Tại đây, ứng dụng dùng một cơ sở dữ liệu Postgres thuộc quyền sở hữu của quý vị. Nếu đã có sẵn trên Neon, hãy lấy chuỗi kết nối rồi chuyển sang bước 3. Nếu chưa, chỉ mất hai phút để tạo miễn phí:</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Tại <a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a>, tạo một tài khoản và một dự án. Khu vực máy chủ nào cũng được; gần người dùng của quý vị nhất là tốt nhất.</li>
<li>Trên trang dự án, nhấn <strong>Connect</strong>, nhấn <strong>Show password</strong> rồi sao chép chuỗi kết nối. Chuỗi có dạng tương tự <code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code>.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Hãy dùng một cơ sở dữ liệu mới và trống hoàn toàn.</strong> Các bản ghi từ bản xuất sẽ được nạp vào một cơ sở dữ liệu chưa có bảng nào của ứng dụng.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 3: Đưa bản xuất vào Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Trong Think4Ever, nhấn <strong>Create New Project</strong>. Trên màn hình đầu tiên, chọn <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="Màn hình khởi đầu Think4Ever với tùy chọn Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Chọn <strong>Upload a ZIP</strong>. Nếu quý vị lưu mã nguồn trên kho GitHub, hãy chọn <strong>Public GitHub URL</strong> hoặc <strong>Connect a repository</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="Chọn Upload a ZIP, Public GitHub URL hoặc Connect a repository" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Chọn tệp ZIP của bản xuất và nhấn <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="Tải dự án lên dưới dạng ZIP với tệp bản xuất đã chọn" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 4: Xuất bản (Publish)</h2>

<p class="mt-4">Khi bản xuất đã được nhập vào, cửa sổ <strong>Publish App</strong> sẽ tự động mở ra. Dòng đầu tiên cho biết hệ thống nhận diện được gì: một ứng dụng React có các hàm xử lý riêng, được tạo bằng Anything, kèm cơ sở dữ liệu PostgreSQL. Bên dưới, cửa sổ liệt kê những gì đi theo và những gì không. Nó chỉ yêu cầu một thông tin duy nhất.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="Cửa sổ Publish App trước khi nhập chuỗi kết nối" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Chọn địa chỉ ứng dụng. Một tên đã được điền sẵn; quý vị có thể đổi nếu muốn. Dòng ngay dưới ô nhập cho biết ngay địa chỉ đó còn trống hay không.</li>
<li>Dán chuỗi kết nối từ bước 2 vào ô <strong>Database connection string</strong>. Chuỗi này được gửi thẳng tới nơi ứng dụng của quý vị vận hành; Think4Ever không lưu giữ nó.</li>
<li>Nhấn <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="Cửa sổ Publish App với địa chỉ và chuỗi kết nối đã điền" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Chuỗi kết nối được thử nghiệm trước khi hệ thống biên dịch bất cứ thứ gì. Nếu sai mật khẩu, vẫn còn chuỗi giữ chỗ bên trong, hoặc cơ sở dữ liệu không nằm trên Neon, cửa sổ sẽ báo ngay lập tức và chưa có gì được xuất bản.</p>
<p class="mt-4">Cửa sổ hiển thị từng bước thực hiện. Quá trình mất khoảng một phút. Quý vị có thể đóng cửa sổ; việc xuất bản vẫn tiếp tục chạy nền.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="Cửa sổ Publish App hiển thị từng bước của quá trình xuất bản" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Nếu tệp ZIP của quý vị chỉ có mã nguồn</h3>

<p class="mt-4">Khi đó cửa sổ sẽ báo rằng dữ liệu bản ghi chưa đi kèm dự án. Hãy nhấn <strong>Add the database export (.sql)</strong> và chọn tệp <code>production.sql</code> ở bước 1. Dữ liệu sẽ được nạp vào cơ sở dữ liệu của quý vị khi xuất bản.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="Cửa sổ Publish App yêu cầu tệp xuất cơ sở dữ liệu khi tệp ZIP chỉ chứa mã nguồn" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 5: Ứng dụng của quý vị đã trực tuyến</h2>

<p class="mt-4">Cửa sổ hiển thị địa chỉ ứng dụng. Bên dưới, Think4Ever báo cáo kết quả kiểm tra ứng dụng vừa xuất bản: ứng dụng phản hồi, và cơ sở dữ liệu cũng phản hồi. Dòng tiếp theo cho biết có bao nhiêu bảng và bản ghi đã được nạp vào.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="Ứng dụng đã trực tuyến và cơ sở dữ liệu đang phản hồi" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Nếu cơ sở dữ liệu không phản hồi, ngay tại vị trí đó sẽ chỉ rõ lý do và thông tin cần chỉnh sửa.</p>
<p class="mt-4">Ứng dụng tại địa chỉ mới cùng đầy đủ dữ liệu bản ghi:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="Trang web quỹ cộng đồng đã xuất bản tại địa chỉ mới cùng dữ liệu bản ghi" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 6: Chỉnh sửa ứng dụng</h2>

<p class="mt-4">Nhấn nút <strong>Dev Mode</strong>. Các tệp của ứng dụng nằm bên phải, khung trò chuyện với agent lập trình nằm bên trái, và phần đầu trang hiển thị địa chỉ ứng dụng đang chạy trực tuyến.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="Dev Mode với khung trò chuyện agent lập trình và các tệp ứng dụng" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Hãy yêu cầu thay đổi bằng ngôn ngữ tự nhiên của quý vị, giống như khi làm trên Anything. Nêu rõ thay đổi cần thực hiện và yêu cầu đưa lên trực tuyến ngay trong cùng một tin nhắn:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Thêm địa điểm cho các dự án: một cột văn bản mới "location" trong cơ sở dữ liệu với giá trị mặc định "Riverside district". Trả về trường này trong các hàm đọc dự án và hiển thị trên từng thẻ dự án ở trang chủ, ngay dưới tiêu đề, theo dạng "Location: ...". Sau đó cập nhật ứng dụng trực tuyến.</p>
</blockquote>

<p class="mt-4">Trước tiên agent sẽ trình bày những gì nó dự định thực hiện. <strong>Không có gì thay đổi cho đến khi quý vị nhấn Confirm &amp; Apply.</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="Danh sách thay đổi dự kiến kèm nút Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sau đó agent sửa mã nguồn và cập nhật ứng dụng trực tuyến. Thay đổi này cần thêm một cột mới trong cơ sở dữ liệu: agent viết nó thành một tệp SQL nhỏ trong dự án, và Think4Ever tự động chạy tệp đó trên cơ sở dữ liệu của quý vị trước khi phiên bản mới lên sóng. Không cần gõ hay dán thủ công thao tác nào. Trong ví dụ này, toàn bộ quá trình chỉ mất hơn hai phút một chút.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="Agent lập trình báo cáo thay đổi đã hoàn tất và chạy trực tuyến" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ứng dụng tại địa chỉ của mình cùng thay đổi mới:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="Ứng dụng trực tuyến hiển thị địa điểm trên từng thẻ dự án" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Nếu quý vị yêu cầu chỉnh sửa mà chưa yêu cầu đưa lên trực tuyến, agent sẽ chỉ sửa mã nguồn. Quý vị có thể đưa lên trực tuyến sau bằng nút <strong>Update the app</strong>.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 7: Kiểm thử ứng dụng</h2>

<p class="mt-4">Yêu cầu ngay trong cùng khung trò chuyện:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Kiểm thử ứng dụng trực tuyến: mở trang chủ và kiểm tra xem cả ba thẻ dự án có hiển thị "Location: Riverside district" không. Sau đó mở trang /admin và kiểm tra xem bảng điều khiển có hiển thị tổng số tiền huy động được và các khoản đóng góp gần đây không.</p>
</blockquote>

<p class="mt-4">Agent kiểm thử mở ứng dụng đã xuất bản trong trình duyệt riêng của mình, nhấp qua từng màn hình như người dùng thật rồi báo cáo phần nào hoạt động và phần nào lỗi. Bất kỳ vấn đề nào phát hiện được đều được lưu thành một vấn đề (issue) để quý vị chuyển thẳng cho agent lập trình xử lý.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="Agent kiểm thử thao tác trên ứng dụng trực tuyến và báo cáo kết quả" class="w-full h-auto" />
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
<td class="py-3 px-4 text-gray-800">Dán lại chuỗi kết nối và nhấn <strong>Publish</strong>. Địa chỉ được ghi nhớ, và toàn bộ bản ghi vẫn nằm nguyên trong cơ sở dữ liệu của quý vị</td>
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
<img src="/images/tutorials/anything/anything-15.jpg" alt="Hộp thoại Take the app offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Để khởi chạy lại ứng dụng, hãy dán chuỗi kết nối rồi nhấn <strong>Publish</strong>. Think4Ever không lưu chuỗi kết nối, vì vậy hệ thống hỏi lại một lần nữa; địa chỉ ứng dụng đã được ghi nhớ sẵn.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="Cửa sổ Publish App với nút Versions, sẵn sàng xuất bản lại" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Production Hardening</h2>

<p class="mt-4">Tìm hiểu cách thức hoạt động trong <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">tài liệu Production Hardening</a>.</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Câu hỏi thường gặp</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Khi nào Anything đóng cửa?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything (trước đây là Create) tắt dịch vụ lưu trữ vào ngày 4 tháng 1, 2027 và xóa những dữ liệu chưa xuất vào ngày 4 tháng 3, 2027. Hãy xuất ứng dụng của quý vị trước thời điểm đó.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Tôi cần gì để chuyển ứng dụng Anything sang?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Bản xuất ứng dụng từ Anything (một tệp ZIP), một cơ sở dữ liệu Postgres của riêng quý vị trên Neon (gói miễn phí là đủ) và một tài khoản Think4Ever.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Dữ liệu bản ghi của tôi có được chuyển theo ứng dụng không?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Có. Think4Ever nạp các bản ghi của ứng dụng vào chính cơ sở dữ liệu của quý vị từ bản xuất cơ sở dữ liệu của Anything. Khi ứng dụng có hệ thống tài khoản, hệ thống cũng tạo sẵn các bảng đăng nhập.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mất bao lâu để xuất bản một ứng dụng Anything?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Khoảng một phút sau khi quý vị nhấn Publish. Think4Ever kiểm tra địa chỉ cơ sở dữ liệu trước, biên dịch các trang và hàm xử lý, cấp cho ứng dụng một địa chỉ HTTPS rồi kiểm tra xem ứng dụng đã khởi chạy và cơ sở dữ liệu có phản hồi hay chưa.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">So sánh Think4Ever với các công cụ tạo ứng dụng AI khác</a></p>
</section>
