export type NavItem = {
 id: string;
 code: string;
 label: string;
 summary?: string;
};

export const navItems: NavItem[] = [
 {
 id: "dan-nhap",
 code: "Mở",
 label: "Dẫn nhập",
 summary: "Khung vấn đề, phương pháp và mục tiêu nghiên cứu"
 },
 {
 id: "phan-1",
 code: "I",
 label: "Nền tảng mặc khải",
 summary: "Căn tính Chúa Thánh Thần trong Kinh Thánh và giáo lý"
 },
 {
 id: "phan-2",
 code: "II",
 label: "Cấu trúc ân sủng",
 summary: "Phân định ơn thánh hóa và đặc sủng"
 },
 {
 id: "phan-3",
 code: "III",
 label: "Bảy ơn Thánh Thần",
 summary: "Các động lực chuyển hóa nội tâm"
 },
 {
 id: "phan-4",
 code: "IV",
 label: "Hoa trái Thần Khí",
 summary: "Tiêu chí hiện sinh để kiểm chứng kinh nghiệm thiêng liêng"
 },
 {
 id: "phan-5",
 code: "V",
 label: "Chiều kích cầu nguyện",
 summary: "Các thực hành linh đạo và chiêm niệm"
 },
 {
 id: "phan-6",
 code: "VI",
 label: "Mầu nhiệm Vượt Qua",
 summary: "Đọc thân phận hữu hạn dưới ánh sáng Thánh Linh"
 },
 {
 id: "phan-7",
 code: "VII",
 label: "Chứng từ hiện sinh",
 summary: "Dữ kiện mục vụ từ đời sống thường nhật"
 },
 {
 id: "phan-8",
 code: "VIII",
 label: "Khung dữ liệu cập nhật",
 summary: "Bổ sung số liệu định lượng và hàm ý học thuật"
 },
 {
 id: "ket-luan",
 code: "K",
 label: "Kết luận",
 summary: "Tổng hợp luận điểm và định hướng phân định"
 },
 {
 id: "nguon-trich-dan",
 code: "T",
 label: "Nguồn trích dẫn",
 summary: "Danh mục tài liệu và nguồn số liệu"
 }
];
