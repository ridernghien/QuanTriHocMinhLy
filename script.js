/* ==========================================================
   DỮ LIỆU: 3 đề, mỗi đề 40 câu, đáp án theo file gốc
   ========================================================== */
const EXAMS = [
  {
    id: 1,
    name: "Đề số 01",
    questions: [
      { q: "Thuyết Z thường nhấn mạnh điều nào sau đây?", o: ["Quan hệ lao động ngắn hạn và kiểm soát hoàn toàn bằng mệnh lệnh", "Sự tin cậy, gắn bó và quan tâm dài hạn đến người lao động", "Loại bỏ làm việc nhóm", "Chỉ sử dụng phần thưởng tài chính"], a: "B" },
      { q: "Một doanh nghiệp đặt mục tiêu “tăng doanh thu 15% trong 12 tháng”. Điểm mạnh rõ nhất của mục tiêu này so với “tăng doanh thu mạnh” là:", o: ["Có tính đo lường và thời hạn rõ hơn", "Không cần nguồn lực", "Không cần kế hoạch hành động", "Chắc chắn đạt được"], a: "A" },
      { q: "CEO muốn chuyển doanh nghiệp từ bán hàng truyền thống sang đa kênh và cần tạo sự đồng thuận sâu rộng. Phong cách phù hợp nhất là gì?", o: ["Lãnh đạo chuyển đổi", "Lãnh đạo chỉ dựa trên kỷ luật", "Lãnh đạo không giao tiếp", "Lãnh đạo chỉ chú trọng nhiệm vụ hằng ngày"], a: "A" },
      { q: "Bước đầu tiên của quy trình kiểm soát là gì?", o: ["Phân tích nguyên nhân", "Điều chỉnh hoạt động", "Xây dựng tiêu chuẩn", "Đo lường kết quả"], a: "C" },
      { q: "Theo Maslow, nhu cầu nào thường được xem là ở cấp cao hơn nhu cầu an toàn?", o: ["Nhu cầu sinh lý", "Nhu cầu xã hội", "Nhu cầu ăn uống", "Nhu cầu nghỉ ngơi"], a: "B" },
      { q: "Một công ty lựa chọn giữa ba địa điểm mở nhà máy bằng cách gán trọng số cho chi phí, lao động, logistics và rủi ro. Công cụ phù hợp nhất là:", o: ["Ma trận kết quả", "Ma trận đánh giá có trọng số", "Sơ đồ tổ chức", "Phân tích BCG"], a: "B" },
      { q: "Một cửa hàng có doanh thu kế hoạch 500 triệu, thực tế 450 triệu; nguyên liệu 150 → 153 triệu; nhân sự 100 → 110 triệu; chi phí khác giữ nguyên. Lợi nhuận giảm bao nhiêu?", o: ["50 triệu", "63 triệu", "13 triệu", "37 triệu"], a: "B" },
      { q: "Nhà máy thực phẩm cần kiểm soát nghiêm ngặt an toàn vệ sinh. Biện pháp tổ chức nào phù hợp nhất?", o: ["Loại bỏ quy trình thành văn bản", "Cho nhân viên tự quyết mọi tiêu chuẩn", "Chính thức hóa các quy trình an toàn trọng yếu", "Không cần phân công trách nhiệm"], a: "C" },
      { q: "Một cửa hàng kiểm tra nhiệt độ tủ lạnh trước khi nhập thực phẩm. Đây là loại kiểm soát nào?", o: ["Kiểm soát trước", "Kiểm soát sau", "Kiểm soát chiến lược", "Kiểm soát tài chính"], a: "A" },
      { q: "Một trưởng nhóm được mọi người tin tưởng vì luôn làm gương, dù không có quyền kỷ luật. Người này chủ yếu có quyền lực nào?", o: ["Cưỡng chế", "Chính thức", "Khen thưởng", "Tham chiếu"], a: "D" },
      { q: "Quyền lực chuyên môn xuất phát chủ yếu từ đâu?", o: ["Kiến thức và năng lực được tin tưởng", "Chức danh chính thức", "Quyền kỷ luật", "Ngân sách được giao"], a: "A" },
      { q: "Một nhóm quản lý nhanh chóng đồng thuận với lãnh đạo dù nhiều người có nghi ngờ nhưng không dám phản đối. Hiện tượng này gần nhất với:", o: ["Tư duy nhóm", "Chi phí chìm", "Phân quyền", "Tư duy hệ thống"], a: "A" },
      { q: "Quản trị được hiểu phù hợp nhất là:", o: ["Thực hiện tất cả công việc chuyên môn của doanh nghiệp", "Quá trình phối hợp con người và các nguồn lực để đạt mục tiêu tổ chức", "Kiểm tra nhân viên nhằm bảo đảm tuân thủ quy định", "Tối đa hóa lợi nhuận trong mọi trường hợp"], a: "B" },
      { q: "Charles Babbage có đóng góp nổi bật nào cho tư tưởng quản trị cổ điển?", o: ["Nhấn mạnh phân công lao động và ứng dụng phương pháp khoa học vào sản xuất", "Xây dựng tháp nhu cầu", "Đề xuất Thuyết X và Thuyết Y", "Phát triển mô hình hệ thống mở"], a: "A" },
      { q: "Trường phái định lượng có hạn chế đáng chú ý nào?", o: ["Không sử dụng dữ liệu", "Có thể quá nhấn mạnh mô hình và bỏ qua yếu tố con người hoặc những yếu tố khó định lượng", "Không hỗ trợ quyết định", "Chỉ áp dụng cho doanh nghiệp nhỏ"], a: "B" },
      { q: "Một công ty đặt mục tiêu tăng lợi nhuận. Bộ phận bán hàng được giao chỉ tiêu tăng số đơn hàng nên liên tục giảm giá, khiến doanh thu tăng nhưng lợi nhuận giảm. Vấn đề chủ yếu là:", o: ["Mục tiêu không có thời hạn", "Quan hệ phương tiện – mục đích giữa các cấp mục tiêu bị lệch", "Công ty không có sứ mạng", "Công ty hoạch định quá dài hạn"], a: "B" },
      { q: "Herbert Simon gắn với quan điểm nào về quyết định quản trị?", o: ["Nhà quản trị luôn có đầy đủ thông tin và tối ưu tuyệt đối", "Khả năng lý trí của con người có giới hạn", "Mọi quyết định nên dựa vào trực giác", "Quyết định không liên quan đến quản trị"], a: "B" },
      { q: "Theo thuyết công bằng của Adams, nhân viên quan tâm đến điều gì?", o: ["Chỉ tổng tiền lương nhận được", "Chỉ sự an toàn công việc", "Tương quan đóng góp và đãi ngộ so với người khác", "Số cấp quản lý trong doanh nghiệp"], a: "C" },
      { q: "Hai cửa hàng cùng đạt doanh thu 5 tỷ đồng/tháng. Cửa hàng A cần 20 nhân viên, cửa hàng B cần 15 nhân viên trong điều kiện tương đương. Có thể kết luận:", o: ["A có hiệu suất cao hơn", "B có hiệu suất cao hơn", "A có hiệu quả cao hơn", "B có hiệu quả thấp hơn"], a: "B" },
      { q: "Hệ thống phát cảnh báo đơn hàng có nguy cơ trễ để điều phối tài xế ngay. Đây là gì?", o: ["Kiểm soát sau", "Kiểm toán định kỳ", "Kiểm soát chiến lược", "Kiểm soát trong"], a: "D" },
      { q: "Bước đầu tiên trong quá trình quản trị theo mục tiêu là:", o: ["Đánh giá kết quả cuối kỳ", "Xác định mục tiêu", "Thưởng ngay cho nhân viên", "Thay đổi cơ cấu tổ chức"], a: "B" },
      { q: "Quyết định lựa chọn nhà cung cấp nguyên liệu cho quý tới chủ yếu thuộc loại nào theo thời gian và cấp độ?", o: ["Dài hạn và chiến lược", "Trung hoặc ngắn hạn và chiến thuật tác nghiệp", "Dài hạn và toàn cục", "Không thể phân loại"], a: "B" },
      { q: "Làm phong phú công việc khác mở rộng công việc ở điểm nào?", o: ["Chỉ tăng số lượng nhiệm vụ đơn giản", "Chỉ thay đổi địa điểm làm việc", "Giảm trách nhiệm của nhân viên", "Tăng quyền tự chủ và ý nghĩa công việc"], a: "D" },
      { q: "Nhà nước thay đổi chính sách thuế đối với một ngành hàng. Trong mô hình PEST, đây chủ yếu là yếu tố:", o: ["Chính trị – pháp luật", "Kinh tế", "Xã hội", "Công nghệ"], a: "A" },
      { q: "Một doanh nghiệp lần đầu gặp khủng hoảng truyền thông lớn và chưa có quy trình xử lý sẵn. Quyết định của ban lãnh đạo chủ yếu là:", o: ["Quyết định lập trình trước", "Quyết định không lập trình trước", "Quyết định thường lệ", "Quyết định tác nghiệp lặp lại"], a: "B" },
      { q: "Lãnh đạo chuyển đổi nhấn mạnh điều gì?", o: ["Chỉ giám sát giờ làm việc", "Truyền cảm hứng và thúc đẩy thay đổi", "Giảm quyền tự chủ của nhân viên", "Chỉ giải quyết nhiệm vụ hằng ngày"], a: "B" },
      { q: "Ban lãnh đạo có ba phương án đầu tư và ước tính được xác suất xảy ra của từng kết quả. Đây là quyết định trong điều kiện:", o: ["Chắc chắn", "Rủi ro", "Mơ hồ hoàn toàn", "Không có thông tin"], a: "B" },
      { q: "Một startup 20 người có ít tầng quản lý, nhân viên chủ động ra quyết định. Đặc điểm nổi bật là gì?", o: ["Cơ cấu quan liêu", "Cơ cấu địa lý", "Cơ cấu phẳng", "Cơ cấu trực tuyến nhiều cấp"], a: "C" },
      { q: "Một chuỗi ăn uống đã đầu tư 100 tỷ đồng vào một dự án đang thất bại. Ban lãnh đạo tiếp tục đầu tư chỉ vì “đã bỏ quá nhiều tiền nên không thể dừng”. Đây là:", o: ["Thiên lệch xác nhận", "Bẫy chi phí chìm", "Phân quyền quá mức", "Tư duy hệ thống"], a: "B" },
      { q: "Trong ma trận RACI, chữ A thể hiện vai trò nào?", o: ["Người được thông báo", "Người được tham vấn", "Người chịu trách nhiệm cuối cùng", "Người trực tiếp thực hiện"], a: "C" },
      { q: "Một quyết định tốt nhưng kết quả cuối cùng xấu do biến cố bất ngờ ngoài khả năng dự báo cho thấy:", o: ["Chất lượng quyết định và kết quả thực tế luôn giống nhau", "Không nên đánh giá chất lượng quyết định chỉ bằng kết quả sau cùng", "Mọi quyết định có kết quả xấu đều là quyết định sai", "Không cần xem xét quy trình ra quyết định"], a: "B" },
      { q: "Doanh nghiệp yêu cầu nhân viên tuân thủ SOP vệ sinh thực phẩm. Đây chủ yếu là loại kiểm soát nào?", o: ["Kiểm soát hành vi", "Kiểm soát kết quả", "Kiểm soát chiến lược", "Benchmarking"], a: "A" },
      { q: "Tình huống nào thể hiện rõ nhất tính nghệ thuật của quản trị?", o: ["Sử dụng mô hình thống kê để dự báo doanh số", "Tính chi phí bình quân của một sản phẩm", "Lựa chọn cách động viên khác nhau cho những nhân viên có đặc điểm khác nhau", "Xây dựng bảng số liệu bán hàng hằng tháng"], a: "C" },
      { q: "Nguyên tắc thống nhất chỉ huy nhấn mạnh điều gì?", o: ["Mỗi nhân viên có một đầu mối chỉ huy trực tiếp rõ ràng", "Mọi quyết định đều do CEO phê duyệt", "Mỗi nhân viên phải quản lý một nhóm", "Mỗi bộ phận có cùng ngân sách"], a: "A" },
      { q: "Nhân viên Long Châu xử lý đổi trả sản phẩm theo một quy trình đã được quy định rõ. Đây là:", o: ["Quyết định không lập trình trước", "Quyết định lập trình trước", "Quyết định chiến lược", "Quyết định trong điều kiện mơ hồ"], a: "B" },
      { q: "Một nhà máy của Hòa Phát nghiên cứu thời gian và thao tác của công nhân nhằm tìm ra phương pháp thực hiện công việc hiệu quả hơn. Cách tiếp cận này gần nhất với:", o: ["Taylor", "Mayo", "Maslow", "McGregor"], a: "A" },
      { q: "Phát biểu nào mô tả đúng nhất sứ mạng của tổ chức?", o: ["Doanh thu tăng 20% trong năm tới", "Mở thêm 30 cửa hàng", "Lý do tồn tại và giá trị cơ bản mà tổ chức muốn tạo ra", "Đạt 50 đơn hàng mỗi nhân viên mỗi ngày"], a: "C" },
      { q: "Masan xác định định hướng dài hạn xây dựng hệ sinh thái phục vụ nhu cầu tiêu dùng. Đây gần nhất với:", o: ["Hoạch định tác nghiệp", "Hoạch định chiến thuật", "Hoạch định chiến lược", "Kế hoạch sử dụng một lần"], a: "C" },
      { q: "Người dùng có thể dễ dàng chuyển từ một ứng dụng thanh toán sang ứng dụng khác mà gần như không tốn chi phí. Điều này làm tăng:", o: ["Quyền lực của nhà cung cấp", "Quyền lực của khách hàng", "Rào cản gia nhập ngành", "Quyền lực của cơ quan quản lý"], a: "B" },
      { q: "Nếu Highlands Coffee, Phúc Long và Katinat liên tục mở cửa hàng gần nhau và tăng khuyến mại để giành khách, lực lượng cạnh tranh nào đang mạnh lên?", o: ["Cạnh tranh giữa các đối thủ hiện tại", "Quyền lực nhà cung cấp", "Nguy cơ từ đối thủ mới", "Quyền lực người lao động"], a: "A" }
    ]
  },
  {
    id: 2,
    name: "Đề số 02",
    questions: [
      { q: "Lãnh đạo giao dịch thường sử dụng công cụ nào?", o: ["Chỉ truyền cảm hứng bằng tầm nhìn", "Không thiết lập tiêu chuẩn", "Không đánh giá hiệu suất", "Mục tiêu, trách nhiệm và thưởng–phạt rõ ràng"], a: "D" },
      { q: "Nếu Highlands Coffee, Phúc Long và Katinat liên tục mở cửa hàng gần nhau và tăng khuyến mại để giành khách, lực lượng cạnh tranh nào đang mạnh lên?", o: ["Cạnh tranh giữa các đối thủ hiện tại", "Quyền lực nhà cung cấp", "Nguy cơ từ đối thủ mới", "Quyền lực người lao động"], a: "A" },
      { q: "Tỷ lệ giao đúng hạn giảm do thiếu tài xế giờ cao điểm. Giải pháp kiểm soát phù hợp nhất là gì?", o: ["Thưởng cho mọi tài xế bất kể kết quả", "Giảm tiêu chuẩn mà không phân tích", "Điều chỉnh năng lực giao hàng và định tuyến, sau đó theo dõi lại", "Ngừng đo tỷ lệ giao đúng hạn"], a: "C" },
      { q: "Trong quản trị theo mục tiêu, yếu tố nào sau đây phù hợp với nội dung đã học?", o: ["Không cần cam kết của quản trị cấp cao", "Có sự hợp tác của các thành viên", "Mục tiêu do cấp trên áp đặt hoàn toàn", "Không kiểm tra định kỳ"], a: "B" },
      { q: "Tổng giám đốc phát hiện một xu hướng tiêu dùng mới và chủ động khởi xướng một dự án kinh doanh để khai thác cơ hội. Theo Mintzberg, đây là vai trò:", o: ["Người đại diện", "Người giám sát thông tin", "Người khởi xướng đổi mới", "Người liên lạc"], a: "C" },
      { q: "Đặc điểm nào phù hợp nhất với cơ cấu tổ chức hữu cơ?", o: ["Quy trình cứng nhắc và phân cấp sâu", "Linh hoạt, phối hợp ngang và trao quyền", "Mọi quyết định tập trung ở cấp cao", "Chỉ giao tiếp theo chuỗi mệnh lệnh"], a: "B" },
      { q: "Tầm hạn quản trị là gì?", o: ["Số năm một nhà quản trị giữ chức vụ", "Số phòng ban trong công ty", "Số cấp quản lý của tổ chức", "Số cấp dưới trực tiếp có thể quản lý hiệu quả"], a: "D" },
      { q: "Lãnh đạo chuyển đổi nhấn mạnh điều gì?", o: ["Chỉ giám sát giờ làm việc", "Truyền cảm hứng và thúc đẩy thay đổi", "Giảm quyền tự chủ của nhân viên", "Chỉ giải quyết nhiệm vụ hằng ngày"], a: "B" },
      { q: "Nhân viên cửa hàng được chuyển định kỳ giữa vị trí thu ngân và kiểm kho để phát triển kỹ năng. Đây là gì?", o: ["Luân chuyển công việc", "Ủy quyền chiến lược", "Tập quyền", "Làm phong phú công việc"], a: "A" },
      { q: "Theo Fayol, quản trị hành chính quan tâm chủ yếu đến:", o: ["Cách tổ chức và điều hành toàn bộ doanh nghiệp", "Thao tác của từng công nhân tại dây chuyền", "Tâm lý cá nhân của khách hàng", "Chỉ các mô hình toán học"], a: "A" },
      { q: "Marketing triển khai khuyến mãi mà không thông báo kho vận, khiến cửa hàng thiếu hàng. Vấn đề tổ chức chủ yếu là gì?", o: ["Thiếu chuyên môn hóa", "Thiếu phối hợp ngang", "Tầm hạn quản trị quá hẹp", "Quá nhiều luân chuyển công việc"], a: "B" },
      { q: "Sales và Finance tranh luận gay gắt về chiết khấu, nhưng cuối cùng thống nhất chính sách bảo vệ cả doanh thu và lợi nhuận. Đây là ví dụ về gì?", o: ["Xung đột phi chức năng", "Rào cản giao tiếp không thể giải quyết", "Xung đột chức năng được quản lý tốt", "Quyền lực cưỡng chế"], a: "C" },
      { q: "Trong cách tiếp cận ngẫu nhiên, nhà quản trị nên:", o: ["Tìm một nguyên tắc duy nhất áp dụng cho mọi tình huống", "Điều chỉnh cách quản trị theo đặc điểm của tình huống", "Luôn tập trung quyền lực", "Luôn phân quyền tối đa"], a: "B" },
      { q: "Hệ thống phát cảnh báo đơn hàng có nguy cơ trễ để điều phối tài xế ngay. Đây là gì?", o: ["Kiểm soát sau", "Kiểm toán định kỳ", "Kiểm soát chiến lược", "Kiểm soát trong"], a: "D" },
      { q: "Một quản lý thông báo “phải giao hàng nhanh hơn” nhưng không nêu chỉ tiêu hoặc thời hạn. Vấn đề chính là gì?", o: ["Nhân viên được trao quyền quá nhiều", "Thiếu quyền lực chính thức", "Động viên tài chính quá cao", "Thông điệp giao tiếp thiếu rõ ràng"], a: "D" },
      { q: "Một trưởng nhóm được mọi người tin tưởng vì luôn làm gương, dù không có quyền kỷ luật. Người này chủ yếu có quyền lực nào?", o: ["Cưỡng chế", "Chính thức", "Khen thưởng", "Tham chiếu"], a: "D" },
      { q: "Làm phong phú công việc khác mở rộng công việc ở điểm nào?", o: ["Chỉ tăng số lượng nhiệm vụ đơn giản", "Chỉ thay đổi địa điểm làm việc", "Giảm trách nhiệm của nhân viên", "Tăng quyền tự chủ và ý nghĩa công việc"], a: "D" },
      { q: "Hoạch định được hiểu phù hợp nhất là:", o: ["Kiểm tra nhân viên sau khi công việc hoàn thành", "Xác định mục tiêu và lựa chọn trước những hành động cần thiết để đạt mục tiêu", "Thiết kế sơ đồ tổ chức", "Giải quyết xung đột giữa nhân viên"], a: "B" },
      { q: "Nhà máy thực phẩm cần kiểm soát nghiêm ngặt an toàn vệ sinh. Biện pháp tổ chức nào phù hợp nhất?", o: ["Loại bỏ quy trình thành văn bản", "Cho nhân viên tự quyết mọi tiêu chuẩn", "Chính thức hóa các quy trình an toàn trọng yếu", "Không cần phân công trách nhiệm"], a: "C" },
      { q: "Một công ty hứa thưởng lớn nhưng nhân viên cho rằng dù cố gắng cũng không thể đạt KPI. Theo Vroom, vấn đề chủ yếu nằm ở đâu?", o: ["Giá trị phần thưởng luôn bằng không", "Kỳ vọng nỗ lực tạo ra kết quả quá thấp", "Nhân viên thiếu nhu cầu xã hội", "Phong cách lãnh đạo quá dân chủ"], a: "B" },
      { q: "Một chuỗi bán lẻ chỉ nhận báo cáo thực phẩm hỏng vào cuối tháng, khi không thể cứu hàng. Hệ thống kiểm soát thiếu yếu tố nào?", o: ["Tính tập quyền", "Tính phức tạp", "Tính hình thức", "Tính kịp thời"], a: "D" },
      { q: "Một công ty lựa chọn giữa ba địa điểm mở nhà máy bằng cách gán trọng số cho chi phí, lao động, logistics và rủi ro. Công cụ phù hợp nhất là:", o: ["Ma trận kết quả", "Ma trận đánh giá có trọng số", "Sơ đồ tổ chức", "Phân tích BCG"], a: "B" },
      { q: "Lãi suất tăng khiến khách hàng hạn chế mua nhà và doanh nghiệp bất động sản khó huy động vốn hơn. Đây chủ yếu là yếu tố:", o: ["Chính trị – pháp luật", "Kinh tế", "Xã hội", "Công nghệ"], a: "B" },
      { q: "Doanh nghiệp thời trang giữ khâu thiết kế và thương hiệu, thuê ngoài sản xuất và logistics. Đây gần nhất với cơ cấu nào?", o: ["Mạng lưới", "Trực tuyến", "Địa lý", "Ma trận"], a: "A" },
      { q: "Balanced Scorecard theo dõi cân bằng những phương diện nào?", o: ["Chỉ doanh thu và lợi nhuận", "Chỉ nhân sự và sản xuất", "Tài chính, khách hàng, quy trình nội bộ, học hỏi và phát triển", "Chỉ chi phí và dòng tiền"], a: "C" },
      { q: "Quản lý giao mục tiêu “giảm tỷ lệ lỗi từ 4% xuống 2% trong quý này” và phản hồi hàng tuần. Cách làm gần nhất với lý thuyết nào?", o: ["Quyền lực tham chiếu", "Theory X", "Thiết lập mục tiêu của Locke", "Lãnh đạo tự do"], a: "C" },
      { q: "Chức năng tổ chức trong quản trị chủ yếu nhằm mục đích gì?", o: ["Xác định mục tiêu dài hạn", "Thiết kế cơ cấu, phân công và bố trí nguồn lực", "Đánh giá kết quả kinh doanh cuối kỳ", "Động viên nhân viên bằng phần thưởng"], a: "B" },
      { q: "Kiểm soát trước nhằm mục đích gì?", o: ["Ngăn ngừa sai sót trước khi hoạt động diễn ra", "Đánh giá kết quả sau khi hoàn tất", "Chỉ đo lợi nhuận cuối năm", "Xử lý nhân viên sau vi phạm"], a: "A" },
      { q: "Phong cách lãnh đạo dân chủ có đặc điểm nào?", o: ["Lãnh đạo luôn tự quyết mà không tham khảo", "Nhân viên không cần chịu trách nhiệm", "Lãnh đạo không tham gia quyết định", "Khuyến khích nhân viên tham gia trước khi quyết định"], a: "D" },
      { q: "Kế hoạch hành động đầy đủ nên thể hiện tối thiểu:", o: ["Hành động, người chịu trách nhiệm, nguồn lực, thời hạn và chỉ tiêu đánh giá", "Chỉ tên dự án và ngân sách", "Chỉ mục tiêu dài hạn", "Chỉ danh sách nhân viên"], a: "A" },
      { q: "Một ngân hàng có hệ thống cấp bậc rõ ràng, quyền hạn chính thức và các quy trình, thủ tục chi tiết. Đặc điểm này gần nhất với tư tưởng của:", o: ["Mayo", "Weber", "Maslow", "McGregor"], a: "B" },
      { q: "Chuyên môn hóa công việc có nghĩa là gì?", o: ["Một người thực hiện mọi công việc", "Tất cả nhân viên có quyền hạn như nhau", "Chia công việc thành các nhiệm vụ chuyên biệt", "Giảm số lượng bộ phận trong tổ chức"], a: "C" },
      { q: "Một doanh nghiệp có quá nhiều KPI khiến quản lý không biết ưu tiên vấn đề nào. Nguyên tắc nào cần áp dụng?", o: ["Tăng thêm chỉ tiêu", "Tập trung vào các chỉ tiêu trọng yếu", "Bỏ mọi chỉ tiêu", "Chỉ dùng KPI doanh thu"], a: "B" },
      { q: "Trong môi trường chắc chắn, nhà quản trị thường:", o: ["Không biết kết quả của các phương án", "Biết tương đối rõ kết quả của từng phương án", "Không xác định được vấn đề", "Không thể so sánh phương án"], a: "B" },
      { q: "Kỹ thuật tập thể danh nghĩa nhằm mục đích chính nào?", o: ["Để người có chức vụ cao quyết định thay nhóm", "Tạo cơ hội các thành viên đưa ý tưởng tương đối độc lập trước khi đánh giá chung", "Loại bỏ hoàn toàn thảo luận", "Thay thế mọi dữ liệu định lượng"], a: "B" },
      { q: "Một cách quản lý phù hợp với nhà máy sản xuất ổn định chưa chắc phù hợp với một công ty công nghệ đổi mới nhanh. Quan điểm này phù hợp nhất với:", o: ["Trường phái ngẫu nhiên", "Quản trị khoa học", "Trường phái quan liêu", "Trường phái hành chính"], a: "A" },
      { q: "Một nhóm quản lý nhanh chóng đồng thuận với lãnh đạo dù nhiều người có nghi ngờ nhưng không dám phản đối. Hiện tượng này gần nhất với:", o: ["Tư duy nhóm", "Chi phí chìm", "Phân quyền", "Tư duy hệ thống"], a: "A" },
      { q: "Tỷ lệ giao đúng hạn mục tiêu 95%, thực tế 89%. Mức sai lệch là bao nhiêu?", o: ["Giảm 6% tương đối", "Giảm 6 đơn hàng", "Giảm 6 lần", "Thấp hơn 6 điểm phần trăm"], a: "D" },
      { q: "Doanh thu kế hoạch 500 triệu, thực tế 450 triệu. Sai lệch doanh thu là bao nhiêu?", o: ["−50 triệu đồng", "50 triệu đồng thuận lợi", "−5 triệu đồng", "+10%"], a: "A" },
      { q: "Một giám đốc tại Viettel tin rằng nhân viên có thể tự chủ, chủ động và sẵn sàng nhận trách nhiệm nếu được tạo điều kiện phù hợp. Quan điểm này gần nhất với:", o: ["Thuyết X", "Thuyết Y", "Mô hình quan liêu", "Quản trị khoa học"], a: "B" }
    ]
  },
  {
    id: 3,
    name: "Đề số 03",
    questions: [
      { q: "Theo McGregor, giả định Theory Y phù hợp với nhận định nào?", o: ["Con người có thể tự chủ và nhận trách nhiệm", "Nhân viên luôn tránh né công việc", "Mọi người chỉ làm việc vì tiền", "Cần giám sát chặt trong mọi tình huống"], a: "A" },
      { q: "Một nhân viên mới chưa biết quy trình, trong khi nhân viên lâu năm rất thành thạo. Theo lãnh đạo tình huống, quản lý nên làm gì?", o: ["Chỉ dẫn kỹ người mới và trao quyền phù hợp cho người có năng lực", "Giao cùng mức tự chủ cho cả hai bất kể năng lực", "Không cần hỗ trợ ai", "Giám sát chặt người giỏi hơn người mới"], a: "A" },
      { q: "Benchmarking được sử dụng để làm gì?", o: ["Thay thế hoàn toàn kiểm toán", "Xây dựng sơ đồ tổ chức", "So sánh với chuẩn hoặc đơn vị tốt để tìm cơ hội cải tiến", "Chỉ lập kế hoạch thưởng"], a: "C" },
      { q: "Khi một quyết định có thể thử nghiệm với chi phí thấp trước khi mở rộng toàn bộ, nhà quản trị nên ưu tiên:", o: ["Triển khai toàn bộ ngay để tránh chậm trễ", "Thử nghiệm quy mô nhỏ và học từ kết quả", "Bỏ qua chỉ tiêu đánh giá", "Chỉ dựa vào kinh nghiệm quá khứ"], a: "B" },
      { q: "Theo tình huống trên, hành động nào phù hợp nhất?", o: ["Sa thải nhân viên ngay vì lợi nhuận giảm", "Chỉ yêu cầu tăng doanh thu mà không xem chi phí", "Tách tác động doanh thu và từng khoản chi phí, rồi tìm nguyên nhân", "Bỏ mục tiêu lợi nhuận"], a: "C" },
      { q: "Marketing triển khai khuyến mãi mà không thông báo kho vận, khiến cửa hàng thiếu hàng. Vấn đề tổ chức chủ yếu là gì?", o: ["Thiếu chuyên môn hóa", "Thiếu phối hợp ngang", "Tầm hạn quản trị quá hẹp", "Quá nhiều luân chuyển công việc"], a: "B" },
      { q: "Một mục tiêu tốt cần bảo đảm điều nào?", o: ["Càng chung chung càng linh hoạt", "Có thể đo lường, có thời hạn và phù hợp với mục tiêu cấp trên", "Chỉ quan tâm lợi ích của một bộ phận", "Không cần khả thi"], a: "B" },
      { q: "Một cửa hàng kiểm tra nhiệt độ tủ lạnh trước khi nhập thực phẩm. Đây là loại kiểm soát nào?", o: ["Kiểm soát trước", "Kiểm soát sau", "Kiểm soát chiến lược", "Kiểm soát tài chính"], a: "A" },
      { q: "CEO muốn chuyển doanh nghiệp từ bán hàng truyền thống sang đa kênh và cần tạo sự đồng thuận sâu rộng. Phong cách phù hợp nhất là gì?", o: ["Lãnh đạo chuyển đổi", "Lãnh đạo chỉ dựa trên kỷ luật", "Lãnh đạo không giao tiếp", "Lãnh đạo chỉ chú trọng nhiệm vụ hằng ngày"], a: "A" },
      { q: "Một công ty hứa thưởng lớn nhưng nhân viên cho rằng dù cố gắng cũng không thể đạt KPI. Theo Vroom, vấn đề chủ yếu nằm ở đâu?", o: ["Giá trị phần thưởng luôn bằng không", "Kỳ vọng nỗ lực tạo ra kết quả quá thấp", "Nhân viên thiếu nhu cầu xã hội", "Phong cách lãnh đạo quá dân chủ"], a: "B" },
      { q: "Một đội giao hàng tăng số đơn/người nhưng tỷ lệ khiếu nại và hoàn hàng cũng tăng. Điều này minh họa vấn đề gì?", o: ["KPI cục bộ tốt lên nhưng hiệu quả tổng thể có thể xấu đi", "Hệ thống kiểm soát chắc chắn thành công", "Năng suất tăng luôn đồng nghĩa chất lượng tăng", "Không cần đo chất lượng dịch vụ"], a: "A" },
      { q: "Chức năng điều khiển trong quản trị tập trung chủ yếu vào điều gì?", o: ["Thiết kế sơ đồ tổ chức", "Tác động đến con người để thực hiện mục tiêu", "Phân tích báo cáo tài chính", "Xác định thị trường mục tiêu"], a: "B" },
      { q: "Ban lãnh đạo quyết định thử nghiệm một mô hình cửa hàng mới và quy định: “Nếu sau sáu tháng doanh thu/cửa hàng thấp hơn X và tỷ lệ hoàn vốn thấp hơn Y thì dừng mở rộng.” Nội dung này có ý nghĩa chủ yếu là:", o: ["Xác định sứ mạng", "Xác định điều kiện để xem xét đảo ngược quyết định", "Xác định cơ cấu tổ chức", "Xác định tầm hạn quản trị"], a: "B" },
      { q: "Một thương hiệu cà phê không cố phục vụ toàn bộ thị trường mà tập trung vào một nhóm khách hàng hẹp với nhu cầu riêng biệt và thiết kế sản phẩm phù hợp nhóm đó. Theo Porter, đây là chiến lược:", o: ["Dẫn đầu về chi phí trên toàn thị trường", "Tập trung", "Hội nhập dọc", "Đa dạng hóa"], a: "B" },
      { q: "Masan xác định định hướng dài hạn xây dựng hệ sinh thái phục vụ nhu cầu tiêu dùng. Đây gần nhất với:", o: ["Hoạch định tác nghiệp", "Hoạch định chiến thuật", "Hoạch định chiến lược", "Kế hoạch sử dụng một lần"], a: "C" },
      { q: "Hai cửa hàng cùng đạt doanh thu 5 tỷ đồng/tháng. Cửa hàng A cần 20 nhân viên, cửa hàng B cần 15 nhân viên trong điều kiện tương đương. Có thể kết luận:", o: ["A có hiệu suất cao hơn", "B có hiệu suất cao hơn", "A có hiệu quả cao hơn", "B có hiệu quả thấp hơn"], a: "B" },
      { q: "Giám đốc khu vực của Highlands Coffee phải giải quyết xung đột nghiêm trọng giữa hai cửa hàng. Theo Mintzberg, đây chủ yếu là vai trò:", o: ["Người giám sát thông tin", "Người đại diện", "Người xử lý xáo trộn", "Người khởi xướng đổi mới"], a: "C" },
      { q: "Một hãng hàng không phải cạnh tranh không chỉ với hãng hàng không khác mà còn với tàu cao tốc trên một số tuyến. Tàu cao tốc được xem là:", o: ["Nhà cung cấp", "Đối thủ mới", "Sản phẩm thay thế", "Khách hàng"], a: "C" },
      { q: "Lãnh đạo giao dịch thường sử dụng công cụ nào?", o: ["Chỉ truyền cảm hứng bằng tầm nhìn", "Không thiết lập tiêu chuẩn", "Không đánh giá hiệu suất", "Mục tiêu, trách nhiệm và thưởng–phạt rõ ràng"], a: "D" },
      { q: "Một trưởng nhóm được mọi người tin tưởng vì luôn làm gương, dù không có quyền kỷ luật. Người này chủ yếu có quyền lực nào?", o: ["Cưỡng chế", "Chính thức", "Khen thưởng", "Tham chiếu"], a: "D" },
      { q: "Nguyên tắc thống nhất chỉ huy nhấn mạnh điều gì?", o: ["Mỗi nhân viên có một đầu mối chỉ huy trực tiếp rõ ràng", "Mọi quyết định đều do CEO phê duyệt", "Mỗi nhân viên phải quản lý một nhóm", "Mỗi bộ phận có cùng ngân sách"], a: "A" },
      { q: "Tỷ lệ giao đúng hạn mục tiêu 95%, thực tế 89%. Mức sai lệch là bao nhiêu?", o: ["Giảm 6% tương đối", "Giảm 6 đơn hàng", "Giảm 6 lần", "Thấp hơn 6 điểm phần trăm"], a: "D" },
      { q: "Hoạch định được hiểu phù hợp nhất là:", o: ["Kiểm tra nhân viên sau khi công việc hoàn thành", "Xác định mục tiêu và lựa chọn trước những hành động cần thiết để đạt mục tiêu", "Thiết kế sơ đồ tổ chức", "Giải quyết xung đột giữa nhân viên"], a: "B" },
      { q: "Theo chiến lược cạnh tranh tổng quát của Porter, doanh nghiệp tìm cách tạo ra giá trị khác biệt được khách hàng đánh giá cao đang theo đuổi:", o: ["Chiến lược khác biệt hóa", "Chiến lược dẫn đầu chi phí", "Chiến lược thu hẹp bắt buộc", "Chiến lược thanh lý"], a: "A" },
      { q: "Biện pháp nào phù hợp nhất để giảm nguy cơ tư duy nhóm?", o: ["Chỉ mời những người đồng quan điểm", "Chỉ định một người có nhiệm vụ phản biện các giả định của nhóm", "Không cho phép tranh luận", "Yêu cầu quyết định càng nhanh càng tốt"], a: "B" },
      { q: "Phương pháp Delphi có đặc điểm nổi bật nào?", o: ["Các chuyên gia nhất thiết phải tranh luận trực tiếp trong cùng phòng", "Thu thập ý kiến chuyên gia qua nhiều vòng, hạn chế ảnh hưởng trực tiếp giữa các cá nhân", "Chỉ dùng dữ liệu kế toán", "Không cần chuyên gia"], a: "B" },
      { q: "Một quyết định tốt nhưng kết quả cuối cùng xấu do biến cố bất ngờ ngoài khả năng dự báo cho thấy:", o: ["Chất lượng quyết định và kết quả thực tế luôn giống nhau", "Không nên đánh giá chất lượng quyết định chỉ bằng kết quả sau cùng", "Mọi quyết định có kết quả xấu đều là quyết định sai", "Không cần xem xét quy trình ra quyết định"], a: "B" },
      { q: "Khác biệt quan trọng giữa phân quyền và tập quyền là gì?", o: ["Số lượng nhân viên", "Nơi tập trung quyền ra quyết định", "Mức độ chuyên môn hóa", "Số lượng sản phẩm"], a: "B" },
      { q: "Một quản lý vùng phụ trách 40 cửa hàng nên không thể hỗ trợ kịp thời các cửa hàng trưởng. Vấn đề cần xem xét trước tiên là gì?", o: ["Chuyên môn hóa công việc", "Cơ cấu sản phẩm", "Chính thức hóa", "Tầm hạn quản trị"], a: "D" },
      { q: "Trước khi đầu tư, nhóm giả định dự án đã thất bại và yêu cầu mọi người nêu nguyên nhân có thể dẫn đến thất bại. Đây là kỹ thuật:", o: ["Phân tích trước thất bại", "Quản trị theo mục tiêu", "Phân tích BCG", "Ủy quyền"], a: "A" },
      { q: "Một startup 20 người có ít tầng quản lý, nhân viên chủ động ra quyết định. Đặc điểm nổi bật là gì?", o: ["Cơ cấu quan liêu", "Cơ cấu địa lý", "Cơ cấu phẳng", "Cơ cấu trực tuyến nhiều cấp"], a: "C" },
      { q: "Trong môi trường mơ hồ, khó khăn lớn nhất là:", o: ["Có quá nhiều dữ liệu chắc chắn", "Mục tiêu, vấn đề hoặc quan hệ nhân quả có thể chưa rõ", "Mọi xác suất đều đã biết", "Không có bất kỳ phương án nào"], a: "B" },
      { q: "Phát biểu nào mô tả đúng nhất sứ mạng của tổ chức?", o: ["Doanh thu tăng 20% trong năm tới", "Mở thêm 30 cửa hàng", "Lý do tồn tại và giá trị cơ bản mà tổ chức muốn tạo ra", "Đạt 50 đơn hàng mỗi nhân viên mỗi ngày"], a: "C" },
      { q: "Trong quá trình hoạch định, sau khi xác định mục tiêu, nhà quản trị cần đặc biệt chú ý:", o: ["Xác định tình thế và những thuận lợi, khó khăn", "Bỏ qua môi trường vì mục tiêu đã rõ", "Chỉ phân công nhân viên", "Chỉ kiểm tra kết quả"], a: "A" },
      { q: "Sau ba tháng triển khai chương trình bán hàng, Vinamilk so sánh doanh số thực tế với mục tiêu và điều chỉnh hoạt động. Đây chủ yếu là chức năng:", o: ["Hoạch định", "Tổ chức", "Điều khiển", "Kiểm soát"], a: "D" },
      { q: "Trụ sở yêu cầu duyệt mọi thay đổi lịch giao hàng, khiến các vùng phản ứng chậm. Biện pháp phù hợp nhất là gì?", o: ["Bỏ mọi quy trình kiểm soát", "Phân quyền điều chỉnh trong hạn mức rõ ràng", "Tăng thêm các cấp phê duyệt", "Giao mọi quyết định cho nhân viên kho"], a: "B" },
      { q: "Người dùng có thể dễ dàng chuyển từ một ứng dụng thanh toán sang ứng dụng khác mà gần như không tốn chi phí. Điều này làm tăng:", o: ["Quyền lực của nhà cung cấp", "Quyền lực của khách hàng", "Rào cản gia nhập ngành", "Quyền lực của cơ quan quản lý"], a: "B" },
      { q: "Một quy định mới làm tăng đáng kể chi phí tuân thủ của tất cả doanh nghiệp trong ngành. Trong SWOT của một doanh nghiệp, yếu tố này thường được xếp vào:", o: ["Điểm mạnh", "Điểm yếu", "Cơ hội", "Nguy cơ"], a: "D" },
      { q: "Cây quyết định hữu ích nhất khi:", o: ["Quyết định có các nhánh lựa chọn và kết quả phụ thuộc vào những sự kiện có thể xảy ra", "Chỉ có một kết quả chắc chắn", "Không cần xem xét trình tự quyết định", "Chỉ phân tích cơ cấu tổ chức"], a: "A" },
      { q: "Lắng nghe tích cực bao gồm hành vi nào?", o: ["Ngắt lời để đưa ngay giải pháp", "Chỉ nghe ý kiến của cấp trên", "Hỏi làm rõ và phản hồi để hiểu đúng", "Tránh trao đổi trực tiếp"], a: "C" }
    ]
  }
];

/* ==========================================================
   TRẠNG THÁI & PHẦN TỬ
   ========================================================== */
const LETTERS = ["A", "B", "C", "D"];
const $ = (sel) => document.querySelector(sel);

const screens = {
  home: $("#home"),
  quiz: $("#quiz"),
  result: $("#result")
};

const state = {
  exam: null,
  index: 0,
  answers: [],   // null = chưa làm, số 0–3 = phương án đã chọn
  busy: false    // đang chuyển cảnh
};

/* ==========================================================
   KHỞI TẠO
   ========================================================== */
function init() {
  renderHome();
  showScreen("home");

  $("#homeBtn").addEventListener("click", goHome);
  $("#prevBtn").addEventListener("click", () => move(-1));
  $("#nextBtn").addEventListener("click", () => move(1));
  $("#retryBtn").addEventListener("click", () => startExam(state.exam.id));
  $("#otherExamBtn").addEventListener("click", goHome);
  document.addEventListener("keydown", onKeydown);
}

/* ==========================================================
   MÀN CHỌN ĐỀ
   ========================================================== */
function renderHome() {
  const grid = $("#examGrid");
  grid.innerHTML = "";

  EXAMS.forEach((exam) => {
    const card = document.createElement("article");
    card.className = "exam-card";

    const icon = document.createElement("div");
    icon.className = "exam-icon";
    icon.textContent = String(exam.id).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = exam.name;

    const desc = document.createElement("p");
    desc.textContent = `${exam.questions.length} câu · trắc nghiệm 4 phương án`;

    const meta = document.createElement("ul");
    meta.className = "exam-meta";
    ["Có đáp án và từ khóa giải thích", "Tổng kết số câu đúng / sai"].forEach((t) => {
      const li = document.createElement("li");
      li.textContent = t;
      meta.appendChild(li);
    });

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "primary-btn";
    btn.textContent = "Bắt đầu ôn";
    btn.addEventListener("click", () => startExam(exam.id));

    card.append(icon, title, desc, meta, btn);
    grid.appendChild(card);
  });
}

/* ==========================================================
   ĐIỀU HƯỚNG MÀN HÌNH
   ========================================================== */
function showScreen(name) {
  Object.entries(screens).forEach(([key, el]) => {
    el.classList.toggle("active", key === name);
  });
  $("#homeBtn").classList.toggle("hidden", name === "home");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goHome() {
  if (state.busy) return;
  showScreen("home");
}

/* ==========================================================
   LÀM BÀI
   ========================================================== */
function startExam(id) {
  state.exam = EXAMS.find((e) => e.id === id);
  state.index = 0;
  state.busy = false;
  state.answers = new Array(state.exam.questions.length).fill(null);

  $("#examLabel").textContent = state.exam.name;
  showScreen("quiz");
  renderQuestion("none");
}

function renderQuestion(direction = "none") {
  const card = $("#questionCard");
  const total = state.exam.questions.length;

  const paint = () => {
    const item = state.exam.questions[state.index];
    const chosen = state.answers[state.index];

    $("#counter").textContent = `Câu ${state.index + 1} / ${total}`;
    $("#qNumber").textContent = `Câu ${state.index + 1}`;
    $("#qText").textContent = item.q;
    $("#progressBar").style.width = `${((state.index + 1) / total) * 100}%`;

    const wrap = $("#options");
    wrap.innerHTML = "";
    item.o.forEach((text, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option";

      const letter = document.createElement("span");
      letter.className = "letter";
      letter.textContent = LETTERS[i];

      const label = document.createElement("span");
      label.className = "otext";
      label.textContent = text;

      btn.append(letter, label);
      btn.addEventListener("click", () => choose(i));
      wrap.appendChild(btn);
    });

    if (chosen !== null) {
      paintOptions();
      showFeedback();
    } else {
      hideFeedback();
    }

    $("#prevBtn").disabled = state.index === 0;
    $("#nextBtn").disabled = chosen === null;
    $("#nextBtn").textContent =
      state.index === total - 1 ? "Xem kết quả 🏁" : "Câu tiếp theo →";

    state.busy = false;
  };

  if (direction === "none") {
    paint();
    playEnter(card, "fwd");
    return;
  }

  card.classList.add(direction === "fwd" ? "out-fwd" : "out-back");
  setTimeout(() => {
    card.classList.remove("out-fwd", "out-back");
    paint();
    playEnter(card, direction);
  }, 200);
}

function playEnter(card, direction) {
  card.classList.remove("in-fwd", "in-back");
  void card.offsetWidth; // khởi động lại animation
  card.classList.add(direction === "back" ? "in-back" : "in-fwd");
}

function choose(i) {
  const idx = state.index;
  if (state.answers[idx] !== null || state.busy) return;

  state.answers[idx] = i;
  paintOptions();
  showFeedback();
  $("#nextBtn").disabled = false;
}

function paintOptions() {
  const item = state.exam.questions[state.index];
  const chosen = state.answers[state.index];
  const correct = LETTERS.indexOf(item.a);

  [...$("#options").children].forEach((btn, i) => {
    btn.disabled = chosen !== null;
    btn.classList.toggle("selected", chosen === i);
    btn.classList.remove("correct", "wrong", "dim");

    if (chosen !== null) {
      if (i === correct) btn.classList.add("correct");
      else if (i === chosen) btn.classList.add("wrong");
      else btn.classList.add("dim");
    }
  });
}

function showFeedback() {
  const item = state.exam.questions[state.index];
  const chosen = state.answers[state.index];
  const correct = LETTERS.indexOf(item.a);
  const isRight = chosen === correct;

  const fb = $("#feedback");
  fb.className = `feedback ${isRight ? "ok" : "bad"}`;
  fb.innerHTML = "";

  const title = document.createElement("strong");
  title.textContent = isRight ? "✔ Chính xác!" : "✘ Chưa đúng";

  const text = document.createElement("p");
  text.textContent = isRight
    ? `Bạn đã chọn đúng đáp án ${LETTERS[correct]}.`
    : `Bạn chọn ${LETTERS[chosen]}. Đáp án đúng là ${LETTERS[correct]}: ${item.o[correct]}`;

  fb.append(title, text);
}

function hideFeedback() {
  const fb = $("#feedback");
  fb.className = "feedback hidden";
  fb.innerHTML = "";
}

function move(delta) {
  if (state.busy) return;
  const total = state.exam.questions.length;

  // Chỉ đi tiếp khi câu hiện tại đã được trả lời
  if (delta > 0 && state.answers[state.index] === null) return;

  // Câu cuối + bấm tiếp => sang màn tổng kết
  if (delta > 0 && state.index === total - 1) {
    finish();
    return;
  }

  const next = state.index + delta;
  if (next < 0 || next >= total) return;

  state.busy = true;
  state.index = next;
  renderQuestion(delta > 0 ? "fwd" : "back");
}

/* ==========================================================
   TỔNG KẾT
   ========================================================== */
function finish() {
  const questions = state.exam.questions;
  const total = questions.length;
  let correct = 0;
  const wrongs = [];

  questions.forEach((item, i) => {
    const correctIdx = LETTERS.indexOf(item.a);
    if (state.answers[i] === correctIdx) {
      correct++;
    } else {
      wrongs.push({ no: i + 1, item, chosen: state.answers[i], correctIdx });
    }
  });

  const wrong = total - correct;
  const pct = Math.round((correct / total) * 100);

  $("#scoreRing").style.setProperty("--deg", `${pct * 3.6}deg`);
  $("#scorePct").textContent = `${pct}%`;
  $("#resultTitle").textContent =
    pct >= 85 ? "Xuất sắc! Bạn đã nắm vững đề này"
    : pct >= 65 ? "Khá tốt! Ôn thêm các câu sai nhé"
    : pct >= 50 ? "Đạt yêu cầu, cần ôn lại thêm"
    : "Cần ôn lại kỹ hơn";

  $("#correctCount").textContent = correct;
  $("#wrongCount").textContent = wrong;
  $("#totalCount").textContent = total;

  const list = $("#wrongList");
  list.innerHTML = "";

  if (wrongs.length === 0) {
    const li = document.createElement("li");
    li.className = "perfect";
    li.textContent = "Không có câu nào sai, tuyệt vời! 🎉";
    list.appendChild(li);
  } else {
    wrongs.forEach((w) => {
      const li = document.createElement("li");

      const q = document.createElement("div");
      q.className = "wq";
      q.textContent = `Câu ${w.no}. ${w.item.q}`;

      const a = document.createElement("div");
      a.className = "wa";
      a.textContent = `Bạn chọn: ${LETTERS[w.chosen]} · Đáp án đúng: ${LETTERS[w.correctIdx]}. ${w.item.o[w.correctIdx]}`;

      li.append(q, a);
      list.appendChild(li);
    });
  }

  showScreen("result");
}

/* ==========================================================
   PHÍM TẮT
   ========================================================== */
function onKeydown(e) {
  if (!screens.quiz.classList.contains("active")) return;
  if (state.busy) return;

  const key = e.key.toUpperCase();
  const idx = state.index;

  if (["A", "B", "C", "D"].includes(key) && state.answers[idx] === null) {
    choose(LETTERS.indexOf(key));
  } else if (e.key === "ArrowRight") {
    move(1);
  } else if (e.key === "ArrowLeft") {
    move(-1);
  }
}

document.addEventListener("DOMContentLoaded", init);