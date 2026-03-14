import React from "react";
import { SectionHeading } from "../Shared/SectionHeading";
import { DataTable } from "../Shared/DataTable";

type EvidenceRow = {
 indicator: React.ReactNode;
 value: React.ReactNode;
 interpretation: React.ReactNode;
 source: React.ReactNode;
};

export function Part8DataContext() {
 const rows: EvidenceRow[] = [
 {
 indicator: "Quy mô Công giáo toàn cầu (2022-2023)",
 value:
 "Dân số Công giáo toàn cầu tăng 1,15%, từ khoảng 1,39 tỷ lên 1,406 tỷ người. Châu Phi chiếm 20%, châu Á khoảng 11% tổng số tín hữu.",
 interpretation:
 "Động lực tăng trưởng của Giáo hội toàn cầu đang dịch chuyển mạnh sang Nam bán cầu. Khi đọc hiện tượng học về Thánh Linh, cần đặt trọng tâm nhiều hơn vào bối cảnh châu Phi - châu Á, nơi nhịp sống Giáo hội đang năng động nhất.",
 source: "21"
 },
 {
 indicator: "Cân bằng mục vụ và nhân sự (2023)",
 value:
 "Linh mục: 406.996 (giảm 734, tương đương -0,2%). Phó tế vĩnh viễn: 51.433 (tăng 2,6%). Nữ tu khấn dòng: 589.423 (giảm 1,6%).",
 interpretation:
 "Dữ liệu cho thấy áp lực mục vụ là có thật: số tín hữu vẫn tăng trong khi nguồn nhân lực truyền thống giảm. Điều này làm nổi bật vai trò của đặc sủng giáo dân, phó tế và các mô hình cộng tác mục vụ mới.",
 source: "21"
 },
 {
 indicator: "Bối cảnh tôn giáo tại Việt Nam (Tổng điều tra 2019)",
 value:
 "Có 13,2 triệu người xác định có tôn giáo (13,7% dân số). Công giáo là tôn giáo có số tín đồ lớn nhất: 5,9 triệu người, tương đương 44,6% số người có tôn giáo và 6,1% dân số cả nước.",
 interpretation:
 "Với quy mô này, các thực hành linh đạo Thánh Linh tại Việt Nam cần được nghiên cứu như một hiện tượng xã hội - mục vụ có ảnh hưởng thực chất, không chỉ là kinh nghiệm cá nhân rời rạc.",
 source: "22"
 },
 {
 indicator: "Dịch chuyển tôn giáo toàn cầu (2010-2020)",
 value:
 "Kitô giáo vẫn lớn nhất (2,3 tỷ; 28,8%) nhưng giảm 1,8 điểm phần trăm. Hồi giáo tăng lên 2,0 tỷ (25,6%). Nhóm không tôn giáo đạt 1,9 tỷ (24,2%).",
 interpretation:
 "Trong môi trường đa nguyên và thế tục hóa mạnh hơn, chứng tá đời sống thánh thiện, bác ái và đối thoại văn hóa trở thành tiêu chí then chốt để kiểm chứng tính xác thực của mọi kinh nghiệm thiêng liêng.",
 source: "23"
 }
 ];

 return (
 <section id="phan-8" className="section-shell scroll-mt-24">
 <SectionHeading
 eyebrow="Phần 8"
 title="Khung Dữ Liệu Cập Nhật Và Hàm Ý Học Thuật"
 subtitle="Bổ sung bằng chứng định lượng để nâng độ tin cậy cho phân tích thần học"
 />

 <div className="prose-body text-slate-800">
 <p>
 Nhằm đưa báo cáo tiến gần hơn với chuẩn trình bày học thuật, phần này bổ sung
 một lớp dữ liệu định lượng từ các nguồn thống kê chính thức, bên cạnh trục
 phân tích Kinh Thánh - giáo huấn - linh đạo đã trình bày ở các phần trước.
 Cách tiếp cận này giúp tránh hai cực đoan: duy cảm tôn giáo (không kiểm chứng)
 và duy thống kê (không thần học).
 </p>
 <p>
 Về phương pháp, báo cáo sử dụng nguyên tắc &quot;đọc hai chiều&quot;:
 từ dữ liệu xã hội để nhận diện bối cảnh mục vụ, và từ thần học để diễn giải ý
 nghĩa cứu độ của bối cảnh ấy. Nhờ đó, kinh nghiệm về Chúa Thánh Thần không chỉ
 được mô tả như một cảm xúc chủ quan, mà còn được định vị trong các biến chuyển
 có thể quan sát được của đời sống Giáo hội và xã hội.
 </p>

 <DataTable<EvidenceRow>
 caption="Bảng tổng hợp số liệu mới (đối chiếu các nguồn 2025-2026)"
 columns={[
 { key: "indicator", label: "Chỉ báo" },
 { key: "value", label: "Số liệu chính" },
 { key: "interpretation", label: "Hàm ý thần học - mục vụ" },
 { key: "source", label: "Nguồn", variant: "citation" }
 ]}
 rows={rows}
 mobileCardTitleKey="indicator"
 />

 <p className="mt-6">
 Từ bình diện hiện tượng học, dữ liệu cho thấy một điểm nhất quán quan trọng:
 mọi chuyển động thiêng liêng đích thực đều phải quy chiếu về hiệu quả xây dựng
 cộng đoàn, gia tăng năng lực phục vụ và củng cố hy vọng cánh chung. Đây cũng là
 tiêu chuẩn giúp phân định giữa kinh nghiệm thần linh chân thực và các biểu hiện
 tôn giáo nhất thời, cảm tính hoặc thiên lệch cá nhân.
 </p>
 </div>
 </section>
 );
}

