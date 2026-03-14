import React from "react";
import { SectionHeading } from "../Shared/SectionHeading";
import { DataTable } from "../Shared/DataTable";

type SymbolRow = {
 symbol: React.ReactNode;
 meaning: React.ReactNode;
 experience: React.ReactNode;
 source: React.ReactNode;
};

export function Part1Foundation() {
 const symbolRows: SymbolRow[] = [
 {
 symbol: "Nước (Water)",
 meaning:
 "Biểu thị hành động thanh tẩy trong Bí tích Rửa Tội, khơi nguồn mạch sự sống mới và làm thỏa cơn khát tâm linh.",
 experience:
 "Tín hữu cảm nghiệm sự tươi mát nội tâm, sự gột rửa hoàn toàn khỏi tội lỗi nguyên thủy và tội cá nhân, cùng với sự tái sinh để trở thành một thụ tạo mới.",
 source: "1"
 },
 {
 symbol: "Lửa (Fire)",
 meaning:
 "Diễn tả năng lượng biến đổi mạnh mẽ, sức mạnh thanh luyện cặn bã tội lỗi và ngọn lửa nhiệt huyết tông đồ không thể dập tắt.",
 experience:
 "Cảm nghiệm một sự thôi thúc mãnh liệt từ bên trong, lòng can đảm phi thường để làm chứng cho chân lý, và một tình yêu rực cháy dành cho Thiên Chúa và tha nhân.",
 source: "1"
 },
 {
 symbol: "Chim Bồ Câu (Dove)",
 meaning:
 "Gợi lên sự bình an, sự tinh tuyền, vô tội và sự hòa giải giữa Thiên Chúa với nhân loại (như trong thời hồng thủy của Nô-ê).",
 experience:
 "Trải nghiệm sự tĩnh lặng nội tâm thẳm sâu, sự dẫn dắt nhẹ nhàng, không cưỡng ép của ân sủng, và niềm hy vọng phục hồi giữa những nghịch cảnh tăm tối nhất.",
 source: "1"
 },
 {
 symbol: "Gió / Thần Khí (Wind)",
 meaning:
 "Thể hiện quyền năng vô hình, tự do tuyệt đối và sức mạnh không thể kìm hãm hay dự đoán của Thiên Chúa.",
 experience:
 "Cảm nghiệm một sự thúc đẩy đột ngột giúp vượt qua sự sợ hãi, phá vỡ các rào cản nội tâm và sự trì trệ của thói quen tội lỗi.",
 source: "2"
 },
 {
 symbol: "Việc Xức Dầu (Anointing)",
 meaning:
 "Đồng hóa với chính bản thể Chúa Thánh Thần, biểu trưng cho sự thánh hiến trọn vẹn, sự chữa lành vết thương tâm hồn và ban sức mạnh thiêng liêng.",
 experience:
 "Sự cảm nhận rõ rệt về việc được tuyển chọn, được trao quyền (trong Bí tích Thêm Sức) và được xoa dịu nỗi đau (trong Bí tích Xức dầu Bệnh nhân).",
 source: "1"
 },
 {
 symbol: "Áng Mây / Ánh Sáng (Cloud/Light)",
 meaning:
 "Mặc khải sự vinh quang thiêng liêng, vừa siêu việt che khuất tầm nhìn phàm nhân, vừa nội tại soi đường chỉ lối.",
 experience:
 "Cảm nghiệm sự soi sáng trí tuệ vượt bậc, xua tan sự tăm tối của vô minh, lầm lạc và sự nghi ngờ về đức tin.",
 source: "1"
 },
 {
 symbol: "Ấn Tín / Ngón Tay (Seal/Finger)",
 meaning:
 "Chỉ dấu ấn không thể phai mờ (ấn tín thiêng liêng) của Thiên Chúa trên linh hồn, khẳng định quyền sở hữu và bảo vệ tuyệt đối.",
 experience:
 "Cảm nghiệm sự thuộc về Thiên Chúa một cách trọn vẹn, sự kiên vững không thể lay chuyển trước những cuộc tấn công của ma quỷ.",
 source: "1"
 }
 ];

 return (
 <section id="phan-1" className="section-shell scroll-mt-24">
 <SectionHeading
 eyebrow="Phần 1"
 title="Nền Tảng Mặc Khải, Căn Tính và Đặc Tính Thần Học Của Chúa Thánh Thần"
 />

 <div className="prose-body text-slate-800">
 <p>
 Để có thể cảm nghiệm chân thực về một thực tại thiêng liêng siêu việt,
 người tín hữu trước hết cần phải được trang bị một nền tảng tri thức
 thần học vững chắc về thực tại đó, tránh rơi vào những khuynh hướng chủ
 quan duy cảm. Theo Giáo lý Hội thánh Công giáo, đặc biệt được trình bày
 chi tiết từ số 683 đến 747, Chúa Thánh Thần được định nghĩa một cách
 minh nhiên và dứt khoát là Ngôi thứ Ba trong Ba Ngôi Thiên Chúa, đồng
 bản thể, đồng uy quyền và vinh quang với Chúa Cha và Chúa Con.1 Ngài
 phát xuất từ Chúa Cha và Chúa Con, tạo nên một sự hiệp thông nội tại
 hoàn hảo trong mầu nhiệm Ba Ngôi.1
 </p>

 <h3 className="heading-serif mt-8 text-xl font-semibold text-midnight">
 1.1. Danh Xưng, Căn Tính và Ý Nghĩa Thần Học
 </h3>
 <p className="mt-3">
 Sự nhận biết và cảm nghiệm về Chúa Thánh Thần trước hết đi qua các danh
 xưng mà Kinh Thánh và Truyền thống đã cẩn trọng sử dụng. Những danh xưng
 này đóng vai trò như những nhịp cầu nhận thức luận, nối kết giữa tâm trí
 hữu hạn của loài người và bản thể vô hạn của Thiên Chúa. Các danh xưng
 chính thức của Ngài bao gồm &quot;Đấng ban Sự Sống&quot;
 (Vivificator), &quot;Đấng Bào Chữa&quot; (Paraclete),
 &quot;Đấng An Ủi&quot;, và &quot;Thần Chân Lý&quot;.1 Mỗi danh xưng
 này không chỉ là những nhãn mác ngôn ngữ học, mà thực sự mặc khải một
 chiều kích riêng biệt trong sứ mạng cứu độ học và vai trò đồng hành
 thực tiễn của Ngài đối với nhân loại. Với tư cách là Đấng Bào Chữa,
 Ngài không ngừng đứng ra bênh vực con người trước những cáo buộc của ác
 thần và sự phán xét của lương tâm. Với tư cách là Thần Chân Lý, Ngài
 liên tục soi sáng lý trí con người để họ không bị lầm lạc giữa những
 triết thuyết thế gian, dẫn dắt Giáo hội tiến sâu vào sự thật toàn vẹn.1
 </p>

 <h3 className="heading-serif mt-8 text-xl font-semibold text-midnight">
 1.2. Hiện Tượng Học Qua Các Biểu Tượng Của Thần Khí
 </h3>
 <p className="mt-3">
 Bên cạnh các danh xưng mang tính khái niệm, Kinh Thánh và truyền thống
 phụng vụ của Giáo hội đã sử dụng một hệ thống các biểu tượng vật lý
 phong phú để diễn tả cách thức hoạt động vô hình của Chúa Thánh Thần.
 Những biểu tượng này cung cấp một cơ sở hiện tượng học, giúp con người
 có thể &quot;cảm nghiệm&quot; Ngài thông qua việc loại suy từ các trải
 nghiệm giác quan của thế giới tự nhiên. Mỗi biểu tượng mang một sức
 nặng thần học riêng, phản ánh những khía cạnh khác nhau của sự can thiệp
 thần linh vào lịch sử nhân sinh.
 </p>

 <DataTable<SymbolRow>
 caption="Biểu Tượng Kinh Thánh, Ý Nghĩa Thần Học, Cách Thức Tác Động và Cảm Nghiệm, Nguồn Tham Chiếu"
 columns={[
 { key: "symbol", label: "Biểu Tượng Kinh Thánh" },
 { key: "meaning", label: "Ý Nghĩa Thần Học Cốt Lõi" },
 {
 key: "experience",
 label: "Cách Thức Tác Động và Cảm Nghiệm Trong Đời Sống Tín Hữu"
 },
 { key: "source", label: "Nguồn", variant: "citation" }
 ]}
 rows={symbolRows}
 mobileCardTitleKey="symbol"
 />

 <h3 className="heading-serif mt-10 text-xl font-semibold text-midnight">
 1.3. Động Lực Lịch Sử Cứu Độ và Đỉnh Cao Biến Cố Ngũ Tuần
 </h3>
 <p className="mt-3">
 Cảm nghiệm về Chúa Thánh Thần hoàn toàn không phải là một sự kiện phi
 lịch sử hay một sự thăng hoa tách rời khỏi thực tại nhân loại. Trái
 lại, nó được đan dệt một cách chặt chẽ và logic vào toàn bộ dòng chảy
 của Lịch sử Cứu độ. Trong thời kỳ Cựu Ước, sự hiện diện của Ngài xuất
 hiện vào những thời khắc mang tính quyết định để chuẩn bị cho giao ước
 mới: từ lúc Thần Khí bay lượn trên mặt nước trong công trình tạo dựng
 vũ trụ, cho đến khi Thiên Chúa hứa ban Đấng Cứu Độ, và trong các cuộc
 thần hiện để dẫn dắt, thanh tẩy dân Israel qua lời các ngôn sứ.1
 </p>
 <p>
 Sứ mạng của Chúa Thánh Thần đạt đến mức độ sung mãn khi kết hợp hoàn
 toàn với sứ mạng của Chúa Kitô. Từ giây phút Nhập thể mầu nhiệm trong
 cung lòng Trinh nữ Maria cho đến cuộc Thương Khó và Phục sinh vinh hiển,
 toàn bộ đời sống của Chúa Kitô trên trần thế đều được hướng dẫn và duy
 trì bởi Thánh Thần.1 Một minh chứng điển hình là trong biến cố Chúa
 Giêsu chịu phép rửa tại sông Jordan, sự xuất hiện của Thánh Thần dưới
 hình chim bồ câu cùng với tiếng phán xác nhận của Chúa Cha không chỉ là
 một mặc khải trọn vẹn về mầu nhiệm Ba Ngôi, mà còn thiết lập một không
 gian thiêng liêng đặc biệt để nhân loại bắt đầu bước vào mối tương quan
 làm con cái Thiên Chúa.1 Đức Thánh Cha Phanxicô đã nhấn mạnh rằng, việc
 chiêm ngắm biến cố này nhắc nhở các Kitô hữu về sự mật thiết của tình
 yêu Thiên Chúa, mời gọi họ sống đúng với phẩm giá của những người con
 được Người Cha nhân lành đồng hành trong mọi bước đi.4
 </p>
 <p>
 Đỉnh cao của sự trao ban Thánh Thần cho toàn thể nhân loại, đánh dấu sự
 khai sinh của Giáo hội, diễn ra vào Lễ Ngũ Tuần, đúng năm mươi ngày sau
 biến cố Phục Sinh.5 Sự kiện này đánh dấu việc Chúa Thánh Thần hiện xuống
 trên các Tông đồ dưới dạng những hình lưỡi lửa, ban cho họ một ơn đặc
 biệt là &quot;nói các thứ tiếng khác&quot; (Cv 2,4).5 Về mặt thần học
 và xã hội học tôn giáo, ý nghĩa sâu xa của biến cố ngôn ngữ này là sự
 đảo ngược lại hoàn toàn thảm họa tháp Babel trong Cựu Ước. Nếu như tại
 Babel, sự kiêu ngạo của con người dẫn đến sự nhầm lẫn ngôn ngữ và phân
 tán các dân tộc, thì tại phòng Tiệc Ly ngày Lễ Ngũ Tuần, sự quy phục
 dưới tác động của Chúa Thánh Thần đã mang lại sự hợp nhất vạn vật và
 liên kết mọi nền văn hóa, dân tộc vào trong một thân thể duy nhất là
 Giáo hội phổ quát của Chúa Kitô.1
 </p>
 <p>
 Chính nhờ ơn huệ tuôn tràn của Thánh Thần trong ngày đó, tâm trí và cõi
 lòng của đám đông người nghe đã được mở ra để đón nhận lời công bố về
 Đức Kitô Phục Sinh qua bài giảng hùng hồn tiên khởi của thánh Phêrô. Sự
 tác động này mạnh mẽ đến mức làm nhiều người &quot;cảm động trong
 lòng&quot; và lập tức ăn năn, dẫn đến việc khoảng ba ngàn người đã chịu
 phép báp-têm ngay trong ngày hôm đó.5 Từ khoảnh khắc lịch sử này trở đi,
 mọi tín hữu qua Bí tích Rửa tội bằng nước và Thánh Linh đều được dự phần
 vào sự sống thiêng liêng, trở thành đền thờ sống động của Ngài, bắt đầu
 một tiến trình bước đi theo Thần Khí.6
 </p>
 </div>
 </section>
 );
}


