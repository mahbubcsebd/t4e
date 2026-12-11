---
title: 'NSA khuyến nghị chuyển đổi ngay sang mật mã hậu lượng tử để bảo vệ các hệ thống an ninh quốc gia'
seoTitle: 'Chuyển đổi bảo mật hậu lượng tử: Theo khuyến nghị NSA PQC'
date: '2026-12-07'
description: 'Tìm đoạn mã mật mã bị máy tính lượng tử bẻ khóa, xem cần đổi gì và hạn chót nào, cùng mã mới đặt cạnh bản gốc để đối chiếu.'
author: 'Sunil'
category: 'Bảo mật'
readTime: '8 phút đọc'
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">Nguồn: <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Thông cáo báo chí của NSA: NSA Advises Immediate Transition to Post-Quantum Cryptography</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>FORT MEADE, Md. — NSA khuyến nghị các chủ sở hữu, đơn vị vận hành và nhà cung cấp Hệ thống An ninh Quốc gia (NSS) ngay lập tức đẩy nhanh quá trình chuyển đổi sang mật mã hậu lượng tử (PQC). Sự chậm trễ trong hiện đại hóa sẽ làm phơi bày thông tin nhạy cảm, gia tăng chi phí và gây gián đoạn các hệ thống nhiệm vụ trọng yếu.</p>
<p class="mt-4">Các công ty thuộc Frontier SI đã làm việc với chính phủ Hoa Kỳ để công bố có trách nhiệm những phát hiện gần đây ảnh hưởng đến tính bảo mật của một số hệ thống mật mã đang được sử dụng. Mối đe dọa này, song hành cùng những lo ngại hiện hữu về điện toán lượng tử, đặt ra nguy cơ nghiêm trọng đối với các hệ thống mật mã đang bảo vệ thông tin nhạy cảm. NSS, hạ tầng trọng yếu và hầu như mọi khía cạnh khác của công nghệ hiện đại đều dựa vào mật mã học để đảm bảo liên lạc an toàn và hệ thống đáng tin cậy. Các đối thủ hiện đã thu thập sẵn thông tin được mã hóa để giải mã ngay khi năng lực tính toán trở nên khả dụng.</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">Đoạn văn trên được trích từ thông cáo báo chí của NSA. Think4Ever không liên kết và không được NSA bảo trợ.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Chuyển đổi bảo mật hậu lượng tử trong Think4Ever</h2>

<p class="mt-4">Tìm đoạn mã mật mã trong dự án của quý vị có nguy cơ bị máy tính lượng tử bẻ khóa, xem phần nào phải thay đổi và trước thời hạn nào, đồng thời nhận mã nguồn đã sửa đặt cạnh bản gốc cùng lý do cho từng thay đổi.</p>

<p class="mt-4">RSA, Diffie-Hellman và mọi thuật toán đường cong elliptic đều có thể bị một máy tính lượng tử quy mô lớn bẻ khóa, bất kể kích thước khóa. Lưu lượng mạng và tệp tin được ghi lại hôm nay đều có thể bị giải mã về sau, và chữ ký số cũng có thể bị giả mạo về sau. Các tiêu chuẩn thay thế đã được ban hành (ML-KEM cho trao đổi khóa, ML-DSA và SLH-DSA cho chữ ký số), và NIST đã ấn định các mốc thời gian: các thuật toán cổ điển bị coi là lỗi thời sau năm 2030 và không còn được phép sử dụng sau năm 2035.</p>

<p class="mt-4">Tính năng di chuyển này đọc toàn bộ codebase cùng cấu hình của dự án và trả lời bốn câu hỏi:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Mật mã đang được sử dụng ở đâu, tới tận tên tệp và số dòng?</li>
<li>Phần nào sẽ bị máy tính lượng tử bẻ khóa, và phần nào đã yếu ngay từ hôm nay?</li>
<li>Thuật toán nào thay thế cho từng vị trí trong ngôn ngữ và thư viện quý vị đang dùng?</li>
<li>Mã nguồn trông như thế nào sau khi thay đổi?</li>
</ul>

<p class="mt-4">Quy trình vận hành theo ba bước. Đầu tiên, một lượt quét liệt kê mọi tham chiếu; cùng một mã nguồn luôn cho ra cùng một danh sách. Tiếp theo, các agent rà soát đọc mã xung quanh từng phát hiện và ghi chú những điều mà một danh sách đơn thuần không thể chỉ ra: mỗi khóa đang bảo vệ dữ liệu gì, ai ở đầu bên kia kết nối và điểm nào sẽ không còn tương thích. Cuối cùng, theo yêu cầu của quý vị, các agent chuyển đổi sẽ chỉnh sửa mã nguồn. <strong>Không gian làm việc của quý vị hoàn toàn không bị đụng tới cho đến khi quý vị cho phép.</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 1: Bật tính năng</h2>

<p class="mt-4">Chức năng chuyển đổi này là một năng lực tùy chọn và mặc định tắt cho đến khi quý vị bật lên. Mở danh sách dự án, đi tới <strong>API Keys &amp; Usage</strong> và tìm thẻ <strong>Additional capabilities</strong>. Bật công tắc <strong>Post-Quantum Security Migration</strong>. Thiết lập được lưu ngay lập tức và gắn với tài khoản của quý vị.</p>

<p class="mt-4">Từ thời điểm này, tính năng chuyển đổi xuất hiện ở hai nơi: dưới dạng một lộ trình khi quý vị tạo dự án mới, và bên trong mọi dự án tại mục <strong>MCP &amp; Tools → Quality → Migration Assessment</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="Thẻ Additional capabilities đã bật Post-Quantum Security Migration" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 2: Bắt đầu với một dự án mới</h2>

<p class="mt-4">Tạo một dự án. Màn hình khởi đầu hỏi quý vị muốn làm gì; hãy chọn <strong>Migration assessment</strong>. Thẻ này nêu tên các loại chuyển đổi quý vị đã bật.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="Màn hình khởi đầu của dự án mới với lộ trình Migration assessment" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Tiếp theo, chọn nguồn lấy mã: một kho GitHub, một tệp ZIP hoặc hệ thống quản lý phiên bản của riêng quý vị. Đối với GitHub, dán địa chỉ cùng tên nhánh rồi nhấn nút.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="Bước chọn nguồn mã với địa chỉ GitHub và nhánh" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Quý vị không cần thao tác gì thêm. Mã nguồn được nhập vào, dự án đọc mã và dựng bản thiết kế, sau đó quá trình đánh giá chuyển đổi tự động chạy với các thiết lập mặc định. Cửa sổ mở ra ngay khi lượt quét hoàn tất và cập nhật dần kết quả trong lúc các agent rà soát làm việc.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="Đánh giá chuyển đổi tự động chạy sau khi nhập mã nguồn" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 3: Hoặc bắt đầu trong một dự án quý vị đã có sẵn</h2>

<p class="mt-4">Trong một dự án đã có mã nguồn, mở <strong>MCP &amp; Tools</strong> và chọn <strong>Migration Assessment</strong> trong nhóm <strong>Quality</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="Migration Assessment trong nhóm Quality của MCP and Tools" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Trước lần chạy đầu tiên, cửa sổ hỏi hai thông tin. <strong>Policy (Chính sách)</strong> là bộ quy tắc dùng để đối chiếu mã nguồn. Các cơ quan quản lý chưa thống nhất hoàn toàn với nhau, vì vậy quý vị chọn một bộ tiêu chuẩn:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong> (mặc định): ML-KEM-768 và ML-DSA-65, trao đổi khóa lai ghép (hybrid), AES-128 và SHA-256 vẫn được chấp nhận.</li>
<li><strong>CNSA 2.0</strong>, dành cho các hệ thống an ninh quốc gia Hoa Kỳ: chỉ chấp nhận ML-KEM-1024 và ML-DSA-87, AES-256, SHA-384.</li>
<li><strong>European profile</strong>: thuật toán hậu lượng tử luôn được dùng kết hợp song song với một thuật toán cổ điển.</li>
</ul>

<p class="mt-4">Thông tin thứ hai là <strong>thời gian dữ liệu phải được giữ bí mật</strong> — điều không thể đọc ra từ mã nguồn. Nếu dữ liệu vẫn còn nhạy cảm trong mười năm nữa, lưu lượng bị ghi lại ngay hôm nay là rủi ro chính và việc trao đổi khóa phải được ưu tiên trước. Nếu chưa rõ, hãy giữ giá trị mặc định.</p>

<p class="mt-4">Nhấn <strong>Start the assessment</strong>. Quá trình mất vài phút và không thay đổi bất cứ gì trong mã nguồn của quý vị.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="Cửa sổ trước lần chạy đầu tiên với hai tùy chọn và nút bắt đầu" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 4: Đọc kết quả</h2>

<p class="mt-4">Phía bên trái là bảng kết luận tổng quan. Con số thể hiện mức độ sẵn sàng từ 0 đến 100 và chữ cái là xếp hạng; bên cạnh là ước tính khối lượng công việc cùng các lựa chọn đã áp dụng cho lần chạy đó. Các ô màu phân loại toàn bộ phát hiện theo mức độ tác động khi chuyển đổi, từ nhẹ đến nặng:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum:</strong> các thuật toán hậu lượng tử chuẩn hoặc lai ghép, cùng những runtime đã hỗ trợ sẵn chúng.</li>
<li><strong>Not affected:</strong> mật mã đối xứng và hàm băm. Chúng vẫn được liệt kê để bảng kiểm kê đầy đủ nhưng không tính vào điểm sẵn sàng.</li>
<li><strong>Tests &amp; docs:</strong> mã kiểm thử, ví dụ minh họa và tài liệu. Được tách riêng khỏi mã nguồn sản phẩm.</li>
<li><strong>Waits:</strong> chứng chỉ web công khai, giao thức chưa có chuẩn hoàn chỉnh, phần cứng, mã nguồn bên thứ ba. Được tìm thấy và liệt kê, nhưng không sửa đổi.</li>
<li><strong>Settings:</strong> danh sách đường cong cố định, giới hạn phiên bản TLS. Chỉ cần sửa hoặc bỏ một dòng cấu hình.</li>
<li><strong>Upgrade:</strong> chỉ cần nâng lên phiên bản mới hơn của runtime hoặc thư viện vốn đã hỗ trợ hậu lượng tử.</li>
<li><strong>Replace:</strong> thay thế chữ ký số và thỏa thuận khóa bằng thuật toán chuẩn tương ứng.</li>
<li><strong>Weak today:</strong> phiên bản giao thức cũ, hàm băm đã bị bẻ khóa, khóa quá ngắn, khóa bí mật lưu kèm trong mã nguồn. Đây là những mục phải xử lý trước tiên bất kể máy tính lượng tử thế nào.</li>
<li><strong>Redesign:</strong> mã hóa khóa công khai và đóng gói khóa (key wrapping). Không có phương án thay thế trực tiếp tương đương; cần thay đổi thiết kế.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="Kết quả đánh giá hoàn tất với kết luận ở bên trái và danh sách mô-đun ở bên phải" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 5: Ba góc nhìn cho cùng một bộ phát hiện</h2>

<p class="mt-4"><strong>Quantum status (Tình trạng lượng tử)</strong> cho thấy trong các thành phần tìm thấy có bao nhiêu phần bị máy tính lượng tử bẻ khóa, bao nhiêu phần đã yếu ngay hôm nay và bao nhiêu phần đã an toàn.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="Thẻ Quantum status" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What it protects (Phạm vi bảo vệ)</strong> sắp xếp chính những phát hiện đó theo mục đích sử dụng: kết nối, dữ liệu lưu trữ, chữ ký, token, khóa và chứng chỉ, thư viện.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="Thẻ What it protects" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What comes when (Lộ trình theo thời gian)</strong> đặt chúng lên lịch trình của chính sách quý vị đã chọn. Trao đổi khóa và mã hóa được ưu tiên trước, vì dữ liệu ghi lại hôm nay có thể bị giải mã về sau; chữ ký số theo sau; những phần chưa có tiêu chuẩn nằm ở cuối. Nhấp vào bất kỳ dòng nào trong các thẻ này và danh sách bên phải sẽ lọc chỉ hiển thị các phát hiện tương ứng.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when: đối chiếu các phát hiện với các mốc thời gian của chính sách đã chọn" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 6: Thư viện, kế hoạch và kích thước</h2>

<p class="mt-4"><strong>Libraries and tools (Thư viện và công cụ)</strong> nêu tên mọi thư viện mật mã, runtime và máy chủ đã tìm thấy, kèm thông tin cần gì để có hỗ trợ hậu lượng tử: thường là một số phiên bản cụ thể.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="Thư viện và công cụ kèm mục tiêu chuyển đổi tương ứng" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Migration plan (Kế hoạch chuyển đổi)</strong> sắp xếp công việc theo thứ tự: loại bỏ những phần đã yếu ngay hôm nay, nâng cấp và mở cấu hình, thay thế trao đổi khóa và chữ ký số, thiết kế lại mã hóa khóa công khai, cập nhật kiểm thử và tài liệu đi kèm. Bước cuối cùng — chứng chỉ, phần cứng và nhà cung cấp — được quyết định bên ngoài mã nguồn.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="Các thẻ What it protects và What comes when" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Khóa và chữ ký hậu lượng tử lớn hơn rất nhiều so với những thuật toán chúng thay thế. Bảng <strong>How much larger keys and signatures become</strong> cung cấp các con số cụ thể để quý vị kiểm tra lại độ dài cột cơ sở dữ liệu, token và bộ đệm.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="Thẻ What comes when kèm các mốc ngày theo chính sách" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 7: Mô-đun và các phát hiện</h2>

<p class="mt-4">Cột bên phải liệt kê các mô-đun trong codebase, xếp phần khó nhất lên đầu. Mở một mô-đun để đọc ghi chú của agent rà soát: mô-đun đó làm gì với mật mã, các rủi ro tìm thấy trong mã nguồn kèm tên tệp và số dòng, cùng thứ tự công việc cần làm.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="Một mô-đun đang mở: các rủi ro kèm tệp, dòng và hướng xử lý" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Thẻ <strong>What was found</strong> là toàn bộ bảng kiểm kê. Mỗi mục đều cho biết nó là gì, sẽ chuyển thành gì, xuất hiện bao nhiêu lần và nằm ở đâu. Tìm kiếm theo tên, lọc theo nhóm hoặc mô-đun, hay đi tới đây trực tiếp từ một trong ba góc nhìn.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="What was found, đã lọc theo một dòng trên lịch trình" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 8: Chuyển đổi mã nguồn</h2>

<p class="mt-4">Bên dưới phần kết luận có nút <strong>Convert the code</strong>. Quá trình chuyển đổi trước hết thống nhất những phần mà nhiều tệp cùng phụ thuộc vào, ví dụ định dạng khóa mới và tệp nào định nghĩa định dạng đó. Sau đó, mỗi tệp có một agent thực hiện thay đổi, và lượt kiểm tra cuối cùng rà soát để đảm bảo các tệp đã sửa vẫn khớp với nhau.</p>

<p class="mt-4">Thẻ <strong>Converted code</strong> hiển thị kết quả. Phía trên cùng là các quyết định áp dụng chung cho toàn dự án. Bên trái là danh sách tệp; bên phải là bản gốc và bản đã chuyển đổi đặt song song cạnh nhau.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="Converted code: quyết định toàn dự án, danh sách tệp và phần so sánh" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="Mã gốc và mã đã chuyển đổi đặt cạnh nhau" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Phía trên phần so sánh, mọi thay đổi đều được liệt kê kèm lý do, và các ghi chú rà soát chỉ rõ phần nào được để lại cho con người xử lý và vì sao.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="Từng thay đổi kèm lý do và các ghi chú rà soát" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Đến lúc này không gian làm việc của quý vị vẫn chưa hề thay đổi. Quý vị có thể tải về bất kỳ phiên bản nào dưới dạng tệp ZIP, hoặc nhấn <strong>Use the converted code</strong> để đưa các tệp đã sửa vào không gian làm việc. Nút <strong>Put the original back</strong> giúp hoàn tác thao tác đó.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bước 9: Xuất kết quả mang theo</h2>

<p class="mt-4">Nút <strong>PDF</strong> trên thanh tiêu đề xuất toàn bộ kết quả đánh giá thành một báo cáo. Bên dưới kế hoạch, mục <strong>Take the inventory with you</strong> cung cấp hai tệp: một danh mục vật tư mật mã (cryptography bill of materials) theo định dạng CycloneDX có tên tệp và số dòng cho từng mục, và chính bảng kiểm kê đó dưới dạng bảng tính.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="Bảng Libraries and tools, các hàng token và runtime" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Để kiểm tra mã nguồn theo một chính sách khác, hãy chọn chính sách đó trong mục <strong>Assess again with other choices</strong> và nhấn <strong>Run again</strong>. Các lần đánh giá trước vẫn nằm trong danh sách ở phía dưới cùng.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="Bảng Libraries and tools, các hàng đầu tiên" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Phạm vi bao phủ và những phần dành cho quý vị</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Hệ thống đọc mã nguồn và cấu hình trong dự án. Hệ thống không nhìn vào bên trong các sản phẩm đóng của bên thứ ba, mô-đun phần cứng hay lưu lượng mạng trực tiếp.</li>
<li>Chứng chỉ web công khai hiện vẫn giữ ở dạng cổ điển: chưa có tổ chức cấp phát chứng chỉ công khai nào phát hành chứng chỉ hậu lượng tử cho máy chủ web. Chứng chỉ do CA nội bộ của chính quý vị cấp phát thì có thể chuyển đổi.</li>
<li>SAML, WebAuthn, DNSSEC và Kerberos hiện chưa có tiêu chuẩn hậu lượng tử hoàn chỉnh. Chúng được phát hiện và liệt kê, nhưng không bị sửa đổi.</li>
<li>Ở những nơi ngôn ngữ hoặc thư viện chưa phát hành hỗ trợ hậu lượng tử, kết quả trả về là một ghi chú chứ không sửa mã.</li>
<li>Khi đầu bên kia của một giao dịch trao đổi nằm ngoài dự án (một đối tác, một nhóm khác, một thiết bị), mã nguồn được giữ nguyên và có ghi chú nêu rõ bên nào phải chuyển đổi trước.</li>
<li>Hãy rà soát mã nguồn đã chuyển đổi giống như cách quý vị rà soát mọi thay đổi trước khi đưa lên môi trường thật, bắt đầu từ các ghi chú rà soát.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Những gì được kiểm tra</h2>

<p class="mt-4">Sáu mươi bốn mục kiểm tra thuộc mười nhóm:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Thuật toán khóa công khai trong mã nguồn:</strong> RSA, Diffie-Hellman, đường cong elliptic; loại đường cong và kích thước khóa; mục đích sử dụng từng chỗ.</li>
<li><strong>Mật mã đối xứng, hàm băm, tính ngẫu nhiên:</strong> mật mã và hàm băm yếu, chế độ vận hành, nguồn sinh số ngẫu nhiên cho khóa.</li>
<li><strong>Mã hậu lượng tử đã có sẵn:</strong> Kyber và Dilithium tiền chuẩn, bộ tham số, cách dựng mô hình lai ghép.</li>
<li><strong>Giao thức và token:</strong> phiên bản và nhóm khóa TLS, SSH, VPN, JWT, SAML, mã hóa email và tệp tin.</li>
<li><strong>Cấu hình, hạ tầng, thư viện phụ thuộc:</strong> máy chủ web, cơ sở dữ liệu, máy chủ thư, khóa đám mây, container, phiên bản thư viện.</li>
<li><strong>Khóa và chứng chỉ trong kho mã nguồn:</strong> tệp khóa, câu lệnh tạo khóa, khóa viết cứng trong mã nguồn, đóng gói khóa (key wrapping).</li>
<li><strong>Mức độ phơi nhiễm và ưu tiên:</strong> nguy cơ thu thập hôm nay để giải mã về sau, giả mạo về sau, các mốc ngày theo chính sách đã chọn.</li>
<li><strong>Những gì thay đổi sẽ làm gãy vỡ:</strong> kích thước trường dữ liệu và bộ đệm, token trong cookie, dữ liệu đã lưu, các bên liên quan, phần cứng.</li>
<li><strong>Khả năng chuyển đổi lại lần nữa:</strong> đặt tên thuật toán tập trung ở một nơi, lưu kèm mã đánh dấu thuật toán cùng dữ liệu.</li>
<li><strong>Các điểm yếu cũ bắt gặp trên đường quét:</strong> khóa ngắn, TLS cũ, SHA-1, token không có chữ ký.</li>
</ul>

<p class="mt-8 text-gray-600"><strong>Sẵn sàng kiểm tra mã nguồn của quý vị?</strong> Bắt đầu miễn phí tại <a href="/vi/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, bật <strong>Post-Quantum Security Migration</strong> và chạy lượt đánh giá đầu tiên của quý vị.</p>
</section>
