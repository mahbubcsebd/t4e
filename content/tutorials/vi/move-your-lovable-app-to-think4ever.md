---
unlisted: true
title: 'Hướng dẫn: Chuyển ứng dụng Lovable sang Think4Ever và tạo báo cáo Production Hardening'
seoTitle: "Đưa ứng dụng Lovable sang Think4Ever: Production Hardening"
date: '2026-12-04'
description: 'Đưa ứng dụng Lovable sang Think4Ever: xuất bản với HTTPS dù có hay không có cơ sở dữ liệu, hàm máy chủ và AI, rồi tiếp tục chỉnh sửa tại đây.'
author: 'Sunil'
category: 'Di chuyển hệ thống'
readTime: '13 phút đọc'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tổng quan</h2>

<p class="mt-4">Quý vị hiện đã có thể đưa dự án mình xây dựng bằng Lovable sang Think4Ever, và Think4Ever sẽ lưu trữ dự án đó cho quý vị. <strong>Quý vị chỉ cần mang mã nguồn tới và nhấn Publish. Think4Ever sẽ thiết lập mọi thứ và vận hành ứng dụng phía chúng tôi</strong>, tại địa chỉ riêng có HTTPS. Từ đó trở đi, quý vị tiếp tục làm việc trên ứng dụng ngay trong Think4Ever: yêu cầu thay đổi bằng ngôn ngữ tự nhiên như khi dùng Lovable, và các agent sẽ sửa mã nguồn rồi cập nhật ứng dụng trực tuyến.</p>

<p class="mt-4">Có hai hướng để chuyển một ứng dụng Lovable. Hướng nào phù hợp với quý vị tùy thuộc vào những gì ứng dụng thực hiện:</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Hướng A</span>
<p class="mt-3 text-lg font-bold text-gray-900">Ứng dụng không có cơ sở dữ liệu</p>
<p class="mt-2 text-sm text-gray-600">Không lưu trữ dữ liệu trên máy chủ: máy tính tính toán, công cụ tiện ích, trang giới thiệu, trang đích (landing page).</p>
<p class="mt-3 text-sm text-gray-800"><strong>Quý vị cần:</strong> chỉ duy nhất mã nguồn. Không có tài khoản nào cần kết nối và không có thông tin nào cần nhập.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Trực tuyến sau:</strong> khoảng một phút.</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Hướng B</span>
<p class="mt-3 text-lg font-bold text-gray-900">Ứng dụng có cơ sở dữ liệu, hàm máy chủ hoặc AI</p>
<p class="mt-2 text-sm text-gray-600">Có lưu trữ dữ liệu, đăng nhập người dùng, chạy hàm máy chủ hoặc sử dụng AI của Lovable.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Quý vị cần:</strong> mã nguồn và một dự án Supabase của riêng quý vị, kết nối chỉ bằng một cú nhấp chuột.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Trực tuyến sau:</strong> khoảng một phút. Các bảng dữ liệu và hàm được thiết lập tự động cho quý vị.</p>
</div>
</div>

<p class="mt-6">Cả hai hướng đều bắt đầu giống nhau: quý vị lấy mã nguồn ra khỏi Lovable và đưa vào Think4Ever. Phần đó chỉ cần trình bày một lần. Sau đó đi theo hướng phù hợp với ứng dụng của quý vị. Cả hai đều dẫn đến cùng một đích: một ứng dụng đang chạy trực tuyến mà quý vị có thể chỉnh sửa, kiểm thử, dừng và khởi chạy lại từ một cửa sổ duy nhất.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Những gì Think4Ever tự động xử lý</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Tự động nhận diện ứng dụng được tạo bằng Lovable, thuộc loại dự án Lovable nào và cần những thành phần gì.</li>
<li>Cài đặt thư viện và biên dịch ứng dụng đúng như cách Lovable thực hiện.</li>
<li>Gợi ý địa chỉ ứng dụng và kiểm tra xem địa chỉ đó còn trống hay không.</li>
<li><strong>Chỉ áp dụng cho Hướng B:</strong> tự điền địa chỉ và khóa của dự án Supabase của quý vị, tạo các bảng dữ liệu của ứng dụng tại đó và triển khai các hàm máy chủ vào đúng chỗ. Hệ thống tìm ra những khóa mà các hàm cần đọc và chỉ hỏi quý vị đúng các khóa đó.</li>
<li><strong>Chỉ áp dụng cho Hướng B:</strong> chuyển các yêu cầu mà hàm của quý vị gửi tới AI của Lovable sang để Claude phản hồi.</li>
<li>Biên dịch ứng dụng, cấp cho ứng dụng một địa chỉ có HTTPS và đưa lên trực tuyến.</li>
</ul>

<p class="mt-4">Hãy đăng ký tài khoản Think4Ever tại <a href="/vi/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> trước khi bắt đầu. Gói miễn phí, Think Free, không thu phí nền tảng và bao gồm 500 credit.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 1: Lấy mã nguồn ra khỏi Lovable</h2>

<p class="mt-4">Lovable bàn giao toàn bộ dự án thông qua Git. Quý vị chỉ cần làm bước này một lần cho cả hai hướng.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Trong Lovable, mở dự án của quý vị. Mở trình đơn mang tên dự án và chọn <strong>Settings</strong>.</li>
<li>Mở <strong>Developer</strong>, sau đó chọn <strong>Git</strong>, rồi chọn <strong>GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Cài đặt Lovable: Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Nhấn <strong>Add connection</strong> và cho phép Lovable sử dụng tài khoản GitHub của quý vị. Lovable sẽ tạo một kho mã nguồn chứa toàn bộ mã của dự án.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Add connection tới GitHub trong Lovable" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kho mã nguồn lúc này đã nằm trong tài khoản GitHub của quý vị. Quý vị sẽ cần địa chỉ của kho này ở bước tiếp theo. Nếu thích dùng tệp nén, hãy mở kho mã nguồn trên GitHub và chọn <strong>Code → Download ZIP</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 2: Đưa mã nguồn vào Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Trong Think4Ever, nhấn <strong>Create New Project</strong>. Trên màn hình đầu tiên, chọn <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Chọn Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Chọn nguồn lấy mã: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> đối với kho riêng tư, hoặc <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="Chọn nguồn lấy mã nguồn" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Dán địa chỉ kho mã nguồn hoặc chọn tệp ZIP, rồi nhấn <strong>Import</strong>. Quá trình nhập chỉ mất vài giây.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="Tải dự án lên dưới dạng ZIP và nhập vào" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Khi mã nguồn đã được nhập vào, cửa sổ <strong>Publish App</strong> sẽ tự động mở ra. Những gì cửa sổ yêu cầu tiếp theo tùy thuộc vào ứng dụng của quý vị: tiếp tục theo <strong>Hướng A</strong> nếu ứng dụng không lưu trữ dữ liệu, hoặc theo <strong>Hướng B</strong> nếu ứng dụng có cơ sở dữ liệu, hàm máy chủ hay AI.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Hướng A: Ứng dụng Lovable không có cơ sở dữ liệu</h2>

<p class="mt-4">Ví dụ này chuyển đổi một ứng dụng tính toán dinh dưỡng.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Xuất bản (Publish)</h3>

<p class="mt-4">Dòng đầu tiên của cửa sổ <strong>Publish App</strong> cho biết hệ thống nhận diện được gì: một ứng dụng React, được tạo bằng Lovable. Một tên gợi ý cho địa chỉ đã được điền sẵn; quý vị có thể đổi nếu muốn. Dòng ngay dưới ô nhập sẽ cho biết ngay địa chỉ đó còn trống hay không. Nhấn <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="Cửa sổ Publish App với tên gợi ý cho địa chỉ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Cửa sổ hiển thị từng bước thực hiện. Quá trình mất khoảng một phút. Quý vị có thể đóng cửa sổ; việc xuất bản vẫn tiếp tục chạy nền.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="Tiến trình xuất bản, từng bước một" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ứng dụng của quý vị đã trực tuyến</h3>

<p class="mt-4">Cửa sổ hiển thị địa chỉ ứng dụng. Nút <strong>Open</strong> mở ứng dụng, nút <strong>Copy</strong> sao chép địa chỉ.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="Ứng dụng đã trực tuyến" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="Ứng dụng tính toán dinh dưỡng tại địa chỉ mới" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Ứng dụng tính toán dinh dưỡng, được chuyển từ Lovable, tại địa chỉ mới của mình.</figcaption>
</figure>

<p class="mt-4">Ứng dụng của quý vị đã được chuyển xong. Để chỉnh sửa, kiểm thử hoặc dừng và khởi chạy lại, hãy chuyển tới mục <strong>Sau khi chuyển đổi</strong> bên dưới.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Hướng B: Ứng dụng Lovable có cơ sở dữ liệu, hàm máy chủ và AI</h2>

<p class="mt-4">Ví dụ này chuyển đổi một trang web liệt kê các sự kiện dành cho lập trình viên. Trang có bốn bảng dữ liệu, bốn hàm máy chủ, tính năng đăng nhập và ba trong số các hàm đó sử dụng AI của Lovable.</p>

<p class="mt-4"><strong>Những gì quý vị cần:</strong> một tài khoản Supabase có sẵn một dự án mới và trống. Gói miễn phí là đủ. Quý vị chỉ cần đăng nhập một lần. Không cần sao chép gì từ đó và cũng không cần chạy bất kỳ câu lệnh SQL nào.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Phần nào đi theo, phần nào ở lại</h3>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Mã nguồn ứng dụng</td>
<td class="py-3 px-4 text-gray-800">Nằm trong dự án Think4Ever của quý vị. Từ nay quý vị chỉnh sửa ngay tại đây.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Các bảng dữ liệu, quy tắc và đăng nhập</td>
<td class="py-3 px-4 text-gray-800">Được tạo tự động trong dự án Supabase của riêng quý vị, giống hệt như trước đây.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Các hàm máy chủ</td>
<td class="py-3 px-4 text-gray-800">Chạy trực tiếp trên dự án Supabase của riêng quý vị.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">AI của Lovable</td>
<td class="py-3 px-4 text-gray-800">Dịch vụ này chỉ phản hồi bên trong Lovable. Cùng các yêu cầu đó sẽ được Claude trả lời bằng khóa Anthropic riêng của quý vị.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Các dòng dữ liệu và tài khoản người dùng trong cơ sở dữ liệu Lovable</td>
<td class="py-3 px-4 text-gray-800">Dữ liệu đó nằm lại bên Lovable; cơ sở dữ liệu mới bắt đầu ở trạng thái trống. Người dùng sẽ đăng ký lại trên ứng dụng đã chuyển.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Kết nối dự án Supabase của quý vị</h3>

<p class="mt-4">Dòng đầu tiên của cửa sổ <strong>Publish App</strong> cho biết hệ thống nhận diện được gì: một ứng dụng React, được tạo bằng Lovable, dùng Supabase. Cửa sổ cũng liệt kê các hàm máy chủ của ứng dụng cùng những khóa bí mật mà chúng đọc.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Chọn địa chỉ.</strong> Một tên đã được điền sẵn; quý vị có thể đổi nếu muốn. Dòng ngay dưới ô nhập cho biết ngay địa chỉ đó còn trống hay không.</li>
<li><strong>Nhấn Connect Supabase.</strong> Một cửa sổ Supabase sẽ mở ra. Đăng nhập nếu được yêu cầu, chọn tổ chức (organization) của quý vị rồi nhấn <strong>Authorize</strong>. Cửa sổ sẽ tự động đóng lại.</li>
<li><strong>Chọn dự án Supabase cho ứng dụng này:</strong> chọn dự án mới và trống vừa tạo. Cửa sổ sẽ liệt kê các dự án thuộc tổ chức đó.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="Chọn dự án Supabase của ứng dụng" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Hãy chọn đúng tổ chức đang chứa dự án của quý vị. Supabase chỉ cấp quyền truy cập cho một tổ chức tại một thời điểm. Nếu lỡ chọn tổ chức khác, nhấn <strong>Connect again</strong> và chọn lại đúng tổ chức đó. Quý vị chỉ cần kết nối Supabase một lần: ứng dụng tiếp theo sẽ chỉ hỏi sử dụng dự án Supabase nào.</p>

<p class="mt-4">Cửa sổ lúc này hiển thị dự án Supabase của quý vị. Địa chỉ và khóa của dự án đã được tự động điền sẵn. Các bảng dữ liệu và hàm máy chủ sẽ được thiết lập khi quý vị xuất bản.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Đã kết nối dự án Supabase, các hàm máy chủ được liệt kê" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Nhập các khóa của hàm máy chủ</h3>

<p class="mt-4">Các hàm máy chủ thường đọc khóa API của những dịch vụ khác. Think4Ever tìm ra tên các khóa mà hàm của quý vị sử dụng, nên hệ thống chỉ hỏi đúng những khóa đó. Nhấn <strong>Enter the keys</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="Các khóa của hàm máy chủ" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Mọi khóa quý vị nhập đều đi thẳng tới dự án Supabase của quý vị.</strong> Think4Ever không lưu giữ chúng.</li>
<li><strong>Khóa Anthropic của quý vị</strong> được yêu cầu khi có hàm sử dụng AI của Lovable. AI của Lovable chỉ trả lời bên trong Lovable; với khóa của quý vị, các yêu cầu tương tự sẽ do Claude xử lý. Các hàm của quý vị không cần viết lại.</li>
<li><strong>Các khóa còn lại</strong> là những khóa mà ứng dụng đã sử dụng trước đó trong Lovable. Trong ví dụ này, đó là khóa của một dịch vụ đọc nội dung trang web. Hãy nhập những khóa ứng dụng sử dụng; một hàm bị thiếu khóa sẽ chưa hoạt động cho đến khi quý vị nhập vào.</li>
</ul>

<p class="mt-4">Quý vị có thể xuất bản trước rồi nhập khóa sau: cửa sổ vẫn giữ danh sách đó và cho biết khóa nào chưa được nhập.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Xuất bản (Publish)</h3>

<p class="mt-4">Nhấn <strong>Publish</strong>. Think4Ever tạo các bảng trong dự án Supabase của quý vị, triển khai các hàm, biên dịch ứng dụng và đưa lên trực tuyến. Trong ví dụ này, quá trình mất chưa đến một phút. Quý vị có thể đóng cửa sổ; việc xuất bản vẫn tiếp tục chạy nền.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="Đang xuất bản: tạo bảng và hàm trong dự án Supabase của quý vị" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ứng dụng của quý vị đã trực tuyến</h3>

<p class="mt-4">Cửa sổ hiển thị địa chỉ, dự án Supabase và xác nhận toàn bộ các hàm máy chủ đã sẵn sàng.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="Ứng dụng đã trực tuyến cùng dự án Supabase và các hàm" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Người dùng đăng nhập vào ứng dụng của quý vị? Hãy báo cho Supabase biết địa chỉ mới.</strong> Cửa sổ hiển thị những gì cần nhập dưới mục <strong>Left for you to do</strong>: trong Supabase, mở <strong>Authentication → URL Configuration</strong> và đặt hai địa chỉ vào đó. Nếu thiếu bước này, thao tác đăng nhập sẽ điều hướng người dùng về địa chỉ cũ.</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="Trang web sự kiện tại địa chỉ mới" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Trang web sự kiện, được chuyển từ Lovable, tại địa chỉ mới của mình.</figcaption>
</figure>

<p class="mt-4">Trong dự án Supabase, quý vị có thể xem những gì đã được thiết lập. Các bảng dữ liệu của ứng dụng:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="Các bảng của ứng dụng trong Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Và các hàm máy chủ của ứng dụng:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="Các hàm máy chủ của ứng dụng trong Supabase" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Sau khi chuyển đổi: chỉnh sửa, kiểm thử và vận hành ứng dụng</h2>

<p class="mt-4">Từ đây trở đi, mọi ứng dụng đều vận hành theo cùng một cách, bất kể được chuyển vào theo hướng nào.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Chỉnh sửa ứng dụng</h3>

<p class="mt-4">Nhấn nút <strong>Dev Mode</strong>. Các tệp của ứng dụng nằm bên phải, khung trò chuyện với agent lập trình nằm bên trái, và phần đầu trang hiển thị địa chỉ ứng dụng đang chạy trực tuyến.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="Dev Mode với khung trò chuyện agent lập trình" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Hãy yêu cầu thay đổi bằng ngôn ngữ tự nhiên của quý vị, giống như khi làm trên Lovable. Nêu rõ thay đổi cần thực hiện và yêu cầu đưa lên trực tuyến ngay trong cùng một tin nhắn. Đối với ứng dụng tính toán dinh dưỡng từ Hướng A:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Thêm một dòng ngắn dưới tiêu đề ở phần đầu trang: "Miễn phí cho mọi người. Không cần đăng ký." Sau đó cập nhật ứng dụng trực tuyến.</p>
</blockquote>

<p class="mt-4">Trước tiên agent sẽ trình bày những gì nó dự định thực hiện. <strong>Không có gì thay đổi cho đến khi quý vị nhấn Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="Agent lập trình hiển thị thay đổi trước khi áp dụng" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sau đó agent sửa mã nguồn và cập nhật ứng dụng trực tuyến. Trong ví dụ này, quá trình mất khoảng hai phút.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="Agent báo cáo thay đổi đã trực tuyến" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="Ứng dụng tính toán với dòng chữ mới dưới tiêu đề" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Ứng dụng tại địa chỉ của mình cùng thay đổi mới.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Khi một thay đổi cần cập nhật cơ sở dữ liệu</h3>

<p class="mt-4">Đối với ứng dụng từ Hướng B, mọi thứ hoạt động hoàn toàn tương tự. Với trang web sự kiện:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Thêm trường văn bản tùy chọn "Organizer" cho sự kiện: lưu cùng với sự kiện và hiển thị trên thẻ sự kiện khi có giá trị. Sau đó cập nhật ứng dụng trực tuyến.</p>
</blockquote>

<p class="mt-4">Thay đổi này cần một cột mới trong cơ sở dữ liệu, nên kế hoạch sẽ kèm theo một tệp migration. Không có gì thay đổi cho đến khi quý vị nhấn <strong>Confirm &amp; Apply</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="Kế hoạch bao gồm một thay đổi cơ sở dữ liệu" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sau đó agent sửa mã nguồn và cập nhật ứng dụng trực tuyến. Trong ví dụ này, quá trình mất hơn một phút một chút.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="Thay đổi đã hoàn tất và được xuất bản" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Think4Ever đã tự động thêm cột đó vào dự án Supabase của quý vị trong lúc cập nhật: bảng sự kiện giờ có thêm một cột mới. <strong>Quý vị không cần chạy thủ công bất kỳ lệnh nào.</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="Bảng sự kiện đã có thêm một cột" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Khi một thay đổi chạm tới hàm máy chủ, hàm đó sẽ được triển khai lại trong quá trình cập nhật. Các hàm khác vẫn được giữ nguyên. Bất kỳ thay đổi nào có khả năng xóa dữ liệu sẽ được hiển thị trước để hỏi ý kiến và chỉ chạy sau khi quý vị đồng ý.</p>

<p class="mt-4">Nếu quý vị yêu cầu chỉnh sửa mà chưa yêu cầu đưa lên trực tuyến, agent sẽ chỉ sửa mã nguồn. Quý vị có thể đưa lên trực tuyến sau bằng nút <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Kiểm thử ứng dụng</h3>

<p class="mt-4">Yêu cầu ngay trong cùng khung trò chuyện và nêu rõ những điểm cần kiểm tra:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Kiểm thử ứng dụng trực tuyến: kiểm tra xem dòng "Miễn phí cho mọi người. Không cần đăng ký." có hiển thị dưới tiêu đề không, sau đó nhập tuổi 35, chiều cao 70 và cân nặng 180 rồi kiểm tra xem kết quả có được tính toán chính xác không.</p>
</blockquote>

<p class="mt-4">Agent kiểm thử mở ứng dụng đã xuất bản trong trình duyệt riêng của mình, nhấp qua từng màn hình như người dùng thật rồi báo cáo phần nào hoạt động và phần nào lỗi. Bất kỳ vấn đề nào phát hiện được đều được lưu thành một vấn đề (issue) để quý vị chuyển thẳng cho agent lập trình xử lý.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="Báo cáo từ agent kiểm thử" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Agent kiểm thử làm việc trên phiên bản ứng dụng đang trực tuyến, vì vậy hãy xuất bản thay đổi trước khi yêu cầu kiểm thử. Đối với ứng dụng có cơ sở dữ liệu, agent có thể đọc cơ sở dữ liệu của quý vị nhưng không thể sửa đổi nó.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Khởi chạy, dừng và cập nhật</h3>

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
<td class="py-3 px-4 text-gray-800">Nhấn <strong>Publish</strong>. Địa chỉ giữ nguyên như cũ, và với Hướng B thì Supabase vẫn được kết nối; không cần nhập lại thông tin nào</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Thay đổi khóa của một dịch vụ khác</td>
<td class="py-3 px-4 text-gray-800">Khóa của hàm máy chủ: <strong>Enter the keys</strong>. Các khóa khác: <strong>Settings</strong>, sau đó chọn <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> sẽ hỏi xác nhận trước. Địa chỉ sẽ ngừng phản hồi sau khoảng nửa phút. Dự án và mã nguồn của quý vị không bị đụng tới, và với Hướng B thì các bảng, hàm cũng như dữ liệu trong Supabase cũng hoàn toàn nguyên vẹn.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Xác nhận Take offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Để khởi chạy lại ứng dụng, nhấn <strong>Publish</strong>. Địa chỉ và dự án Supabase đều đã được ghi nhớ sẵn.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="Xuất bản lại tại cùng một địa chỉ" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Thấu hiểu ứng dụng của quý vị</h3>

<p class="mt-4">Think4Ever có thể đọc mã nguồn quý vị mang tới và xây dựng <strong>Bản Thiết Kế Sống</strong> của ứng dụng từ chính mã đó: các màn hình, luồng nghiệp vụ, dữ liệu, vai trò và quy tắc. Mở dự án và nhấn <strong>Analyze my codebase</strong>. Xem <a href="/vi/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Hướng dẫn: Biến mã nguồn hiện có thành Bản Thiết Kế Sống</a> để xem chỉ dẫn chi tiết.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Tạo báo cáo Production Hardening</h2>

<p class="mt-4">Ứng dụng Lovable của quý vị hiện đã chạy trực tuyến trên Think4Ever, và quý vị có thể chỉnh sửa lẫn kiểm thử từ một cửa sổ duy nhất. Bước cuối cùng trước khi mời người dùng thật là kiểm tra xem mã nguồn đã sẵn sàng cho production hay chưa. Đó chính là mục đích của báo cáo Production Hardening.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Production Hardening làm gì</h3>

<p class="mt-4">Tính năng này rà soát mã nguồn của quý vị theo danh sách kiểm tra mức độ sẵn sàng cho production gồm chín trụ cột: Bảo mật; Cấu hình &amp; Môi trường; Độ tin cậy &amp; Xử lý lỗi; Dữ liệu &amp; Cơ sở dữ liệu; Khả năng quan sát; Hiệu năng &amp; Khả năng mở rộng; Xây dựng, Triển khai &amp; Vận hành; Kiểm thử &amp; Chất lượng; và Quyền riêng tư &amp; Tuân thủ. Tính năng hoạt động trên mã nguồn từ mọi nguồn: nền tảng vibe-coding như Lovable, agent lập trình hoặc đội ngũ truyền thống. Quý vị nhận lại ba kết quả:</p>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bắt đầu rà soát</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Trên màn hình khởi đầu của Think4Ever, chọn <strong>Production Hardening</strong>.</li>
<li>Nhập lại đúng mã nguồn quý vị đã chuyển vào trước đó: dán URL GitHub công khai (có thể chọn nhánh) hoặc tải lên tệp ZIP. Hãy dùng kho mã nguồn Lovable đã tạo ở Bước 1. Nếu kho đó là riêng tư, tải xuống dưới dạng ZIP từ GitHub (<strong>Code → Download ZIP</strong>) rồi tải tệp đó lên. Các kho riêng tư phải được nhập qua tệp ZIP.</li>
<li>Think4Ever nhận diện tech stack (ví dụ một ứng dụng React, kèm Supabase nếu thuộc Hướng B) rồi phân tích mã nguồn để lập bản đồ luồng nghiệp vụ, vai trò và quyền hạn cùng các đối tượng dữ liệu. Quá trình rà soát bắt đầu ngay khi bản đồ này hoàn tất.</li>
<li>Mỗi trụ cột có một agent rà soát thực hiện các mục kiểm tra của mình, và quý vị có thể theo dõi tiến độ theo từng trụ cột. Quý vị có thể đóng cửa sổ; quá trình rà soát vẫn tiếp tục chạy.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Những gì các agent rà soát xem xét</h3>

<p class="mt-4">Mỗi agent rà soát nhận được bản tóm tắt khái niệm, hồ sơ công nghệ, cây thư mục không gian làm việc và các tệp trọng yếu như danh sách thư viện phụ thuộc, Dockerfile, cấu hình CI, README và các điểm vào hệ thống. Agent có thể yêu cầu thêm tệp, tối đa ba vòng, mỗi vòng tám tệp. Giá trị trong tệp <code>.env</code> được rút gọn chỉ còn tên biến, các tệp trên 400 KB không bao giờ được đọc, và toàn bộ kho mã nguồn không bao giờ được gửi tới mô hình AI.</p>

<p class="mt-4">Quá trình rà soát chỉ thao tác trên bản sao mã nguồn trong không gian làm việc Think4Ever của quý vị. Hệ thống không bao giờ kết nối tới máy tính hay kho mã nguồn gốc của quý vị. Bản tóm tắt lượt chạy cùng mọi kết luận, bằng chứng và khuyến nghị đều được lưu cùng dự án của quý vị.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Khóa bí mật của quý vị luôn đứng ngoài quá trình rà soát.</strong> Các khóa quý vị nhập cho hàm máy chủ đi thẳng tới dự án Supabase và không được Think4Ever lưu trữ, đồng thời mọi giá trị trong tệp <code>.env</code> đều được rút gọn chỉ còn tên biến trước khi gửi bất kỳ dữ liệu nào tới mô hình.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Đọc báo cáo</h3>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Khắc phục các phát hiện</h3>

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

<p class="mt-4">Tùy chọn này sử dụng credit của nền tảng. Agent ghi trực tiếp vào các tệp trong không gian làm việc Think4Ever của quý vị và chạy các bài kiểm thử hoặc lint sẵn có của dự án ngay sau đó nếu có. Agent không tự mở pull request hay commit giúp quý vị; hãy commit và push từ cửa sổ Version Control (GitHub, GitLab hoặc Bitbucket). Sau đó nhấn <strong>Update the app</strong> (hoặc yêu cầu agent đưa thay đổi lên trực tuyến) để các bản sửa lỗi có hiệu lực tại địa chỉ đang chạy. Với ứng dụng Hướng B, mọi thay đổi cơ sở dữ liệu trong kế hoạch sẽ được áp dụng trong lúc cập nhật, và bất kỳ thao tác nào có khả năng xóa dữ liệu sẽ được hiển thị cho quý vị xem trước.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Tùy chọn 2: Agent lập trình của riêng quý vị (MCP)</h3>

<p class="mt-4">Sao chép yêu cầu sửa lỗi vào Claude Code, Cursor hoặc Codex. Yêu cầu này chứa các phát hiện, bằng chứng, khuyến nghị sửa lỗi và những lệnh gọi thinkMCP mà công cụ của quý vị có thể dùng để tải đầy đủ kết quả cùng quy tắc chấm điểm. Công cụ chỉnh sửa bản sao mã nguồn cục bộ trên gói đăng ký riêng của quý vị, nên không tiêu tốn credit Think4Ever.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Quan trọng:</strong> quy trình rà soát luôn kiểm toán bản sao mã nguồn nằm trong không gian làm việc Think4Ever của quý vị. Nếu quý vị sửa lỗi cục bộ, hãy nhập lại mã nguồn hoặc ghi lại qua files API trước khi chạy rà soát lại. Nếu không, lần chạy kế tiếp sẽ chấm điểm trên mã nguồn cũ.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Kiểm chứng và duy trì trạng thái đã tăng cường bảo mật</h3>

<p class="mt-4">Không có bước kiểm chứng tách rời: lần rà soát tiếp theo chính là bước kiểm chứng. Nhấn <strong>Run again</strong> sau mỗi vòng sửa lỗi và trước mọi đợt phát hành. Thao tác này giúp phát hiện sớm các lỗi hồi quy, chẳng hạn như khóa bí mật vô tình quay lại mã nguồn hoặc bước kiểm tra phân quyền bị xóa bỏ. Các lượt chạy trước vẫn nằm trong lịch sử rà soát để quý vị so sánh điểm số theo thời gian, và nút <strong>PDF</strong> xuất bất kỳ báo cáo nào để chia sẻ với đội ngũ hoặc khách hàng.</p>

<p class="mt-4">Production Hardening chỉ đọc mã nguồn chứ không biên dịch, chạy hay kiểm thử ứng dụng. Có hai hoạt động bổ trợ cho nó:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Agent kiểm thử (xem mục Kiểm thử ứng dụng) thao tác trực tiếp trên ứng dụng đang chạy sau khi các bản sửa lỗi được xuất bản.</li>
<li>Kiểm thử xâm nhập trước một đợt phát hành lớn, vì kiểm thử xâm nhập tấn công trực tiếp vào ứng dụng đang chạy — điều mà rà soát tĩnh không làm được.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Những điểm cần lưu ý ở từng hướng</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>Hướng</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Trọng tâm thường gặp của báo cáo</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Hướng A</strong>: không có cơ sở dữ liệu</td>
<td class="py-3 px-4 text-gray-800">Các mục kiểm tra cần cơ sở dữ liệu hoặc máy chủ, chẳng hạn Row Level Security, được đánh dấu Không áp dụng (Not applicable) và loại khỏi phép tính điểm. Báo cáo sẽ tập trung vào cấu hình, biên dịch và triển khai, hiệu năng và bảo mật phía giao diện frontend.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Hướng B</strong>: Supabase, hàm, AI</td>
<td class="py-3 px-4 text-gray-800">Toàn bộ danh sách kiểm tra đều có hiệu lực. Ứng dụng của quý vị giao tiếp với Supabase từ trình duyệt, nên các mục kiểm tra về cơ sở dữ liệu phơi bày phía client như Row Level Security đều được áp dụng. Hãy đọc các phát hiện ở trụ cột Bảo mật và Dữ liệu &amp; Cơ sở dữ liệu trước, đồng thời kiểm tra kỹ cách đăng nhập bảo vệ từng bảng và hàm máy chủ.</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Mẹo:</strong> sau khi sửa các phát hiện liên quan đến đăng nhập, hãy xác nhận quý vị cũng đã hoàn tất bước thủ công dưới mục <strong>Left for you to do</strong>: thiết lập hai địa chỉ trong phần <strong>Authentication → URL Configuration</strong> của Supabase. Trình rà soát chỉ đọc mã nguồn chứ không đọc cài đặt trên Supabase của quý vị.</p>
</blockquote>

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
<span>Ứng dụng của tôi thuộc hướng nào?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Quý vị không cần phải tự quyết định trước. Sau khi nhập mã, cửa sổ Publish App sẽ báo rõ những gì hệ thống phát hiện được. Nếu có nhắc đến Supabase hoặc liệt kê các hàm máy chủ, hãy đi theo Hướng B; nếu không, chọn Hướng A.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Dữ liệu trong ứng dụng Lovable của tôi có chuyển theo không?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Không. Các bảng, quy tắc và đăng nhập sẽ được tạo lại trong dự án Supabase của riêng quý vị, nhưng các dòng dữ liệu và tài khoản người dùng trong cơ sở dữ liệu Lovable vẫn nằm lại đó. Cơ sở dữ liệu mới bắt đầu ở trạng thái trống, và người dùng sẽ đăng ký lại trên ứng dụng đã chuyển.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Vì sao tôi lại cần khóa Anthropic?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Chỉ cần nếu các hàm trong ứng dụng của quý vị có sử dụng AI của Lovable. Dịch vụ AI đó chỉ trả lời bên trong Lovable. Khi dùng khóa Anthropic riêng của quý vị, những yêu cầu đó sẽ do Claude xử lý và hàm của quý vị không cần viết lại.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever có lưu các khóa của tôi không?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Không. Khóa quý vị nhập cho các hàm sẽ đi thẳng tới dự án Supabase của quý vị. Think4Ever không lưu giữ khóa đó.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hãy nói "update the live app".</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Đặt yêu cầu chỉnh sửa và yêu cầu xuất bản trong cùng một tin nhắn để agent thực hiện cả hai. Hãy xuất bản trước khi yêu cầu kiểm thử: agent kiểm thử luôn làm việc trên phiên bản ứng dụng đang chạy trực tuyến.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Tôi có thể nhập một kho mã nguồn riêng tư không?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Có. Hãy chọn <strong>Connect a repository</strong>, hoặc tải kho mã nguồn về dưới dạng tệp ZIP rồi chọn <strong>Upload a ZIP</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ứng dụng của tôi sẽ nhận được địa chỉ nào?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Một tên miền phụ tùy chọn tại thinkapp.ai có HTTPS, ví dụ <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>. Quý vị cũng có thể kết nối tên miền riêng trong mục <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever có liên kết với Lovable không?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Không. Chúng tôi viết hướng dẫn này nhằm giúp những người xây dựng sản phẩm trên Lovable chuyển ứng dụng của mình sang Think4Ever và tiếp tục phát triển tại đây.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Chi phí là bao nhiêu?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Không có phí nền tảng. Gói Think Free có giá $0, bao gồm 500 credit, một dự án và quý vị tự dùng khóa AI của riêng mình. Nếu chuyển nhiều hơn một ứng dụng, các gói credit Think New bắt đầu từ $25 cho 500 credit với số lượng dự án không giới hạn, và quý vị chỉ trả cho lượng mình sử dụng.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Tôi có thể tiếp tục xây dựng bằng Claude Code hoặc Cursor không?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Có. Hãy kết nối chúng với dự án của quý vị thông qua Think MCP Server. Các công cụ bên ngoài chạy trên gói đăng ký riêng của quý vị và không tiêu tốn credit Think4Ever.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Sẵn sàng chuyển ứng dụng của quý vị?</strong> Bắt đầu miễn phí tại <a href="/vi/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, chọn <strong>Analyze existing code</strong> và đưa dự án Lovable của quý vị sang.</p>
</section>
