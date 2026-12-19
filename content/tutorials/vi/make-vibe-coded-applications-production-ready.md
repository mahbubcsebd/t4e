---
title: 'Hướng dẫn: Đưa ứng dụng vibe-code lên chuẩn sẵn sàng cho production'
date: '2026-10-15'
seoTitle: "Cách đưa ứng dụng vibe-code lên production (Danh sách)"
description: 'Kiểm định ứng dụng do AI tạo về bảo mật, cấu hình, độ tin cậy, dữ liệu và triển khai, đồng thời khắc phục mọi lỗ hổng trước khi ra mắt.'
category: 'Phát triển'
readTime: '6 phút đọc'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<p class="mb-6"><a href="#step-by-step" class="text-blue-600 hover:underline font-medium">Đã biết lý do? Chuyển thẳng tới hướng dẫn từng bước &rarr;</a></p>

<h2 class="text-2xl font-bold text-gray-900 mb-4">Vì sao ứng dụng vibe-code chưa sẵn sàng cho doanh nghiệp</h2>

<p>Các công cụ tạo ứng dụng AI như Lovable và Emergent có thể biến một ý tưởng thành ứng dụng chạy được chỉ trong vài giờ. Tốc độ đó có được nhờ chỉ xây dựng <strong>luồng lý tưởng (happy path)</strong>: kịch bản mà mọi người dùng đều thao tác đúng, mọi dịch vụ đều phản hồi và lưu lượng truy cập ở mức thấp. Ứng dụng doanh nghiệp phải chịu được việc sử dụng sai cách, sự cố từ dịch vụ phụ thuộc và các đợt tăng đột biến lưu lượng, đồng thời phải dễ bảo trì cho các kỹ sư tiếp quản về sau.</p>

<p class="mt-4">Để nhanh chóng có bản demo hoạt động, các ứng dụng vibe-code thường đi đường tắt bằng những cách không phù hợp với hệ thống doanh nghiệp:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Giao diện frontend gọi thẳng tới cơ sở dữ liệu.</strong> Trình duyệt đọc và ghi dữ liệu trực tiếp, chỉ được bảo vệ bởi các quy tắc cấp hàng của cơ sở dữ liệu. Không có tầng máy chủ để thực thi logic nghiệp vụ, kiểm tra quyền hạn hoặc xác thực dữ liệu đầu vào.</li>
<li><strong>Niềm tin đặt ở trình duyệt.</strong> Danh tính, vai trò hoặc giá cả do phía client cung cấp, nên người dùng có thể tự sửa đổi chúng.</li>
<li><strong>Bí mật và cấu hình bị gán cứng (hardcode).</strong> Khóa API nằm lộ trong mã nguồn, và cấu hình không được tách riêng theo từng môi trường.</li>
<li><strong>Lỗi không được xử lý.</strong> Không có cơ chế thử lại, phương án dự phòng hay thông báo lỗi thân thiện, còn dấu vết ngăn xếp (stack trace) thì bị rò rỉ ra cho người dùng.</li>
<li><strong>Không ai quan sát được hệ thống đang chạy thế nào.</strong> Không có nhật ký có cấu trúc, theo dõi lỗi hay chỉ số đo lường.</li>
<li><strong>Được xây cho một người dùng.</strong> Trạng thái lưu trong bộ nhớ sẽ hỏng khi ứng dụng chạy trên nhiều máy chủ, và danh sách dữ liệu không được phân trang.</li>
<li><strong>Không có lộ trình lên production.</strong> Không có migration cơ sở dữ liệu được quản lý phiên bản, pipeline CI, sao lưu, kiểm thử hay tài liệu vận hành (runbook).</li>
</ul>

<p class="mt-4">Các công cụ quét trước khi phát hành tích hợp sẵn của trình tạo ứng dụng có hữu ích, nhưng chúng chỉ kiểm tra cài đặt bảo mật của riêng nền tảng đó. Chúng không bao phủ các yêu cầu rộng hơn của doanh nghiệp: cấu hình, độ tin cậy, dữ liệu, khả năng quan sát, hiệu năng, triển khai, kiểm thử và quyền riêng tư.</p>

<p class="mt-4"><strong>Think4Ever Production Hardening</strong> lấp đầy khoảng trống đó. Tính năng này kiểm toán bất kỳ codebase nào, dù từ Lovable, Emergent, một agent lập trình hay một đội ngũ truyền thống, dựa trên danh sách kiểm tra mức độ sẵn sàng cho production. Quý vị nhận được điểm số, bằng chứng trích dẫn cho từng phát hiện và các bản sửa lỗi chỉ thay đổi mã sau khi quý vị phê duyệt.</p>

<p class="mt-4">Đọc thêm: <a href="/vi/blog/from-prototype-to-production-think4ever-hardening/" class="text-blue-600 hover:underline">Từ bản mẫu thử đến production</a> và <a href="/docs/production_hardening/" class="text-blue-600 hover:underline">tài liệu Production Hardening</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Production Hardening kiểm tra những gì</h2>

<p>Quá trình rà soát bao phủ chín trụ cột. Mỗi trụ cột có agent rà soát riêng và một bộ tiêu chí kiểm tra cụ thể.</p>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Trụ cột</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Số mục kiểm tra</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Lỗ hổng điển hình trong ứng dụng vibe-code</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Bảo mật (Security)</td>
<td class="p-3 border border-gray-200">11</td>
<td class="p-3 border border-gray-200">Bảo mật cấp hàng quá lỏng lẻo, thiếu phân quyền phía máy chủ, phiên đăng nhập yếu, lộ khóa bí mật, không có giới hạn tần suất (rate limiting) hay header bảo mật</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Dữ liệu &amp; Cơ sở dữ liệu</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Không có migration quản lý phiên bản, kết nối không giới hạn, thiếu ràng buộc và chỉ mục, không có sao lưu</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Khả năng quan sát (Observability)</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Không có nhật ký có cấu trúc, ID tương quan, theo dõi lỗi hoặc chỉ số đo lường</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Độ tin cậy &amp; Xử lý lỗi</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Ngoại lệ chưa được bắt, rò rỉ stack trace, không có phương án dự phòng khi dịch vụ phụ thuộc gặp sự cố</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Hiệu năng &amp; Khả năng mở rộng</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Trạng thái trong bộ nhớ hỏng khi chạy nhiều thực thể, danh sách không phân trang, truy vấn N+1, xử lý nặng ngay trong luồng request</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Xây dựng, Triển khai &amp; Vận hành</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Không khóa phiên bản runtime, không có pipeline CI, container chạy bằng quyền root kèm bí mật đóng gói sẵn, không có runbook</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Cấu hình &amp; Môi trường</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Tham số gán cứng, biến môi trường chưa kiểm tra hợp lệ, trôi lệch cấu hình</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Kiểm thử &amp; Chất lượng</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Độ phủ kiểm thử tự động rất thấp hoặc không có</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Quyền riêng tư &amp; Tuân thủ</td>
<td class="p-3 border border-gray-200">2</td>
<td class="p-3 border border-gray-200">Dữ liệu cá nhân chưa được tối thiểu hóa hoặc mã hóa, không có quy trình xóa dữ liệu, thiếu nhật ký kiểm toán cho thao tác nhạy cảm</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Mỗi trụ cột đều có danh sách kiểm tra riêng gồm mã ID, yêu cầu của mục kiểm tra và mức độ nghiêm trọng mặc định. Trụ cột Bảo mật có số lượng mục kiểm tra lớn nhất:</p>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-1.jpg" alt="Danh sách kiểm tra trụ cột Bảo mật (SEC-01 đến SEC-11)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Danh sách kiểm tra của cả chín trụ cột nằm ở thẻ <strong>Full checklist</strong>.</p>

<p class="mt-4">Mỗi mục kiểm tra nhận một trong bốn kết quả, kèm giải thích lý do cùng tên tệp và khoảng dòng làm căn cứ:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Passed (Đạt):</strong> đáp ứng đầy đủ tiêu chí kiểm tra.</li>
<li><strong>Warning (Cảnh báo):</strong> thiếu hụt một phần, đi kèm mức độ nghiêm trọng.</li>
<li><strong>Failed (Không đạt):</strong> thiếu hụt rõ ràng, đi kèm mức độ nghiêm trọng.</li>
<li><strong>Not applicable (Không áp dụng):</strong> tiêu chí không áp dụng cho ngăn xếp công nghệ của quý vị, ví dụ kiểm tra bảo mật cấp hàng khi không có cơ sở dữ liệu phơi bày trực tiếp cho phía client.</li>
</ul>

<p class="mt-6"><strong>Điểm sẵn sàng cho production (Production Readiness Score)</strong> là tỷ lệ các mục kiểm tra áp dụng đạt chuẩn, trong đó các cảnh báo tính nửa điểm, xếp hạng từ A đến E:</p>

<div class="my-6 p-4 bg-gray-50 rounded-xl border border-gray-200 font-mono text-sm text-gray-800 overflow-x-auto whitespace-pre-wrap">
\text{score} = 100 \times \frac{\text{passed} + 0.5 \times
\text{warnings}}{\text{passed} + \text{warnings} + \text{failed}}
</div>

<p class="mt-4">Mức độ nghiêm trọng không làm thay đổi điểm số. Nó xác định thứ tự ưu tiên cần sửa.</p>

<figure class="my-8 max-w-md mx-auto">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-2.jpg" alt="Thang xếp hạng mức độ sẵn sàng cho production (A đến E)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-6"><strong>Ví dụ từ blog:</strong> một ứng dụng nhắn tin React xây dựng bằng Lovable, <strong>Natter</strong> (86 tệp), được rà soát trong chưa đầy sáu phút và đạt <strong>57 điểm, hạng D</strong>. Phát hiện khẩn cấp nhất là danh tính người dùng hoàn toàn do trình duyệt gửi lên, nên bất kỳ người dùng nào cũng có thể mạo danh người khác. Vì ứng dụng không có cơ sở dữ liệu, một công cụ quét chỉ tập trung vào bảo mật cấp hàng sẽ không phát hiện ra lỗi nào.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-3.jpg" alt="Đánh giá Production Hardening của Natter" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8" id="step-by-step"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-6">Hướng dẫn từng bước</h2>

<h3 class="text-xl font-bold text-gray-900 mb-4">Bước 1: Khởi tạo dự án tăng cường bảo mật</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Trên màn hình khởi đầu của Think4Ever (<em>"What do you need to understand or change?"</em>), chọn <strong>Production hardening &rarr; Harden a project</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-4.jpg" alt="Chọn Production hardening trên màn hình khởi đầu" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>
<strong>Đưa codebase vào bằng một trong ba cách:</strong>
<ul class="list-disc pl-5 space-y-2 mt-2">
<li><strong>Upload a ZIP (Tải lên tệp ZIP):</strong> dùng dự án cục bộ mà không cần kết nối tài khoản quản lý mã nguồn</li>
<li><strong>Public GitHub URL (URL GitHub công khai):</strong> dán liên kết kho mã nguồn công khai và chọn nhánh</li>
<li><strong>Connect a repository (Kết nối kho mã nguồn):</strong> cấp quyền cho kho GitHub, GitLab, Bitbucket, Git hoặc SVN bằng thông tin xác thực</li>
</ul>
<p class="mt-2">Đối với ứng dụng Lovable hoặc Emergent, hãy kết nối kho GitHub mà ứng dụng đồng bộ tới, hoặc xuất mã nguồn dưới dạng tệp ZIP.</p>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-5.jpg" alt="Đưa codebase vào để tăng cường bảo mật" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Bước 2: Để Think4Ever lập bản đồ hệ thống</h3>

<p>Think4Ever nhận diện tech stack và xây dựng mô hình khái niệm của dự án: luồng nghiệp vụ (kèm vai trò, màn hình và dữ liệu cho từng bước), vai trò và quyền hạn, cùng các đối tượng dữ liệu. Các mục kiểm tra được chấm điểm đối chiếu với bản đồ này, nên quá trình rà soát hiểu được ứng dụng được thiết kế để làm gì chứ không chỉ nhìn bề mặt mã nguồn. Quá trình rà soát sẽ đợi cho đến khi bản đồ hoàn tất.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-6.jpg" alt="Xây dựng mô hình khái niệm từ codebase của quý vị" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Bước 3: Chạy quy trình rà soát</h3>

<p>Mỗi trụ cột có một agent rà soát thực hiện lần lượt các mục kiểm tra của mình. Từng agent đọc tóm tắt khái niệm, cây thư mục tệp và các tệp trọng yếu như danh sách thư viện phụ thuộc, Dockerfile, cấu hình CI, README và các điểm vào hệ thống, đồng thời có thể yêu cầu đọc thêm tệp mã nguồn. Tiến độ được cập nhật trực tiếp và quý vị có thể đóng cửa sổ trong lúc hệ thống chạy.</p>

<p class="mt-4">Quá trình rà soát là hoạt động <strong>đọc tĩnh mã nguồn</strong>. Hệ thống không biên dịch, không chạy thử và không thực thi kiểm thử ứng dụng của quý vị. Các giá trị trong tệp <code>.env</code> được ẩn khỏi các agent rà soát, chúng chỉ nhìn thấy tên biến.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-7.jpg" alt="Rà soát codebase cho môi trường production" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Bước 4: Đọc báo cáo</h3>

<p>Phần đầu báo cáo hiển thị điểm số và xếp hạng, số lượng mục kiểm tra theo từng trạng thái, tóm tắt bằng ngôn ngữ tự nhiên về các vấn đề cấp bách nhất, ngăn xếp công nghệ phát hiện được, số tệp đã quét và mô hình đã dùng. Sử dụng <strong>Report Filters</strong> để lọc các mục không đạt, cảnh báo, đạt hoặc không áp dụng. Mọi kết quả đều trích dẫn chính xác tệp và số dòng làm căn cứ.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-8.jpg" alt="Điểm sẵn sàng cho production và tóm tắt các phát hiện" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Dùng nút <strong>PDF</strong> để xuất báo cáo cho đội ngũ hoặc kiểm toán viên. Các lần chạy trước vẫn được lưu lại trong lịch sử rà soát.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-9.jpg" alt="Báo cáo rà soát đầy đủ và nút Run again" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Bước 5: Khắc phục các phát hiện</h3>

<p>Nhấp <strong>Fix findings</strong> để sửa mọi mục không đạt cùng các cảnh báo mức nghiêm trọng và cao, tối đa 12 mục mỗi lần, hoặc nhấp <strong>Fix this check</strong> cho từng phát hiện riêng lẻ. Sau đó chọn bên thực hiện việc sửa lỗi:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-10.jpg" alt="Nhấp Fix findings" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-11.jpg" alt="Chọn cách thức khắc phục các phát hiện" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200"></th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Agent lập trình Think4Ever</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Agent lập trình của riêng quý vị</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Cách thức</td>
<td class="p-3 border border-gray-200">Chạy ở chế độ DEV bên trong Think4Ever</td>
<td class="p-3 border border-gray-200">Sao chép yêu cầu sửa lỗi vào Claude Code, Cursor hoặc Codex</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Kiểm soát</td>
<td class="p-3 border border-gray-200">Hiển thị kế hoạch liệt kê từng tệp sẽ tạo, sửa hoặc xóa và mỗi thay đổi khắc phục mục kiểm tra nào. Không có gì thay đổi cho đến khi quý vị nhấp <strong>Confirm &amp; Apply</strong></td>
<td class="p-3 border border-gray-200">Công cụ của quý vị chỉnh sửa bản sao cục bộ theo đúng quy tắc phê duyệt riêng của nó</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Chi phí</td>
<td class="p-3 border border-gray-200">Sử dụng credit Think4Ever</td>
<td class="p-3 border border-gray-200">Sử dụng gói đăng ký riêng của quý vị, không tốn credit Think4Ever</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Lưu kết quả</td>
<td class="p-3 border border-gray-200">Ghi vào các tệp trong không gian làm việc. Commit và push từ mục <strong>Version Control</strong></td>
<td class="p-3 border border-gray-200">Nhập lại mã nguồn đã sửa vào Think4Ever trước khi chạy lại rà soát</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-12.jpg" alt="Xem xét các thay đổi dự kiến và Confirm &amp; Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Yêu cầu sửa lỗi dành cho công cụ bên ngoài bao gồm các phát hiện, bằng chứng, khuyến nghị và những lệnh gọi Think MCP giúp tải đầy đủ kết quả lẫn quy tắc chấm điểm.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Bước 6: Chạy lại trước mỗi lần phát hành</h3>

<p>Nhấp <strong>Run again</strong> sau mỗi vòng sửa lỗi và trước mỗi đợt phát hành. Lần chạy mới sẽ kiểm chứng các bản sửa của quý vị và phát hiện sớm lỗi hồi quy, chẳng hạn như khóa bí mật vô tình lọt trở lại hoặc bước kiểm tra phân quyền bị xóa mất. Quý vị cũng có thể kích hoạt chạy kiểm tra từ REST API (<code>POST /v1/projects/{id}/hardening/run</code>) hoặc qua MCP, ví dụ từ một pipeline CI.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Lộ trình khuyến nghị để đưa lên production</h2>

<ol class="list-decimal pl-6 space-y-2 mt-4">
<li>Chạy trình quét bảo mật tích hợp sẵn của công cụ tạo ứng dụng, ví dụ các kiểm tra trước khi xuất bản của Lovable.</li>
<li>Tăng cường bảo mật (hardening) ứng dụng với Think4Ever trên cả chín trụ cột.</li>
<li>Chạy lại quy trình rà soát của Think4Ever trước mỗi đợt phát hành.</li>
<li>Thực hiện kiểm thử xâm nhập trước các bản phát hành lớn.</li>
</ol>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Câu hỏi thường gặp</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Tính năng này có thay thế trình quét tích hợp sẵn của công cụ tạo ứng dụng không?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Không. Hãy tiếp tục sử dụng trình quét đó. Production Hardening bao phủ cả chín trụ cột chứ không chỉ bảo mật, và hoạt động trên mã nguồn từ bất kỳ nguồn nào.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Báo cáo này có phải là chứng nhận SOC 2 không?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Không. Đây là bằng chứng ghi nhận những gì đã được kiểm tra và phát hiện, hỗ trợ rất tốt cho các đợt đánh giá SOC 2 và GDPR, nhưng không thay thế chứng thực của kiểm toán viên độc lập.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Tính năng này có thay thế kiểm thử xâm nhập không?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Không. Hệ thống chỉ đọc mã nguồn mà không chạy ứng dụng. Hãy thực hiện kiểm thử xâm nhập trước các bản phát hành lớn.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Điều gì xảy ra với mã nguồn của tôi?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Quá trình rà soát chỉ đọc bản sao đã nhập vào không gian làm việc Think4Ever của quý vị. Hệ thống không bao giờ kết nối tới máy tính hoặc kho mã nguồn gốc của quý vị. Agent rà soát chỉ thấy phần tóm tắt, cây thư mục và một số tệp giới hạn, với mọi giá trị trong <code>.env</code> đều được ẩn. Các tệp lớn hơn 400 KB không bao giờ được đọc.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Tôi có bắt buộc phải sửa mọi thứ ngay trong Think4Ever không?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Không. Quý vị có thể gửi các phát hiện sang Claude Code, Cursor hoặc Codex để sửa ngay trong môi trường của mình mà không tốn credit Think4Ever. Xem <a href="/vi/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Hướng dẫn: Thiết kế trong Think, lập trình trong Claude</a> để kết nối công cụ của quý vị.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Điểm số có tăng sau khi tôi sửa lỗi không?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hãy chạy lại quá trình rà soát. Mỗi lần chạy đều được lưu lại kèm điểm số và kết luận riêng, giúp quý vị theo dõi tiến triển và phát hiện sớm lỗi hồi quy.</p>
</div>
</details>
</div>
</section>

</div>
