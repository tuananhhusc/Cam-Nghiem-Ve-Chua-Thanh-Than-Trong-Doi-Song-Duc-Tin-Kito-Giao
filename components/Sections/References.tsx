import React from "react";
import { SectionHeading } from "../Shared/SectionHeading";

type RefItem = {
 id: number;
 label: string;
 url: string;
 category: "theology" | "pastoral" | "data";
};

const references: RefItem[] = [
 {
 id: 1,
 label:
 "Sách Giáo lý Hội Thánh Công giáo, phần về Chúa Thánh Thần (các số 683-747), truy cập ngày 14/03/2026.",
 url: "https://www.vatican.va/archive/ENG0015/_INDEX.HTM",
 category: "theology"
 },
 {
 id: 2,
 label:
 "Sách Giáo lý Hội Thánh Công giáo, Bảy ơn Chúa Thánh Thần (số 1830-1831), truy cập ngày 14/03/2026.",
 url: "https://www.vatican.va/archive/ENG0015/_INDEX.HTM",
 category: "theology"
 },
 {
 id: 3,
 label:
 "HĐGM Việt Nam, Giáo lý về Chúa Thánh Thần và hiền thê (Bài 12: cầu nguyện), đăng ngày 06/11/2024, truy cập ngày 14/03/2026.",
 url: "https://hdgmvietnam.com/chi-tiet/giao-ly-ve-chua-thanh-than-va-hien-the-06112024-bai-12---chua-thanh-than-va-loi-cau-nguyen-cua-nguoi-kito-huu",
 category: "theology"
 },
 {
 id: 4,
 label:
 "VietCatholic, bản tin huấn từ Đức Thánh Cha về bí tích Rửa Tội, truy cập ngày 14/03/2026.",
 url: "https://vietcatholic.net/News/Html/293696.htm",
 category: "theology"
 },
 {
 id: 5,
 label:
 "USCCB, The Acts of the Apostles, chương 2 (biến cố Ngũ Tuần), truy cập ngày 14/03/2026.",
 url: "https://bible.usccb.org/bible/acts/2",
 category: "theology"
 },
 {
 id: 6,
 label:
 "Sách Giáo lý Hội Thánh Công giáo, phần Bí tích Rửa Tội (đặc biệt các số 1262-1274), truy cập ngày 14/03/2026.",
 url: "https://www.vatican.va/archive/ENG0015/_INDEX.HTM",
 category: "theology"
 },
 {
 id: 7,
 label:
 "Thánh Gioan Phaolô II, thông điệp Dominum et Vivificantem (1986), truy cập ngày 14/03/2026.",
 url: "https://www.vatican.va/content/john-paul-ii/en/encyclicals/documents/hf_jp-ii_enc_18051986_dominum-et-vivificantem.html",
 category: "theology"
 },
 {
 id: 8,
 label:
 "Sách Giáo lý Hội Thánh Công giáo, phần về đặc sủng (số 799-801), truy cập ngày 14/03/2026.",
 url: "https://www.vatican.va/archive/ENG0015/_INDEX.HTM",
 category: "theology"
 },
 {
 id: 9,
 label:
 "Sách Giáo lý Hội Thánh Công giáo, trình bày Bảy ơn Chúa Thánh Thần (số 1831), truy cập ngày 14/03/2026.",
 url: "https://www.vatican.va/archive/ENG0015/_INDEX.HTM",
 category: "theology"
 },
 {
 id: 10,
 label:
 "Sách Giáo lý Hội Thánh Công giáo, các hoa trái của Chúa Thánh Thần (số 1832), truy cập ngày 14/03/2026.",
 url: "https://www.vatican.va/archive/ENG0015/_INDEX.HTM",
 category: "theology"
 },
 {
 id: 11,
 label:
 "Công giáo.org, tổng hợp truyền thống 12 hoa quả Chúa Thánh Thần, truy cập ngày 14/03/2026.",
 url: "https://www.conggiao.org/12-hoa-qua-chua-thanh-than/",
 category: "theology"
 },
 {
 id: 12,
 label:
 "Sách Giáo lý Hội Thánh Công giáo, Chúa Thánh Thần dạy cầu nguyện (số 2670-2672), truy cập ngày 14/03/2026.",
 url: "https://www.vatican.va/archive/ENG0015/_INDEX.HTM",
 category: "theology"
 },
 {
 id: 13,
 label:
 "Đức Bênêđictô XVI, tông huấn Verbum Domini (2010), các số 86-87 về Lectio Divina, truy cập ngày 14/03/2026.",
 url: "https://www.vatican.va/content/benedict-xvi/en/apost_exhortations/documents/hf_ben-xvi_exh_20100930_verbum-domini.html",
 category: "theology"
 },
 {
 id: 14,
 label:
 "HĐGM Việt Nam, bản dịch bài giảng Thứ Sáu Tuần Thánh 1980 của ĐHY Raniero Cantalamessa, truy cập ngày 14/03/2026.",
 url: "https://hdgmvietnam.com/chi-tiet/bai-giang-thu-sau-tuan-thanh-thien-chua-da-yeu-thuong-the-gian-54544",
 category: "pastoral"
 },
 {
 id: 15,
 label:
 "Công đồng Vatican II, hiến chế Dei Verbum (1965), truy cập ngày 14/03/2026.",
 url: "https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19651118_dei-verbum_en.html",
 category: "theology"
 },
 {
 id: 16,
 label:
 "HĐGM Việt Nam, bản dịch bài giảng Thứ Sáu Tuần Thánh 2000 của ĐHY Raniero Cantalamessa, truy cập ngày 14/03/2026.",
 url: "https://hdgmvietnam.com/chi-tiet/bai-giang-thu-sau-tuan-thanh-the-la-da-hoan-tat-54667",
 category: "pastoral"
 },
 {
 id: 17,
 label:
 "HĐGM Việt Nam, bản dịch bài giảng Mùa Vọng liên hệ bối cảnh đại dịch của ĐHY Raniero Cantalamessa, truy cập ngày 14/03/2026.",
 url: "https://hdgmvietnam.com/chi-tiet/bai-giang-mua-vong-cua-dhy-raniero-cantalamessa-41064",
 category: "pastoral"
 },
 {
 id: 18,
 label:
 "Office of Catholic Charismatic Renewal Services, Life in the Spirit Seminar (LSS), truy cập ngày 14/03/2026.",
 url: "https://charismaticrenewal.rockforddiocese.org/frequently-asked-questions/what-is-a-life-in-the-spirit-seminar/",
 category: "pastoral"
 },
 {
 id: 19,
 label:
 "Lòng Chúa Thương Xót, tư liệu chứng từ cảm nghiệm ơn Chúa Thánh Thần, truy cập ngày 14/03/2026.",
 url: "https://longchuathuongxot.vn/v2/cam-nghiem-on-chua-thanh-than-2/",
 category: "pastoral"
 },
 {
 id: 20,
 label:
 "YouTube, tư liệu chia sẻ cảm nghiệm Chúa Thánh Thần (tham khảo định tính), truy cập ngày 14/03/2026.",
 url: "https://www.youtube.com/watch?v=rhhdyIPO-Ng",
 category: "pastoral"
 },
 {
 id: 21,
 label:
 "Vatican News, Pontifical Yearbook 2025 và Annuarium Statisticum Ecclesiae 2023 (dữ liệu dân số Công giáo, linh mục, phó tế, nữ tu), đăng ngày 20/10/2025, truy cập ngày 14/03/2026.",
 url: "https://www.vaticannews.va/en/vatican-city/news/2025-10/church-the-pontifical-yearbook-2025-and-the-anuarium-statisticum.html",
 category: "data"
 },
 {
 id: 22,
 label:
 "Tổng cục Thống kê Việt Nam, thông cáo báo chí kết quả Tổng điều tra dân số và nhà ở ngày 01/4/2019 (chỉ báo tôn giáo), truy cập ngày 14/03/2026.",
 url: "https://www.nso.gov.vn/en/events/2019/12/press-release-on-results-of-the-population-and-housing-census-01-4-2019/",
 category: "data"
 },
 {
 id: 23,
 label:
 "Pew Research Center, How the Global Religious Landscape Changed From 2010 to 2020, công bố ngày 09/06/2025, truy cập ngày 14/03/2026.",
 url: "https://www.pewresearch.org/religion/2025/06/09/how-the-global-religious-landscape-changed-from-2010-to-2020/",
 category: "data"
 }
];

const groups = [
 {
 key: "theology" as const,
 title: "Nguồn nền tảng thần học và huấn quyền"
 },
 {
 key: "pastoral" as const,
 title: "Nguồn mục vụ và chứng từ"
 },
 {
 key: "data" as const,
 title: "Nguồn số liệu cập nhật"
 }
];

export function References() {
 return (
 <section id="nguon-trich-dan" className="section-shell scroll-mt-24">
 <SectionHeading
 title="Nguồn trích dẫn"
 subtitle="Danh mục được chuẩn hóa theo hướng học thuật, có bổ sung các nguồn số liệu chính thức mới"
 />

 <div className="space-y-5">
 {groups.map((group) => {
 const refs = references.filter((ref) => ref.category === group.key);
 if (!refs.length) return null;

 return (
 <div key={group.key} className="card-surface rounded-3xl p-6 md:p-8">
 <h3 className="heading-serif text-lg font-semibold text-midnight">
 {group.title}
 </h3>
 <ol className="mt-4 space-y-3 text-sm text-slate-800 leading-relaxed">
 {refs.map((ref) => (
 <li
 key={ref.id}
 id={`ref-${ref.id}`}
 className="pl-2 scroll-mt-24"
 >
 <p>
 <span className="font-semibold text-midnight">[{ref.id}] </span>
 {ref.label}
 </p>
 <a
 href={ref.url}
 target="_blank"
 rel="noreferrer"
 className="mt-1 inline-block break-all text-midnight underline decoration-slate-400 hover:decoration-[color:var(--color-gold)] hover:text-burgundy transition"
 >
 {ref.url}
 </a>
 </li>
 ))}
 </ol>
 </div>
 );
 })}
 </div>
 </section>
 );
}
