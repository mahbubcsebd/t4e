---
title: 'Hướng dẫn: Chuyển ứng dụng Rocket.new sang Think4Ever'
seoTitle: 'Rocket.new đóng cửa: Cách chuyển ứng dụng sang Think4Ever'
date: '2026-12-03'
description: 'Rocket.new đóng cửa ngày 31/12/2026. Xuất mã nguồn Rocket.new, xuất bản trên Think4Ever với HTTPS, giữ nguyên dữ liệu Supabase rồi tiếp tục chỉnh sửa.'
author: 'Sunil'
category: 'Di chuyển hệ thống'
readTime: '10 phút đọc'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tổng quan</h2>

<p class="mt-4">Rocket.new sẽ đóng cửa vào ngày 31 tháng 12, 2026. Rocket đã yêu cầu người dùng tải mã nguồn và dữ liệu của họ về trước ngày đó và không còn bán gói mới (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>). Quý vị đừng trông chờ ứng dụng của mình vẫn hoạt động trên Rocket sau ngày 31 tháng 12. Nếu quý vị đã xây dựng ứng dụng trên Rocket, ứng dụng đó cần một ngôi nhà mới trước thời điểm ấy.</p>

<p class="mt-4">Think4Ever nhận mã nguồn quý vị đang có và đưa ứng dụng trở lại trực tuyến, thường chỉ trong một đến hai phút. Không có gì bị tạo lại từ đầu: <strong>quý vị chỉ cần mang mã nguồn tới, nhấn Publish, và ứng dụng chạy ngay tại địa chỉ mới có HTTPS</strong>. Nếu ứng dụng lưu dữ liệu trong Supabase, dữ liệu vẫn nằm nguyên trong dự án Supabase của riêng quý vị và tiếp tục vận hành với cùng dữ liệu đó.</p>

<p class="mt-4">Khi ứng dụng đã trực tuyến, quý vị tiếp tục phát triển bằng cách yêu cầu bằng ngôn ngữ tự nhiên. Agent lập trình chỉnh sửa mã nguồn và cập nhật ứng dụng trực tuyến, agent kiểm thử kiểm tra như một người dùng thực sự, và Think4Ever có thể biến mã nguồn của quý vị thành một <strong>Bản Thiết Kế Sống</strong>: bản đồ thể hiện mọi màn hình, luồng nghiệp vụ, quy tắc và đối tượng dữ liệu trong ứng dụng.</p>

<p class="mt-4">Hướng dẫn này trình bày ba lộ trình. Hãy chọn lộ trình phù hợp với ứng dụng của quý vị:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Lộ trình 1: Ứng dụng Rocket không có cơ sở dữ liệu.</strong> Một trang web, cửa hàng trực tuyến hoặc trang đích (landing page). Quý vị mang mã nguồn tới và nhấn Publish. Không có tài khoản nào cần kết nối và không có thông tin nào cần nhập.</li>
<li><strong>Lộ trình 2: Ứng dụng Rocket có dùng cơ sở dữ liệu Supabase.</strong> Quý vị mang mã nguồn tới, kết nối tài khoản Supabase chỉ bằng một cú nhấp chuột rồi nhấn Publish. Dữ liệu của quý vị không hề phải di chuyển.</li>
<li><strong>Lộ trình 3: Quý vị không có mã nguồn để mang sang, hoặc muốn làm lại từ đầu.</strong> Mô tả ứng dụng bằng ngôn ngữ tự nhiên của quý vị. Think4Ever sẽ thiết kế, xây dựng trên Next.js và Supabase rồi đưa lên trực tuyến.</li>
</ul>

<p class="mt-4">Cả ba lộ trình đều dẫn đến cùng một đích: một ứng dụng đang chạy trực tuyến mà quý vị có thể chỉnh sửa, kiểm thử, dừng và khởi chạy lại từ một cửa sổ duy nhất. Phần vận hành sau đó được trình bày một lần ngay bên dưới ba lộ trình.</p>

<p class="mt-4"><strong>Đừng đợi tới tuần cuối cùng.</strong> Hãy xuất mã nguồn khỏi Rocket ngay bây giờ, kể cả khi quý vị dự định chuyển đổi sau. Think4Ever không liên kết với Rocket; chúng tôi viết hướng dẫn này để giúp những người xây dựng trên Rocket duy trì hoạt động cho ứng dụng của mình.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trước khi bắt đầu: lấy mã nguồn ra khỏi Rocket</h2>

<p class="mt-4">Think4Ever nhập mã nguồn ứng dụng của quý vị dưới một trong hai dạng:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Tệp ZIP</strong> tải xuống từ dự án Rocket của quý vị.</li>
<li><strong>Kho mã nguồn GitHub</strong>, nếu quý vị đã bật đồng bộ GitHub trong Rocket. Kho công khai hoặc riêng tư đều được hỗ trợ.</li>
</ul>

<p class="mt-4">Hãy dùng một trong hai cách trước ngày 31 tháng 12. Nếu có thể, hãy ưu tiên đồng bộ GitHub: tệp ZIP từ Rocket đôi khi có thể thiếu một phần cấu hình cơ sở dữ liệu, và tệp quý vị tải lên bắt buộc phải là .zip. Nếu có thành phần bị thiếu, Think4Ever sẽ báo rõ phần nào thiếu và gợi ý cách xử lý khi có thể sửa được. Trên Rocket, tải mã nguồn và đồng bộ GitHub là các tính năng thuộc gói trả phí. Nếu quý vị dùng gói miễn phí của Rocket và không thể xuất mã, hãy đi theo <strong>Lộ trình 3</strong> và mô tả lại ứng dụng của quý vị.</p>

<p class="mt-4">Nếu ứng dụng của quý vị sử dụng Supabase, quý vị không cần xuất bất cứ thứ gì từ cơ sở dữ liệu. Cơ sở dữ liệu, người dùng và tệp tin đã nằm sẵn trong dự án Supabase của riêng quý vị, và ứng dụng sẽ kết nối lại tới đó từ Think4Ever.</p>

<p class="mt-4">Sau đó hãy đăng ký tài khoản Think4Ever tại <a href="/vi/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. Gói miễn phí, Think Free, không thu phí nền tảng và bao gồm 500 credit. Mỗi dự án bạn giữ dùng 90 tín dụng mỗi tháng. Think Free gồm một dự án miễn phí.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Lộ trình 1: Ứng dụng Rocket không có cơ sở dữ liệu</h2>

<p class="mt-4">Dành cho ứng dụng không lưu dữ liệu trên máy chủ: trang giới thiệu, cửa hàng trực tuyến hoặc landing page. Ví dụ này chuyển đổi trang web của một tiệm bánh ngọt. Từ lúc nhập mã đến khi lên sóng chỉ mất vài phút, và không cần kết nối tài khoản nào.</p>

<p class="mt-4"><strong>Những gì Think4Ever tự động xử lý:</strong> tự nhận diện bản xuất từ Rocket, gợi ý địa chỉ và kiểm tra địa chỉ còn trống, biên dịch ứng dụng, cấp địa chỉ HTTPS và đưa lên trực tuyến.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bước 1: Đưa mã nguồn vào</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Chọn Analyze existing code.</strong> Nhấn <strong>Create New Project</strong>. Trên màn hình đầu tiên, chọn <strong>Analyze existing code</strong>.</li>
<li><strong>Chọn nguồn lấy mã:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong>, hoặc <strong>Connect a repository</strong> đối với kho riêng tư.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="Chọn nguồn lấy mã nguồn" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Dán địa chỉ kho mã nguồn hoặc chọn tệp ZIP, rồi nhấn Import.</strong> Quá trình nhập chỉ mất vài giây.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="Nhập kho mã nguồn hoặc tệp ZIP" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bước 2: Xuất bản (Publish)</h3>

<p class="mt-4">Khi mã nguồn đã được nhập vào, cửa sổ <strong>Publish App</strong> sẽ tự động mở ra. Hệ thống đã nhận diện sẵn: một ứng dụng Next.js đến từ Rocket. Một tên gợi ý cho địa chỉ đã được điền sẵn; quý vị có thể đổi nếu muốn. Dòng ngay dưới ô nhập cho biết ngay địa chỉ đó còn trống hay không.</p>

<p class="mt-4"><strong>Other settings</strong> dùng cho khóa của các dịch vụ khác mà ứng dụng có thể sử dụng, ví dụ công cụ phân tích lưu lượng. Để trống nếu ứng dụng không dùng. Nhấn <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="Cửa sổ Publish App với tên gợi ý cho địa chỉ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Cửa sổ hiển thị từng bước thực hiện. Quá trình mất từ một đến hai phút. Quý vị có thể đóng cửa sổ; việc xuất bản vẫn tiếp tục chạy nền.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="Tiến trình xuất bản, từng bước một" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bước 3: Ứng dụng của quý vị đã trực tuyến</h3>

<p class="mt-4">Cửa sổ hiển thị địa chỉ ứng dụng. Nút <strong>Open</strong> mở ứng dụng, nút <strong>Copy</strong> sao chép địa chỉ.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="Ứng dụng đã trực tuyến" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="Trang tiệm bánh ngọt tại địa chỉ mới" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Trang tiệm bánh ngọt, được chuyển từ Rocket, tại địa chỉ mới của mình.</figcaption>
</figure>

<p class="mt-4">Ứng dụng của quý vị đã được chuyển xong. Để chỉnh sửa, kiểm thử hoặc dừng và khởi chạy lại, hãy chuyển tới mục <strong>Sau khi chuyển đổi</strong> bên dưới. Nếu về sau ứng dụng cần lưu dữ liệu, chẳng hạn thêm biểu mẫu liên hệ, hãy yêu cầu agent lập trình: agent sẽ đề xuất Supabase, và từ đó ứng dụng vận hành giống hệt Lộ trình 2.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Lộ trình 2: Ứng dụng Rocket có cơ sở dữ liệu Supabase</h2>

<p class="mt-4">Dành cho ứng dụng xây dựng bằng Rocket có lưu dữ liệu trong Supabase. Ứng dụng sẽ tiếp tục chạy với đúng dữ liệu cũ từ một địa chỉ mới. Ví dụ này chuyển đổi một ứng dụng quản lý công việc.</p>

<p class="mt-4"><strong>Dữ liệu của quý vị không hề phải di chuyển.</strong> Cơ sở dữ liệu, người dùng và tệp tin vẫn nằm trong dự án Supabase của riêng quý vị. Không có gì trong đó bị thay đổi bởi quá trình chuyển đổi.</p>

<p class="mt-4"><strong>Những gì Think4Ever tự động xử lý:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Tự động nhận diện bản xuất từ Rocket và các yêu cầu của ứng dụng.</li>
<li>Tự điền địa chỉ và khóa của dự án Supabase của quý vị. Không cần sao chép thủ công và không cần chạy bất kỳ câu lệnh SQL nào.</li>
<li>Giữ nguyên các bảng và dữ liệu đang có như hiện trạng.</li>
<li>Biên dịch ứng dụng, cấp cho ứng dụng một địa chỉ có HTTPS và đưa lên trực tuyến.</li>
<li>Về sau, khi có thay đổi cần thêm bảng hoặc cột mới, hệ thống tự bổ sung vào dự án Supabase của quý vị ngay trong quá trình cập nhật.</li>
</ul>

<p class="mt-4"><strong>Những gì quý vị cần:</strong> mã nguồn ứng dụng của quý vị (tệp ZIP từ Rocket hoặc kho GitHub của nó) và tài khoản Supabase mà ứng dụng hiện đang sử dụng. Quý vị chỉ cần đăng nhập Supabase một lần.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bước 1: Đưa mã nguồn vào</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Nhấn <strong>Create New Project</strong>. Trên màn hình đầu tiên, chọn <strong>Analyze existing code</strong>.</li>
<li>Chọn nguồn lấy mã: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong>, hoặc <strong>Connect a repository</strong> đối với kho riêng tư.</li>
<li>Chọn tệp và nhấn <strong>Import</strong>. Quá trình nhập chỉ mất vài giây.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="Nhập mã nguồn của ứng dụng" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bước 2: Kết nối Supabase và xuất bản</h3>

<p class="mt-4">Khi mã nguồn đã được nhập vào, cửa sổ <strong>Publish App</strong> sẽ tự động mở ra. Dòng đầu tiên cho biết hệ thống nhận diện được gì: một ứng dụng Next.js, từ Rocket, sử dụng Supabase.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Chọn địa chỉ.</strong> Một tên đã được điền sẵn; quý vị có thể đổi nếu muốn. Dòng ngay dưới ô nhập cho biết ngay địa chỉ đó còn trống hay không.</li>
<li><strong>Nhấn Connect Supabase.</strong> Một cửa sổ Supabase sẽ mở ra. Đăng nhập nếu được yêu cầu, chọn tổ chức (organization) của quý vị rồi nhấn <strong>Authorize</strong>. Cửa sổ sẽ tự động đóng lại.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Kết nối Supabase từ cửa sổ Publish App" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Hãy chọn đúng tổ chức đang chứa dự án của ứng dụng. Supabase chỉ cấp quyền truy cập cho một tổ chức tại một thời điểm. Nếu quý vị chọn tổ chức khác, cửa sổ sẽ thông báo và hiển thị nút <strong>Connect again</strong>.</p>

<p class="mt-4">Cửa sổ lúc này hiển thị dự án Supabase của quý vị. Địa chỉ và khóa đã được điền tự động, và các bảng dữ liệu của ứng dụng được tìm thấy ngay tại chỗ. Nếu tổ chức đó có nhiều dự án Supabase, hãy chọn đúng dự án mà ứng dụng này đang dùng.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Đã kết nối dự án Supabase, đã tìm thấy các bảng" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong> dùng cho khóa của các dịch vụ khác mà ứng dụng có thể sử dụng. Để trống nếu ứng dụng không dùng.</li>
<li><strong>Nhấn Publish.</strong> Cửa sổ hiển thị từng bước thực hiện. Quá trình mất từ một đến hai phút. Quý vị có thể đóng cửa sổ; việc xuất bản vẫn tiếp tục chạy nền.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Đang xuất bản ứng dụng với Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bước 3: Ứng dụng của quý vị đã trực tuyến</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="Ứng dụng quản lý công việc đã trực tuyến" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="Ứng dụng quản lý công việc tại địa chỉ mới" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Ứng dụng quản lý công việc tại địa chỉ mới, với đầy đủ dữ liệu vốn có trước đó.</figcaption>
</figure>

<p class="mt-4">Quý vị chỉ cần kết nối Supabase một lần. Ứng dụng tiếp theo quý vị mang sang sẽ chỉ hỏi sử dụng dự án Supabase nào.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Lộ trình 3: Bắt đầu mới từ bản mô tả</h2>

<p class="mt-4">Dành cho người dùng Rocket không có mã nguồn để xuất, hoặc muốn xây dựng lại ứng dụng thật gọn gàng từ đầu. Quý vị mô tả ứng dụng; Think4Ever sẽ thiết kế, viết mã trên Next.js và Supabase, thiết lập cơ sở dữ liệu rồi đưa lên trực tuyến. Ví dụ này là một trang đăng ký tham dự ngày hội thảo của công ty.</p>

<p class="mt-4"><strong>Những gì quý vị cần:</strong> một tài khoản Supabase đã có sẵn một dự án. Gói miễn phí là đủ. Quý vị chỉ cần đăng nhập một lần; không cần sao chép gì và không cần chạy bất kỳ câu lệnh SQL nào.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bước 1: Mô tả ứng dụng</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Nhấn <strong>Create New Project</strong>. Trên màn hình đầu tiên, chọn <strong>Design from intent</strong>.</li>
<li>Viết những gì ứng dụng cần làm bằng lời văn của chính quý vị. Nếu đang xây dựng lại ứng dụng Rocket cũ, hãy mô tả nó làm gì: các trang của nó, khách truy cập làm được gì và ứng dụng lưu giữ những dữ liệu nào.</li>
<li>Dưới mục <strong>Where the app will run</strong>, chọn <strong>Next.js + Supabase</strong> và nhấn <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="Mô tả ứng dụng và chọn nơi ứng dụng sẽ chạy" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Bản mô tả dùng trong ví dụ này:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Một ứng dụng đăng ký cho ngày hội thảo của công ty. Khách truy cập mở trang, xem thông tin sự kiện (tên, ngày và địa điểm) và đăng ký qua một biểu mẫu gồm: họ tên, email, phiên tham gia (buổi sáng, buổi chiều hoặc cả hai) và ghi chú ngắn. Bên dưới biểu mẫu, mọi người đều xem được danh sách đã đăng ký, xếp theo mới nhất trước. Một trang thứ hai, Summary, hiển thị số người tham gia mỗi phiên và tổng số lượt đăng ký. Không ai cần đăng nhập.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bước 2: Trả lời một vài câu hỏi</h3>

<p class="mt-4">Trợ lý AI đọc bản mô tả và hỏi thêm những điểm còn để ngỏ. Chọn câu trả lời, tự thêm ý của quý vị hoặc đánh dấu <strong>Let AI decide</strong>. Nhấn <strong>Submit Answers</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="Các câu hỏi từ trợ lý" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sau đó hệ thống hiển thị các yêu cầu sẽ dùng làm cơ sở xây dựng. Bỏ chọn những mục quý vị không muốn và nhấn <strong>Approve &amp; Build</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bước 3: Bản thiết kế và các thiết kế màn hình</h3>

<p class="mt-4">Think4Ever xây dựng bản thiết kế của ứng dụng: các màn hình, luồng nghiệp vụ, dữ liệu, vai trò và quy tắc. Quý vị có thể theo dõi trực tiếp quá trình tạo bản thiết kế; trong ví dụ này việc đó mất chưa tới ba phút. Mỗi màn hình là một thẻ gồm đầy đủ văn bản, trường nhập và nút bấm.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="Bản thiết kế của ứng dụng" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Mở thẻ <strong>UI Designs</strong> và nhấn <strong>Build UI screens</strong>.</li>
<li>Chọn một chủ đề giao diện và nhấn <strong>Create Design</strong>. Các màn hình xuất hiện trong thẻ ngay khi hoàn tất.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="Thiết kế màn hình trong thẻ UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong> mở toàn bộ chúng thành một ứng dụng liền mạch để quý vị bấm thử trên máy tính, máy tính bảng hoặc điện thoại.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bước 4: Xây dựng ứng dụng</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Nhấn nút <strong>Dev Mode</strong>.</li>
<li>Trong cửa sổ <strong>What's next?</strong>, nhấn <strong>Develop the app</strong> và chọn <strong>Think4Ever Agents</strong>. Quý vị cũng có thể giao bản thiết kế cho Claude Code, Cursor hoặc Codex thông qua Think MCP Server.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="Chọn cách thức xây dựng ứng dụng" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Nhấn <strong>Draft plan</strong>. Rà soát kế hoạch và nhấn <strong>Confirm and run</strong>.</li>
</ol>

<p class="mt-4">Các agent viết toàn bộ ứng dụng dựa trên bản thiết kế và các thiết kế màn hình, từng bước một. Trong ví dụ này, quá trình đó mất tám phút.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bước 5: Xuất bản (Publish)</h3>

<p class="mt-4">Khi ứng dụng được xây dựng xong, cửa sổ <strong>Publish App</strong> sẽ tự động mở ra. Cửa sổ cần hai thông tin từ quý vị: địa chỉ ứng dụng và dự án Supabase của quý vị. Nhấn <strong>Connect Supabase</strong>, đăng nhập, chọn tổ chức rồi nhấn <strong>Authorize</strong> giống như ở Lộ trình 2.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Cửa sổ Publish App với Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Nhấn <strong>Publish</strong>. Think4Ever tạo các bảng của ứng dụng trong dự án Supabase của quý vị, biên dịch ứng dụng và đưa lên trực tuyến. Quá trình mất một đến hai phút.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="Ứng dụng đăng ký hội thảo tại địa chỉ của mình" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Ứng dụng đăng ký hội thảo tại địa chỉ của mình. Dữ liệu khách truy cập gửi qua biểu mẫu được lưu trong dự án Supabase của quý vị.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Sau khi chuyển đổi: chỉnh sửa, kiểm thử và vận hành ứng dụng</h2>

<p class="mt-4">Từ đây trở đi, mọi ứng dụng đều vận hành theo cùng một cách, bất kể được chuyển vào theo lộ trình nào.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Chỉnh sửa ứng dụng</h3>

<p class="mt-4">Nhấn nút <strong>Dev Mode</strong>. Các tệp của ứng dụng nằm bên phải, khung trò chuyện với agent lập trình nằm bên trái, và phần đầu trang hiển thị địa chỉ ứng dụng đang chạy trực tuyến.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="Dev Mode với khung trò chuyện agent lập trình" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Yêu cầu thay đổi bằng ngôn ngữ tự nhiên của quý vị. Nêu rõ thay đổi cần thực hiện và yêu cầu đưa lên trực tuyến ngay trong cùng một tin nhắn:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Thêm hạn chót tùy chọn cho công việc: một trường ngày gắn nhãn "Due date" trong biểu mẫu tạo công việc mới, lưu kèm theo công việc và hiển thị bên cạnh công việc trong danh sách. Sau đó cập nhật ứng dụng trực tuyến.</p>
</blockquote>

<p class="mt-4">Trước tiên agent sẽ trình bày những gì nó dự định thực hiện. <strong>Không có gì thay đổi cho đến khi quý vị nhấn Confirm &amp; Apply.</strong> Sau đó agent sửa mã nguồn và cập nhật ứng dụng trực tuyến. Một thay đổi nhỏ thường xuất hiện trực tuyến sau khoảng hai phút.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="Agent lập trình hiển thị thay đổi trước khi áp dụng" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Khi một thay đổi cần thêm cột mới trong cơ sở dữ liệu, Think4Ever tự động bổ sung vào dự án Supabase của quý vị trong lúc cập nhật. Quý vị không cần chạy thủ công bất kỳ lệnh nào. Các bảng và dữ liệu sẵn có của ứng dụng không bao giờ bị ảnh hưởng bởi bản cập nhật, và mọi thay đổi có khả năng xóa dữ liệu luôn được hiển thị trước để quý vị xác nhận trước khi chạy.</p>

<p class="mt-4">Nếu quý vị yêu cầu chỉnh sửa mà chưa yêu cầu đưa lên trực tuyến, agent sẽ chỉ sửa mã nguồn. Quý vị có thể đưa lên trực tuyến sau bằng nút <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Kiểm thử ứng dụng</h3>

<p class="mt-4">Yêu cầu ngay trong cùng khung trò chuyện:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Kiểm thử ứng dụng trực tuyến: thêm một công việc có hạn chót, kiểm tra xem công việc có hiển thị trong danh sách kèm hạn chót không và kiểm tra trong cơ sở dữ liệu xem bản ghi đã được lưu chưa.</p>
</blockquote>

<p class="mt-4">Agent kiểm thử mở ứng dụng đã xuất bản trong trình duyệt riêng của mình, sử dụng như người dùng thật, kiểm tra vào cơ sở dữ liệu rồi báo cáo phần nào hoạt động và phần nào lỗi. Bất kỳ vấn đề nào phát hiện được đều được lưu thành một vấn đề (issue) để quý vị chuyển thẳng cho agent lập trình xử lý.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="Báo cáo từ agent kiểm thử" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Agent kiểm thử làm việc trên phiên bản ứng dụng đang trực tuyến, vì vậy hãy xuất bản thay đổi trước khi yêu cầu kiểm thử. Agent chỉ mở duy nhất ứng dụng của quý vị, và chỉ có quyền đọc chứ không thể sửa đổi cơ sở dữ liệu.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Khởi chạy, dừng và cập nhật</h3>

<p class="mt-4">Mọi thao tác nằm trong một cửa sổ duy nhất: <strong>Publish App</strong>. Trong Dev Mode, cửa sổ này nằm ở trình đơn <strong>Run</strong>; trong Design Mode, nằm trong mục <strong>MCP &amp; Tools</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Publish App trong trình đơn Run" class="w-full h-auto" />
</div>
</figure>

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
<td class="py-3 px-4 text-gray-800">Nhấn <strong>Publish</strong>. Địa chỉ giữ nguyên như cũ, và Supabase vẫn được kết nối; không cần nhập lại thông tin nào</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Dừng một lượt xuất bản đang chạy</td>
<td class="py-3 px-4 text-gray-800">Nhấn <strong>Stop</strong> trong khung hiển thị tiến trình</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Xem ứng dụng có đang trực tuyến hay không</td>
<td class="py-3 px-4 text-gray-800">Xem phần đầu màn hình Dev Mode, hoặc hỏi agent: "is my app online?"</td>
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
<td class="py-3 px-4 text-gray-800">Mở <strong>Settings</strong>, sau đó chọn <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> sẽ hỏi xác nhận trước. Địa chỉ sẽ ngừng phản hồi sau khoảng nửa phút. Dự án, mã nguồn và dữ liệu trong Supabase của quý vị hoàn toàn không bị đụng tới. Để khởi chạy lại ứng dụng, nhấn <strong>Publish</strong>; địa chỉ và dự án Supabase đều đã được ghi nhớ sẵn.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Xác nhận Take offline" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Thấu hiểu ứng dụng của quý vị</h3>

<p class="mt-4">Think4Ever có thể đọc mã nguồn quý vị mang tới và xây dựng <strong>Bản Thiết Kế Sống</strong> của ứng dụng từ chính mã đó: các màn hình, luồng nghiệp vụ, dữ liệu, vai trò và quy tắc. Mở dự án và nhấn <strong>Analyze my codebase</strong>. Từ bản thiết kế, quý vị cũng có thể nhận được thiết kế cho mọi màn hình: mở <strong>UI Designs</strong> và nhấn <strong>Build UI screens</strong>. Xem <a href="/vi/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Hướng dẫn: Biến mã nguồn hiện có thành Bản Thiết Kế Sống</a> để xem chỉ dẫn chi tiết.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Mẹo và câu hỏi thường gặp</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Xuất mã nguồn ngay bây giờ.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket đã yêu cầu người dùng tải mã nguồn và dữ liệu của họ về trước ngày 31 tháng 12. Hãy lấy mã nguồn của quý vị ra ngay bây giờ, kể cả khi quý vị chuyển đổi sau.</p>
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
<p>Đặt yêu cầu chỉnh sửa và yêu cầu xuất bản trong cùng một tin nhắn để agent thực hiện cả hai.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Xuất bản trước khi kiểm thử.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Agent kiểm thử luôn làm việc trên phiên bản ứng dụng đang chạy trực tuyến.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever có liên kết với Rocket không?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Không. Rocket đã thông báo sẽ đóng cửa vào ngày 31 tháng 12, 2026, và chúng tôi viết hướng dẫn này nhằm giúp những người xây dựng sản phẩm trên đó chuyển ứng dụng của mình sang nơi mới.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Dữ liệu của tôi có phải di chuyển không?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Không. Nếu ứng dụng của quý vị sử dụng Supabase, cơ sở dữ liệu, người dùng và tệp tin vẫn nằm nguyên trong dự án Supabase của riêng quý vị. Think4Ever kết nối ứng dụng tới đó và giữ nguyên các bảng lẫn dữ liệu hiện có.</p>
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
<p>Có. Hãy chọn <strong>Connect a repository</strong>, hoặc tải lên tệp ZIP quý vị đã tải về từ Rocket.</p>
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
<p>Một tên miền phụ tùy chọn tại thinkapp.ai có HTTPS, ví dụ <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>. Quý vị cũng có thể kết nối tên miền riêng trong mục <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Nếu ứng dụng Rocket của tôi chưa có cơ sở dữ liệu và sau này tôi muốn thêm thì sao?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hãy yêu cầu agent lập trình tính năng quý vị cần, ví dụ một biểu mẫu liên hệ có lưu lại tin nhắn. Agent sẽ đề xuất Supabase, và từ đó về sau ứng dụng vận hành giống như Lộ trình 2.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Tôi dùng gói miễn phí của Rocket nên không xuất được mã nguồn. Tôi vẫn có thể chuyển sang được chứ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Có. Hãy đi theo Lộ trình 3: mô tả những gì ứng dụng của quý vị làm, và Think4Ever sẽ thiết kế cũng như xây dựng lại ứng dụng trên Next.js và Supabase.</p>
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
<p>Không có phí nền tảng. Gói Think Free có giá $0, bao gồm 500 credit, một dự án và quý vị tự dùng khóa AI của riêng mình. Nếu chuyển nhiều hơn một ứng dụng, các gói credit Think New bắt đầu từ $25 cho 500 credit với tối đa 10 dự án, và quý vị chỉ trả cho lượng mình sử dụng. Mỗi dự án bạn giữ dùng 90 tín dụng mỗi tháng.</p>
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

<p class="mt-8 text-gray-600"><strong>Sẵn sàng chuyển ứng dụng của quý vị?</strong> Bắt đầu miễn phí tại <a href="/vi/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, chọn <strong>Analyze existing code</strong> và đưa ứng dụng Rocket của quý vị sang trước ngày 31 tháng 12.</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Câu hỏi thường gặp</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Khi nào Rocket.new đóng cửa, và tôi vẫn có thể làm gì?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.new đóng cửa vào ngày 31 tháng 12, 2026. Rocket đã yêu cầu người dùng tải mã nguồn và dữ liệu của họ về trước ngày đó và không còn bán gói mới. Cho đến hết ngày 31 tháng 12, quý vị vẫn có thể xuất mã nguồn của mình, nhưng đừng trông chờ ứng dụng vẫn hoạt động trên Rocket sau ngày đó.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Làm thế nào để lấy mã nguồn ra khỏi Rocket.new?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tải xuống tệp ZIP từ dự án Rocket của quý vị, hoặc dùng tính năng đồng bộ GitHub và nhập kho mã nguồn (công khai hay riêng tư đều được). Đồng bộ GitHub là lựa chọn an toàn hơn, vì tệp ZIP từ Rocket có thể thiếu một phần cấu hình cơ sở dữ liệu. Trên Rocket, tải mã nguồn và đồng bộ GitHub là tính năng trả phí; trên gói miễn phí, hãy mô tả ứng dụng để xây dựng lại (Lộ trình 3).</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Tôi có bị mất dữ liệu Supabase khi chuyển sang không?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Không. Cơ sở dữ liệu, người dùng và tệp tin đã nằm sẵn trong dự án Supabase của riêng quý vị. Ứng dụng kết nối lại tới đó từ Think4Ever, nên dữ liệu của quý vị không phải di chuyển và tiếp tục hoạt động bình thường.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Quá trình chuyển đổi mất bao lâu, và ứng dụng của tôi có bị viết lại không?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Thường mất từ một đến hai phút. Không có gì bị tạo lại từ đầu: quý vị mang mã nguồn tới, nhấn Publish, và ứng dụng chạy ngay tại địa chỉ mới có HTTPS.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">So sánh Think4Ever với các công cụ tạo ứng dụng AI khác</a></p>
</section>
