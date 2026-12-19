---
title: "Hướng dẫn: Biến mã nguồn hiện có thành Bản Thiết Kế Sống"
date: '2026-10-10'
description: "Tìm hiểu cách Think4Ever phân tích kho mã nguồn hiện có và tạo bộ tài liệu thiết kế hoàn chỉnh luôn cập nhật đồng bộ cùng mã nguồn."
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tổng quan</h2>
<p>Các lập trình viên đang viết mã nhanh hơn bao giờ hết cùng trợ lý AI, nhưng thường đánh đổi bằng việc mất dần ngữ cảnh kiến trúc và các quy tắc nghiệp vụ. Việc rà soát mã và kiểm thử thủ công phát hiện được một số lỗi, nhưng lại phụ thuộc vào những tài liệu thiết kế phải có người cập nhật bằng tay. Think4Ever phân tích kho mã nguồn hiện có của quý vị và tạo ra một <strong>Bản Thiết Kế Sống</strong>: bộ tài liệu thiết kế hoàn chỉnh luôn được cập nhật đồng bộ cùng mã nguồn.</p>

<p class="mt-4">Từ mã nguồn của quý vị, Think4Ever xây dựng nên:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Đặc tả yêu cầu</strong></li>
<li><strong>Kiến trúc chức năng:</strong> mọi màn hình và luồng xử lý, xuyên suốt từ đầu đến cuối</li>
<li><strong>Kiến trúc kỹ thuật ứng dụng:</strong> giao diện frontend, API backend và mô hình dữ liệu, từng khối được ánh xạ tới đúng tệp mã nguồn của nó</li>
<li><strong>Bản đồ khái niệm:</strong> bản đồ hệ thống của các màn hình và khối chức năng, kèm tóm tắt bằng ngôn ngữ tự nhiên</li>
<li><strong>Luồng nghiệp vụ</strong> và <strong>quy tắc nghiệp vụ</strong></li>
<li><strong>Thiết kế giao diện (UI designs)</strong> và <strong>đối tượng dữ liệu</strong></li>
<li><strong>Vai trò &amp; quyền hạn</strong>, cùng bản đồ tích hợp, điểm cuối API, sự kiện trạng thái và vòng đời, tác vụ nền, môi trường và cấu hình</li>
</ul>

<p class="mt-4">Hãy sử dụng bộ tài liệu này để hướng dẫn lập trình viên mới, rà soát hệ thống trước khi thay đổi, hoặc đưa một ứng dụng hiện có vào Think4Ever để mọi phát triển mới luôn bám sát thiết kế.</p>

<p class="mt-4">Hướng dẫn này sử dụng mẫu công khai <a href="https://github.com/OpenAPITools/openapi-petstore" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">OpenAPI Petstore</a>, một API Spring Boot quản lý thú cưng, đơn hàng và người dùng. Phân tích mã nguồn hiện có là một trong hai điểm khởi đầu. Điểm khởi đầu còn lại là thiết kế từ ý định nghiệp vụ, được trình bày trong <a href="/vi/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Hướng dẫn: Xây dựng ứng dụng từ ý định nghiệp vụ</a>. Cả hai đều dẫn tới cùng một Bản Thiết Kế Sống.</p>

<p class="mt-4"><strong>Xem trước quy trình:</strong> theo dõi toàn bộ luồng hoạt động trong <a href="https://www.youtube.com/watch?v=FY68DuwOf4Q" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">video Code &rarr; Design dài hai phút</a>, cũng có trên trang chủ <a href="/vi/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 1: Đưa mã nguồn của quý vị vào</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>Chọn Analyze existing code.</strong> Khi bắt đầu một dự án, Think4Ever hỏi <em>"What do you need to understand or change?"</em> Hãy chọn <strong>Analyze existing code &rarr; Analyze a project</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-1.jpg" alt="Quý vị cần tìm hiểu hoặc thay đổi điều gì?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="2">
<li><strong>Trỏ Think4Ever tới kho mã nguồn.</strong> Hướng dẫn này nhập từ một URL GitHub công khai. Nhập <strong>Repository URL</strong>, ví dụ <code>https://github.com/OpenAPITools/openapi-petstore.git</code>, và <strong>Branch</strong>, ví dụ <code>main</code>.</li>
<li><strong>Nhấp Import.</strong> Think4Ever tải bản chụp nhanh của kho mã nguồn vào thư mục dự án và bắt đầu lập bản đồ hệ thống.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-2.jpg" alt="Nhập từ một URL GitHub công khai" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 2: Để Think4Ever phân tích mã nguồn</h2>
<p>Think4Ever đọc codebase từng tệp một và vừa đọc vừa xây dựng mô hình khái niệm, luồng nghiệp vụ, đối tượng dữ liệu và quyền hạn. Một thanh tiến độ ở phía trên hiển thị mức hoàn thành, ví dụ <strong>0/26 files</strong>. Hãy giữ nguyên trang này mở: mô hình khái niệm sẽ tự động đồng bộ khi quá trình phân tích hoàn tất.</p>

<p class="mt-4">Trong lúc xử lý, <strong>Project Structure Map (Bản đồ cấu trúc dự án)</strong> sẽ được điền dần. Mã nguồn liên quan được nhóm thành các miền nghiệp vụ, chẳng hạn Pet Inventory Management, Order Management và User Account Management. Mỗi phát hiện được viết bằng ngôn ngữ tự nhiên, gắn thẻ theo miền nghiệp vụ, vai trò và công nghệ, đồng thời liên kết tới các tệp mã nguồn gốc.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-3.jpg" alt="Bản đồ cấu trúc dự án" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Khi quá trình phân tích hoàn tất, quý vị có trong tay một Bản Thiết Kế Ứng Dụng hoàn chỉnh cho codebase. Bước tiếp theo trình bày cách khám phá bản thiết kế đó.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 3: Khám phá bản thiết kế</h2>
<p>Bản thiết kế được tổ chức thành các thẻ ở đầu dự án: <strong>Requirements</strong>, <strong>Functional Architecture</strong>, <strong>Concept</strong>, <strong>Business Flows</strong>, <strong>Roles &amp; Permissions</strong>, <strong>Business Rules</strong>, <strong>UI Designs</strong> và nhiều mục khác. Đối với Petstore, Think4Ever phát hiện ra 10 màn hình, 10 luồng nghiệp vụ, 11 quy tắc nghiệp vụ, 6 đối tượng dữ liệu và 4 vai trò.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Các màn hình và khối chức năng</h3>
<p>Thẻ <strong>Concept</strong> là bản đồ hệ thống thể hiện mọi mô-đun mã nguồn và mối liên kết giữa các khối. Hãy bắt đầu với chế độ xem toàn cảnh để nắm tổng thể nhanh, rồi phóng to vào bất kỳ nút nào để đi sâu chi tiết. Dùng bản đồ này để hiểu tổng thể thiết kế, kiểm tra tính đầy đủ về mặt chức năng và xác định các mối phụ thuộc.</p>

<p class="mt-4">Mỗi màn hình và khối đều hiển thị các trường, nút bấm và liên kết bên trong nó. Petstore được chia thành bốn mô-đun: API Portal &amp; Auth, Pet Management, Store &amp; Orders, và User Management. Hành trình khách hàng cũng được thể hiện rõ ràng: xác thực, duyệt xem, xem một thú cưng, đặt đơn hàng và quản lý đơn hàng.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-4.jpg" alt="Bản đồ hệ thống trong thẻ Concept" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Mở bất kỳ khối nào để đọc phần <strong>Summary (Tóm tắt)</strong>: quý vị có thể làm gì trên màn hình đó, nó nằm ở đâu trong ứng dụng, ai sử dụng nó và những điều cần lưu ý. Quý vị có thể sao chép hoặc tạo lại bản tóm tắt này.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-5.jpg" alt="Hộp thoại Summary" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Kiến trúc chức năng và kỹ thuật</h3>
<p>Thẻ <strong>Functional Architecture</strong> lập bản đồ khái niệm ứng dụng hoàn chỉnh: toàn bộ màn hình và luồng xử lý từ đầu đến cuối. Quý vị không còn cần đọc mã nguồn chỉ để hiểu ứng dụng đang làm gì.</p>

<p class="mt-4"><strong>Kiến trúc kỹ thuật ứng dụng</strong> bao phủ toàn bộ ngăn xếp công nghệ: giao diện frontend, API backend và mô hình dữ liệu. Các thành phần được nhóm theo từng tầng, ví dụ client, máy chủ web/API, dịch vụ ứng dụng, kho dữ liệu, bảo mật &amp; phân quyền, và CI/CD &amp; triển khai. Mỗi khối liệt kê các công nghệ của mình và liên kết tới chính xác tệp mã nguồn, tập lệnh và mô-đun cấu hình đằng sau nó. Nhấp vào một nhóm để xem runtime, thành phần, tệp mã nguồn và các mối quan hệ.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-6.jpg" alt="Kiến trúc kỹ thuật" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Luồng nghiệp vụ</h3>
<p>Thẻ <strong>Business Flows</strong> lập bản đồ từng quy trình từ tác nhân kích hoạt đến kết quả, bao gồm nhánh thành công, nhánh thất bại và dữ liệu mà từng bước tác động. Nhấp vào một luồng để xem mô tả, tác nhân kích hoạt, chủ thể tham gia và các bước đánh số. Ví dụ, Pet Search &amp; Discovery: kiểm tra hợp lệ giá trị trạng thái, truy vấn kho dữ liệu, rồi trả về danh sách thú cưng hoặc lỗi 400.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-7.jpg" alt="Business Flows" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sử dụng các luồng này để kiểm tra và bổ sung các tương tác UX, thay đổi trạng thái và logic nghiệp vụ sao cho bản thiết kế hoàn chỉnh.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Quy tắc nghiệp vụ</h3>
<p>Thẻ <strong>Business Rules</strong> liệt kê các quy tắc ẩn sâu trong mã nguồn, trình bày bằng ngôn ngữ tự nhiên kèm biểu thức ngắn. Mỗi quy tắc hiển thị loại quy tắc (ràng buộc, kiểm tra hợp lệ hoặc tự động hóa), mức độ nghiêm trọng, giai đoạn lộ trình mà nó thuộc về, các đối tượng và luồng nó chạm tới, cùng hành vi xảy ra <strong>khi vi phạm (on violation)</strong>. Ví dụ: "Username is the unique business key", sẽ bị từ chối với lỗi 400 nếu tên đăng nhập đã tồn tại.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-8.jpg" alt="Business Rules" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Khi ứng dụng, nghiệp vụ hoặc yêu cầu tuân thủ thay đổi, hãy thêm quy tắc mới tại đây để bản thiết kế tiếp tục lưu giữ lý do vì sao mã nguồn vận hành như hiện tại.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Đối tượng dữ liệu</h3>
<p>Góc nhìn <strong>Data Objects</strong> hiển thị các trường, kiểu dữ liệu và khóa của từng thực thể, cùng mối quan hệ giữa các thực thể đó — chẳng hạn một thú cưng thuộc về một danh mục, hoặc mỗi thú cưng có nhiều đơn hàng.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-9.jpg" alt="Data Objects" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 4: Thay đổi hệ thống một cách tự tin</h2>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Tinh chỉnh thiết kế</h3>
<p>Bản thiết kế có thể chỉnh sửa trực tiếp. Trong thẻ <strong>Concept</strong>, mở một khối và nhấp chỉnh sửa để thay đổi:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>tên và mô tả của khối</li>
<li><strong>giai đoạn lộ trình (roadmap phase)</strong> mà khối thuộc về, ví dụ Phase 2: Security &amp; Authorization</li>
<li>các <strong>mục (items)</strong>: các trường nhập, nút bấm và hộp chọn trên màn hình. Dùng <strong>Add New Item</strong> hoặc <strong>Remove</strong>.</li>
<li>các <strong>kết nối (connections)</strong> tới màn hình khác, kèm thao tác liên kết giữa chúng. Dùng <strong>Add New Connection</strong> hoặc <strong>Remove</strong>.</li>
</ul>

<p class="mt-4">Sau đó nhấp <strong>Save</strong>. Quý vị cũng có thể yêu cầu ThinkBrain trong khung trò chuyện thực hiện thay đổi giúp mình.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-10.jpg" alt="Hộp thoại Edit Block" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Giữ mọi thay đổi trung thành với ý định ban đầu</h3>
<p>Hãy hoạch định các thay đổi trên bản thiết kế trước khi đụng vào mã nguồn. So sánh phương án triển khai dự kiến với các quy tắc nghiệp vụ đã phê duyệt, đồng thời dùng luồng xử lý, đối tượng dữ liệu và kiến trúc để nhìn rõ thay đổi đó còn ảnh hưởng tới phần nào khác.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Xây dựng bằng những công cụ quý vị đang quen dùng</h3>
<p><strong>Think MCP Server</strong> cung cấp bản thiết kế đã rà soát cho các công cụ lập trình của quý vị thông qua giao thức Model Context Protocol, bao gồm Claude Code, Codex, Cursor, VS Code, Gemini CLI, Devin và Windsurf. Dù công cụ hay mô hình nào viết mã, nó đều làm việc dựa trên cùng một bản thiết kế. Để xem hướng dẫn thiết lập đầy đủ với Claude Code, xem <a href="/vi/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Hướng dẫn: Thiết kế trong Think, lập trình trong Claude</a>. Nếu muốn các agent của Think4Ever xây dựng hoặc mở rộng ứng dụng, hãy làm theo Bước 4 của <a href="/vi/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Hướng dẫn: Xây dựng ứng dụng từ ý định nghiệp vụ</a>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-11.jpg" alt="Think MCP Server" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Rõ ràng, nhất quán và kiểm soát</h3>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Rõ ràng</strong> về cách toàn bộ hệ thống vận hành, dành cho mọi vai trò</li>
<li><strong>Nhất quán</strong> về tác động của từng thay đổi, được kiểm tra đối chiếu với các quy tắc nghiệp vụ đã duyệt</li>
<li><strong>Kiểm soát</strong> công việc xuyên suốt mọi công cụ lập trình, mô hình và môi trường của quý vị</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Mẹo hay và câu hỏi thường gặp</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Giữ trang mở trong lúc phân tích.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Mô hình khái niệm sẽ tự động đồng bộ khi quá trình phân tích hoàn tất.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bắt đầu từ các bản tóm tắt.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Để giúp thành viên mới làm quen dự án, hãy cho họ đọc các bản tóm tắt màn hình và luồng nghiệp vụ trước, rồi mới xem kiến trúc. Cách này nhanh hơn rất nhiều so với việc đọc trực tiếp mã nguồn.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kiểm tra kỹ các quy tắc nghiệp vụ.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Những quy tắc mà Think4Ever tìm ra thường là phần logic mà chưa từng có ai ghi chép lại. Hãy rà soát chúng cùng chủ sở hữu nghiệp vụ và chỉnh sửa bất kỳ điểm nào chưa đúng với ý định ban đầu.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever có sửa đổi kho mã nguồn của tôi không?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Quá trình nhập chỉ lấy một bản chụp nhanh của kho mã nguồn vào thư mục dự án Think4Ever của quý vị. Kho mã nguồn gốc hoàn toàn không bị thay đổi.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Nếu sau này mã nguồn thay đổi thì sao?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hãy yêu cầu Think4Ever quét lại mã nguồn. Hệ thống sẽ cập nhật cấu trúc và các khái niệm để bản thiết kế khớp trở lại với mã nguồn.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Tôi có thể bắt đầu từ ý tưởng thay vì mã nguồn không?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Có. Hãy chọn <strong>Design from intent</strong>. Xem <a href="/vi/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Hướng dẫn: Xây dựng ứng dụng từ ý định nghiệp vụ</a>.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600">Sẵn sàng trải nghiệm? Tạo Bản Thiết Kế Sống đầu tiên miễn phí tại <a href="/vi/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline font-medium">think4ever.com</a> và chọn <strong>Analyze existing code</strong>.</p>
</section>
