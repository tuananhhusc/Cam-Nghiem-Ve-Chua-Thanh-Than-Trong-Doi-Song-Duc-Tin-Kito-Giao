import React from "react";
import { SectionHeading } from "../Shared/SectionHeading";
import { ScriptureQuote } from "../Shared/ScriptureQuote";
import { DataTable } from "../Shared/DataTable";

type FruitsRow = {
 tradition: React.ReactNode;
 count: React.ReactNode;
 list: React.ReactNode;
 impact: React.ReactNode;
 source: React.ReactNode;
};

export function Part4Fruits() {
 const rows: FruitsRow[] = [
 {
 tradition:
 "Bản tiếng Hy Lạp Cổ / Hầu hết các bản dịch hiện đại (Dựa trên Thư gửi tín hữu Galata 5,22-23)",
 count: "9 Hoa trái",
 list: (
 <ol className="list-decimal pl-5 space-y-1">
 <li>Tình yêu (Bác ái)</li>
 <li>Hoan lạc (Vui mừng)</li>
 <li>Bình an</li>
 <li>Nhẫn nhục</li>
 <li>Nhân từ</li>
 <li>Lương thiện</li>
 <li>Trung tín</li>
 <li>Hiền hòa</li>
 <li>Tự chủ</li>
 </ol>
 ),
 impact:
 "Thể hiện mạnh mẽ qua cách đối xử tử tế với gia đình, bạn bè và xã hội. Giúp tín hữu khả năng lắng nghe, sẻ chia và đồng cảm. Nó là động lực để làm chứng cho đức tin thông qua lối sống nhân ái, vượt qua các cám dỗ vật chất và tham vọng cá nhân của thời đại. Biểu thị một cuộc đời liên tục hướng về sự sống đời đời.",
 source: "10"
 },
 {
 tradition:
 "Bản Vulgata (tiếng Latinh) / Bản Douay-Rheims / Truyền thống Giáo lý Công giáo cổ điển",
 count: "12 Hoa trái",
 list: (
 <div className="space-y-3">
 <p>Bổ sung thêm 3 hoa trái đặc thù so với bản 9:</p>
 <ol className="list-decimal pl-5 space-y-1" start={10}>
 <li>Khiêm nhu</li>
 <li>Tiết độ (hoặc Quảng đại)</li>
 <li>Trong sạch (Thanh khiết)</li>
 </ol>
 </div>
 ),
 impact:
 "Làm sâu sắc hơn chiều kích kỷ luật cá nhân và đời sống khổ chế. Khiêm nhu giúp kìm hãm sự kiêu ngạo và nóng giận; Tiết độ làm phát sinh sự chừng mực, cân bằng trong hành động bề ngoài; Trong sạch giúp chế ngự những dục vọng bất chính, giữ gìn thân xác và tâm hồn như đền thờ thiêng liêng.",
 source: "10"
 }
 ];

 return (
 <section id="phan-4" className="section-shell scroll-mt-24">
 <SectionHeading
 eyebrow="Phần 4"
 title="Quả Ngọt Của Thần Khí - Những Bằng Chứng Hiện Sinh Của Sự Trưởng Thành Tâm Linh"
 />

 <div className="prose-body text-slate-800">
 <p>
 Nếu Bảy Ơn Chúa Thánh Thần là những hạt giống siêu nhiên được Thiên Chúa
 ân cần gieo vào mảnh đất linh hồn, thì &quot;Hoa trái của Thần
 Khí&quot; chính là kết quả tất yếu và trọn vẹn trổ sinh từ những hạt
 giống đó khi người tín hữu tích cực cộng tác với ân sủng. Việc cảm
 nghiệm Chúa Thánh Thần một cách chân thực nhất, an toàn nhất, không nằm
 ở những thị kiến siêu nhiên kỳ bí hay những hiện tượng ngất trí, mà nằm
 ở sự biến đổi nhân cách ổn định thể hiện qua các hoa trái này. Chúa
 Giêsu đã thiết lập một nguyên tắc nhận diện sự hiện diện của Thần Khí
 hết sức rõ ràng qua câu nói: &quot;Cứ xem họ sinh hoa quả nào, thì biết
 họ là ai&quot; (Mt 7,16).10 Mọi hành động, lời nói và suy nghĩ hằng ngày
 chính là thước đo sống động nhất để kiểm chứng sự hiện diện của Thần
 Khí.
 </p>

 <ScriptureQuote
 quote="Cứ xem họ sinh hoa quả nào, thì biết họ là ai"
 reference="Mt 7,16"
 />

 <p>
 Sự xuất hiện dồi dào của các hoa trái này là dấu chỉ chắc chắn cho thấy
 một người đã quyết tâm từ bỏ các ham muốn dục vọng của xác thịt, dẹp bỏ
 cái tôi cá nhân tự cao (&quot;ý riêng&quot;) để mở lòng cho ân sủng tự
 do hoạt động.10 Các hoa trái này được Sách Giáo lý định nghĩa là
 &quot;những điều thiện hảo&quot;, đóng vai trò như những &quot;hoa quả
 đầu mùa của vinh quang vĩnh cửu&quot;, mang lại sự phong phú thiêng
 liêng dạt dào cho đời sống hiện tại, giúp con người tiến gần đến sự hoàn
 thiện của đức tin.10
 </p>
 <p>
 Về phương diện lịch sử thần học, văn bản Kinh Thánh và truyền thống chú
 giải, đã có một số cuộc thảo luận và sự khác biệt thú vị về số lượng
 chính xác của các hoa trái này. Sự khác biệt này không hàm ý một sự mâu
 thuẫn tín lý, mà phản ánh những phương pháp phiên dịch và truyền thống
 chú giải phong phú qua các thời kỳ.10
 </p>

 <h3 className="heading-serif mt-8 text-xl font-semibold text-midnight">
 Bảng Phân Tích Hiện Tượng Học Các Hoa Trái Của Chúa Thánh Thần
 </h3>

 <DataTable<FruitsRow>
 caption="Truyền Thống / Bản Dịch, Số lượng, Danh sách, Hệ quả, Nguồn"
 columns={[
 { key: "tradition", label: "Truyền Thống / Bản Dịch Kinh Thánh" },
 { key: "count", label: "Số Lượng Hoa Trái" },
 { key: "list", label: "Danh Sách Các Hoa Trái Trổ Sinh" },
 {
 key: "impact",
 label: "Hệ Quả Thực Tiễn và Chiều Kích Cảm Nghiệm Trong Đời Sống"
 },
 { key: "source", label: "Nguồn tham chiếu", variant: "citation" }
 ]}
 rows={rows}
 mobileCardTitleKey="tradition"
 />

 <p className="mt-6">
 Sự khác biệt giữa danh sách 9 hay 12 hoa trái tuyệt đối không được hiểu
 theo nghĩa loại trừ lẫn nhau (không có bản nào là &quot;đúng&quot; hay
 &quot;sai&quot; tuyệt đối), mà là một sự mở rộng ngữ nghĩa để diễn giải
 trọn vẹn hơn sự phong phú vô tận của Thần Khí.10 Những đức tính này
 chính là bằng chứng xác thực nhất minh chứng cho việc một cá nhân thực
 sự đang &quot;bước đi theo Thánh Linh&quot; (Gal 5:16) để sống một cách
 xứng đáng với sự dâng mình.6
 </p>
 </div>
 </section>
 );
}


