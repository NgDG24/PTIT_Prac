<div align="center">

# PTIT_Prac

**Bộ ứng dụng web mã nguồn mở hỗ trợ ôn thi cuối kỳ các môn Kỹ thuật & Cơ sở ngành tại PTIT**

[![Live Portal](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0f766e?style=flat-square&logo=githubpages&logoColor=white)](https://ngdg24.github.io/PTIT_Prac/)
[![Modules](https://img.shields.io/badge/Subjects-4%20Modules-2563eb?style=flat-square)](#danh-sách-môn-học)
[![Stack](https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20Vanilla%20JS-f59e0b?style=flat-square)](#công-nghệ-sử-dụng)
[![KaTeX](https://img.shields.io/badge/Math-KaTeX-16a34a?style=flat-square)](https://katex.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](#đóng-góp)

[Trang tổng hợp](https://ngdg24.github.io/PTIT_Prac/) · [Danh sách môn học](#danh-sách-môn-học) · [Tính năng](#tính-năng-chính) · [Cấu trúc dự án](#cấu-trúc-dự-án) · [Chạy local](#chạy-trên-máy-cá-nhân) · [Đóng góp](#đóng-góp)

</div>

---

## Giới thiệu

**PTIT_Prac** là kho tổng hợp các web ôn thi cuối kỳ tĩnh (**zero-build, thuần HTML/CSS/JS**) được xây dựng bám sát đề cương và cấu trúc đề thi tự luận/trắc nghiệm của sinh viên Học viện Công nghệ Bưu chính Viễn thông (PTIT).

Mỗi học phần là một ứng dụng độc lập hoạt động trực tiếp trên trình duyệt, tích hợp:
- Hệ thống kiến thức nền tảng, lộ trình ôn thi theo ngày và lưu tiến độ cục bộ (`localStorage`).
- Trình giải bài tập tự luận từng bước hiển thị bằng **LaTeX (KaTeX)**, kèm **sinh đề ngẫu nhiên**, **nhập thông số tùy ý** và **cảnh báo bẫy dễ sai**.
- Sơ đồ mạch tương tác (**SVG**) và đồ thị đặc tuyến (**HTML5 Canvas**).
- Bộ **Tờ A4 Công thức & Cheatsheet** căn chỉnh `@media print` tối ưu sẵn để in PDF mang vào phòng thi hoặc ôn tập nhanh.

---

## Danh sách môn học

> **Cổng truy cập chung:** [https://ngdg24.github.io/PTIT_Prac/](https://ngdg24.github.io/PTIT_Prac/)

| Học phần | Thư mục | Hình thức thi | Nội dung & Tài nguyên chính | Demo trực tuyến |
| :--- | :--- | :--- | :--- | :---: |
| **Lý thuyết mạch** | [`Prac_LTM/`](./Prac_LTM) | Tự luận (90p) | 30 bài mẫu Đề cương V2 (Xác lập điều hòa, Quá độ RC/RL miền $s$, Mạng 4 cực & Hàm truyền), bài mở rộng, tự sinh đề, thi thử 90p, **Cheatsheet 1** (A4 công thức 2 mặt) & **Cheatsheet 2** (giải trọn 6 bài đề cương kèm 7 hình gốc). | [Mở web ↗](https://ngdg24.github.io/PTIT_Prac/Prac_LTM/) |
| **Linh kiện & Mạch điện tử** (`ELE13105`) | [`Prac_LKDT/`](./Prac_LKDT) | Tự luận | Lý thuyết 7 chương + Quiz, 6 dạng bài chuẩn PTIT (BJT, JFET/MOS, Op-Amp, KĐ Công suất, Dao động, Nguồn Zener), bộ **16 bài Đề GV D25VT02** (15 ảnh gốc), tab Học từ gốc & Mẹo Casio, **Cheatsheet 1–4** (tổng hợp, quy trình 12 SVG, giải trọn đề kèm sơ đồ AC Boylestad & thứ tự giải + công thức riêng từng bài). | [Mở web ↗](https://ngdg24.github.io/PTIT_Prac/Prac_LKDT/) |
| **Tín hiệu & Hệ thống** (`TEL1368`) | [`Prac_THHT/`](./Prac_THHT) | Tự luận | Lộ trình ôn tập, lý thuyết & bài tập phân loại theo đề cương PDF (4 dạng trọng tâm: Tín hiệu & tích chập, Fourier, Laplace, Biến đổi Z), bài ví dụ có lời giải chi tiết, đề thi thử & Tờ A4 công thức 2 mặt (đủ bảng tính chất, tam thức, lý thuyết). | [Mở web ↗](https://ngdg24.github.io/PTIT_Prac/Prac_THHT/) |
| **Vật lý 2** | [`Prac_VL2/`](./Prac_VL2) | 50 câu Trắc nghiệm | Tóm tắt lý thuyết 10 chương, ngân hàng 70 câu trắc nghiệm chấm điểm tức thì, 10 bài luyện tính toán bổ trợ, đề thi thử 50 câu (5 câu/chương · 0,2đ/câu) kèm bảng điều hướng & bảng tổng hợp công thức. | [Mở web ↗](https://ngdg24.github.io/PTIT_Prac/Prac_VL2/) |

---

## Tính năng chính

- **Chạy trực tiếp, không cần cài đặt (Zero-Build):** Không phụ thuộc bundler hay backend — mở qua GitHub Pages hoặc chạy trực tiếp từ trình duyệt.
- **Hiển thị toán học sắc nét:** Toàn bộ công thức, ma trận truyền đạt, phép biến đổi Laplace/Fourier và lời giải từng bước được render bằng **KaTeX**.
- **Trực quan hóa mạch & đồ thị:** Vẽ sơ đồ mạch tương đương DC/AC, đồ thị quá độ $u_C(t)/i_L(t)$, giản đồ vectơ (phasor), đặc tuyến biên độ $|K_u(x)|$ – pha $\varphi(x)$ bằng **SVG** và **Canvas**.
- **Tối ưu cho phòng thi tự luận:**
  - Bộ **Cheatsheet / Tờ A4** thiết kế riêng `@media print` canh khít trang A4 (2 mặt / 4 trang), kèm chế độ phóng to ảnh/sơ đồ khi chép tay.
  - Tự động phát hiện & cảnh báo lỗi hay mất điểm (bẫy góc phần tư II/III, cực tính nguồn điều kiện đầu miền $s$, nhầm $I_m$ với trị hiệu dụng, nhảy pha tại $-90^\circ$).
  - Tổng hợp mẹo bấm nhanh **Casio fx-580VN X** (`MODE 2`, `SOLVE`, `MENU 8 Table`).
- **Trải nghiệm học tập đầy đủ:** Đồng hồ đếm ngược 90 phút, tự động lưu tiến độ hoàn thành (`localStorage`), tìm kiếm nhanh toàn cục và chuyển đổi giao diện Sáng/Tối.

---

## Cấu trúc dự án

```text
PTIT_Prac/
├── index.html                  # Trang portal tổng hợp dẫn tới tất cả các môn
├── README.md                   # Tài liệu giới thiệu dự án
├── Prac_LTM/                   # Lý thuyết mạch
│   ├── index.html              # Ứng dụng chính (Lý thuyết, 3 Dạng, Thi thử, CS1 & CS2)
│   ├── morong.js               # Bộ bài tập mở rộng
│   └── img/                    # 7 hình mạch & đồ thị gốc từ Đề cương V2
├── Prac_LKDT/                  # Linh kiện & Mạch điện tử (ELE13105)
│   ├── index.html              # Khung giao diện & tải các module
│   ├── styles.css              # Giao diện Sáng/Tối & CSS in A4 cho CS1–CS4
│   ├── app.js                  # Điều hướng, chấm bài, thi thử & render Cheatsheet
│   ├── data.js                 # Lý thuyết 7 chương, 6 dạng bài & Cheatsheet 1
│   ├── generators.js           # Bộ sinh bài tập ngẫu nhiên có lời giải động
│   ├── bridge.js               # Tab Học từ gốc & Mẹo bấm Casio
│   ├── gv_review.js            # Giải chi tiết 16 bài Đề GV D25VT02
│   ├── cheatsheet2.js          # Cheatsheet 2: Tổng quát & 12 sơ đồ SVG (2 mặt)
│   ├── cheatsheet3.js          # Cheatsheet 3: Giải trọn đề (15 ảnh gốc + 4 sơ đồ AC)
│   ├── cheatsheet4.js          # Cheatsheet 4: Thứ tự giải + công thức từng bước cho 16 bài
│   └── img/                    # 15 ảnh mạch gốc trích từ đề ôn tập
├── Prac_THHT/                  # Tín hiệu & Hệ thống (TEL1368)
│   ├── index.html              # Giao diện chính
│   ├── styles.css              # CSS giao diện & bản in A4 2 mặt
│   ├── app.js                  # Logic tương tác, thi thử & lưu tiến độ
│   ├── data.js                 # Ngân hàng bài tập, lý thuyết & Cheatsheet A4
│   └── pdf_modes.js            # Chế độ ôn theo 4 dạng trong đề cương PDF
└── Prac_VL2/                   # Vật lý 2
    ├── index.html              # Giao diện chính (Lý thuyết, Trắc nghiệm, Tự luận, Thi thử)
    └── data.js                 # Nội dung 10 chương, 30 câu trắc nghiệm & 10 bài tự luận
```

---

## Công nghệ sử dụng

- **Core:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Styling:** Custom CSS Variables (Light/Dark theme) & Tailwind CSS CDN
- **Math Rendering:** [KaTeX](https://katex.org/) `v0.16.11`
- **Graphics:** Inline SVG (sơ đồ mạch điện tử chuẩn Boylestad / toán tử miền $s$) & HTML5 Canvas (đồ thị đặc tuyến, phasor)
- **Hosting:** [GitHub Pages](https://pages.github.com/)

---

## Chạy trên máy cá nhân

Vì toàn bộ dự án là web tĩnh, bạn không cần cài Node.js hay chạy bước build:

```bash
# 1. Clone repository
git clone https://github.com/NgDG24/PTIT_Prac.git
cd PTIT_Prac

# 2. Khởi chạy local HTTP server (khuyến nghị để load ảnh/JS ổn định)
python3 -m http.server 8000
```

Sau đó mở trình duyệt tại `http://localhost:8000` (hoặc dùng extension **Live Server** trên VS Code).

---

## Đóng góp

Mọi đóng góp từ sinh viên và cộng đồng đều được hoan nghênh! Bạn có thể hỗ trợ dự án bằng cách:

1. **Báo lỗi (Open an Issue):** Nếu phát hiện sai số tính toán, nhầm công thức, lỗi hiển thị KaTeX hoặc lỗi tràn trang khi in A4.
2. **Gửi Pull Request:**
   - Fork repo và tạo nhánh mới (`git checkout -b feat/ten-mon-hoc`).
   - Bổ sung dạng bài mới, cải thiện sơ đồ SVG hoặc thêm thư mục môn học mới (cập nhật thêm thẻ liên kết ở `index.html` và bảng môn học trong `README.md`).
   - Mở Pull Request mô tả rõ nội dung thay đổi.

---

## Lưu ý

Dự án được xây dựng nhằm mục đích **tự học và ôn tập kiến thức**. Các nội dung bài tập, công thức và cheatsheet mang tính tham khảo dựa trên đề cương học phần — vui lòng tuân thủ quy định phòng thi của nhà trường khi sử dụng tài liệu giấy.

<div align="center">
<sub>Maintained by <a href="https://github.com/NgDG24">@NgDG24</a> · Built for PTIT students</sub>
</div>
