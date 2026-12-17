const R = String.raw;

const THEORY_DATA = [
  {
    id: "th1",
    num: 1,
    chapter: "Chương 1",
    title: "Các loại tín hiệu (tên gọi, khái niệm, thông số đặc trưng) và ví dụ minh họa",
    prompt: "Trình bày khái niệm, thông số đặc trưng và ví dụ cho các loại tín hiệu: liên tục/rời rạc, tương tự/số, tuần hoàn/không tuần hoàn, chẵn/lẻ, nhân quả/phi nhân quả, tín hiệu năng lượng/công suất.",
    answerHtml: R`
      <ul>
        <li><b>Tín hiệu liên tục / rời rạc:</b>
          <ul>
            <li><i>Liên tục $x(t)$:</i> xác định tại mọi thời điểm $t \in \mathbb{R}$. VD: $x(t)=\sin(2\pi t)$.</li>
            <li><i>Rời rạc $x[n]$:</i> chỉ xác định tại các chỉ số nguyên $n \in \mathbb{Z}$ (thường lấy mẫu $x[n]=x(nT_s)$). VD: $x[n]=(0.5)^n u[n]$.</li>
          </ul>
        </li>
        <li><b>Tín hiệu tương tự (Analog) / Tín hiệu số (Digital):</b>
          <ul>
            <li><i>Tín hiệu tương tự:</i> liên tục cả về thời gian và biên độ (lấy giá trị liên tục trên một khoảng thực). VD: tín hiệu tiếng nói từ micro, $x(t)=5\cos(100\pi t)$.</li>
            <li><i>Tín hiệu số:</i> rời rạc cả về thời gian (sau lấy mẫu) và biên độ (sau lượng tử hóa &amp; mã hóa nhị phân thành tập mức hữu hạn). VD: chuỗi bit PCM $x[n]\in\{0,1\}$.</li>
          </ul>
        </li>
        <li><b>Tín hiệu tuần hoàn / không tuần hoàn:</b>
          <ul>
            <li><i>Tuần hoàn:</i> $\exists T_0 > 0$ nhỏ nhất sao cho $x(t+T_0)=x(t), \forall t$ (rời rạc: $x[n+N]=x[n], N \in \mathbb{Z}^+$). Thông số: chu kỳ cơ sở $T_0$ (s), tần số cơ sở $f_0 = 1/T_0$ (Hz), tần số góc $\omega_0 = 2\pi f_0$ (rad/s). VD: $x(t)=5\cos(10\pi t)$ có $T_0=0.2\text{ s}$.</li>
            <li><i>Không tuần hoàn:</i> không lặp lại theo chu kỳ. VD: $x(t)=e^{-2t}u(t)$.</li>
          </ul>
        </li>
        <li><b>Tín hiệu chẵn / lẻ:</b>
          <ul>
            <li><i>Chẵn:</i> $x(-t)=x(t)$ (đối xứng trục tung). VD: $\cos(\omega_0 t)$.</li>
            <li><i>Lẻ:</i> $x(-t)=-x(t)$ (đối xứng gốc tọa độ, $x(0)=0$). VD: $\sin(\omega_0 t)$.</li>
            <li>Mọi tín hiệu đều tách được thành $x(t)=x_e(t)+x_o(t)$ với $x_e(t)=\frac{x(t)+x(-t)}{2}$, $x_o(t)=\frac{x(t)-x(-t)}{2}$.</li>
          </ul>
        </li>
        <li><b>Tín hiệu nhân quả / phi nhân quả:</b>
          <ul>
            <li><i>Nhân quả:</i> $x(t)=0, \forall t<0$ (hoặc $x[n]=0, \forall n<0$). VD: $e^{-t}u(t)$.</li>
            <li><i>Phi nhân quả:</i> $x(t)\ne 0$ tại ít nhất một giá trị $t<0$ (hoặc $x[n]\ne 0$ tại ít nhất một $n<0$). VD: $e^{2t}u(-t)$, $\Pi(t/2)$, $x[n]=\delta[n+1]+2\delta[n]$.</li>
          </ul>
        </li>
        <li><b>Tín hiệu năng lượng / công suất:</b>
          <ul>
            <li><i>Năng lượng:</i> $E = \int_{-\infty}^{\infty} |x(t)|^2 dt$. Là <b>tín hiệu năng lượng</b> nếu $0 < E < \infty$ (khi đó $P=0$). VD: xung chữ nhật $\Pi(t/T)$, hàm mũ suy giảm $e^{-at}u(t)$ ($a>0$).</li>
            <li><i>Công suất trung bình:</i> $P = \lim_{T\to\infty}\frac{1}{T}\int_{-T/2}^{T/2} |x(t)|^2 dt$ (nếu tuần hoàn: $P=\frac{1}{T_0}\int_{T_0}|x(t)|^2 dt$). Là <b>tín hiệu công suất</b> nếu $0 < P < \infty$ (khi đó $E=\infty$). VD: $A\cos(\omega_0 t)$, $e^{j\omega_0 t}$, $u(t)$.</li>
          </ul>
        </li>
      </ul>
    `,
    pitfalls: "Đừng quên nêu ví dụ minh họa cho từng loại và ghi rõ điều kiện 0 < E < ∞ (P=0) hay 0 < P < ∞ (E=∞)."
  },
  {
    id: "th2",
    num: 2,
    chapter: "Chương 1",
    title: "Biểu thức và đồ thị các tín hiệu cơ bản & 3 phép biến đổi thời gian",
    prompt: "Viết biểu thức và mô tả dạng đồ thị của $\\delta(t)$, $u(t)$, $r(t)$, $\\Pi(t/T)$, $\\Lambda(t/T)$, $\\text{sinc}/\\text{Sa}$, mũ thực, mũ phức; nêu 3 phép dịch, đảo, thay đổi thang thời gian.",
    answerHtml: R`
      <ul>
        <li><b>Xung đơn vị $\delta(t)$:</b> $\delta(t)=0$ khi $t\ne 0$ và $\int_{-\infty}^{\infty}\delta(t)dt=1$. Đồ thị: mũi tên hướng lên tại $t=0$ ghi diện tích $1$. Tính chất lọc: $\int_{-\infty}^{\infty} x(t)\delta(t-t_0)dt = x(t_0)$.</li>
        <li><b>Bước nhảy đơn vị $u(t)$:</b> $u(t)=1$ khi $t\ge 0$; $u(t)=0$ khi $t<0$. Quan hệ: $\delta(t)=\frac{du(t)}{dt}$.</li>
        <li><b>Hàm dốc $r(t)$:</b> $r(t)=t\cdot u(t)$ ($=t$ khi $t\ge 0$, $=0$ khi $t<0$). Đồ thị: đường thẳng qua gốc độ dốc $1$ ở phần $t\ge 0$.</li>
        <li><b>Xung chữ nhật $\Pi(t/T)$ (hay $\text{rect}(t/T)$):</b> $=1$ khi $|t|<T/2$, $=0$ khi $|t|>T/2$. Đồ thị: hình chữ nhật cao $1$, trải từ $-T/2$ đến $T/2$.</li>
        <li><b>Xung tam giác $\Lambda(t/T)$:</b> $=1-|t|/T$ khi $|t|\le T$, $=0$ khi $|t|>T$. Đồ thị: tam giác cân đỉnh $(0,1)$, đáy từ $-T$ đến $T$.</li>
        <li><b>Hàm $\text{Sa}$ và $\text{sinc}$:</b> $\text{Sa}(x)=\frac{\sin x}{x}$ (cắt trục hoành tại $x=k\pi, k\ne 0$); $\text{sinc}(x)=\frac{\sin(\pi x)}{\pi x}$ (cắt trục hoành tại $x=k\in\mathbb{Z}\setminus\{0\}$). Đỉnh bằng $1$ tại $x=0$, hàm chẵn, tắt dần.</li>
        <li><b>Hàm mũ thực $e^{at}$:</b> $a>0$ tăng vô hạn, $a<0$ giảm tiệm cận $0$ (cắt trục tung tại $1$).</li>
        <li><b>Hàm mũ phức $e^{j\omega_0 t} = \cos\omega_0 t + j\sin\omega_0 t$:</b> mô-đun $|e^{j\omega_0 t}|=1$, tuần hoàn với $T_0=2\pi/\omega_0$.</li>
        <li><b>3 phép biến đổi thời gian:</b>
          <ul>
            <li><i>Dịch thời gian:</i> $x(t-t_0)$ dịch phải $t_0$ (trễ); $x(t+t_0)$ dịch trái $t_0$ (sớm).</li>
            <li><i>Đảo thời gian:</i> $x(-t)$ đối xứng qua trục tung $t=0$.</li>
            <li><i>Thay đổi thang thời gian:</i> $x(at)$: $|a|>1$ nén (co) trục $t$ đi $|a|$ lần; $0<|a|<1$ giãn trục $t$ ra $1/|a|$ lần.</li>
          </ul>
        </li>
      </ul>
    `,
    pitfalls: "Khi vẽ đồ thị tự luận, luôn ghi rõ tên trục ($t$ và $x(t)$), gốc $0$, các điểm cắt trục và biên độ đỉnh."
  },
  {
    id: "th3",
    num: 3,
    chapter: "Chương 2",
    title: "Các loại hệ thống, tính chất và cách kiểm tra từ quan hệ vào–ra",
    prompt: "Trình bày khái niệm, cách kiểm tra và ví dụ cho các tính chất hệ thống: Tuyến tính, Bất biến, Nhân quả, Ổn định BIBO, Có nhớ/Không nhớ.",
    answerHtml: R`
      <ul>
        <li><b>Tuyến tính:</b> Thỏa nguyên lý xếp chồng (tính cộng + tính đồng nhất):
          $$T\{a x_1(t) + b x_2(t)\} = a T\{x_1(t)\} + b T\{x_2(t)\}$$
          <i>Ví dụ:</i> $y(t)=5x(t)$ tuyến tính; $y(t)=3x(t)+2$ hoặc $y(t)=x^2(t)$ <b>không tuyến tính</b>.</li>
        <li><b>Bất biến theo thời gian (TI):</b> Đặc tính không đổi theo thời gian: nếu $x(t)\to y(t)$ thì $x(t-t_0)\to y(t-t_0)$.
          <br/><i>Cách kiểm tra:</i> Tính $y_1(t)=T\{x(t-t_0)\}$ và so sánh với $y(t-t_0)$ (thay mọi $t$ trong $y(t)$ bằng $t-t_0$).
          <br/><i>Ví dụ:</i> $y(t)=3x(t)+2$ bất biến; $y(t)=t\cdot x(t)$ hoặc $y(t)=x(2t)$ <b>không bất biến</b>.</li>
        <li><b>Nhân quả:</b> Ngõ ra tại $t_0$ chỉ phụ thuộc ngõ vào ở hiện tại và quá khứ ($t \le t_0$).
          <br/><i>Ví dụ:</i> $y(t)=x(t-1)$ nhân quả; $y(t)=x(t+2)$ hoặc $y(t)=x(2t)$ <b>không nhân quả</b>.</li>
        <li><b>Ổn định BIBO:</b> Mọi ngõ vào bị chặn ($|x(t)|\le M_x < \infty$) cho ngõ ra bị chặn ($|y(t)|\le M_y < \infty$).
          <br/><i>Ví dụ:</i> $y(t)=\cos(x(t))$ ổn định; $y(t)=t\cdot x(t)$ hoặc $y(t)=\int_{-\infty}^t x(\tau)d\tau$ <b>không ổn định</b>.</li>
        <li><b>Không nhớ / Có nhớ:</b> Không nhớ nếu $y(t)$ chỉ phụ thuộc $x(t)$ tại đúng thời điểm $t$ (VD: mạch thuần trở $y(t)=Rx(t)$). Có nhớ nếu phụ thuộc thời điểm khác (VD: mạch RC, $y(t)=x(t-1)$).</li>
      </ul>
    `,
    pitfalls: "Lỗi kinh điển: nhầm $y(t)=3x(t)+2$ là tuyến tính (thực tế KHÔNG tuyến tính vì $x=0 \\Rightarrow y=2\\ne 0$)."
  },
  {
    id: "th4",
    num: 4,
    chapter: "Chương 2",
    title: "Định nghĩa hệ thống LTI và điều kiện nhân quả, ổn định theo đáp ứng xung",
    prompt: "Phát biểu định nghĩa hệ thống LTI, nêu các đặc trưng cơ bản và điều kiện nhân quả, ổn định BIBO của hệ LTI theo đáp ứng xung $h(t), h[n]$.",
    answerHtml: R`
      <ul>
        <li><b>Định nghĩa:</b> Hệ thống LTI (Linear Time-Invariant) là hệ thống thỏa mãn đồng thời 2 tính chất: <b>Tuyến tính</b> và <b>Bất biến theo thời gian</b>.</li>
        <li><b>Đặc trưng cơ bản:</b>
          <ul>
            <li>Được đặc trưng hoàn toàn bởi <b>đáp ứng xung</b> $h(t)=T\{\delta(t)\}$ (hoặc $h[n]=T\{\delta[n]\}$).</li>
            <li>Ngõ ra với tín hiệu vào bất kỳ được tính qua phép tích chập: $y(t)=x(t)*h(t)$ hoặc $y[n]=x[n]*h[n]$.</li>
            <li>Trong miền tần số/phức: phép chập chuyển thành phép nhân $Y(\omega)=X(\omega)H(\omega)$, $Y(s)=X(s)H(s)$, $Y(z)=X(z)H(z)$.</li>
          </ul>
        </li>
        <li><b>Điều kiện nhân quả của hệ LTI:</b>
          $$h(t) = 0, \quad \forall t < 0 \qquad \text{(rời rạc: } h[n] = 0, \quad \forall n < 0\text{)}$$
        </li>
        <li><b>Điều kiện ổn định BIBO của hệ LTI (khả tích tuyệt đối / khả tổng tuyệt đối):</b>
          $$\int_{-\infty}^{\infty} |h(t)|\,dt < \infty \qquad \text{(rời rạc: } \sum_{n=-\infty}^{\infty} |h[n]| < \infty\text{)}$$
        </li>
      </ul>
    `,
    pitfalls: "Nhớ ghi dấu trị tuyệt đối $|h(t)|$ và $|h[n]|$ trong điều kiện ổn định BIBO."
  },
  {
    id: "th5",
    num: 5,
    chapter: "Chương 2",
    title: "Đáp ứng xung, tích chập/tổng chập, tính chất và hệ ghép nối tiếp/song song",
    prompt: "Đáp ứng xung là gì? Viết công thức tính ngõ ra theo định nghĩa (tích chập liên tục, tổng chập rời rạc), nêu các tính chất và công thức hệ mắc nối tiếp, song song.",
    answerHtml: R`
      <ul>
        <li><b>Đáp ứng xung:</b> Là đáp ứng (ngõ ra) của hệ thống LTI khi kích thích ngõ vào bằng xung đơn vị $\delta(t)$ (hoặc $\delta[n]$) tại trạng thái ban đầu bằng $0$: $h(t)=T\{\delta(t)\}$, $h[n]=T\{\delta[n]\}$.</li>
        <li><b>Ngõ ra theo định nghĩa:</b>
          <ul>
            <li><i>Tích chập (liên tục):</i> $y(t) = x(t)*h(t) = \int_{-\infty}^{\infty} x(\tau)h(t-\tau)\,d\tau$.</li>
            <li><i>Tổng chập (rời rạc):</i> $y[n] = x[n]*h[n] = \sum_{k=-\infty}^{\infty} x[k]h[n-k]$.</li>
          </ul>
        </li>
        <li><b>Tính chất tích chập/tổng chập:</b>
          <ul>
            <li>Giao hoán: $x*h = h*x$.</li>
            <li>Kết hợp: $(x*h_1)*h_2 = x*(h_1*h_2)$.</li>
            <li>Phân phối: $x*(h_1+h_2) = x*h_1 + x*h_2$.</li>
            <li>Dịch thời gian: $x(t-t_1)*h(t-t_2) = y(t-t_1-t_2)$.</li>
            <li>Chập với xung đơn vị: $x(t)*\delta(t-t_0) = x(t-t_0)$.</li>
          </ul>
        </li>
        <li><b>Hệ thống ghép nối:</b>
          <ul>
            <li><i>Mắc nối tiếp (ghép tầng):</i> $h(t)=h_1(t)*h_2(t)$ (hay $H=H_1 \cdot H_2$).</li>
            <li><i>Mắc song song:</i> $h(t)=h_1(t)+h_2(t)$ (hay $H=H_1 + H_2$).</li>
          </ul>
        </li>
      </ul>
    `,
    pitfalls: "Khi trình bày chứng minh $y(t)=x(t)*h(t)$, đi từ biểu diễn $x(t)=\int x(\tau)\delta(t-\tau)d\tau$ rồi áp dụng tính tuyến tính và bất biến."
  },
  {
    id: "th6",
    num: 6,
    chapter: "Chương 3",
    title: "Tích vô hướng, hàm tương quan, PSD và định lý Wiener–Khintchine",
    prompt: "Phát biểu định nghĩa tích vô hướng và hàm tương quan giữa 2 tín hiệu. Nêu ý nghĩa vật lý, ứng dụng, hàm tự tương quan, mật độ phổ công suất (PSD) và định lý Wiener–Khintchine.",
    answerHtml: R`
      <ul>
        <li><b>Tích vô hướng 2 tín hiệu:</b> $\langle x, y \rangle = \int_{-\infty}^{\infty} x(t)y^*(t)\,dt$. Hai tín hiệu <b>trực giao</b> khi $\langle x, y \rangle = 0$.
          <br/><i>Ý nghĩa & ứng dụng:</i> Đo mức độ giống nhau/góc giữa hai tín hiệu trong không gian vector; cơ sở xây dựng chuỗi trực giao (Chuỗi Fourier), ghép kênh trực giao, máy thu tương quan.</li>
        <li><b>Hàm tương quan chéo:</b>
          <ul>
            <li>Tín hiệu năng lượng: $R_{xy}(\tau) = \int_{-\infty}^{\infty} x(t)y^*(t-\tau)\,dt$.</li>
            <li>Tín hiệu công suất tuần hoàn: $R_{xy}(\tau) = \frac{1}{T_0}\int_{T_0} x(t)y^*(t-\tau)\,dt$.</li>
          </ul>
          <i>Ý nghĩa & ứng dụng:</i> Đo mức độ tương tự của 2 tín hiệu theo độ trễ $\tau$. Ứng dụng trong <b>Radar/Sonar</b> (xác định khoảng cách mục tiêu từ thời gian trễ $\tau$), phát hiện tín hiệu trong nhiễu, đồng bộ thời gian.</li>
        <li><b>Hàm tự tương quan $R_{xx}(\tau)$:</b> Trường hợp $y=x$. Với tín hiệu thực: $R_{xx}(\tau)$ là <b>hàm chẵn</b> ($R_{xx}(-\tau)=R_{xx}(\tau)$), đạt <b>cực đại tại $\tau=0$</b> với $R_{xx}(0)=E_x$ (năng lượng) hoặc $P_x$ (công suất).</li>
        <li><b>Mật độ phổ công suất (PSD) & Định lý Wiener–Khintchine:</b>
          $$S_x(f) = \mathcal{F}\{R_{xx}(\tau)\} = \int_{-\infty}^{\infty} R_{xx}(\tau)e^{-j2\pi f\tau}\,d\tau$$
          <i>Ý nghĩa:</i> Biến đổi Fourier của hàm tự tương quan chính là mật độ phổ công suất $S_x(f)$ (cho biết công suất tín hiệu phân bố theo tần số $f$). Tổng công suất $P_x = R_{xx}(0) = \int_{-\infty}^{\infty} S_x(f)\,df$.</li>
      </ul>
    `,
    pitfalls: "Đừng quên nêu cả 2 ý: ý nghĩa vật lý (mức độ tương đồng theo độ trễ / phân bố công suất theo tần số) và ứng dụng thực tế (Radar, lọc nhiễu)."
  },
  {
    id: "th7",
    num: 7,
    chapter: "Chương 3–4",
    title: "Biến đổi Fourier (FT), phổ biên độ/pha, định lý Shannon & 4 bộ lọc lý tưởng",
    prompt: "Biến đổi Fourier là gì? Thế nào là phổ biên độ, phổ pha? Nêu các tính chất quan trọng, định lý lấy mẫu Shannon và 4 loại bộ lọc lý tưởng.",
    answerHtml: R`
      <ul>
        <li><b>Biến đổi Fourier (CTFT):</b> Công cụ biểu diễn tín hiệu không tuần hoàn sang miền tần số liên tục (Chuỗi Fourier dùng cho tín hiệu tuần hoàn):
          $$X(\omega)=\int_{-\infty}^{\infty} x(t)e^{-j\omega t}\,dt, \qquad x(t)=\frac{1}{2\pi}\int_{-\infty}^{\infty} X(\omega)e^{j\omega t}\,d\omega$$
        </li>
        <li><b>Phổ biên độ & Phổ pha:</b> Viết $X(\omega)=|X(\omega)|e^{j\angle X(\omega)}$:
          <ul>
            <li><i>Phổ biên độ $|X(\omega)|$:</i> mức độ đóng góp (biên độ) của từng thành phần tần số. Với tín hiệu thực, $|X(\omega)|$ là hàm chẵn.</li>
            <li><i>Phổ pha $\angle X(\omega)$:</i> góc pha của từng thành phần tần số. Với tín hiệu thực, $\angle X(\omega)$ là hàm lẻ.</li>
          </ul>
        </li>
        <li><b>Tính chất quan trọng:</b> Tuyến tính ($ax+by \leftrightarrow aX+bY$); Dịch thời gian ($x(t-t_0)\leftrightarrow e^{-j\omega t_0}X(\omega)$); Điều chế ($x(t)\cos\omega_0 t \leftrightarrow \frac{1}{2}[X(\omega-\omega_0)+X(\omega+\omega_0)]$); Tích chập ($x*h \leftrightarrow X\cdot H$).</li>
        <li><b>Định lý lấy mẫu Shannon:</b> Tín hiệu băng giới hạn có tần số lớn nhất $f_{\max}$ có thể khôi phục chính xác từ các mẫu khi tần số lấy mẫu thỏa:
          $$f_s \ge f_N = 2f_{\max}$$
          Nếu $f_s < 2f_{\max}$ sẽ gây <b>chồng phổ (aliasing)</b>, không khôi phục nguyên vẹn được.</li>
        <li><b>4 loại bộ lọc lý tưởng:</b> Thông thấp (LPF), Thông cao (HPF), Thông dải (BPF), Chắn dải (BSF). Mọi bộ lọc lý tưởng đều có biên độ bằng $1$ trong dải thông, $0$ trong dải chắn, pha tuyến tính $-\omega t_d$, nhưng <b>không nhân quả</b> nên không thực hiện được tuyệt đối trong thực tế.</li>
      </ul>
    `,
    pitfalls: "Phân biệt rõ: Chuỗi Fourier (FS) cho tín hiệu tuần hoàn (phổ vạch rời rạc); Biến đổi Fourier (FT) cho tín hiệu không tuần hoàn (phổ liên tục)."
  },
  {
    id: "th8",
    num: 8,
    chapter: "Chương 5–6",
    title: "Biến đổi Z (ZT), ROC, ứng dụng và so sánh với Biến đổi Laplace",
    prompt: "Biến đổi Z là gì? ROC là gì và cho biết những thông tin gì? Nêu quan hệ giữa ROC, vị trí cực với tính nhân quả, ổn định trong miền $z$ và so sánh tương tự trong mặt phẳng $s$ (Laplace).",
    answerHtml: R`
      <ul>
        <li><b>Biến đổi Z:</b> Phép biến đổi đưa tín hiệu rời rạc $x[n]$ sang miền phức $z=re^{j\omega}$:
          <ul>
            <li><i>2 phía:</i> $X(z)=\sum_{n=-\infty}^{\infty} x[n]z^{-n}$ (phân tích bản chất tín hiệu & hệ thống).</li>
            <li><i>1 phía:</i> $X^+(z)=\sum_{n=0}^{\infty} x[n]z^{-n}$ (giải phương trình sai phân có điều kiện ban đầu).</li>
            <li><i>Ứng dụng:</i> Tìm hàm truyền đạt $H(z)=Y(z)/X(z)$, giải phương trình sai phân, xét nhân quả/ổn định, thiết kế bộ lọc số FIR/IIR. DTFT là trường hợp đặc biệt của ZT khi $|z|=1$.</li>
          </ul>
        </li>
        <li><b>ROC (Miền hội tụ):</b> Tập hợp các giá trị $z$ để chuỗi $X(z)$ hội tụ tuyệt đối ($\sum |x[n]z^{-n}| < \infty$). ROC quyết định <b>3 yếu tố</b>: (1) tính duy nhất của $x[n]$, (2) tính nhân quả, (3) tính ổn định.</li>
        <li><b>Quan hệ ROC & cực (so sánh ZT và LT):</b>
          <ul>
            <li><b>Nhân quả:</b> ZT có ROC nằm ngoài cực lớn nhất $|z| > r_{\max}$ (chứa $\infty$); LT có ROC là nửa mặt phẳng phải $\text{Re}(s) > \sigma_{\max}$.</li>
            <li><b>Ổn định BIBO:</b> ZT có ROC chứa <b>vòng tròn đơn vị</b> $|z|=1$; LT có ROC chứa <b>trục ảo</b> $\text{Re}(s)=0$.</li>
            <li><b>Vừa nhân quả vừa ổn định:</b> ZT có mọi cực nằm hẳn <b>bên trong vòng tròn đơn vị</b> ($|p_i|<1$); LT có mọi cực nằm hẳn <b>bên trái trục ảo</b> ($\text{Re}(p_i)<0$).</li>
          </ul>
        </li>
      </ul>
    `,
    pitfalls: "Luôn nhắc: cùng một biểu thức $X(z)$ (VD: $\\frac{1}{1-az^{-1}}$) nhưng khác ROC sẽ cho 2 tín hiệu $x[n]$ hoàn toàn khác nhau."
  }
];

const PRACTICE_DATA = [
  {
    id: "pr1",
    group: "Dạng 1",
    chapter: "Chương 1",
    source: "Đề cương Dạng 1",
    title: "Tìm phần chẵn, phần lẻ của tín hiệu nhân quả",
    promptHtml: R`Cho tín hiệu $x(t) = e^{-2t}u(t)$. Hãy xác định thành phần chẵn $x_e(t)$ và thành phần lẻ $x_o(t)$ của $x(t)$. Nhận xét tính đối xứng của chúng.`,
    hintHtml: R`Dùng công thức $x_e(t)=\frac{x(t)+x(-t)}{2}$ và $x_o(t)=\frac{x(t)-x(-t)}{2}$. Tách theo 2 miền $t>0$ và $t<0$ để viết gọn bằng $|t|$ và $\text{sgn}(t)$.`,
    solutionHtml: R`
      <p>Ta có $x(-t) = e^{2t}u(-t)$.</p>
      <p><b>1. Thành phần chẵn:</b></p>
      $$x_e(t) = \frac{1}{2}\big[e^{-2t}u(t) + e^{2t}u(-t)\big] = \frac{1}{2}e^{-2|t|}$$
      <p><b>2. Thành phần lẻ:</b></p>
      $$x_o(t) = \frac{1}{2}\big[e^{-2t}u(t) - e^{2t}u(-t)\big] = \frac{1}{2}\text{sgn}(t)\,e^{-2|t|}$$
    `,
    remarkHtml: R`Tín hiệu $x(t)$ ban đầu là tín hiệu nhân quả (không chẵn cũng không lẻ), nhưng luôn tách duy nhất thành tổng phần chẵn $x_e(t)$ (đối xứng trục tung, liên tục tại $t=0$ với $x_e(0)=0.5$) và phần lẻ $x_o(t)$ (đối xứng gốc tọa độ, gián đoạn tại $t=0$).`,
    rubric: [
      { text: "Viết đúng $x(-t)=e^{2t}u(-t)$", pts: 0.25 },
      { text: "Tính đúng $x_e(t)=\\frac{1}{2}e^{-2|t|}$", pts: 0.5 },
      { text: "Tính đúng $x_o(t)=\\frac{1}{2}\\text{sgn}(t)e^{-2|t|}$", pts: 0.5 },
      { text: "Nhận xét đúng tính đối xứng của $x_e, x_o$", pts: 0.25 }
    ]
  },
  {
    id: "pr2",
    group: "Dạng 1",
    chapter: "Chương 1",
    source: "Bài tập tự học 1 (Câu 2)",
    title: "Biểu thức, tích phân và phân loại năng lượng/công suất",
    promptHtml: R`Cho tín hiệu $f(t)$ xác định từng đoạn: bằng $2$ khi $-1 \le t < 0$, bằng $2e^{-t/2}$ khi $t \ge 0$, và bằng $0$ khi $t < -1$.<br/>a) Viết biểu thức toán học của $f(t)$.<br/>b) Tính tích phân của $f(t)$ trên $(-\infty, +\infty)$.<br/>c) Tính năng lượng $E$ và kết luận $f(t)$ là tín hiệu năng lượng hay công suất.`,
    hintHtml: R`a) Dùng $u(t+1)-u(t)$ cho đoạn $[-1,0)$ và $u(t)$ cho $t\ge 0$.<br/>c) Tính $E = \int_{-1}^{0} 2^2 dt + \int_{0}^{\infty} (2e^{-t/2})^2 dt$.`,
    solutionHtml: R`
      <p><b>a) Biểu thức $f(t)$:</b></p>
      $$f(t) = 2\big[u(t+1)-u(t)\big] + 2e^{-t/2}u(t)$$
      <p><b>b) Tích phân tín hiệu:</b></p>
      $$I = \int_{-\infty}^{\infty} f(t)\,dt = \int_{-1}^{0} 2\,dt + \int_{0}^{\infty} 2e^{-t/2}\,dt = 2 + \Big[-4e^{-t/2}\Big]_{0}^{\infty} = 2 + 4 = 6$$
      <p><b>c) Năng lượng của $f(t)$:</b></p>
      $$E = \int_{-1}^{0} 4\,dt + \int_{0}^{\infty} 4e^{-t}\,dt = 4 + \Big[-4e^{-t}\Big]_{0}^{\infty} = 4 + 4 = 8$$
    `,
    remarkHtml: R`Vì $0 < E = 8 < \infty$ (hữu hạn và khác $0$), nên công suất trung bình $P = 0$. Kết luận: $f(t)$ là <b>tín hiệu năng lượng</b>. Tín hiệu này <b>không nhân quả</b> vì còn khác $0$ trên đoạn $[-1, 0)$.`,
    rubric: [
      { text: "Viết đúng biểu thức $f(t)$ theo $u(t)$", pts: 0.5 },
      { text: "Tính đúng tích phân $I = 6$", pts: 0.5 },
      { text: "Tính đúng năng lượng $E = 8$", pts: 0.5 },
      { text: "Kết luận đúng tín hiệu năng lượng ($P=0$)", pts: 0.5 }
    ]
  },
  {
    id: "pr3",
    group: "Dạng 1",
    chapter: "Chương 1",
    source: "Đề cương Dạng 1 (VD 4–5)",
    title: "Tín hiệu mũ phức & 3 phép biến đổi thời gian $x(2(t-1))$",
    promptHtml: R`a) Xét tín hiệu mũ phức $x_1(t) = 3e^{j(4\pi t + \pi/3)}$. Tính công suất trung bình $P$ và kết luận loại tín hiệu.<br/>b) Cho $x(t)$ là xung tam giác trên $[0, 1]$ với $x(0)=0, x(0.5)=1, x(1)=0$ (như Bài tập 1). Xác định biểu thức và các mốc thời gian để vẽ $y(t) = x(2(t-1))$.`,
    hintHtml: R`a) $|e^{j\theta}| = 1$ với mọi $\theta$ thực.<br/>b) Viết $x(2(t-1)) = x(2t-2)$. Dịch phải 2 đơn vị rồi nén trục $t$ đi 2 lần (hoặc nén 2 lần trước rồi dịch phải 1 đơn vị).`,
    solutionHtml: R`
      <p><b>a) Tín hiệu mũ phức:</b> Ta có $|x_1(t)|^2 = |3|^2 \cdot |e^{j(4\pi t+\pi/3)}|^2 = 9$.</p>
      $$E = \int_{-\infty}^{\infty} 9\,dt = \infty, \qquad P = \lim_{T\to\infty}\frac{1}{T}\int_{-T/2}^{T/2} 9\,dt = 9$$
      <p><b>b) Biến đổi thời gian $y(t)=x(2(t-1))$:</b></p>
      <ul>
        <li>Các mốc của $x(\tau)$: bắt đầu $\tau=0$, đỉnh $\tau=0.5$ (cao $1$), kết thúc $\tau=1$.</li>
        <li>Đặt $\tau = 2(t-1) \Rightarrow t = \frac{\tau}{2} + 1$:
          <ul>
            <li>$\tau=0 \Rightarrow t = 1$ ($y(1)=0$)</li>
            <li>$\tau=0.5 \Rightarrow t = 1.25$ (đỉnh $y(1.25)=1$)</li>
            <li>$\tau=1 \Rightarrow t = 1.5$ ($y(1.5)=0$)</li>
          </ul>
        </li>
        <li>Cách vẽ 2 bước: Nén $x(t)$ lại 2 lần được $x(2t)$ trên $[0, 0.5]$, sau đó dịch sang phải $1$ đơn vị được tam giác trên $[1, 1.5]$, đỉnh tại $t=1.25$ cao $1$.</li>
      </ul>
    `,
    remarkHtml: R`a) Do $0 < P = 9 < \infty$ và $E=\infty$, $x_1(t)$ là <b>tín hiệu công suất</b>, tuần hoàn với chu kỳ $T_0 = \frac{2\pi}{4\pi} = 0.5\text{ s}$.<br/>b) Phép biến đổi $x(2(t-1))$ vừa làm <b>co độ rộng tín hiệu đi 2 lần</b> (từ $1$ xuống $0.5$) vừa <b>trễ đi 1 đơn vị</b>, biên độ đỉnh không đổi.`,
    rubric: [
      { text: "Tính đúng $P=9, E=\\infty$ và kết luận tín hiệu công suất", pts: 0.75 },
      { text: "Xác định đúng 3 mốc $t=1, 1.25, 1.5$ của $x(2(t-1))$", pts: 0.75 },
      { text: "Nhận xét đúng tác động co thời gian & dịch trễ", pts: 0.5 }
    ]
  },
  {
    id: "pr4",
    group: "Dạng 2",
    chapter: "Chương 2",
    source: "Bài tập tự học 1 (Câu 3)",
    title: "Kiểm tra tính LTI của hệ thống từ phương trình vào–ra",
    promptHtml: R`Cho hệ thống liên tục mô tả bởi $y(t) = 3x(t) + 2$. Hỏi hệ thống trên có phải là hệ thống LTI không? Kiểm tra thêm tính nhân quả, không nhớ và ổn định BIBO.`,
    hintHtml: R`Hệ LTI phải vừa tuyến tính vừa bất biến. Kiểm tra nhanh điều kiện cần của tuyến tính: $x(t)=0$ có cho $y(t)=0$ không?`,
    solutionHtml: R`
      <p><b>1. Kiểm tra tính tuyến tính:</b></p>
      <p>Với $x_1(t) \to y_1(t)=3x_1(t)+2$ và $x_2(t) \to y_2(t)=3x_2(t)+2$.</p>
      <p>Đặt $x_3(t)=x_1(t)+x_2(t)$, ta có:</p>
      $$T\{x_1(t)+x_2(t)\} = 3(x_1(t)+x_2(t)) + 2 \ne y_1(t)+y_2(t) = 3(x_1(t)+x_2(t)) + 4$$
      <p>(Hoặc đơn giản: với $x(t)=0 \Rightarrow y(t)=2 \ne 0$). Vậy hệ thống <b>không tuyến tính</b>.</p>
      <p><b>2. Kiểm tra tính bất biến:</b></p>
      <p>Đặt $x_1(t)=x(t-t_0) \Rightarrow y_1(t)=T\{x_1(t)\}=3x(t-t_0)+2 = y(t-t_0)$. Vậy hệ thống <b>bất biến theo thời gian</b>.</p>
      <p><b>3. Các tính chất khác:</b> Nhân quả (chỉ phụ thuộc $x(t)$ hiện tại), không nhớ, ổn định BIBO (vì $|x(t)|\le M \Rightarrow |y(t)|\le 3M+2 < \infty$).</p>
    `,
    remarkHtml: R`Hệ thống <b>KHÔNG phải là hệ thống LTI</b> vì vi phạm tính tuyến tính (có hằng số cộng $+2$ gây dịch mức DC), mặc dù nó vẫn bất biến, nhân quả, không nhớ và ổn định BIBO.`,
    rubric: [
      { text: "Chứng minh được hệ KHÔNG tuyến tính", pts: 0.75 },
      { text: "Chứng minh được hệ BẤT BIẾN", pts: 0.5 },
      { text: "Kết luận KHÔNG phải LTI + nêu nhân quả/ổn định", pts: 0.5 }
    ]
  },
  {
    id: "pr5",
    group: "Dạng 2",
    chapter: "Chương 2",
    source: "Đề cương Dạng 2 (VD 6–9)",
    title: "Tính tích chập liên tục $y(t) = x(t)*h(t)$ và tổng chập rời rạc",
    promptHtml: R`a) Tính tích chập liên tục $y(t) = x(t)*h(t)$ với $x(t)=u(t)-u(t-2)$ và $h(t)=e^{-t}u(t)$.<br/>b) Cho hệ LTI rời rạc có đáp ứng xung $h[n]=\delta[n]+\delta[n-1]$ và ngõ vào $x[n]=\{\underset{\uparrow}{2}, 3, -1\}$ (bài tập slide Ch.4). Tính $y[n]=x[n]*h[n]$ và nhận xét tính nhân quả, ổn định của cả hai hệ.`,
    hintHtml: R`a) Xét 3 khoảng: $t<0$, $0\le t<2$, $t\ge 2$.<br/>b) $y[n] = x[n]*\delta[n] + x[n]*\delta[n-1] = x[n] + x[n-1]$.`,
    solutionHtml: R`
      <p><b>a) Tích chập liên tục:</b> $y(t)=\int_{-\infty}^{\infty} x(\tau)h(t-\tau)d\tau$. Do $x(\tau)=1$ trên $[0,2]$ và $h(t-\tau)=e^{-(t-\tau)}$ khi $\tau \le t$:</p>
      <ul>
        <li>Khi $t < 0$: không chồng lấn $\Rightarrow y(t) = 0$.</li>
        <li>Khi $0 \le t < 2$: $y(t) = \int_{0}^{t} e^{-(t-\tau)}d\tau = e^{-t}[e^\tau]_0^t = 1 - e^{-t}$.</li>
        <li>Khi $t \ge 2$: $y(t) = \int_{0}^{2} e^{-(t-\tau)}d\tau = e^{-t}(e^2 - 1)$.</li>
      </ul>
      <p><b>b) Tổng chập rời rạc:</b></p>
      $$y[n] = x[n] + x[n-1]$$
      <p>Với $x[n]=\{\underset{\uparrow}{2}, 3, -1\}$ ($n=0,1,2$) và $x[n-1]=\{\underset{\uparrow}{0}, 2, 3, -1\}$ ($n=0,1,2,3$):</p>
      $$y[n] = \{\underset{\uparrow}{2},\; 5,\; 2,\; -1\} \quad (\text{chiều dài } L_y = 3 + 2 - 1 = 4)$$
    `,
    remarkHtml: R`• Hệ liên tục $h(t)=e^{-t}u(t)$: <b>Nhân quả</b> ($h(t)=0, \forall t<0$) và <b>Ổn định BIBO</b> ($\int_0^\infty e^{-t}dt = 1 < \infty$).<br/>• Hệ rời rạc $h[n]=\delta[n]+\delta[n-1]$: <b>Nhân quả</b> ($h[n]=0, \forall n<0$), <b>Ổn định BIBO</b> ($\sum |h[n]| = 2 < \infty$), là bộ lọc <b>FIR</b> chiều dài $2$.`,
    rubric: [
      { text: "Chia đúng 3 khoảng $t<0$, $0\\le t<2$, $t\\ge 2$ và tính đúng $y(t)$", pts: 1.0 },
      { text: "Tính đúng $y[n]=\\{2, 5, 2, -1\\}$ kèm gốc $n=0$", pts: 0.5 },
      { text: "Nhận xét đúng nhân quả & ổn định BIBO cho cả 2 hệ", pts: 0.5 }
    ]
  },
  {
    id: "pr6",
    group: "Dạng 3",
    chapter: "Chương 3",
    source: "Bài tập tự học 2 (Tích vô hướng & Radar)",
    title: "Kiểm tra trực giao & ứng dụng tương quan trong Radar",
    promptHtml: R`1) Cho $x_1(t)=\sin(2\pi t)$, $x_2(t)=\cos(4\pi t)$ trên $[0,1]$ (bằng $0$ ngoài $[0,1]$). Hai tín hiệu có trực giao không?<br/>2) Một Radar phát tín hiệu $x(t)=\sin(\pi t)$ trên $[0,3]$ (bằng $0$ ngoài đoạn đó).<br/>a) Giá trị tự tương quan cực đại của $x(t)$ bằng bao nhiêu?<br/>b) Nếu ngưỡng phát hiện vật cản là $1.0$, xét 2 tín hiệu thu $y_1(t)=0.8\sin[\pi(t-2)]$ và $y_2(t)=0.4\sin[\pi(t-2)]$ trên $[2,5]$: trường hợp nào Radar phát hiện được vật cản?`,
    hintHtml: R`1) Tính $\langle x_1, x_2 \rangle = \int_0^1 \sin(2\pi t)\cos(4\pi t)dt$ bằng công thức tích thành tổng.<br/>2) Tự tương quan cực đại $R_{xx}(0) = E_x = \int_0^3 \sin^2(\pi t)dt$. Khi thu $y(t)=k\cdot x(t-2)$, cực đại tương quan chéo tại $\tau=2$ là $k\cdot E_x$.`,
    solutionHtml: R`
      <p><b>1) Kiểm tra trực giao:</b></p>
      $$\langle x_1, x_2 \rangle = \int_0^1 \sin(2\pi t)\cos(4\pi t)\,dt = \frac{1}{2}\int_0^1 [\sin(6\pi t)-\sin(2\pi t)]\,dt = 0$$
      <p>Vậy $x_1(t)$ và $x_2(t)$ <b>trực giao</b> trên $[0,1]$.</p>
      <p><b>2) Bài toán Radar:</b></p>
      <p>a) Giá trị tự tương quan cực đại đạt tại $\tau=0$, đúng bằng năng lượng $E_x$:</p>
      $$R_{xx}(0) = E_x = \int_0^3 \sin^2(\pi t)\,dt = \int_0^3 \frac{1-\cos(2\pi t)}{2}\,dt = \left[\frac{t}{2}-\frac{\sin(2\pi t)}{4\pi}\right]_0^3 = 1.5$$
      <p>b) Nhận thấy $y_1(t)=0.8\,x(t-2)$ và $y_2(t)=0.4\,x(t-2)$. Giá trị tương quan chéo cực đại đạt tại độ trễ $\tau=2$:</p>
      <ul>
        <li>Trường hợp 1: $R_{y_1 x,\max} = 0.8 \cdot E_x = 0.8 \times 1.5 = 1.2 > 1.0 \Rightarrow$ <b>Phát hiện được vật cản</b>.</li>
        <li>Trường hợp 2: $R_{y_2 x,\max} = 0.4 \cdot E_x = 0.4 \times 1.5 = 0.6 < 1.0 \Rightarrow$ <b>Không phát hiện được vật cản</b>.</li>
      </ul>
    `,
    remarkHtml: R`Hàm tương quan chéo đạt đỉnh tại đúng thời gian trễ truyền sóng $\tau=2\text{ s}$ (cho phép tính khoảng cách mục tiêu $d = c\tau/2$), còn biên độ đỉnh phản ánh độ suy hao tín hiệu dội về để so sánh với ngưỡng phát hiện.`,
    rubric: [
      { text: "Tính đúng tích phân trực giao $= 0$ và kết luận trực giao", pts: 0.5 },
      { text: "Tính đúng $R_{xx}(0) = E_x = 1.5$", pts: 0.5 },
      { text: "Tính đúng đỉnh tương quan $1.2$ và $0.6$, kết luận đúng trường hợp 1", pts: 0.75 },
      { text: "Giải thích ý nghĩa độ trễ $\\tau=2$ và ngưỡng phát hiện", pts: 0.25 }
    ]
  },
  {
    id: "pr7",
    group: "Dạng 3",
    chapter: "Chương 3",
    source: "Đề cương Dạng 3 (VD 10)",
    title: "Chuyển đổi 3 dạng Chuỗi Fourier & vẽ phổ vạch",
    promptHtml: R`Cho tín hiệu tuần hoàn ở dạng chuỗi Fourier lượng giác:
    $$x(t) = 2 + 3\cos(2\pi t) - 4\sin(2\pi t) + \cos(4\pi t) + \sqrt{3}\sin(4\pi t)$$
    a) Viết lại $x(t)$ ở dạng biên độ – pha $A_0 + \sum A_n\cos(n\omega_0 t + \varphi_n)$.<br/>
    b) Chuyển sang dạng mũ phức $\sum c_n e^{jn\omega_0 t}$. Tính và nhận xét phổ vạch biên độ $|c_n|$, phổ pha $\angle c_n$.`,
    hintHtml: R`Lưu ý dấu pha: $a_n\cos + b_n\sin = A_n\cos(\cdot + \varphi_n)$ với $\cos\varphi_n = a_n/A_n$, $\sin\varphi_n = -b_n/A_n$. Hệ số phức $c_n = \frac{a_n - jb_n}{2}$ và $c_{-n} = c_n^*$.`,
    solutionHtml: R`
      <p>Ta có $\omega_0 = 2\pi$, $a_0 = 2$; hài 1 ($n=1$): $a_1=3, b_1=-4$; hài 2 ($n=2$): $a_2=1, b_2=\sqrt{3}$.</p>
      <p><b>a) Dạng biên độ – pha:</b></p>
      <ul>
        <li>$A_0 = a_0 = 2$.</li>
        <li>$n=1$: $A_1 = \sqrt{3^2+(-4)^2} = 5$; $\cos\varphi_1=3/5, \sin\varphi_1=4/5 \Rightarrow \varphi_1 = \arctan(4/3) \approx 53.13^\circ$ ($0.927\text{ rad}$).</li>
        <li>$n=2$: $A_2 = \sqrt{1^2+(\sqrt{3})^2} = 2$; $\cos\varphi_2=1/2, \sin\varphi_2=-\sqrt{3}/2 \Rightarrow \varphi_2 = -\pi/3$ ($-60^\circ$).</li>
      </ul>
      $$x(t) = 2 + 5\cos(2\pi t + 0.927) + 2\cos\left(4\pi t - \frac{\pi}{3}\right)$$
      <p><b>b) Dạng mũ phức:</b></p>
      <ul>
        <li>$c_0 = 2$ ($|c_0|=2, \angle c_0 = 0$).</li>
        <li>$c_1 = \frac{3 - j(-4)}{2} = \frac{3+4j}{2} = 2.5e^{j0.927}$; $\quad c_{-1} = c_1^* = 2.5e^{-j0.927}$.</li>
        <li>$c_2 = \frac{1 - j\sqrt{3}}{2} = 1\cdot e^{-j\pi/3}$; $\quad c_{-2} = c_2^* = 1\cdot e^{j\pi/3}$.</li>
      </ul>
    `,
    remarkHtml: R`Do $x(t)$ là tín hiệu <b>thực và tuần hoàn</b>, phổ của nó là <b>phổ vạch rời rạc</b> tại các bội tần số cơ sở $n\omega_0$; phổ biên độ $|c_n|$ là <b>hàm chẵn</b> ($|c_{-n}|=|c_n|$) và phổ pha $\angle c_n$ là <b>hàm lẻ</b> ($\angle c_{-n} = -\angle c_n$). Công suất theo Parseval: $P = |c_0|^2 + 2|c_1|^2 + 2|c_2|^2 = 4 + 12.5 + 2 = 18.5$.`,
    rubric: [
      { text: "Tính đúng $A_1=5, \\varphi_1\\approx 0.927\\text{ rad}$ và $A_2=2, \\varphi_2=-\\pi/3$", pts: 0.75 },
      { text: "Tính đúng các hệ số phức $c_0, c_{\\pm 1}, c_{\\pm 2}$", pts: 0.75 },
      { text: "Nhận xét đúng phổ vạch chẵn/lẻ của tín hiệu thực", pts: 0.5 }
    ]
  },
  {
    id: "pr8",
    group: "Dạng 4",
    chapter: "Chương 4 (LT)",
    source: "Đề cương Dạng 4 (VD 11–15)",
    title: "Tính CTFT bằng định nghĩa, tính chất điều chế & tần số Nyquist",
    promptHtml: R`a) Tính bằng định nghĩa biến đổi Fourier theo tần số $f$ của xung chữ nhật $x(t)=\Pi(t/T)$.<br/>b) Áp dụng tính chất dịch thời gian và điều chế để tìm FT của $y(t)=\Pi\left(\frac{t-1}{2}\right)\cos(20\pi t)$.<br/>c) Nếu một tín hiệu $m(t)$ có phổ $M(f)=0$ khi $|f|>4\text{ kHz}$ được điều chế thành $s(t)=m(t)\cos(2\pi\cdot 20000 t)$, xác định băng thông của $s(t)$ và tần số lấy mẫu Nyquist $f_N$ của $s(t)$.`,
    hintHtml: R`a) $X(f)=\int_{-T/2}^{T/2} e^{-j2\pi ft}dt$.<br/>b) Với $T=2$, dịch $t_0=1$ nhân $e^{-j2\pi f}$, điều chế $\cos(2\pi f_0 t)$ với $f_0=10\text{ Hz}$ dịch phổ sang $\pm 10\text{ Hz}$ và chia đôi biên độ.`,
    solutionHtml: R`
      <p><b>a) FT của $\Pi(t/T)$ bằng định nghĩa:</b></p>
      $$X(f) = \int_{-T/2}^{T/2} 1\cdot e^{-j2\pi ft}\,dt = \left[\frac{e^{-j2\pi ft}}{-j2\pi f}\right]_{-T/2}^{T/2} = \frac{e^{j\pi fT} - e^{-j\pi fT}}{j2\pi f} = \frac{\sin(\pi fT)}{\pi f} = T\cdot\text{Sa}(\pi fT)$$
      <p><b>b) FT của $y(t)=\Pi\left(\frac{t-1}{2}\right)\cos(2\pi\cdot 10 t)$:</b></p>
      <ul>
        <li>Đặt $g(t)=\Pi\left(\frac{t-1}{2}\right) \xrightarrow{\mathcal{F}} G(f) = 2\text{Sa}(2\pi f)e^{-j2\pi f}$.</li>
        <li>Nhân $\cos(2\pi\cdot 10 t)$ (định lý điều chế):</li>
      </ul>
      $$Y(f) = \frac{1}{2}\big[G(f-10) + G(f+10)\big] = \text{Sa}\big(2\pi(f-10)\big)e^{-j2\pi(f-10)} + \text{Sa}\big(2\pi(f+10)\big)e^{-j2\pi(f+10)}$$
      <p><b>c) Băng thông & Tần số Nyquist:</b></p>
      <p>Phổ $S(f)=\frac{1}{2}[M(f-20\text{k})+M(f+20\text{k})]$ nằm trong $[16\text{ kHz}, 24\text{ kHz}]$ (và đối xứng âm). Vậy $f_{\max} = 24\text{ kHz}$, băng thông dương $B = 24 - 16 = 8\text{ kHz}$, tần số Nyquist:</p>
      $$f_N = 2f_{\max} = 48\text{ kHz}$$
    `,
    remarkHtml: R`Phép dịch thời gian chỉ làm thay đổi <b>phổ pha</b> (thêm pha tuyến tính $-2\pi f t_0$), không đổi phổ biên độ. Phép điều chế cosin dịch toàn bộ phổ băng gốc lên xung quanh tần số sóng mang $\pm f_c$, giúp truyền vô tuyến và ghép kênh theo tần số; để lấy mẫu không chồng phổ cần $f_s \ge 48\text{ kHz}$.`,
    rubric: [
      { text: "Chứng minh đúng $\\Pi(t/T) \\leftrightarrow T\\cdot\\text{Sa}(\\pi fT)$", pts: 0.75 },
      { text: "Áp dụng đúng tính chất dịch thời gian và điều chế cho $Y(f)$", pts: 0.75 },
      { text: "Tìm đúng $f_{\\max}=24\\text{ kHz}$ và $f_N=48\\text{ kHz}$ + nhận xét", pts: 0.5 }
    ]
  },
  {
    id: "pr9",
    group: "Dạng 5",
    chapter: "Chương 5",
    source: "Bài tập slide Chương 5 (5.38)",
    title: "Biến đổi Laplace thuận & ngược (cực đơn và cực bội)",
    promptHtml: R`a) Tìm biến đổi Laplace thuận (và ghi ROC) của $x(t) = e^{-2t}u(t-3)$.<br/>b) Tìm biến đổi Laplace ngược của $F_1(s) = \dfrac{10(s+6)}{(s+1)(s+3)}$ và $F_2(s) = \dfrac{s}{(s+1)^2}$ (giả sử tín hiệu nhân quả).`,
    hintHtml: R`a) Viết $e^{-2t}u(t-3) = e^{-6}e^{-2(t-3)}u(t-3)$ rồi dùng tính chất dịch thời gian.<br/>b) Với $F_2(s)$, viết tử số $s = (s+1)-1$ để tách nhanh không cần đạo hàm!`,
    solutionHtml: R`
      <p><b>a) Laplace thuận:</b></p>
      $$x(t) = e^{-2(t-3+3)}u(t-3) = e^{-6}e^{-2(t-3)}u(t-3)$$
      <p>Biết $e^{-2t}u(t) \leftrightarrow \frac{1}{s+2}$ (ROC: $\text{Re}(s)>-2$). Áp dụng dịch thời gian $t_0=3$:</p>
      $$X(s) = e^{-6}\frac{e^{-3s}}{s+2}, \qquad \text{ROC: } \text{Re}(s) > -2$$
      <p><b>b) Laplace ngược:</b></p>
      <ul>
        <li>$F_1(s) = \frac{K_1}{s+1} + \frac{K_2}{s+3}$ với $K_1 = \frac{10(5)}{2}=25$, $K_2 = \frac{10(3)}{-2}=-15$:
          $$f_1(t) = \big(25e^{-t} - 15e^{-3t}\big)u(t), \quad (\text{ROC: }\text{Re}(s)>-1)$$
        </li>
        <li>$F_2(s) = \frac{(s+1)-1}{(s+1)^2} = \frac{1}{s+1} - \frac{1}{(s+1)^2}$:
          $$f_2(t) = \big(e^{-t} - te^{-t}\big)u(t), \quad (\text{ROC: }\text{Re}(s)>-1)$$
        </li>
      </ul>
    `,
    remarkHtml: R`Cả $F_1(s)$ (cực $p=-1, -3$) và $F_2(s)$ (cực kép $p=-1$) đều có tất cả các cực nằm bên trái trục ảo ($\text{Re}(p_i)<0$) và ROC chứa trục ảo, nên tín hiệu tắt dần về $0$ khi $t\to\infty$.`,
    rubric: [
      { text: "Tính đúng $X(s)=e^{-6}\\frac{e^{-3s}}{s+2}$ và ghi ROC $\\text{Re}(s)>-2$", pts: 0.75 },
      { text: "Tính đúng $f_1(t)=(25e^{-t}-15e^{-3t})u(t)$", pts: 0.5 },
      { text: "Tính đúng $f_2(t)=(e^{-t}-te^{-t})u(t)$", pts: 0.5 },
      { text: "Nhận xét đúng vị trí cực & tính tắt dần", pts: 0.25 }
    ]
  },
  {
    id: "pr10",
    group: "Dạng 5",
    chapter: "Chương 5",
    source: "Bài tập slide Chương 5 (5.53 & 5.63)",
    title: "Hệ LTI liên tục: tìm $y(t)$, xét ổn định & vẽ sơ đồ khối",
    promptHtml: R`Cho hệ thống LTI liên tục nhân quả ở trạng thái không có hàm truyền đạt:
    $$H(s) = \frac{s+5}{s^2 + 4s + 3}$$
    a) Tìm đáp ứng ngõ ra $y(t)$ khi tín hiệu vào $x(t) = e^{-2t}u(t)$.<br/>
    b) Xác định các cực, ROC của $H(s)$ và kết luận tính ổn định của hệ thống.<br/>
    c) Nêu cách vẽ sơ đồ khối thực hiện hệ thống theo <b>Trực tiếp dạng II</b> và <b>dạng Song song</b>.`,
    hintHtml: R`a) $Y(s)=X(s)H(s)=\frac{s+5}{(s+1)(s+2)(s+3)}$. Phân tích 3 cực đơn.<br/>c) Trực tiếp dạng II: chia tử mẫu cho $s^2 \Rightarrow \frac{s^{-1}+5s^{-2}}{1+4s^{-1}+3s^{-2}}$.`,
    solutionHtml: R`
      <p><b>a) Tìm đáp ứng ngõ ra $y(t)$:</b> Ta có $X(s)=\frac{1}{s+2}$ ($\text{Re}(s)>-2$), $s^2+4s+3=(s+1)(s+3)$.</p>
      $$Y(s) = H(s)X(s) = \frac{s+5}{(s+1)(s+2)(s+3)} = \frac{K_1}{s+1} + \frac{K_2}{s+2} + \frac{K_3}{s+3}$$
      <ul>
        <li>$K_1 = \frac{4}{1\cdot 2} = 2$; $\quad K_2 = \frac{3}{(-1)\cdot 1} = -3$; $\quad K_3 = \frac{2}{(-2)(-1)} = 1$.</li>
      </ul>
      $$y(t) = \big(2e^{-t} - 3e^{-2t} + e^{-3t}\big)u(t)$$
      <p><b>b) Cực & ROC của $H(s)$:</b> Cực tại $p_1=-1, p_2=-3$. Do hệ nhân quả nên $\text{ROC: } \text{Re}(s) > -1$.</p>
      <p><b>c) Sơ đồ khối:</b></p>
      <ul>
        <li><i>Trực tiếp dạng II:</i> $H(s)=\frac{0 + 1\cdot s^{-1} + 5\cdot s^{-2}}{1 + 4s^{-1} + 3s^{-2}}$ $\Rightarrow$ 1 cột gồm <b>2 bộ tích phân $1/s$</b> nối tiếp; nhánh hồi tiếp bên trái nhân $-4$ (sau $1/s$ thứ nhất) và $-3$ (sau $1/s$ thứ hai) về bộ cộng đầu vào; nhánh tiến bên phải nhân $1$ và $5$ về bộ cộng đầu ra ($b_0=0$).</li>
        <li><i>Dạng song song:</i> $H(s) = \frac{2}{s+1} - \frac{1}{s+3}$ $\Rightarrow$ 2 khối $\frac{2}{s+1}$ và $\frac{1}{s+3}$ mắc song song, cộng/trừ tại bộ cộng đầu ra.</li>
      </ul>
    `,
    remarkHtml: R`Hệ thống có các cực $p_1=-1, p_2=-3$ đều có phần thực âm ($\text{Re}(p_i)<0$), do đó ROC $\text{Re}(s)>-1$ chứa trục ảo $\text{Re}(s)=0 \Rightarrow$ Hệ thống <b>nhân quả và ổn định BIBO</b>. Khi $t\to\infty$, đáp ứng $y(t)\to 0$.`,
    rubric: [
      { text: "Phân tích đúng $K_1=2, K_2=-3, K_3=1$ và suy ra $y(t)$", pts: 0.75 },
      { text: "Xác định đúng cực, ROC $\\text{Re}(s)>-1$ và kết luận ổn định", pts: 0.5 },
      { text: "Vẽ/mô tả đúng Trực tiếp dạng II (hệ số $-4,-3$ và $1,5$) & Song song", pts: 0.75 }
    ]
  },
  {
    id: "pr11",
    group: "Dạng 6",
    chapter: "Chương 4 (RR)",
    source: "Đề cương Dạng 6 (VD 17–21)",
    title: "DTFT, đáp ứng tần số $H(e^{j\\omega})$ và nhận xét đặc tính lọc",
    promptHtml: R`Cho hệ thống LTI rời rạc có đáp ứng xung $h[n] = (0.5)^n u[n]$.<br/>a) Tìm đáp ứng tần số $H(e^{j\omega})$ bằng DTFT.<br/>b) Tính phổ biên độ $|H(e^{j\omega})|$ tại $\omega=0$, $\omega=\pi/2$ và $\omega=\pi$.<br/>c) Nhận xét hệ thống đóng vai trò là <b>bộ lọc thông thấp</b> hay <b>thông cao</b>? Giải thích.<br/>d) Nếu ngõ vào là $x[n]=\delta[n]+\delta[n-1]$, tìm $Y(e^{j\omega})$ của ngõ ra.`,
    hintHtml: R`Tra bảng/tính cấp số nhân: $a^n u[n] \leftrightarrow \frac{1}{1-ae^{-j\omega}}$ với $|a|<1$. Dùng $e^{-j\omega}=\cos\omega - j\sin\omega$ để tính mô-đun $|1-0.5e^{-j\omega}|$.`,
    solutionHtml: R`
      <p><b>a) Đáp ứng tần số:</b> Vì $|0.5|<1$ nên DTFT hội tụ:</p>
      $$H(e^{j\omega}) = \sum_{n=0}^{\infty} (0.5 e^{-j\omega})^n = \frac{1}{1 - 0.5e^{-j\omega}}$$
      <p><b>b) Phổ biên độ:</b> $|H(e^{j\omega})| = \dfrac{1}{\sqrt{(1-0.5\cos\omega)^2 + (0.5\sin\omega)^2}} = \dfrac{1}{\sqrt{1.25 - \cos\omega}}$.</p>
      <ul>
        <li>Tại $\omega=0$: $|H(e^{j0})| = \frac{1}{1-0.5} = 2$.</li>
        <li>Tại $\omega=\pi/2$: $|H(e^{j\pi/2})| = \frac{1}{\sqrt{1.25}} \approx 0.894$.</li>
        <li>Tại $\omega=\pi$: $|H(e^{j\pi})| = \frac{1}{1+0.5} = \frac{2}{3} \approx 0.667$.</li>
      </ul>
      <p><b>d) Phổ ngõ ra:</b> $X(e^{j\omega}) = 1 + e^{-j\omega} \Rightarrow Y(e^{j\omega}) = X(e^{j\omega})H(e^{j\omega}) = \dfrac{1+e^{-j\omega}}{1-0.5e^{-j\omega}}$.</p>
    `,
    remarkHtml: R`Phổ biên độ $|H(e^{j\omega})|$ đạt cực đại tại tần số thấp $\omega=0$ ($|H|=2$) và giảm dần khi tiến tới tần số cao $\omega=\pi$ ($|H|=2/3$). Do đó hệ thống là <b>bộ lọc thông thấp (LPF)</b>: khuếch đại thành phần tần số thấp và suy giảm thành phần tần số cao. Phổ DTFT tuần hoàn với chu kỳ $2\pi$.`,
    rubric: [
      { text: "Tính đúng $H(e^{j\\omega})=\\frac{1}{1-0.5e^{-j\\omega}}$", pts: 0.5 },
      { text: "Tính đúng $|H|$ tại $\\omega=0, \\pi/2, \\pi$", pts: 0.5 },
      { text: "Nhận xét đúng bộ lọc thông thấp và giải thích rõ", pts: 0.5 },
      { text: "Tìm đúng $Y(e^{j\\omega})$", pts: 0.5 }
    ]
  },
  {
    id: "pr12",
    group: "Dạng 6",
    chapter: "Chương 4 (RR)",
    source: "Slide Chương 4 rời rạc (tr. 22–23)",
    title: "Tính DFT 4 điểm và phân tích phổ biên độ, phổ pha",
    promptHtml: R`Cho dãy rời rạc hữu hạn $N=4$ mẫu: $x[n] = \{1, 2, 0, -1\}$ với $n=0,1,2,3$.<br/>a) Tính biến đổi DFT 4 điểm $X[k]$ ($k=0,1,2,3$).<br/>b) Xác định phổ biên độ $|X[k]|$ và phổ pha $\arg X[k]$.<br/>c) Giải thích ý nghĩa thành phần $X[0]$ và sự đối xứng của phổ.`,
    hintHtml: R`Dùng $X[k] = \sum_{n=0}^{3} x[n] (-j)^{kn}$ vì $e^{-j\frac{2\pi}{4}} = -j$.`,
    solutionHtml: R`
      <p><b>a) Tính DFT 4 điểm:</b> $X[k] = x[0] + x[1](-j)^k + x[2](-1)^k + x[3](j)^k = 1 + 2(-j)^k - (j)^k$.</p>
      <ul>
        <li>$k=0$: $X[0] = 1 + 2 - 1 = 2$.</li>
        <li>$k=1$: $X[1] = 1 - 2j - j = 1 - 3j$.</li>
        <li>$k=2$: $X[2] = 1 - 2 + 1 = 0$.</li>
        <li>$k=3$: $X[3] = 1 + 2j + j = 1 + 3j$.</li>
      </ul>
      <p><b>b) Phổ biên độ & phổ pha:</b></p>
      <ul>
        <li>$|X[k]| = \{2,\; \sqrt{10}\approx 3.16,\; 0,\; \sqrt{10}\approx 3.16\}$.</li>
        <li>$\arg X[k] = \{0,\; \arctan(-3)\approx -1.25\text{ rad},\; 0,\; \arctan(3)\approx 1.25\text{ rad}\}$.</li>
      </ul>
    `,
    remarkHtml: R`Thành phần $X[0] = \sum x[n] = 2$ biểu thị <b>thành phần một chiều (DC)</b> của tín hiệu. Vì $x[n]$ là dãy thực nên phổ DFT có tính <b>đối xứng liên hợp phức</b>: $X[3] = X^*[1]$ ($|X[3]|=|X[1]|$ và $\arg X[3]=-\arg X[1]$).`,
    rubric: [
      { text: "Viết đúng công thức DFT và tính đúng $X[k]=\\{2, 1-3j, 0, 1+3j\\}$", pts: 1.0 },
      { text: "Tính đúng phổ biên độ và phổ pha", pts: 0.5 },
      { text: "Giải thích đúng ý nghĩa $X[0]$ và tính đối xứng liên hợp", pts: 0.5 }
    ]
  },
  {
    id: "pr13",
    group: "Dạng 7",
    chapter: "Chương 6",
    source: "Bài tập slide Chương 6 (6.25 & 6.51)",
    title: "Biến đổi Z thuận, ngược theo từng ROC & xét nhân quả/ổn định",
    promptHtml: R`a) Tìm biến đổi Z hai phía và ROC của $x[n] = 2\left(\frac{1}{2}\right)^n u[n] - 3\left(\frac{1}{3}\right)^{n-2} u[n-2]$.<br/>b) Cho hàm truyền đạt $H(z) = \dfrac{4z^2 - 5z}{2z^2 - 5z + 2}$. Hãy tìm đáp ứng xung $h[n]$ trong 3 trường hợp: (i) Hệ nhân quả; (ii) Hệ ổn định; (iii) Có tồn tại hệ vừa nhân quả vừa ổn định không?`,
    hintHtml: R`a) Dùng tính chất tuyến tính và dịch thời gian $x[n-2] \leftrightarrow z^{-2}X(z)$, ROC lấy giao 2 miền.<br/>b) Chia $H(z)/z = \frac{4z-5}{2(z-1/2)(z-2)}$, tách phân thức rồi nhìn 2 cực $p_1=1/2, p_2=2$.`,
    solutionHtml: R`
      <p><b>a) Biến đổi Z thuận:</b></p>
      <ul>
        <li>$2(1/2)^n u[n] \leftrightarrow \frac{2}{1 - \frac{1}{2}z^{-1}}$, ROC: $|z| > 1/2$.</li>
        <li>$-3(1/3)^{n-2} u[n-2] \leftrightarrow \frac{-3z^{-2}}{1 - \frac{1}{3}z^{-1}}$, ROC: $|z| > 1/3$.</li>
      </ul>
      $$X(z) = \frac{2}{1 - \frac{1}{2}z^{-1}} - \frac{3z^{-2}}{1 - \frac{1}{3}z^{-1}}, \qquad \text{ROC: } |z| > \frac{1}{2}$$
      <p><b>b) Biến đổi Z ngược của $H(z)$:</b></p>
      $$\frac{H(z)}{z} = \frac{4z-5}{2(z-1/2)(z-2)} = \frac{1}{z-1/2} + \frac{1}{z-2} \Rightarrow H(z) = \frac{1}{1-\frac{1}{2}z^{-1}} + \frac{1}{1-2z^{-1}}$$
      <ul>
        <li><b>(i) Hệ nhân quả:</b> ROC nằm ngoài cực lớn nhất $|z|>2 \Rightarrow h[n] = \big[(1/2)^n + 2^n\big]u[n]$.</li>
        <li><b>(ii) Hệ ổn định:</b> ROC phải chứa $|z|=1 \Rightarrow \frac{1}{2} < |z| < 2 \Rightarrow h[n] = (1/2)^n u[n] - 2^n u[-n-1]$ (dãy 2 phía, không nhân quả).</li>
        <li><b>(iii) Vừa nhân quả vừa ổn định:</b> Không tồn tại! Vì cực $p_2=2$ nằm ngoài vòng tròn đơn vị ($|p_2|>1$), nên ROC nhân quả $|z|>2$ không thể chứa $|z|=1$.</li>
      </ul>
    `,
    remarkHtml: R`Ví dụ này minh họa vai trò quyết định của <b>ROC</b>: cùng một hàm $H(z)$ nhưng chọn ROC khác nhau sẽ cho hệ nhân quả (không ổn định) hoặc hệ ổn định (không nhân quả). Để hệ vừa nhân quả vừa ổn định, <b>mọi cực</b> phải thỏa $|p_i| < 1$.`,
    rubric: [
      { text: "Tính đúng $X(z)$ và ROC $|z|>1/2$", pts: 0.5 },
      { text: "Phân tích đúng $H(z) = \\frac{1}{1-0.5z^{-1}} + \\frac{1}{1-2z^{-1}}$", pts: 0.5 },
      { text: "Tìm đúng $h[n]$ cho trường hợp nhân quả và ổn định", pts: 0.5 },
      { text: "Giải thích đúng vì sao không tồn tại hệ vừa nhân quả vừa ổn định", pts: 0.5 }
    ]
  },
  {
    id: "pr14",
    group: "Dạng 7",
    chapter: "Chương 6",
    source: "Slide Chương 6 (6.44 & 6.53)",
    title: "Giải phương trình sai phân bằng ZT 1 phía & phân loại FIR/IIR",
    promptHtml: R`Cho hệ thống LTI rời rạc nhân quả mô tả bởi phương trình sai phân:
    $$y[n] - 3y[n-1] + 2y[n-2] = x[n], \qquad n \ge 0$$
    a) Tìm hàm truyền đạt $H(z)$, đáp ứng xung $h[n]$ và cho biết hệ là <b>FIR</b> hay <b>IIR</b>? Hệ có ổn định không?<br/>
    b) Giải phương trình sai phân tìm $y[n]$ khi $x[n]=3^{n-2}u[n]$ và điều kiện đầu $y[-1]=-1/3$, $y[-2]=-4/9$ (dùng ZT 1 phía).`,
    hintHtml: R`a) $H(z)=\frac{1}{1-3z^{-1}+2z^{-2}}$.<br/>b) Dùng $y[n-1]\leftrightarrow z^{-1}Y^+(z)+y[-1]$ và $y[n-2]\leftrightarrow z^{-2}Y^+(z)+y[-1]z^{-1}+y[-2]$.`,
    solutionHtml: R`
      <p><b>a) Hàm truyền đạt & đáp ứng xung:</b></p>
      $$H(z) = \frac{1}{1 - 3z^{-1} + 2z^{-2}} = \frac{z^2}{(z-1)(z-2)} = \frac{-1}{1-z^{-1}} + \frac{2}{1-2z^{-1}}$$
      <p>Do hệ nhân quả (ROC: $|z|>2$): $\quad h[n] = \big(2\cdot 2^n - 1\big)u[n] = \big(2^{n+1} - 1\big)u[n]$.</p>
      <p><b>b) Giải PTSP bằng ZT 1 phía:</b> Ta có $X^+(z) = \frac{3^{-2}}{1-3z^{-1}} = \frac{1/9}{1-3z^{-1}}$. Lấy ZT 1 phía 2 vế:</p>
      $$Y(z) - 3\big[y[-1]+z^{-1}Y(z)\big] + 2\big[y[-2]+y[-1]z^{-1}+z^{-2}Y(z)\big] = X(z)$$
      <p>Thay $y[-1]=-1/3$, $y[-2]=-4/9$ vào và rút gọn:</p>
      $$(1 - 3z^{-1} + 2z^{-2})Y(z) + \frac{1}{9} - \frac{2}{3}z^{-1} = \frac{1/9}{1-3z^{-1}}$$
      $$\Rightarrow \frac{Y(z)}{z} = \frac{1}{(z-1)(z-3)} = -\frac{1}{2}\cdot\frac{1}{z-1} + \frac{1}{2}\cdot\frac{1}{z-3}$$
      $$\Rightarrow Y(z) = -\frac{1}{2}\cdot\frac{1}{1-z^{-1}} + \frac{1}{2}\cdot\frac{1}{1-3z^{-1}} \Rightarrow y[n] = \frac{1}{2}(3^n - 1)u[n]$$
    `,
    remarkHtml: R`• Hệ thống có thành phần hồi tiếp $y[n-1], y[n-2]$ và các cực khác $0$ ($p_1=1, p_2=2$), đáp ứng xung $h[n]$ dài vô hạn $\Rightarrow$ Hệ là <b>IIR</b>.<br/>• Vì có cực $p_1=1$ (nằm trên vòng tròn đơn vị) và $p_2=2$ (nằm ngoài vòng tròn đơn vị), ROC nhân quả $|z|>2$ không chứa $|z|=1$ $\Rightarrow$ Hệ thống <b>không ổn định BIBO</b>.`,
    rubric: [
      { text: "Tìm đúng $H(z)$ và $h[n]=(2^{n+1}-1)u[n]$", pts: 0.5 },
      { text: "Thiết lập đúng phương trình ZT 1 phía với $y[-1], y[-2]$", pts: 0.5 },
      { text: "Giải đúng $y[n]=\\frac{1}{2}(3^n-1)u[n]$", pts: 0.5 },
      { text: "Kết luận đúng hệ IIR và không ổn định (giải thích theo vị trí cực)", pts: 0.5 }
    ]
  }
];

const MOCK_EXAMS = [
  {
    id: "exam1",
    title: "Đề thi thử số 1 – Mô phỏng chuẩn TEL1368",
    durationMinutes: 90,
    subtitle: "Gồm 5 câu (10 điểm) • Đủ cả Lý thuyết, Tính toán và Nhận xét kết quả (Ch. 1–6)",
    questions: [
      {
        id: "e1q1",
        pts: 2.0,
        title: "Câu 1 (2.0 điểm – Lý thuyết Ch. 2 & 6)",
        promptHtml: R`a) Phát biểu định nghĩa hệ thống LTI và nêu điều kiện nhân quả, ổn định BIBO theo đáp ứng xung $h(t), h[n]$.<br/>b) ROC của biến đổi Z là gì? Nêu mối quan hệ giữa ROC, vị trí cực với tính nhân quả và ổn định của hệ LTI rời rạc.`,
        solutionHtml: R`
          <ul>
            <li><b>a)</b> LTI = Tuyến tính + Bất biến. Đặc trưng bởi $h(t)/h[n]$ và $y=x*h$. Nhân quả: $h(t)=0,\forall t<0$ ($h[n]=0,\forall n<0$). Ổn định BIBO: $\int_{-\infty}^\infty |h(t)|dt < \infty$ ($\sum_{n=-\infty}^\infty |h[n]| < \infty$).</li>
            <li><b>b)</b> ROC là tập hợp $z\in\mathbb{C}$ để $\sum |x[n]z^{-n}|<\infty$. Nhân quả $\Leftrightarrow$ ROC $|z|>r_{\max}$ (chứa $\infty$). Ổn định $\Leftrightarrow$ ROC chứa $|z|=1$. Vừa nhân quả vừa ổn định $\Leftrightarrow$ mọi cực thỏa $|p_i|<1$.</li>
          </ul>
        `,
        rubric: [
          { text: "Định nghĩa đúng LTI + điều kiện nhân quả theo $h(t), h[n]$", pts: 0.5 },
          { text: "Điều kiện ổn định BIBO có trị tuyệt đối", pts: 0.5 },
          { text: "Định nghĩa đúng ROC và 3 ý nghĩa của ROC", pts: 0.5 },
          { text: "Nêu đúng quan hệ ROC/cực với nhân quả & ổn định", pts: 0.5 }
        ]
      },
      {
        id: "e1q2",
        pts: 2.0,
        title: "Câu 2 (2.0 điểm – Chương 1 & 2)",
        promptHtml: R`a) Cho tín hiệu $x(t) = 4e^{-2t}u(t)$. Tính năng lượng $E$, công suất $P$ và kết luận loại tín hiệu.<br/>b) Xét hệ thống $y(t) = t\cdot x(t)$. Kiểm tra tính tuyến tính, bất biến và nhân quả. Hệ có phải LTI không?`,
        solutionHtml: R`
          <p><b>a)</b> $E = \int_0^\infty 16e^{-4t}dt = \left[-4e^{-4t}\right]_0^\infty = 4$. Vì $0<E<\infty \Rightarrow P=0 \Rightarrow$ <b>Tín hiệu năng lượng</b>.</p>
          <p><b>b)</b> Tuyến tính: $T\{ax_1+bx_2\}=t(ax_1+bx_2)=ay_1+by_2$ (Đúng).<br/>
          Bất biến: $y_1(t)=T\{x(t-t_0)\}=t\cdot x(t-t_0) \ne y(t-t_0)=(t-t_0)x(t-t_0) \Rightarrow$ <b>Không bất biến</b>.<br/>
          Nhân quả: Có (chỉ phụ thuộc $x(t)$ tại $t$).<br/>
          <b>Nhận xét:</b> Vì không bất biến nên hệ <b>không phải LTI</b>.</p>
        `,
        rubric: [
          { text: "Tính đúng $E=4$, $P=0$ và kết luận tín hiệu năng lượng", pts: 0.75 },
          { text: "Chứng minh đúng hệ tuyến tính và nhân quả", pts: 0.5 },
          { text: "Chứng minh đúng hệ KHÔNG bất biến và kết luận không phải LTI", pts: 0.75 }
        ]
      },
      {
        id: "e1q3",
        pts: 2.0,
        title: "Câu 3 (2.0 điểm – Chương 3 & 4)",
        promptHtml: R`a) Cho tín hiệu tuần hoàn $x(t) = 1 + 2\cos(10\pi t) + 2\sin(10\pi t)$. Viết $x(t)$ về dạng biên độ–pha và dạng mũ phức.<br/>b) Cho hệ LTI rời rạc có $h[n] = \frac{1}{2}(\delta[n] + \delta[n-1])$. Tìm $H(e^{j\omega})$, tính $|H(e^{j\omega})|$ và nhận xét đây là bộ lọc thông thấp hay thông cao.`,
        solutionHtml: R`
          <p><b>a)</b> $a_0=1, a_1=2, b_1=2 \Rightarrow A_1 = 2\sqrt{2}, \varphi_1 = -\pi/4$.<br/>
          Dạng biên độ–pha: $x(t) = 1 + 2\sqrt{2}\cos(10\pi t - \pi/4)$.<br/>
          Dạng mũ phức: $c_0=1$, $c_1 = \frac{2-2j}{2} = 1-j = \sqrt{2}e^{-j\pi/4}$, $c_{-1}=1+j=\sqrt{2}e^{j\pi/4}$.</p>
          <p><b>b)</b> $H(e^{j\omega}) = \frac{1}{2}(1+e^{-j\omega}) = \cos(\omega/2)e^{-j\omega/2} \Rightarrow |H(e^{j\omega})|=|\cos(\omega/2)|$.<br/>
          Tại $\omega=0: |H|=1$; tại $\omega=\pi: |H|=0$.<br/>
          <b>Nhận xét:</b> Đây là <b>bộ lọc thông thấp (LPF)</b> có pha tuyến tính.</p>
        `,
        rubric: [
          { text: "Chuyển đúng sang dạng biên độ–pha và mũ phức", pts: 1.0 },
          { text: "Tính đúng $H(e^{j\\omega})$ và $|H(e^{j\\omega})|=|\\cos(\\omega/2)|$", pts: 0.5 },
          { text: "Nhận xét đúng bộ lọc thông thấp (so sánh $\\omega=0$ và $\\omega=\\pi$)", pts: 0.5 }
        ]
      },
      {
        id: "e1q4",
        pts: 2.0,
        title: "Câu 4 (2.0 điểm – Chương 5: Biến đổi Laplace)",
        promptHtml: R`Cho hệ thống LTI liên tục nhân quả mô tả bởi PTVP (trạng thái ban đầu bằng $0$):
        $$y''(t) + 5y'(t) + 6y(t) = x'(t) + x(t)$$
        a) Tìm hàm truyền đạt $H(s)$ và đáp ứng xung $h(t)$ (ghi rõ ROC).<br/>
        b) Nhận xét tính ổn định của hệ thống và mô tả sơ đồ khối Trực tiếp dạng II.`,
        solutionHtml: R`
          <p><b>a)</b> $H(s)=\dfrac{s+1}{s^2+5s+6}=\dfrac{s+1}{(s+2)(s+3)} = \dfrac{-1}{s+2} + \dfrac{2}{s+3}$.<br/>
          Vì hệ nhân quả: ROC $\text{Re}(s)>-2$ $\Rightarrow h(t)=(-e^{-2t}+2e^{-3t})u(t)$.</p>
          <p><b>b)</b> Các cực $p_1=-2, p_2=-3$ đều có phần thực âm, ROC chứa trục ảo $\Rightarrow$ <b>Hệ nhân quả và ổn định BIBO</b>.<br/>
          <i>Sơ đồ khối Trực tiếp dạng II:</i> $H(s)=\frac{s^{-1}+s^{-2}}{1+5s^{-1}+6s^{-2}}$: 1 cột gồm 2 bộ tích phân $1/s$, hồi tiếp trái $-5, -6$; nhánh tiến phải $1, 1$ ($b_0=0$).</p>
        `,
        rubric: [
          { text: "Tìm đúng $H(s)$ và tách đúng phân thức tối giản", pts: 0.75 },
          { text: "Tìm đúng $h(t)$ và ghi đúng ROC $\\text{Re}(s)>-2$", pts: 0.5 },
          { text: "Kết luận đúng ổn định + vẽ/mô tả đúng sơ đồ khối", pts: 0.75 }
        ]
      },
      {
        id: "e1q5",
        pts: 2.0,
        title: "Câu 5 (2.0 điểm – Chương 6: Biến đổi Z)",
        promptHtml: R`Cho hệ LTI rời rạc nhân quả: $y[n] - \frac{3}{4}y[n-1] + \frac{1}{8}y[n-2] = 2x[n]$.<br/>
        a) Tìm hàm truyền đạt $H(z)$, các cực, ROC và đáp ứng xung $h[n]$.<br/>
        b) Cho biết hệ là FIR hay IIR? Hệ có ổn định không? Giải thích.`,
        solutionHtml: R`
          <p><b>a)</b> $H(z)=\dfrac{2}{1-\frac{3}{4}z^{-1}+\frac{1}{8}z^{-2}} = \dfrac{2}{(1-\frac{1}{2}z^{-1})(1-\frac{1}{4}z^{-1})} = \dfrac{4}{1-\frac{1}{2}z^{-1}} - \dfrac{2}{1-\frac{1}{4}z^{-1}}$.<br/>
          Các cực: $p_1=1/2$, $p_2=1/4$. Do nhân quả nên ROC: $|z|>1/2$.<br/>
          Đáp ứng xung: $h[n] = \big[4(1/2)^n - 2(1/4)^n\big]u[n]$.</p>
          <p><b>b) Nhận xét:</b> Hệ có hồi tiếp $y[n-1], y[n-2]$ (cực khác $0$, $h[n]$ dài vô hạn) $\Rightarrow$ <b>Hệ IIR</b>. Cả hai cực $|p_1|=0.5 < 1$ và $|p_2|=0.25 < 1$ nằm hẳn bên trong vòng tròn đơn vị (ROC chứa $|z|=1$) $\Rightarrow$ <b>Hệ ổn định BIBO</b>.</p>
        `,
        rubric: [
          { text: "Tìm đúng $H(z)$ và 2 cực $1/2, 1/4$", pts: 0.5 },
          { text: "Phân tích phân thức và tìm đúng $h[n]$ + ROC $|z|>1/2$", pts: 0.75 },
          { text: "Kết luận đúng IIR và Ổn định BIBO có giải thích theo cực", pts: 0.75 }
        ]
      }
    ]
  },
  {
    id: "exam2",
    title: "Đề thi thử số 2 – Nâng cao kỹ năng nhận xét & giải PTSP",
    durationMinutes: 90,
    subtitle: "Gồm 5 câu (10 điểm) • Tập trung vào CTFT, Tích chập, Laplace có điều kiện đầu & ZT 1 phía",
    questions: [
      {
        id: "e2q1",
        pts: 2.0,
        title: "Câu 1 (2.0 điểm – Lý thuyết Ch. 3 & 4)",
        promptHtml: R`a) Phát biểu định lý Wiener–Khintchine và nêu ý nghĩa của hàm tự tương quan $R_{xx}(\tau)$.<br/>b) Phát biểu định lý lấy mẫu Shannon và giải thích vì sao các bộ lọc lý tưởng không thực hiện được trong thực tế.`,
        solutionHtml: R`
          <ul>
            <li><b>a)</b> $S_x(f)=\mathcal{F}\{R_{xx}(\tau)\}$: Biến đổi Fourier của hàm tự tương quan là mật độ phổ công suất (PSD). $R_{xx}(\tau)$ là hàm chẵn (với tín hiệu thực), đạt cực đại tại $\tau=0$ bằng năng lượng $E_x$ hoặc công suất $P_x$.</li>
            <li><b>b)</b> Định lý Shannon: $f_s \ge 2f_{\max}$ để khôi phục tín hiệu băng giới hạn không bị chồng phổ (aliasing). Bộ lọc lý tưởng có đáp ứng xung dạng $\text{sinc}$ trải dài về $-\infty$ ($h(t)\ne 0$ với $t<0$) $\Rightarrow$ <b>không nhân quả</b> nên không chế tạo tuyệt đối được.</li>
          </ul>
        `,
        rubric: [
          { text: "Nêu đúng định lý Wiener–Khintchine và ý nghĩa $R_{xx}(\\tau)$", pts: 1.0 },
          { text: "Phát biểu đúng định lý Shannon ($f_s \\ge 2f_{\\max}$) & hiện tượng chồng phổ", pts: 0.5 },
          { text: "Giải thích đúng bộ lọc lý tưởng không nhân quả", pts: 0.5 }
        ]
      },
      {
        id: "e2q2",
        pts: 2.0,
        title: "Câu 2 (2.0 điểm – Chương 2: Tích chập)",
        promptHtml: R`Tính tích chập $y(t) = x(t)*h(t)$ với $x(t) = e^{-t}u(t)$ và $h(t) = e^{-3t}u(t)$. Nhận xét tính nhân quả và ổn định của hệ thống có đáp ứng xung $h(t)$.`,
        solutionHtml: R`
          <p>Với $t<0$: $y(t)=0$. Với $t\ge 0$:</p>
          $$y(t) = \int_0^t e^{-\tau}e^{-3(t-\tau)}d\tau = e^{-3t}\int_0^t e^{2\tau}d\tau = \frac{1}{2}(e^{-t}-e^{-3t})u(t)$$
          <p><b>Nhận xét:</b> $h(t)=e^{-3t}u(t)=0$ khi $t<0 \Rightarrow$ <b>Nhân quả</b>; $\int_0^\infty e^{-3t}dt = 1/3 < \infty \Rightarrow$ <b>Ổn định BIBO</b>.</p>
        `,
        rubric: [
          { text: "Thiết lập đúng tích phân tích chập với cận $0$ đến $t$", pts: 0.75 },
          { text: "Tính đúng $y(t)=\\frac{1}{2}(e^{-t}-e^{-3t})u(t)$", pts: 0.75 },
          { text: "Nhận xét đúng nhân quả và ổn định BIBO", pts: 0.5 }
        ]
      },
      {
        id: "e2q3",
        pts: 2.0,
        title: "Câu 3 (2.0 điểm – Chương 4: CTFT & Hệ LTI)",
        promptHtml: R`Cho hệ LTI liên tục có đáp ứng xung $h(t)=e^{-2t}u(t)$ và tín hiệu vào $x(t)=e^{-t}u(t)$. Dùng <b>Biến đổi Fourier (CTFT)</b> để tìm $Y(\omega)$ và suy ra $y(t)$. Vẽ/nhận xét dạng phổ biên độ $|H(\omega)|$.`,
        solutionHtml: R`
          <p>Ta có $H(\omega)=\frac{1}{2+j\omega}$, $X(\omega)=\frac{1}{1+j\omega}$.</p>
          $$Y(\omega) = \frac{1}{(1+j\omega)(2+j\omega)} = \frac{1}{1+j\omega} - \frac{1}{2+j\omega} \Rightarrow y(t) = (e^{-t}-e^{-2t})u(t)$$
          <p><b>Nhận xét phổ:</b> $|H(\omega)| = \frac{1}{\sqrt{4+\omega^2}}$ là hàm chẵn, đạt cực đại $1/2$ tại $\omega=0$ và giảm về $0$ khi $|\omega|\to\infty \Rightarrow$ hệ thống có đặc tính <b>lọc thông thấp</b>.</p>
        `,
        rubric: [
          { text: "Tìm đúng $H(\\omega), X(\\omega)$ và tách $Y(\\omega)$", pts: 1.0 },
          { text: "Biến đổi ngược đúng $y(t)=(e^{-t}-e^{-2t})u(t)$", pts: 0.5 },
          { text: "Nhận xét đúng phổ biên độ chẵn & tính lọc thông thấp", pts: 0.5 }
        ]
      },
      {
        id: "e2q4",
        pts: 2.0,
        title: "Câu 4 (2.0 điểm – Chương 5: Laplace có điều kiện đầu)",
        promptHtml: R`Dùng biến đổi Laplace 1 phía giải PTVP: $y'(t) + 2y(t) = 4u(t)$ ($t\ge 0$) với điều kiện đầu $y(0^-)=3$. Tách rõ đáp ứng ngõ vào không (ZIR) và đáp ứng trạng thái không (ZSR).`,
        solutionHtml: R`
          <p>Lấy Laplace 2 vế: $[sY(s)-3] + 2Y(s) = \frac{4}{s} \Rightarrow (s+2)Y(s) = 3 + \frac{4}{s}$.</p>
          $$Y(s) = \underbrace{\frac{3}{s+2}}_{\text{ZIR}} + \underbrace{\frac{4}{s(s+2)}}_{\text{ZSR}} = \frac{3}{s+2} + \left(\frac{2}{s} - \frac{2}{s+2}\right)$$
          $$y(t) = \underbrace{3e^{-2t}u(t)}_{y_{zi}(t)} + \underbrace{(2 - 2e^{-2t})u(t)}_{y_{zs}(t)} = (2 + e^{-2t})u(t)$$
          <p><b>Nhận xét:</b> Cực hệ thống $p=-2 < 0$ nên thành phần quá độ $e^{-2t}$ tắt dần, khi $t\to\infty$ hệ tiến tới trạng thái xác lập $y(\infty)=2$.</p>
        `,
        rubric: [
          { text: "Áp dụng đúng tính chất đạo hàm $sY(s)-y(0^-)$", pts: 0.5 },
          { text: "Tách đúng ZIR và ZSR", pts: 0.75 },
          { text: "Tìm đúng $y(t)=(2+e^{-2t})u(t)$ và nhận xét trạng thái xác lập", pts: 0.75 }
        ]
      },
      {
        id: "e2q5",
        pts: 2.0,
        title: "Câu 5 (2.0 điểm – Chương 6: ZT 1 phía)",
        promptHtml: R`Dùng biến đổi Z một phía giải phương trình sai phân: $y[n] - 0.5y[n-1] = u[n]$ ($n\ge 0$) biết $y[-1] = 2$. Nhận xét giá trị xác lập khi $n\to\infty$ và loại hệ thống (FIR/IIR).`,
        solutionHtml: R`
          <p>Lấy ZT 1 phía: $Y(z) - 0.5[z^{-1}Y(z) + 2] = \frac{1}{1-z^{-1}} \Rightarrow (1-0.5z^{-1})Y(z) = 1 + \frac{1}{1-z^{-1}}$.</p>
          $$Y(z) = \frac{1}{1-0.5z^{-1}} + \frac{1}{(1-z^{-1})(1-0.5z^{-1})} = \frac{1}{1-0.5z^{-1}} + \frac{2}{1-z^{-1}} - \frac{1}{1-0.5z^{-1}} = \frac{2}{1-z^{-1}}$$
          $$\Rightarrow y[n] = 2u[n]$$
          <p><b>Nhận xét:</b> Hệ có hồi tiếp $0.5y[n-1]$ (cực $p=0.5$, $|p|<1$) $\Rightarrow$ hệ <b>IIR nhân quả và ổn định</b>. Ở đây điều kiện đầu $y[-1]=2$ trùng đúng giá trị xác lập nên $y[n]=2$ không đổi với mọi $n\ge 0$.</p>
        `,
        rubric: [
          { text: "Áp dụng đúng ZT 1 phía cho $y[n-1]$", pts: 0.5 },
          { text: "Tính đúng $Y(z)=\\frac{2}{1-z^{-1}}$ và $y[n]=2u[n]$", pts: 1.0 },
          { text: "Nhận xét đúng hệ IIR, ổn định ($|p|=0.5<1$) và giá trị xác lập", pts: 0.5 }
        ]
      }
    ]
  },
  {
    id: "exam3",
    title: "Đề thi thử số 3 – Chuẩn Đề cương PDF (4 dạng BT + Lý thuyết)",
    durationMinutes: 90,
    subtitle: "Gồm 5 câu (10 điểm) • Bám sát 100% cấu trúc De_cuong_on_tap_Tin_hieu_va_he_thong.pdf",
    questions: [
      {
        id: "e3q1",
        pts: 2.0,
        title: "Câu 1 (2.0 điểm – Lý thuyết Đề cương PDF Mục 1–3)",
        promptHtml: R`a) Phân biệt <b>tín hiệu nhân quả / phi nhân quả</b> và <b>tín hiệu tương tự / tín hiệu số</b> (nêu khái niệm, cách biểu diễn và ví dụ minh họa).<br/>b) ROC của biến đổi Z là gì? Nêu điều kiện để một hệ thống LTI rời rạc vừa <b>nhân quả</b> vừa <b>ổn định BIBO</b> theo ROC và vị trí điểm cực (so sánh ngắn gọn với biến đổi Laplace).`,
        solutionHtml: R`
          <ul>
            <li><b>a)</b>
              <ul>
                <li><i>Tín hiệu nhân quả:</i> $x(t)=0,\forall t<0$ ($x[n]=0,\forall n<0$). VD: $e^{-2t}u(t)$. <i>Tín hiệu phi nhân quả:</i> tồn tại $t<0$ (hoặc $n<0$) mà tín hiệu khác $0$. VD: $\Pi(t/2)$, $\delta[n+1]+2\delta[n]$.</li>
                <li><i>Tín hiệu tương tự (Analog):</i> liên tục cả về thời gian lẫn biên độ (VD: điện áp micro $5\cos(100\pi t)$). <i>Tín hiệu số (Digital):</i> rời rạc cả về thời gian (lấy mẫu) và biên độ (lượng tử hóa &amp; mã hóa nhị phân, VD: chuỗi bit $\{0,1\}$).</li>
              </ul>
            </li>
            <li><b>b)</b> ROC là tập hợp $z\in\mathbb{C}$ để $\sum_{n=-\infty}^{\infty}|x[n]z^{-n}|<\infty$. Hệ LTI rời rạc <i>nhân quả</i> khi ROC có dạng $|z|>r_{\max}$ (chứa $\infty$); <i>ổn định BIBO</i> khi ROC chứa đường tròn đơn vị $|z|=1$. Vậy vừa nhân quả vừa ổn định BIBO $\iff$ mọi điểm cực nằm hẳn bên trong đường tròn đơn vị ($|p_i|<1$). Tương tự ở Laplace: ROC nhân quả $\text{Re}(s)>\sigma_{\max}$, ổn định $\iff$ chứa trục ảo $\text{Re}(s)=0 \iff \text{Re}(p_i)<0$.</li>
          </ul>
        `,
        rubric: [
          { text: "Phân biệt đúng tín hiệu nhân quả / phi nhân quả kèm ví dụ", pts: 0.5 },
          { text: "Phân biệt đúng tín hiệu tương tự / tín hiệu số kèm ví dụ", pts: 0.5 },
          { text: "Định nghĩa đúng ROC và nêu điều kiện nhân quả, ổn định theo ZT", pts: 0.5 },
          { text: "Nêu đúng điều kiện kết hợp $|p_i|<1$ và so sánh được với Laplace $\\text{Re}(p_i)<0$", pts: 0.5 }
        ]
      },
      {
        id: "e3q2",
        pts: 2.0,
        title: "Câu 2 (2.0 điểm – BT1: CTFT & Hệ LTI liên tục)",
        promptHtml: R`Cho hệ thống LTI liên tục có đáp ứng xung $h(t) = e^{-3t}u(t)$ và tín hiệu vào $x(t) = e^{-t}u(t)$.<br/>a) Tra bảng tìm $X(\omega)$, $H(\omega)$ và suy ra phổ ngõ ra $Y(\omega)$.<br/>b) Xác định phổ biên độ $|Y(\omega)|$ và phổ pha $\arg Y(\omega)$ (nêu rõ các điểm phổ bằng $0$ nếu có).<br/>c) Dùng biến đổi Fourier ngược tìm $y(t)$.`,
        solutionHtml: R`
          <p><b>a)</b> Theo bảng CTFT ($e^{-at}u(t) \leftrightarrow \frac{1}{a+j\omega}$ với $a>0$):</p>
          $$X(\omega) = \frac{1}{1+j\omega}, \quad H(\omega) = \frac{1}{3+j\omega} \implies Y(\omega) = X(\omega)H(\omega) = \frac{1}{(1+j\omega)(3+j\omega)} = \frac{1}{(3-\omega^2)+j4\omega}$$
          <p><b>b)</b> Phổ biên độ và phổ pha:</p>
          $$|Y(\omega)| = \frac{1}{\sqrt{(1+\omega^2)(9+\omega^2)}} = \frac{1}{\sqrt{\omega^4 + 10\omega^2 + 9}}$$
          <p>Do mẫu số không có nghiệm thực và tử số bằng $1\ne 0$, phổ $|Y(\omega)|$ <b>không có điểm bằng $0$ hữu hạn</b> (chỉ tiến về $0$ khi $|\omega|\to\infty$).</p>
          $$\arg Y(\omega) = -\arctan(\omega) - \arctan\left(\frac{\omega}{3}\right)$$
          <p><i>Lưu ý dấu:</i> tại $\omega = \pm\sqrt{3}$, phần thực mẫu số $3-\omega^2$ đổi dấu bằng $0$ nên $\arg Y(\pm\sqrt{3})=\mp\frac{\pi}{2}$; khi $\omega\to +\infty$, $\arg Y(\omega)\to -\pi$.</p>
          <p><b>c)</b> Tách phân thức đơn giản:</p>
          $$Y(\omega) = \frac{1/2}{1+j\omega} - \frac{1/2}{3+j\omega} \xrightarrow{\text{ICTFT}} y(t) = \frac{1}{2}\big(e^{-t} - e^{-3t}\big)u(t)$$
        `,
        rubric: [
          { text: "Tìm đúng $X(\\omega)$, $H(\\omega)$ và $Y(\\omega)$", pts: 0.5 },
          { text: "Tìm đúng phổ biên độ $|Y(\\omega)|$ và kết luận không có điểm 0 hữu hạn", pts: 0.5 },
          { text: "Viết đúng phổ pha $\\arg Y(\\omega)$ (tránh lỗi góc phần tư khi $|\\omega|>\\sqrt{3}$)", pts: 0.5 },
          { text: "Tách phân thức và biến đổi ngược đúng $y(t)=\\frac{1}{2}(e^{-t}-e^{-3t})u(t)$", pts: 0.5 }
        ]
      },
      {
        id: "e3q3",
        pts: 2.0,
        title: "Câu 3 (2.0 điểm – BT2: Tích chập & DTFT rời rạc)",
        promptHtml: R`Cho hệ thống LTI rời rạc có đáp ứng xung $h[n] = 2\delta[n] - \delta[n-1]$ và tín hiệu vào $x[n] = \delta[n] + 2\delta[n-1] - \delta[n-2]$.<br/>a) Tính tích chập $y[n] = x[n]*h[n]$ trực tiếp theo tổng xung đơn vị.<br/>b) Tìm DTFT $X(e^{j\omega})$, $H(e^{j\omega})$, tính $Y(e^{j\omega}) = X(e^{j\omega})H(e^{j\omega})$ và dùng DTFT ngược kiểm chứng lại $y[n]$.`,
        solutionHtml: R`
          <p><b>a) Tích chập trực tiếp:</b></p>
          $$y[n] = (\delta[n]+2\delta[n-1]-\delta[n-2])*(2\delta[n]-\delta[n-1])$$
          $$= 2\delta[n] + (-1+4)\delta[n-1] + (-2-2)\delta[n-2] + \delta[n-3] = 2\delta[n] + 3\delta[n-1] - 4\delta[n-2] + \delta[n-3]$$
          <p><b>b) Miền tần số DTFT:</b></p>
          $$X(e^{j\omega}) = 1 + 2e^{-j\omega} - e^{-j2\omega}, \qquad H(e^{j\omega}) = 2 - e^{-j\omega}$$
          $$Y(e^{j\omega}) = (1 + 2e^{-j\omega} - e^{-j2\omega})(2 - e^{-j\omega}) = 2 + 3e^{-j\omega} - 4e^{-j2\omega} + e^{-j3\omega}$$
          <p>Dùng DTFT ngược ($a_k e^{-jk\omega} \leftrightarrow a_k\delta[n-k]$): $y[n] = 2\delta[n] + 3\delta[n-1] - 4\delta[n-2] + \delta[n-3]$ (khớp hoàn toàn câu a).</p>
        `,
        rubric: [
          { text: "Tính đúng tích chập $y[n] = 2\\delta[n]+3\\delta[n-1]-4\\delta[n-2]+\\delta[n-3]$", pts: 1.0 },
          { text: "Tìm đúng $X(e^{j\\omega})$ và $H(e^{j\\omega})$", pts: 0.5 },
          { text: "Khai triển đúng $Y(e^{j\\omega})$ và IDTFT đối chiếu khớp câu a", pts: 0.5 }
        ]
      },
      {
        id: "e3q4",
        pts: 2.0,
        title: "Câu 4 (2.0 điểm – BT3: Sơ đồ khối Z, Cực–Zero, ROC & Ổn định)",
        promptHtml: R`Cho hệ thống LTI rời rạc nhân quả có sơ đồ khối hồi tiếp âm như hình vẽ, với nhánh thuận $H_1(z) = \dfrac{1}{1 - 0.75z^{-1}}$ và nhánh hồi tiếp $H_2(z) = 0.125z^{-2}$.
          <div class="block-diagram">
            <svg class="bd-svg" viewBox="0 0 520 150" width="500" height="145">
              <defs><marker id="e3zArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" class="bd-arrow"/></marker></defs>
              <line x1="20" y1="50" x2="82" y2="50" class="bd-line" marker-end="url(#e3zArr)"/>
              <text x="26" y="40" class="bd-text">X(z)</text>
              <circle cx="100" cy="50" r="14" class="bd-sum"/>
              <text x="95" y="54" class="bd-text">+</text>
              <text x="96" y="76" class="bd-text">−</text>
              <line x1="114" y1="50" x2="195" y2="50" class="bd-line" marker-end="url(#e3zArr)"/>
              <rect x="200" y="25" width="135" height="50" rx="6" class="bd-box"/>
              <text x="267" y="48" text-anchor="middle" class="bd-text">H₁(z)</text>
              <text x="267" y="65" text-anchor="middle" class="bd-sub">1 / (1 − 0.75z⁻¹)</text>
              <line x1="335" y1="50" x2="490" y2="50" class="bd-line" marker-end="url(#e3zArr)"/>
              <text x="458" y="40" class="bd-text">Y(z)</text>
              <circle cx="405" cy="50" r="3.5" class="bd-arrow"/>
              <polyline points="405,50 405,115 320,115" class="bd-line" marker-end="url(#e3zArr)"/>
              <rect x="195" y="92" width="120" height="44" rx="6" class="bd-box"/>
              <text x="255" y="112" text-anchor="middle" class="bd-text">H₂(z) = 0.125z⁻²</text>
              <text x="255" y="128" text-anchor="middle" class="bd-sub">Nhánh hồi tiếp</text>
              <polyline points="195,115 100,115 100,67" class="bd-line" marker-end="url(#e3zArr)"/>
            </svg>
          </div>
          a) Thiết lập hàm truyền đạt $H(z) = \dfrac{Y(z)}{X(z)}$ và tìm các điểm cực, điểm không, ROC.<br/>b) Xét tính ổn định BIBO của hệ thống.<br/>c) Tìm đáp ứng xung $h[n]$ và lập phương trình sai phân mô tả hệ thống.`,
        solutionHtml: R`
          <p><b>a) Hàm truyền đạt hồi tiếp âm:</b></p>
          $$H(z) = \frac{H_1(z)}{1 + H_1(z)H_2(z)} = \frac{\frac{1}{1 - 0.75z^{-1}}}{1 + \frac{0.125z^{-2}}{1 - 0.75z^{-1}}} = \frac{1}{1 - 0.75z^{-1} + 0.125z^{-2}} = \frac{z^2}{(z - 0.5)(z - 0.25)}$$
          <ul>
            <li>Điểm không (zero): $z_{1,2} = 0$ (bội 2).</li>
            <li>Điểm cực (pole): $p_1 = 0.5$, $p_2 = 0.25$.</li>
            <li>Vì hệ thống nhân quả nên ROC: $|z| > 0.5$.</li>
          </ul>
          <p><b>b) Xét ổn định BIBO:</b> ROC $|z|>0.5$ chứa đường tròn đơn vị $|z|=1$ (cả 2 cực đều nằm bên trong $|z|=1$) $\implies$ Hệ thống <b>ổn định BIBO</b>.</p>
          <p><b>c) Tìm $h[n]$ và phương trình sai phân:</b></p>
          $$\frac{H(z)}{z} = \frac{z}{(z-0.5)(z-0.25)} = \frac{2}{z-0.5} - \frac{1}{z-0.25} \implies h[n] = \big[2(0.5)^n - (0.25)^n\big]u[n]$$
          <p>Từ $H(z) = \frac{Y(z)}{X(z)} = \frac{1}{1 - 0.75z^{-1} + 0.125z^{-2}} \implies$ PTSP: $y[n] - 0.75y[n-1] + 0.125y[n-2] = x[n]$.</p>
        `,
        rubric: [
          { text: "Thiết lập đúng $H(z)$ từ sơ đồ hồi tiếp âm", pts: 0.5 },
          { text: "Tìm đúng điểm cực $0.5; 0.25$, điểm không $0$ (bội 2), ROC $|z|>0.5$ và kết luận ổn định", pts: 0.5 },
          { text: "ZT ngược tìm đúng $h[n]=[2(0.5)^n-(0.25)^n]u[n]$", pts: 0.5 },
          { text: "Viết đúng phương trình sai phân", pts: 0.5 }
        ]
      },
      {
        id: "e3q5",
        pts: 2.0,
        title: "Câu 5 (2.0 điểm – BT4: Sơ đồ bộ tích phân & Biến đổi Laplace)",
        promptHtml: R`Cho sơ đồ khối hệ thống LTI liên tục gồm 2 bộ tích phân lý tưởng ($\int$) và các nhánh hồi tiếp âm như hình vẽ.
          <div class="block-diagram">
            <svg class="bd-svg" viewBox="0 0 560 175" width="540" height="170">
              <defs><marker id="e3sArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" class="bd-arrow"/></marker></defs>
              <line x1="15" y1="45" x2="72" y2="45" class="bd-line" marker-end="url(#e3sArr)"/>
              <text x="20" y="35" class="bd-text">x(t)</text>
              <circle cx="90" cy="45" r="14" class="bd-sum"/>
              <text x="85" y="49" class="bd-text">+</text>
              <text x="85" y="71" class="bd-text">−</text>
              <line x1="104" y1="45" x2="178" y2="45" class="bd-line" marker-end="url(#e3sArr)"/>
              <text x="140" y="35" text-anchor="middle" class="bd-sub">y''(t)</text>
              <rect x="183" y="25" width="76" height="40" rx="6" class="bd-box"/>
              <text x="221" y="50" text-anchor="middle" class="bd-text">∫ dt</text>
              <line x1="259" y1="45" x2="340" y2="45" class="bd-line" marker-end="url(#e3sArr)"/>
              <text x="298" y="35" text-anchor="middle" class="bd-sub">y'(t)</text>
              <circle cx="298" cy="45" r="3.5" class="bd-arrow"/>
              <rect x="345" y="25" width="76" height="40" rx="6" class="bd-box"/>
              <text x="383" y="50" text-anchor="middle" class="bd-text">∫ dt</text>
              <line x1="421" y1="45" x2="530" y2="45" class="bd-line" marker-end="url(#e3sArr)"/>
              <text x="502" y="35" class="bd-text">y(t)</text>
              <circle cx="465" cy="45" r="3.5" class="bd-arrow"/>
              <polyline points="298,45 298,100 245,100" class="bd-line" marker-end="url(#e3sArr)"/>
              <rect x="195" y="84" width="46" height="32" rx="6" class="bd-box"/>
              <text x="218" y="105" text-anchor="middle" class="bd-text">5</text>
              <polyline points="195,100 90,100 90,62" class="bd-line" marker-end="url(#e3sArr)"/>
              <polyline points="465,45 465,148 245,148" class="bd-line" marker-end="url(#e3sArr)"/>
              <rect x="195" y="132" width="46" height="32" rx="6" class="bd-box"/>
              <text x="218" y="153" text-anchor="middle" class="bd-text">6</text>
              <polyline points="195,148 90,148 90,62" class="bd-line" marker-end="url(#e3sArr)"/>
            </svg>
          </div>
          a) Thiết lập phương trình vi phân liên hệ giữa $x(t)$ và $y(t)$.<br/>b) Với điều kiện nghỉ ban đầu ($y(0^-)=y'(0^-)=0$), tìm $Y(s)$ theo $X(s)$.<br/>c) Khi $x(t)=u(t)$, phân tích $Y(s)$ thành phân thức đơn giản và dùng biến đổi Laplace ngược tìm $y(t)$.`,
        solutionHtml: R`
          <p><b>a)</b> Đầu ra bộ cộng là $y''(t) = x(t) - 5y'(t) - 6y(t) \implies y''(t) + 5y'(t) + 6y(t) = x(t)$.</p>
          <p><b>b)</b> Áp dụng biến đổi Laplace với điều kiện nghỉ ban đầu $y(0^-)=y'(0^-)=0$:</p>
          $$(s^2 + 5s + 6)Y(s) = X(s) \implies Y(s) = \frac{1}{(s+2)(s+3)}X(s)$$
          <p><b>c)</b> Khi $x(t)=u(t) \Rightarrow X(s)=\frac{1}{s}$:</p>
          $$Y(s) = \frac{1}{s(s+2)(s+3)} = \frac{1/6}{s} - \frac{1/2}{s+2} + \frac{1/3}{s+3}$$
          <p>Biến đổi Laplace ngược:</p>
          $$y(t) = \left(\frac{1}{6} - \frac{1}{2}e^{-2t} + \frac{1}{3}e^{-3t}\right)u(t)$$
        `,
        rubric: [
          { text: "Đọc đúng sơ đồ và lập được PTVP $y''(t)+5y'(t)+6y(t)=x(t)$", pts: 0.5 },
          { text: "Laplace đúng với điều kiện nghỉ ban đầu tìm ra $Y(s)$", pts: 0.5 },
          { text: "Tách đúng phân thức đơn giản khi $x(t)=u(t)$", pts: 0.5 },
          { text: "Biến đổi Laplace ngược đúng $y(t)$ (ghi đủ $u(t)$)", pts: 0.5 }
        ]
      }
    ]
  }
];

const CHEATSHEET_DATA = {
  side1: {
    title: "MẶT 1 – Chương 1, 2, 3 & 4 (Liên tục)",
    col1: [
      {
        id: "a4_lt1",
        title: "LT1. 6 loại tín hiệu (Khái niệm, Biểu diễn, Đặc điểm & VD)",
        html: R`
          <table class="a4-table">
            <tr><th>Loại TH</th><th>Khái niệm &amp; Đặc điểm</th><th>Biểu diễn &amp; Ví dụ</th></tr>
            <tr><td><b>Nhân quả</b></td><td>Bằng $0$ với mọi thời điểm âm ($t<0$ hoặc $n<0$).</td><td>$x(t)=0\ \forall t<0$. VD: $e^{-2t}u(t)$, $0{,}5^n u[n]$.</td></tr>
            <tr><td><b>Phi nhân quả</b></td><td>Tồn tại khác $0$ tại ít nhất một thời điểm $t<0$ (hoặc $n<0$).</td><td>$\exists t<0: x(t)\ne 0$. VD: $e^{-|t|}$, $\cos\omega_0 t$, $u[n+2]$.</td></tr>
            <tr><td><b>Liên tục</b></td><td>Xác định tại mọi $t\in\mathbb{R}$ (thời gian liên tục).</td><td>$x(t)$. VD: $x(t)=3\sin(100\pi t)$.</td></tr>
            <tr><td><b>Rời rạc</b></td><td>Chỉ xác định tại thời điểm rời rạc $n\in\mathbb{Z}$, biên độ bất kỳ.</td><td>$x[n]=x(nT_s)$. VD: $x[n]=(0{,}5)^n u[n]$.</td></tr>
            <tr><td><b>Tương tự</b></td><td>Liên tục cả thời gian $t$ lẫn biên độ (nhận mọi giá trị thực).</td><td>$x(t)\in\mathbb{R}$. VD: điện áp micro, nhiệt độ.</td></tr>
            <tr><td><b>Số (Digital)</b></td><td>Rời rạc cả thời gian $n$ lẫn biên độ (đã lượng tử hóa, mã hóa bit).</td><td>$x_q[n]\in\{q_k\}$. VD: âm thanh PCM 16-bit, dữ liệu nhị phân.</td></tr>
          </table>
        `
      },
      {
        id: "a4_1",
        title: "1. Tín hiệu cơ bản & Năng lượng / Công suất",
        html: R`
          • Chẵn/lẻ: $x_e(t)=\frac{x(t)+x(-t)}{2}$, $x_o(t)=\frac{x(t)-x(-t)}{2}$.<br/>
          • Năng lượng: $E=\int_{-\infty}^\infty |x(t)|^2 dt$ ($0<E<\infty \Rightarrow$ TH năng lượng, $P=0$).<br/>
          • Công suất: $P=\lim_{T\to\infty}\frac{1}{T}\int_{-T/2}^{T/2}|x(t)|^2 dt$ ($0<P<\infty \Rightarrow$ TH công suất, $E=\infty$).<br/>
          • Biến đổi $x(at+b)$: <b>dịch trước, tỉ lệ/đảo sau</b> (hoặc rút $a$: $x(a(t+b/a))$).<br/>
          • $\text{Sa}(x)=\frac{\sin x}{x}$; $\text{sinc}(x)=\frac{\sin(\pi x)}{\pi x}$.
        `
      },
      {
        id: "a4_2",
        title: "2. Lý thuyết: 4 Tính chất hệ thống, LTI & Đáp ứng xung",
        html: R`
          • <b>Tuyến tính</b> (cộng + đồng nhất): $T\{ax_1+bx_2\}=aT\{x_1\}+bT\{x_2\}$ (điều kiện cần: $x\equiv 0 \Rightarrow y\equiv 0$).<br/>
          • <b>Bất biến thời gian:</b> Dịch đầu vào $t_0$ (hoặc $n_0$) thì đầu ra dịch đúng như vậy: $T\{x(t-t_0)\}=y(t-t_0)$ / $T\{x[n-n_0]\}=y[n-n_0]$.<br/>
          • <b>Nhân quả:</b> $y(t_0)$ chỉ phụ thuộc $x(t)$ với $t\le t_0$ (hiện tại &amp; quá khứ, không phụ thuộc tương lai). Với LTI: $h(t)=0\ \forall t<0$ ($h[n]=0\ \forall n<0$).<br/>
          • <b>Ổn định BIBO:</b> Vào bị chặn ($|x|\le M_x<\infty$) $\Rightarrow$ ra bị chặn ($|y|\le M_y<\infty$). Với LTI: $\int_{-\infty}^\infty |h(t)|dt < \infty$ (liên tục); $\sum_{n=-\infty}^\infty |h[n]| < \infty$ (rời rạc).<br/>
          • <b>Đáp ứng xung:</b> $h(t)=T\{\delta(t)\}$, $h[n]=T\{\delta[n]\}$ — <i>vai trò:</i> đặc trưng hoàn toàn hệ LTI (biết $h$ là tìm được đầu ra với mọi đầu vào).<br/>
          • <b>Tích chập</b> (xác định đầu ra từ vào &amp; $h$): $y(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau$; $y[n]=\sum_{k=-\infty}^\infty x[k]h[n-k]$ (độ dài hữu hạn: $L_y=L_x+L_h-1$).<br/>
          • <b>Quan hệ vào–xung–hàm truyền–ra:</b> Miền thời gian $y=x*h$ $\iff$ Miền biến đổi $Y(\omega)=X(\omega)H(\omega)$, $Y(s)=X(s)H(s)$, $Y(z)=X(z)H(z)$ với $H=\mathcal{F}\{h\}/\mathcal{L}\{h\}/\mathcal{Z}\{h\}$.<br/>
          • <b>Ghép nối tiếp:</b> $h=h_1*h_2$ ($H=H_1H_2$). <b>Song song:</b> $h=h_1+h_2$ ($H=H_1+H_2$).<br/>
          • <b>Ghép hồi tiếp</b> (thuận $H_1$, hồi tiếp $H_2$; dùng cho cả $H(z), H(s)$):<br/>
          &nbsp;&nbsp;– Hồi tiếp âm ($E=X-H_2Y$): $H=\dfrac{H_1}{1+H_1H_2}$.<br/>
          &nbsp;&nbsp;– Hồi tiếp dương ($E=X+H_2Y$): $H=\dfrac{H_1}{1-H_1H_2}$. <i>(Âm $\to$ mẫu $+$; Dương $\to$ mẫu $-$)</i>.
        `
      },
      {
        id: "a4_3",
        title: "3. Tích vô hướng, Tương quan & Chuỗi Fourier",
        html: R`
          • Trực giao: $\langle x,y\rangle = \int x(t)y^*(t)dt = 0$.<br/>
          • Tự tương quan: $R_{xx}(\tau)=\int x(t)x^*(t-\tau)dt$; chẵn, max tại $\tau=0$: $R_{xx}(0)=E_x$ (hoặc $P_x$).<br/>
          • <b>Wiener–Khintchine:</b> $S_x(f) = \mathcal{F}\{R_{xx}(\tau)\}$.<br/>
          • <b>Chuỗi Fourier:</b> $a_0 + \sum(a_n\cos n\omega_0 t + b_n\sin n\omega_0 t)$<br/>
          &nbsp;&nbsp;→ Biên độ–pha: $A_n=\sqrt{a_n^2+b_n^2}$, $\cos\varphi_n=\frac{a_n}{A_n}, \sin\varphi_n=\frac{-b_n}{A_n}$.<br/>
          &nbsp;&nbsp;→ Mũ phức: $c_0=a_0$, $c_n=\frac{a_n-jb_n}{2}=\frac{A_n}{2}e^{j\varphi_n}$, $c_{-n}=c_n^*$.
        `
      }
    ],
    col2: [
      {
        id: "a4_4",
        title: "4. Bảng CTFT thông dụng (theo $f$ và $\\omega$)",
        html: R`
          <table class="a4-table">
            <tr><th>$x(t)$</th><th>$X(\omega)$</th><th>$X(f)$</th></tr>
            <tr><td>$\delta(t)$</td><td>$1$</td><td>$1$</td></tr>
            <tr><td>$1$</td><td>$2\pi\delta(\omega)$</td><td>$\delta(f)$</td></tr>
            <tr><td>$u(t)$</td><td>$\pi\delta(\omega)+\frac{1}{j\omega}$</td><td>$\frac{1}{2}\delta(f)+\frac{1}{j2\pi f}$</td></tr>
            <tr><td>$e^{-at}u(t)$</td><td>$\frac{1}{a+j\omega}$</td><td>$\frac{1}{a+j2\pi f}$</td></tr>
            <tr><td>$\Pi(t/T)$</td><td>$T\,\text{Sa}(\frac{\omega T}{2})$</td><td>$T\,\text{Sa}(\pi fT)$</td></tr>
            <tr><td>$\Lambda(t/T)$</td><td>$T\,\text{Sa}^2(\frac{\omega T}{2})$</td><td>$T\,\text{Sa}^2(\pi fT)$</td></tr>
            <tr><td>$\cos\omega_0 t$</td><td>$\pi[\delta(\omega-\omega_0)+\delta(\omega+\omega_0)]$</td><td>$\frac{1}{2}[\delta(f-f_0)+\delta(f+f_0)]$</td></tr>
            <tr><td>$\sin\omega_0 t$</td><td>$j\pi[\delta(\omega+\omega_0)-\delta(\omega-\omega_0)]$</td><td>$\frac{j}{2}[\delta(f+f_0)-\delta(f-f_0)]$</td></tr>
          </table>
        `
      },
      {
        id: "a4_5",
        title: "5. Tính chất CTFT, Shannon & Bộ lọc",
        html: R`
          • <b>Tuyến tính:</b> $ax_1+bx_2 \leftrightarrow aX_1(\omega)+bX_2(\omega)$.<br/>
          • <b>Dịch thời gian:</b> $x(t-t_0)\leftrightarrow e^{-j\omega t_0}X(\omega)$.<br/>
          • <b>Dịch tần số / Điều chế:</b> $e^{j\omega_0 t}x(t)\leftrightarrow X(\omega-\omega_0)$; $x(t)\cos\omega_0 t \leftrightarrow \frac{1}{2}[X(\omega-\omega_0)+X(\omega+\omega_0)]$.<br/>
          • <b>Tỉ lệ &amp; Đảo:</b> $x(at) \leftrightarrow \frac{1}{|a|}X(\frac{\omega}{a})$; $x(-t)\leftrightarrow X(-\omega)$; $x^*(t)\leftrightarrow X^*(-\omega)$.<br/>
          • <b>Đối xứng (Duality):</b> $X(t)\leftrightarrow 2\pi x(-\omega)$.<br/>
          • <b>Đạo hàm &amp; Tích phân:</b> $\frac{d^n x}{dt^n}\leftrightarrow (j\omega)^n X(\omega)$; $t\,x(t)\leftrightarrow j\frac{dX(\omega)}{d\omega}$; $\int_{-\infty}^t x(\tau)d\tau \leftrightarrow \frac{1}{j\omega}X(\omega)+\pi X(0)\delta(\omega)$.<br/>
          • <b>Tích chập &amp; Nhân:</b> $x_1*x_2 \leftrightarrow X_1X_2$; $x_1x_2 \leftrightarrow \frac{1}{2\pi}X_1*X_2$.<br/>
          • <b>Parseval:</b> $\int_{-\infty}^\infty |x(t)|^2 dt = \frac{1}{2\pi}\int_{-\infty}^\infty |X(\omega)|^2 d\omega$.<br/>
          • <b>Shannon:</b> $f_s \ge f_N = 2f_{\max}$. <b>4 bộ lọc lý tưởng:</b> LPF, HPF, BPF, BSF (không nhân quả).
        `
      },
      {
        id: "a4_5b",
        title: "5b. Công thức Phổ pha $\\arg Y(\\omega)$ &amp; Số phức",
        html: R`
          • <b>Quy tắc chung:</b> $\arg(AB)=\arg A+\arg B$; $\arg\!\left(\frac{A}{B}\right)=\arg A-\arg B$; $\arg(A^n)=n\arg A$; $\arg(e^{j\theta})=\theta$.<br/>
          • <b>Số/hàm thực $R(\omega)\in\mathbb{R}$:</b> $R>0 \Rightarrow \arg R=0$; $R<0 \Rightarrow \arg R=\pm\pi$; $R=0 \Rightarrow$ <b>không xác định</b> (nhảy pha $\pm\pi$).<br/>
          • <b>Dạng $Y(\omega)=R(\omega)e^{j\phi(\omega)}$ (vd $\text{Sa}$):</b> $\arg Y = \phi(\omega)$ nếu $R>0$; $\phi(\omega)\pm\pi$ nếu $R<0$.<br/>
          • <b>Số phức $z=x+jy$ (4 góc phần tư):</b><br/>
          &nbsp;&nbsp;– $x>0$: $\arctan(y/x)$ &nbsp;|&nbsp; $x=0$: $\pm\frac{\pi}{2}$ (theo dấu $y$)<br/>
          &nbsp;&nbsp;– $x<0, y\ge 0$: $\arctan(y/x)+\pi$ &nbsp;|&nbsp; $x<0, y<0$: $\arctan(y/x)-\pi$<br/>
          • <b>Hay gặp:</b> $\arg(j\omega)=\frac{\pi}{2}\operatorname{sgn}(\omega)$; $\arg\!\left(\frac{1}{a+j\omega}\right)=-\arctan\!\left(\frac{\omega}{a}\right)$ ($a>0$).<br/>
          • <b>Mẹo bậc 2 ($K,a,b>0$):</b> $\arg\!\left(\frac{K}{(a+j\omega)(b+j\omega)}\right)=-\arctan\!\left(\frac{\omega}{a}\right)-\arctan\!\left(\frac{\omega}{b}\right)$ (đúng mọi $\omega$, không lo đổi dấu $ab-\omega^2$).
        `
      }
    ]
  },
  side2: {
    title: "MẶT 2 – Chương 4 (Rời rạc), Chương 5 (Laplace) & Chương 6 (Biến đổi Z)",
    col1: [
      {
        id: "a4_lt3",
        title: "LT3. So sánh 4 phép biến đổi &amp; Ý nghĩa ROC (PDF – Mục 1.3)",
        html: R`
          <table class="a4-table">
            <tr><th>Phép BĐ</th><th>TH áp dụng &amp; Biến</th><th>Phổ / Đặc điểm ROC</th><th>Hội tụ &amp; Ứng dụng</th></tr>
            <tr><td><b>CTFT</b></td><td>Liên tục $x(t)$; $\omega\in\mathbb{R}$</td><td>Phổ liên tục, <b>không</b> tuần hoàn.</td><td>$\int|x(t)|dt<\infty$ (Dirichlet). Phân tích phổ &amp; lọc liên tục.</td></tr>
            <tr><td><b>DTFT</b></td><td>Rời rạc $x[n]$; $\omega\in\mathbb{R}$</td><td>Phổ liên tục, <b>tuần hoàn $2\pi$</b>.</td><td>$\sum|x[n]|<\infty$. Phân tích đáp ứng tần số hệ rời rạc.</td></tr>
            <tr><td><b>Laplace (LT)</b></td><td>Liên tục $x(t)$; $s=\sigma+j\omega$</td><td>ROC: <b>nửa mp / dải đứng</b> song song trục ảo, không chứa cực.</td><td>$\int|x(t)e^{-\sigma t}|dt<\infty$. Giải PTVP, phân tích ổn định &amp; quá độ.</td></tr>
            <tr><td><b>Z 2 phía (ZT)</b></td><td>Rời rạc $x[n]$; $z=re^{j\omega}$</td><td>ROC: <b>hình tròn / vành khăn</b> tâm $0$, không chứa cực.</td><td>$\sum|x[n]r^{-n}|<\infty$. Giải PTSP, thiết kế &amp; xét ổn định lọc số.</td></tr>
          </table>
          • <b>ROC là gì?</b> Miền hội tụ (Region of Convergence) là tập các giá trị $s$ (hoặc $z$) làm tích phân Laplace (hoặc chuỗi Z) hội tụ tuyệt đối.<br/>
          • <b>Ý nghĩa của ROC:</b> (1) Xác định <b>duy nhất</b> tín hiệu gốc (2 tín hiệu khác nhau có thể cùng biểu thức $X(z)$ nhưng khác ROC); (2) Xác định tính <b>nhân quả</b> (LT: bên phải cực lớn nhất; ZT: ngoài cực lớn nhất) và <b>ổn định BIBO</b> (LT: chứa $\text{Re}(s)=0$; ZT: chứa $|z|=1$).
        `
      },
      {
        id: "a4_6",
        title: "6. DTFT, Tính chất DTFT & DFT",
        html: R`
          • <b>Định nghĩa:</b> $X(e^{j\omega})=\sum x[n]e^{-j\omega n}$ (tuần hoàn $2\pi$).<br/>
          • <b>Cặp cơ bản:</b> $\delta[n]\leftrightarrow 1$; $\delta[n-n_0]\leftrightarrow e^{-j\omega n_0}$; $a^n u[n]\leftrightarrow \frac{1}{1-ae^{-j\omega}}$ ($|a|<1$); $u[n]\leftrightarrow \frac{1}{1-e^{-j\omega}} + \pi\sum \delta(\omega-2\pi k)$.<br/>
          • <b>Tính chất DTFT:</b><br/>
          &nbsp;&nbsp;– Dịch thời gian: $x[n-n_0]\leftrightarrow e^{-j\omega n_0}X(e^{j\omega})$.<br/>
          &nbsp;&nbsp;– Dịch tần số: $e^{j\omega_0 n}x[n]\leftrightarrow X(e^{j(\omega-\omega_0)})$.<br/>
          &nbsp;&nbsp;– Đảo thời gian: $x[-n]\leftrightarrow X(e^{-j\omega})$; Liên hợp: $x^*[n]\leftrightarrow X^*(e^{-j\omega})$.<br/>
          &nbsp;&nbsp;– Tích chập: $x[n]*h[n]\leftrightarrow X(e^{j\omega})H(e^{j\omega})$.<br/>
          &nbsp;&nbsp;– Đạo hàm tần số: $n\,x[n]\leftrightarrow j\frac{dX(e^{j\omega})}{d\omega}$.<br/>
          &nbsp;&nbsp;– Parseval: $\sum |x[n]|^2 = \frac{1}{2\pi}\int_{-\pi}^\pi |X(e^{j\omega})|^2 d\omega$.<br/>
          • <b>DFT:</b> $X[k]=\sum_{n=0}^{N-1}x[n]e^{-j\frac{2\pi}{N}kn}$; $X[0]=\sum x[n]$. <b>Xét lọc:</b> $|H(e^{j0})|$ vs $|H(e^{j\pi})|$.
        `
      },
      {
        id: "a4_7",
        title: "7. Biến đổi Laplace, Tính chất & Sơ đồ khối",
        html: R`
          <table class="a4-table">
            <tr><th>$f(t)$ ($t\ge 0$)</th><th>$F(s)$</th><th>ROC</th></tr>
            <tr><td>$\delta(t)$ / $u(t)$</td><td>$1$ / $\frac{1}{s}$</td><td>All / $\text{Re}(s)>0$</td></tr>
            <tr><td>$t^n u(t)$</td><td>$\frac{n!}{s^{n+1}}$</td><td>$\text{Re}(s)>0$</td></tr>
            <tr><td>$e^{-at}u(t)$</td><td>$\frac{1}{s+a}$</td><td>$\text{Re}(s)>-a$</td></tr>
            <tr><td>$\cos\omega t$ / $\sin\omega t$</td><td>$\frac{s}{s^2+\omega^2}$ / $\frac{\omega}{s^2+\omega^2}$</td><td>$\text{Re}(s)>0$</td></tr>
          </table>
          • <b>Dịch thời gian:</b> $f(t-t_0)u(t-t_0)\leftrightarrow e^{-st_0}F(s)$ ($t_0>0$).<br/>
          • <b>Dịch miền $s$:</b> $e^{-at}f(t)\leftrightarrow F(s+a)$ (ROC dịch $-a$).<br/>
          • <b>Tỉ lệ &amp; Nhân $t$:</b> $f(at)\leftrightarrow \frac{1}{a}F(s/a)$ ($a>0$); $t\,f(t)\leftrightarrow -\frac{dF(s)}{ds}$.<br/>
          • <b>Tích chập &amp; Tích phân:</b> $f_1*f_2\leftrightarrow F_1(s)F_2(s)$; $\int_0^t f(\tau)d\tau\leftrightarrow \frac{1}{s}F(s)$.<br/>
          • <b>Đạo hàm (1 phía):</b> $y'(t)\leftrightarrow sY(s)-y(0^-)$; $y''(t)\leftrightarrow s^2Y(s)-sy(0^-)-y'(0^-)$.<br/>
          • <b>Giá trị đầu/cuối:</b> $f(0^+)=\lim_{s\to\infty}sF(s)$; $f(\infty)=\lim_{s\to 0}sF(s)$.<br/>
          • <b>Cực phức $p=-\alpha\pm j\beta$:</b> $K_1=|K_1|e^{j\theta} \to 2|K_1|e^{-\alpha t}\cos(\beta t+\theta)u(t)$.<br/>
          • <b>Trực tiếp dạng II:</b> Chia $s^N$, 1 cột $N$ khối $1/s$, hồi tiếp trái $-a_k$, tiến phải $b_k$.
        `
      }
    ],
    col2: [
      {
        id: "a4_8",
        title: "8. Biến đổi Z (2 phía, 1 phía & Tính chất)",
        html: R`
          <table class="a4-table">
            <tr><th>$x[n]$</th><th>$X(z)$</th><th>ROC</th></tr>
            <tr><td>$\delta[n-n_0]$</td><td>$z^{-n_0}$</td><td>$z\ne 0$ ($n_0>0$)</td></tr>
            <tr><td>$a^n u[n]$</td><td>$\frac{1}{1-az^{-1}}$</td><td>$|z|>|a|$</td></tr>
            <tr><td>$-a^n u[-n-1]$</td><td>$\frac{1}{1-az^{-1}}$</td><td>$|z|<|a|$</td></tr>
            <tr><td>$n a^n u[n]$</td><td>$\frac{az^{-1}}{(1-az^{-1})^2}$</td><td>$|z|>|a|$</td></tr>
          </table>
          • <b>Dịch thời gian (2 phía):</b> $x[n-n_0]\leftrightarrow z^{-n_0}X(z)$ (ROC giữ nguyên trừ $0/\infty$).<br/>
          • <b>Tỉ lệ miền $z$:</b> $a^n x[n]\leftrightarrow X(z/a)$ (ROC nhân $|a|$).<br/>
          • <b>Đảo thời gian:</b> $x[-n]\leftrightarrow X(z^{-1})$ (ROC thành $1/R$).<br/>
          • <b>Đạo hàm miền $z$ &amp; Tích chập:</b> $n\,x[n]\leftrightarrow -z\frac{dX(z)}{dz}$; $x*h\leftrightarrow X(z)H(z)$.<br/>
          • <b>Giá trị đầu/cuối (nhân quả):</b> $x[0]=\lim_{z\to\infty}X(z)$; $x[\infty]=\lim_{z\to 1}(1-z^{-1})X(z)$.<br/>
          • <b>ZT 1 phía (giải PTSP):</b><br/>
          &nbsp;&nbsp;$y[n-1]\leftrightarrow z^{-1}Y(z)+y[-1]$<br/>
          &nbsp;&nbsp;$y[n-2]\leftrightarrow z^{-2}Y(z)+y[-1]z^{-1}+y[-2]$<br/>
          • <b>ZT ngược:</b> tách $\frac{X(z)}{z}=\sum\frac{K_i}{z-p_i} \Rightarrow X(z)=\sum\frac{K_i}{1-p_i z^{-1}}$, đối chiếu ROC từng cực.<br/>
          • <b>Quy tắc tam thức (không quên hệ số $a$!):</b> Tam thức $az^2+bz+c$ có 2 nghiệm $p_1, p_2$ thì $az^2+bz+c = a(z-p_1)(z-p_2)$ (tương tự $a+bz^{-1}+cz^{-2}=a(1-p_1z^{-1})(1-p_2z^{-1})$ và $as^2+bs+c=a(s-p_1)(s-p_2)$).
        `
      },
      {
        id: "a4_9",
        title: "9. Bảng đối chiếu Nhận xét (Ăn điểm)",
        html: R`
          <table class="a4-table">
            <tr><th>Tiêu chí</th><th>Miền $s$ (LT)</th><th>Miền $z$ (ZT)</th></tr>
            <tr><td>Nhân quả</td><td>$\text{Re}(s)>\sigma_{\max}$</td><td>$|z|>r_{\max}$ (chứa $\infty$)</td></tr>
            <tr><td>Ổn định</td><td>Chứa $\text{Re}(s)=0$</td><td>Chứa $|z|=1$</td></tr>
            <tr><td>NQ + Ổn định</td><td>Mọi $\text{Re}(p_i)<0$</td><td>Mọi $|p_i|<1$</td></tr>
          </table>
          • <b>FIR:</b> Không hồi tiếp $y[n-k]$, mọi cực ở $z=0$, $h[n]$ hữu hạn, luôn ổn định.<br/>
          • <b>IIR:</b> Có hồi tiếp $y[n-k]$, có cực khác $0$, $h[n]$ vô hạn.
        `
      },
      {
        id: "a4_9b",
        title: "9b. Quy tắc đọc nhanh ROC &amp; Mẫu câu kết luận",
        html: R`
          • <b>Biến đổi Z ($H(z)$, cực $p_i$):</b><br/>
          &nbsp;&nbsp;– <b>Hệ nhân quả</b> ($h[n]=0$ với $n<0$): ROC là phần <b>bên ngoài</b> đường tròn, lấy theo cực có <b>độ lớn lớn nhất</b>: $\text{ROC}: |z| > r_{\max} = \max_i |p_i|$.<br/>
          &nbsp;&nbsp;– <b>Hệ phản nhân quả</b> ($h[n]=0$ với $n>0$): ROC là phần <b>bên trong</b> đường tròn, lấy theo cực có <b>độ lớn nhỏ nhất</b>: $\text{ROC}: |z| < r_{\min} = \min_i |p_i|$.<br/>
          &nbsp;&nbsp;– <b>Hệ hai phía</b>: ROC là <b>hình vành khăn</b> giữa 2 cực liên tiếp: $r_1 < |z| < r_2$ (không chứa cực nào).<br/>
          &nbsp;&nbsp;– <b>Mẫu câu BIBO (Z):</b> Nếu $|z|=1 \subset \text{ROC}$ (nhân quả $\Leftrightarrow r_{\max}<1$) $\Rightarrow$ <i>"Đường tròn đơn vị $|z|=1$ nằm trong ROC $\Rightarrow$ hệ <b>ổn định BIBO</b>"</i>; ngược lại ($r_{\max}\ge 1$) $\Rightarrow$ <i>"<b>không ổn định BIBO</b>"</i>.<br/>
          • <b>Biến đổi Laplace ($H(s)$, cực $p_i$, phần thực $\sigma_i=\text{Re}(p_i)$):</b><br/>
          &nbsp;&nbsp;– <b>Hệ nhân quả</b> ($h(t)=0$ với $t<0$): ROC là <b>nửa mặt phẳng bên phải</b> cực có <b>phần thực lớn nhất</b>: $\text{ROC}: \text{Re}(s) > \sigma_{\max}$.<br/>
          &nbsp;&nbsp;– <b>Hệ phản nhân quả</b> ($h(t)=0$ với $t>0$): ROC là <b>nửa mặt phẳng bên trái</b> cực có <b>phần thực nhỏ nhất</b>: $\text{ROC}: \text{Re}(s) < \sigma_{\min}$.<br/>
          &nbsp;&nbsp;– <b>Mẫu câu BIBO (LT):</b> Nếu trục ảo $\text{Re}(s)=0 \subset \text{ROC}$ (nhân quả $\Leftrightarrow \sigma_{\max}<0$) $\Rightarrow$ hệ <b>ổn định BIBO</b>.<br/>
          • <b>Mẹo ZT ngược khi ROC là vành khăn $r_1 < |z| < r_2$:</b> Cực $|p_i|\le r_1 \to +K_i p_i^n u[n]$ (nhân quả); cực $|p_i|\ge r_2 \to -K_i p_i^n u[-n-1]$ (phản nhân quả).
        `
      }
    ]
  }
};


const TEXTBOOK_EXAMPLES = [
  // CHƯƠNG 1: VD 1 - 5
  {
    id: "ex_c1_1", chapter: "Chương 1", tag: "Ví dụ 1 (tr. 20)",
    title: "Tìm thành phần chẵn và lẻ của tín hiệu phức $x(t) = e^{j2t}$",
    promptHtml: R`Tìm thành phần chẵn $x_e(t)$ và thành phần lẻ $x_o(t)$ của tín hiệu $x(t) = e^{j2t}$.`,
    solutionHtml: R`
      $$x_e(t) = \frac{x(t)+x(-t)}{2} = \frac{e^{j2t}+e^{-j2t}}{2} = \cos(2t)$$
      $$x_o(t) = \frac{x(t)-x(-t)}{2} = \frac{e^{j2t}-e^{-j2t}}{2} = j\sin(2t)$$
    `,
    remarkHtml: R`Tín hiệu mũ phức $e^{j2t}$ tách thành phần chẵn là hàm thực $\cos(2t)$ và phần lẻ là hàm thuần ảo $j\sin(2t)$, khớp với công thức Euler $e^{j2t}=\cos(2t)+j\sin(2t)$.`
  },
  {
    id: "ex_c1_2", chapter: "Chương 1", tag: "Ví dụ 2 (tr. 22)",
    title: "Năng lượng & công suất của tín hiệu xác định từng đoạn",
    promptHtml: R`Xác định công suất và năng lượng của tín hiệu:
    $$x(t) = \begin{cases} t, & 0 < t \le 1 \\ 1, & 1 < t \le 2 \\ 0, & \text{khác} \end{cases}$$`,
    solutionHtml: R`
      $$E = \int_{-\infty}^{\infty} |x(t)|^2 dt = \int_0^1 t^2 dt + \int_1^2 1\,dt = \frac{1}{3} + 1 = \frac{4}{3}$$
      $$P = \lim_{T\to\infty}\frac{1}{T}\int_{-T/2}^{T/2} |x(t)|^2 dt = \lim_{T\to\infty}\frac{4/3}{T} = 0$$
    `,
    remarkHtml: R`Vì $0 < E = 4/3 < \infty$ và $P = 0$, kết luận $x(t)$ là <b>tín hiệu năng lượng</b> (tín hiệu thời hạn hữu hạn luôn là tín hiệu năng lượng).`
  },
  {
    id: "ex_c1_3", chapter: "Chương 1", tag: "Ví dụ 3 (tr. 22–23)",
    title: "Năng lượng & công suất của tín hiệu mũ suy giảm $x(t) = e^{-2|t|}$",
    promptHtml: R`Xác định công suất và năng lượng của tín hiệu $x(t) = e^{-2|t|}$.`,
    solutionHtml: R`
      $$E = \int_{-\infty}^{\infty} \left|e^{-2|t|}\right|^2 dt = \int_{-\infty}^{0} e^{4t}dt + \int_{0}^{\infty} e^{-4t}dt = \left.\frac{1}{4}e^{4t}\right|_{-\infty}^{0} + \left.\left(-\frac{1}{4}e^{-4t}\right)\right|_{0}^{\infty} = \frac{1}{4} + \frac{1}{4} = \frac{1}{2}$$
      $$P = \lim_{T\to\infty}\frac{1}{T}\left(\int_{-T/2}^{0} e^{4t}dt + \int_{0}^{T/2} e^{-4t}dt\right) = \lim_{T\to\infty}\frac{1 - e^{-2T}}{2T} = 0$$
    `,
    remarkHtml: R`Vì $0 < E = 1/2 < \infty$ và $P = 0 \Rightarrow x(t)$ là <b>tín hiệu năng lượng</b>.<br/><b>⚠️ Lưu ý lỗi in trong giáo trình (tr. 23):</b> Giáo trình in nhầm thừa hệ số $4$ trước dấu tích phân (như thể $x(t)=2e^{-2|t|}$) nên ra $E=2$. Với đúng đề $x(t)=e^{-2|t|}$, kết quả toán học chính xác là $E = 1/2$!`
  },
  {
    id: "ex_c1_4", chapter: "Chương 1", tag: "Ví dụ 4 (tr. 23–24)",
    title: "Năng lượng & công suất của tín hiệu mũ phức $x(t)=e^{j(2t+\pi/4)}$",
    promptHtml: R`Xác định công suất và năng lượng của tín hiệu $x(t) = e^{j(2t + \pi/4)}$.`,
    solutionHtml: R`
      <p>Ta có $|x(t)| = |e^{j(2t+\pi/4)}| = 1$ với mọi $t$.</p>
      $$E = \int_{-\infty}^{\infty} 1\,dt = \infty, \qquad P = \lim_{T\to\infty}\frac{1}{T}\int_{-T/2}^{T/2} 1\,dt = \lim_{T\to\infty} 1 = 1$$
    `,
    remarkHtml: R`Vì $E = \infty$ và $0 < P = 1 < \infty \Rightarrow x(t)$ là <b>tín hiệu công suất</b>, tuần hoàn với chu kỳ $T_0 = \pi$.`
  },
  {
    id: "ex_c1_5", chapter: "Chương 1", tag: "Ví dụ 5 (tr. 27)",
    title: "Thực hiện phép biến đổi thời gian $x(2(t-1))$ từ đồ thị $x(t)$",
    promptHtml: R`Cho $x(t)$ có dạng xung hình chuông đối xứng trên $[-1, 1]$ với đỉnh $x(0)=2$. Hãy thực hiện phép biến đổi vẽ $y(t) = x(2(t-1))$ theo 2 cách.`,
    solutionHtml: R`
      <ul>
        <li><b>Cách 1 (Tỉ lệ trước, dịch sau):</b>
          <br/>B1: Nén $x(t)$ bởi $2$ thành $x(2t)$ $\Rightarrow$ thu gọn về $[-0.5, 0.5]$, đỉnh tại $t=0$ cao $2$.
          <br/>B2: Dịch phải đi $1$ đơn vị thành $x(2(t-1))$ $\Rightarrow$ nằm trên $[0.5, 1.5]$, đỉnh tại $t=1$ cao $2$.</li>
        <li><b>Cách 2 (Dịch trước, tỉ lệ sau):</b> Viết $x(2(t-1)) = x(2t-2)$.
          <br/>B1: Dịch phải $x(t)$ đi $2$ đơn vị thành $x(t-2)$ $\Rightarrow$ nằm trên $[1, 3]$, đỉnh tại $t=2$.
          <br/>B2: Nén bởi $2$ (chia mọi tọa độ $t$ cho $2$) $\Rightarrow$ nằm trên $[0.5, 1.5]$, đỉnh tại $t=1$ cao $2$.</li>
      </ul>
    `,
    remarkHtml: R`Cả 2 cách đều cho cùng kết quả: xung bị nén hẹp lại 2 lần (độ rộng từ $2$ giảm còn $1$) và tâm dịch sang $t=1$, biên độ đỉnh giữ nguyên bằng $2$.`
  },

  // CHƯƠNG 2: VD 6 - 9
  {
    id: "ex_c2_6", chapter: "Chương 2", tag: "Ví dụ 6 (tr. 33–34)",
    title: "Tích chập xung chữ nhật $w_1(t)=\\Pi\\left(\\frac{t-T/2}{T}\\right)$ và hàm mũ $w_2(t)=e^{-t/T}u(t)$",
    promptHtml: R`Tính tích chập $w_3(t) = w_1(t)*w_2(t)$ với $w_1(t) = \Pi\left(\frac{t-T/2}{T}\right)$ (bằng $1$ trên $[0, T]$) và $w_2(t) = e^{-t/T}u(t)$.`,
    solutionHtml: R`
      <p>Dùng công thức đồ thị $w_3(t)=\int_{-\infty}^{\infty} w_1(\lambda)w_2(t-\lambda)d\lambda$:</p>
      <ul>
        <li>Khi $t < 0$: $w_3(t) = 0$.</li>
        <li>Khi $0 \le t < T$: $w_3(t) = \int_0^t 1\cdot e^{-(t-\lambda)/T}d\lambda = T\big(1 - e^{-t/T}\big)$.</li>
        <li>Khi $t \ge T$: $w_3(t) = \int_0^T 1\cdot e^{-(t-\lambda)/T}d\lambda = T(e - 1)e^{-t/T}$.</li>
      </ul>
    `,
    remarkHtml: R`Đồ thị $w_3(t)$ tăng từ $0$ lên cực đại tại $t=T$ bằng $T(1-e^{-1})\approx 0.632T$, sau đó suy giảm theo hàm mũ về $0$. Hệ có đáp ứng xung $w_2(t)=e^{-t/T}u(t)$ là <b>nhân quả</b> và <b>ổn định BIBO</b> ($\int_0^\infty e^{-t/T}dt = T < \infty$).`
  },
  {
    id: "ex_c2_7", chapter: "Chương 2", tag: "Ví dụ 7 (tr. 41–42)",
    title: "Giải phương trình vi phân $y(t) + \\frac{dy(t)}{dt} = e^{-2t}u(t)$",
    promptHtml: R`Xác định đáp ứng $y(t)$ của hệ thống mô tả bởi $y(t) + \dfrac{dy(t)}{dt} = e^{-2t}u(t)$ với điều kiện ban đầu $y(0) = 0$.`,
    solutionHtml: R`
      <ul>
        <li><b>Nghiệm riêng $y_p(t)$:</b> Giả sử $y_p(t) = Ae^{-2t}$ ($t>0$). Thay vào PTVP: $-2Ae^{-2t}+Ae^{-2t}=e^{-2t} \Rightarrow A=-1 \Rightarrow y_p(t)=-e^{-2t}$.</li>
        <li><b>Nghiệm đồng nhất $y_h(t)$:</b> Phương trình đặc trưng $k+1=0 \Rightarrow k=-1 \Rightarrow y_h(t)=Be^{-t}$.</li>
        <li><b>Nghiệm tổng quát:</b> $y(t) = -e^{-2t} + Be^{-t}$ ($t\ge 0$). Từ $y(0)=-1+B=0 \Rightarrow B=1$.</li>
      </ul>
      $$y(t) = (e^{-t} - e^{-2t})u(t)$$
    `,
    remarkHtml: R`Nghiệm đặc trưng $k=-1 < 0$ (nằm bên trái trục ảo) nên hệ thống <b>ổn định</b>, đáp ứng $y(t)$ tắt dần về $0$ khi $t\to\infty$.`
  },
  {
    id: "ex_c2_8", chapter: "Chương 2", tag: "Ví dụ 8 (tr. 44–46)",
    title: "Tính tổng chập rời rạc $x[n]=\\{6, -3\\}$ và $h[n]=\\{-3, 6, 3\\}$",
    promptHtml: R`Tính tổng chập $y[n]=x[n]*h[n]$ của hai chuỗi nhân quả $x[n]=\{6, -3\}$ và $h[n]=\{-3, 6, 3\}$ bằng phương pháp ma trận hoặc đồ thị.`,
    solutionHtml: R`
      <p>Chiều dài ngõ ra $L_y = 2 + 3 - 1 = 4$ ($n=0,1,2,3$):</p>
      <ul>
        <li>$y[0] = x[0]h[0] = 6(-3) = -18$</li>
        <li>$y[1] = x[0]h[1] + x[1]h[0] = 6(6) + (-3)(-3) = 45$</li>
        <li>$y[2] = x[0]h[2] + x[1]h[1] = 6(3) + (-3)(6) = 0$</li>
        <li>$y[3] = x[1]h[2] = (-3)(3) = -9$</li>
      </ul>
      $$y[n] = \{\underset{\uparrow}{-18},\; 45,\; 0,\; -9\}$$
    `,
    remarkHtml: R`Hệ thống có đáp ứng xung $h[n]=\{-3,6,3\}$ hữu hạn (FIR), $h[n]=0$ khi $n<0 \Rightarrow$ <b>nhân quả</b> và $\sum |h[n]| = 12 < \infty \Rightarrow$ <b>ổn định BIBO</b>.`
  },
  {
    id: "ex_c2_9", chapter: "Chương 2", tag: "Ví dụ 9 (tr. 51)",
    title: "Tìm đáp ứng xung từ phương trình sai phân $y[n]+2y[n-1]-3y[n-2]=x[n]$",
    promptHtml: R`Xác định đáp ứng xung $h[n]$ của hệ LTI rời rạc nhân quả đặc trưng bởi phương trình sai phân $y[n] + 2y[n-1] - 3y[n-2] = x[n]$. Nhận xét tính nhân quả và ổn định.`,
    solutionHtml: R`
      <ul>
        <li><b>Nghiệm đồng nhất:</b> Phương trình đặc trưng $\lambda^2 + 2\lambda - 3 = 0 \Rightarrow \lambda_1 = -3$, $\lambda_2 = 1$.
          <br/>Vậy $y_h[n] = a_1(-3)^n + a_2(1)^n$.</li>
        <li><b>Điều kiện ban đầu khi $x[n]=\delta[n]$ (hệ nghỉ $y[-1]=y[-2]=0$):</b>
          <br/>• $n=0$: $y[0] = \delta[0] = 1$.
          <br/>• $n=1$: $y[1] + 2y[0] = 0 \Rightarrow y[1] = -2$.</li>
        <li><b>Giải hệ tìm $a_1, a_2$:</b> $\begin{cases} a_1 + a_2 = 1 \\ -3a_1 + a_2 = -2 \end{cases} \Rightarrow a_1 = 0.75,\; a_2 = 0.25$.</li>
      </ul>
      $$h[n] = \big[0.75(-3)^n + 0.25(1)^n\big]u[n]$$
    `,
    remarkHtml: R`Hệ thống <b>nhân quả</b> (vì $h[n]=0, \forall n<0$), là hệ <b>IIR</b>. Tuy nhiên, vì có thành phần $(-3)^n$ tăng vô hạn khi $n\to\infty$ ($\sum |h[n]| = \infty$, cực $|\lambda_1|=3 > 1$) nên hệ <b>KHÔNG ổn định BIBO</b>.`
  },

  // CHƯƠNG 3: VD 10 - 16
  {
    id: "ex_c3_10", chapter: "Chương 3", tag: "Ví dụ 10 (tr. 55–56)",
    title: "Hệ số Chuỗi Fourier của xung chữ nhật tuần hoàn ($T_0 = 2T$)",
    promptHtml: R`Tìm hệ số chuỗi Fourier dạng phức $c_k$ và dạng lượng giác $a_k, b_k$ cho xung chữ nhật tuần hoàn biên độ $A$, chu kỳ $T_0 = 2T$ (bằng $A$ trên $[0, T_0/2]$ và bằng $0$ trên $[T_0/2, T_0]$).`,
    solutionHtml: R`
      $$c_k = \frac{1}{T_0}\int_0^{T_0/2} A e^{-jk\omega_0 t}dt = j\frac{A}{2\pi k}\left(e^{-jk\pi} - 1\right)$$
      $$c_k = \begin{cases} A/2, & k = 0 \\ -j\dfrac{A}{k\pi}, & k \text{ lẻ} \\ 0, & k \text{ chẵn } \ne 0 \end{cases}$$
      <p>Dạng lượng giác: $a_0/2 = A/2$ (thành phần DC), $a_k = 0$ ($k>0$), $b_k = \dfrac{2A}{k\pi}$ ($k$ lẻ) và $b_k = 0$ ($k$ chẵn).</p>
    `,
    remarkHtml: R`Xung vuông tuần hoàn có hệ số $c_k$ thuần ảo tại các hài lẻ (vì khi trừ đi thành phần DC $A/2$, phần còn lại là hàm lẻ) và biên độ phổ vạch giảm theo $1/|k|$.`
  },
  {
    id: "ex_c3_11", chapter: "Chương 3", tag: "Ví dụ 11 (tr. 68)",
    title: "Tìm phổ của tín hiệu sin giảm dần $w(t)=e^{-t/T}\\sin(\\omega_0 t)u(t)$",
    promptHtml: R`Tìm biến đổi Fourier $W(f)$ của tín hiệu $w(t) = e^{-t/T}\sin(\omega_0 t)u(t)$ ($T>0$) và nhận xét tác dụng của $\sin(\omega_0 t)$ lên phổ.`,
    solutionHtml: R`
      <p>Tra Bảng 3.3: $e^{-t/T}u(t) \leftrightarrow \dfrac{T}{1 + j2\pi fT}$.</p>
      <p>Áp dụng tính chất dịch tần số (điều chế với $\sin\omega_0 t = \cos(\omega_0 t - \pi/2)$):</p>
      $$W(f) = \frac{T}{2j}\left[\frac{1}{1 + j2\pi T(f - f_0)} - \frac{1}{1 + j2\pi T(f + f_0)}\right]$$
    `,
    remarkHtml: R`Phổ biên độ của $e^{-t/T}u(t)$ có đỉnh tại $f=0$, khi nhân với $\sin(\omega_0 t)$ (điều chế) đã <b>dịch đỉnh phổ từ $f=0$ sang $f = \pm f_0$</b>.`
  },
  {
    id: "ex_c3_12", chapter: "Chương 3", tag: "Ví dụ 12 (tr. 68–69)",
    title: "Tìm phổ của tín hiệu hình sin $w(t) = A\\sin(\\omega_0 t)$",
    promptHtml: R`Tìm biến đổi Fourier $W(f)$, phổ biên độ và phổ pha của tín hiệu $w(t) = A\sin(\omega_0 t)$ ($A>0$).`,
    solutionHtml: R`
      $$W(f) = \int_{-\infty}^{\infty} A\frac{e^{j\omega_0 t}-e^{-j\omega_0 t}}{2j}e^{-j2\pi ft}dt = j\frac{A}{2}\big[\delta(f+f_0) - \delta(f-f_0)\big]$$
      <p>Phổ biên độ: $|W(f)| = \frac{A}{2}\delta(f-f_0) + \frac{A}{2}\delta(f+f_0)$.</p>
      <p>Phổ pha: $\theta(f) = +90^\circ$ tại $f=-f_0$ và $-90^\circ$ tại $f=+f_0$.</p>
    `,
    remarkHtml: R`Vì $w(t)$ là hàm <b>thực và lẻ</b> nên phổ $W(f)$ là <b>thuần ảo và lẻ</b>; phổ chỉ gồm 2 vạch xung tại $f = \pm f_0$.`
  },
  {
    id: "ex_c3_13", chapter: "Chương 3", tag: "Ví dụ 13 (tr. 69–70)",
    title: "Tính bằng định nghĩa FT của xung chữ nhật $\\Pi(t/T)$",
    promptHtml: R`Tính bằng định nghĩa biến đổi Fourier của xung chữ nhật $w(t) = \Pi(t/T)$.`,
    solutionHtml: R`
      $$W(f) = \int_{-T/2}^{T/2} 1\cdot e^{-j\omega t}dt = \frac{e^{-j\omega T/2} - e^{j\omega T/2}}{-j\omega} = T\frac{\sin(\omega T/2)}{\omega T/2} = T\cdot\text{Sa}(\pi fT)$$
    `,
    remarkHtml: R`Phổ của xung chữ nhật là hàm $\text{Sa}(\pi fT)$ thực, chẵn, đạt cực đại $T$ tại $f=0$ và cắt trục hoành tại $f = \pm \frac{k}{T}$ ($k\in\mathbb{Z}^+$). Xung càng hẹp ($T$ nhỏ) thì phổ càng rộng.`
  },
  {
    id: "ex_c3_14", chapter: "Chương 3", tag: "Ví dụ 14 (tr. 70–71)",
    title: "Tìm phổ của xung tam giác $\\Lambda(t/T)$ bằng tính chất đạo hàm",
    promptHtml: R`Tìm biến đổi Fourier của xung tam giác $w(t) = \Lambda(t/T)$.`,
    solutionHtml: R`
      <p>Đạo hàm bậc 1 và bậc 2 theo $t$:</p>
      $$\frac{dw}{dt} = \frac{1}{T}u(t+T) - \frac{2}{T}u(t) + \frac{1}{T}u(t-T)$$
      $$\frac{d^2 w}{dt^2} = \frac{1}{T}\delta(t+T) - \frac{2}{T}\delta(t) + \frac{1}{T}\delta(t-T)$$
      <p>Biến đổi Fourier 2 vế: $(j2\pi f)^2 W(f) = \frac{1}{T}(e^{j\omega T} - 2 + e^{-j\omega T}) = \frac{-4}{T}\sin^2(\pi fT)$.</p>
      $$\Rightarrow W(f) = \frac{-4\sin^2(\pi fT)}{T(-4\pi^2 f^2)} = T\cdot\text{Sa}^2(\pi fT)$$
    `,
    remarkHtml: R`Phổ của xung tam giác luôn <b>không âm</b> ($T\text{Sa}^2(\pi fT) \ge 0$), suy giảm nhanh hơn xung chữ nhật (tỉ lệ $1/f^2$ thay vì $1/f$) vì xung tam giác liên tục hơn xung chữ nhật.`
  },
  {
    id: "ex_c3_15", chapter: "Chương 3", tag: "Ví dụ 15 (tr. 72)",
    title: "Minh họa hiện tượng mất thông tin khi lấy mẫu (Định lý Shannon)",
    promptHtml: R`Thực hiện lấy mẫu hai tín hiệu $x_1(t) = 0$ và $x_2(t) = \sin(2\pi t)$ với chu kỳ lấy mẫu $T = 1$. Nhận xét kết quả.`,
    solutionHtml: R`
      $$y_1[n] = x_1(nT) = 0, \qquad y_2[n] = x_2(nT) = \sin(2\pi n) = 0 \quad (\forall n \in \mathbb{Z})$$
    `,
    remarkHtml: R`Hai tín hiệu hoàn toàn khác nhau nhưng cho dãy mẫu giống hệt nhau ($y_1[n]=y_2[n]=0$) vì tần số của $x_2(t)$ là $f_0 = 1\text{ Hz}$, còn tần số lấy mẫu $f_s = 1/T = 1\text{ Hz} < 2f_0 = 2\text{ Hz}$ (<b>vi phạm định lý lấy mẫu Shannon</b>, gây chồng phổ).`
  },
  {
    id: "ex_c3_16", chapter: "Chương 3", tag: "Ví dụ 16 (tr. 78)",
    title: "Tìm PSD của $w(t)=A\\sin(\\omega_0 t)$ bằng định lý Wiener–Khintchine",
    promptHtml: R`Xác định hàm tự tương quan $R_w(\tau)$, mật độ phổ công suất (PSD) $\mathcal{P}_w(f)$ và công suất trung bình $P$ của tín hiệu $w(t) = A\sin(\omega_0 t)$.`,
    solutionHtml: R`
      $$R_w(\tau) = \lim_{T\to\infty}\frac{1}{T}\int_{-T/2}^{T/2} A^2\sin(\omega_0 t)\sin(\omega_0 t + \omega_0\tau)dt = \frac{A^2}{2}\cos(\omega_0\tau)$$
      $$\mathcal{P}_w(f) = \mathcal{F}\{R_w(\tau)\} = \frac{A^2}{4}\big[\delta(f-f_0) + \delta(f+f_0)\big]$$
      $$P = \int_{-\infty}^{\infty} \mathcal{P}_w(f)df = R_w(0) = \frac{A^2}{2}$$
    `,
    remarkHtml: R`PSD luôn là hàm thực, không âm và <b>không phụ thuộc vào pha</b> (vì vậy $A\sin\omega_0 t$ và $A\cos\omega_0 t$ có cùng hàm tự tương quan và cùng PSD).`
  },

  // CHƯƠNG 4: VD 17 - 21
  {
    id: "ex_c4_17", chapter: "Chương 4", tag: "Ví dụ 17–18 (tr. 94–95)",
    title: "DTFT của xung đơn vị $\\delta[n]$ và dãy mũ $a^n u[n]$",
    promptHtml: R`Tìm DTFT bằng định nghĩa của: a) $x[n] = \delta[n]$; b) $x[n] = a^n u[n]$. Nêu điều kiện hội tụ.`,
    solutionHtml: R`
      <p><b>a)</b> $X(\Omega) = \sum_{n=-\infty}^{\infty} \delta[n]e^{-j\Omega n} = 1 \Rightarrow \delta[n] \leftrightarrow 1$.</p>
      <p><b>b)</b> $X(\Omega) = \sum_{n=0}^{\infty} (a e^{-j\Omega})^n = \dfrac{1}{1 - a e^{-j\Omega}}$, điều kiện hội tụ $|a| < 1$.</p>
    `,
    remarkHtml: R`Với $a > 0$ ($|a|<1$), $|X(\Omega)|$ đạt cực đại tại $\Omega=0$ (lọc thông thấp); với $-1 < a < 0$, cực đại tại $\Omega=\pi$ (lọc thông cao).`
  },
  {
    id: "ex_c4_19", chapter: "Chương 4", tag: "Ví dụ 19–20 (tr. 95–96)",
    title: "DTFT của bước nhảy $u[n]$ và hằng số $x[n]=1$",
    promptHtml: R`Tìm DTFT của: a) $x[n] = u[n]$; b) $x[n] = 1$.`,
    solutionHtml: R`
      <p><b>a)</b> $u[n]$ không khả tổng tuyệt đối, lấy giới hạn của $a^n u[n]$ khi $a\to 1^-$ thu được (trên $-\pi < \Omega \le \pi$):</p>
      $$u[n] \leftrightarrow \pi\delta(\Omega) + \frac{1}{1 - e^{-j\Omega}}$$
      <p><b>b)</b> Viết $1 = u[n] + u[-n] - \delta[n]$, áp dụng tính chất đảo thời gian $u[-n]\leftrightarrow \pi\delta(-\Omega)+\frac{1}{1-e^{j\Omega}}$:</p>
      $$1 \leftrightarrow 2\pi\delta(\Omega) \;\; (|\Omega|\le \pi) \quad \text{hay tuần hoàn } 2\pi: \;\; 1 \leftrightarrow 2\pi\sum_{k=-\infty}^{\infty}\delta(\Omega - 2\pi k)$$
    `,
    remarkHtml: R`Phổ của tín hiệu hằng số $x[n]=1$ là chuỗi xung Dirac tuần hoàn chu kỳ $2\pi$ tập trung tại các tần số DC ($\Omega = 2\pi k$).`
  },
  {
    id: "ex_c4_21", chapter: "Chương 4", tag: "Ví dụ 21 (tr. 96)",
    title: "DTFT ngược của bộ lọc thông thấp lý tưởng rời rạc",
    promptHtml: R`Cho $X(\Omega) = u(\Omega + \pi/4) - u(\Omega - \pi/4)$ với $-\pi < \Omega \le \pi$ (bằng $1$ trên $[-\pi/4, \pi/4]$). Tìm tín hiệu rời rạc $x[n]$ tương ứng.`,
    solutionHtml: R`
      $$x[n] = \frac{1}{2\pi}\int_{-\pi/4}^{\pi/4} 1\cdot e^{j\Omega n}d\Omega = \frac{1}{\pi}\int_0^{\pi/4}\cos(n\Omega)d\Omega = \frac{\sin(n\pi/4)}{n\pi}, \qquad -\infty < n < \infty$$
      <p>(Tại $n=0$: $x[0] = 1/4$).</p>
    `,
    remarkHtml: R`$x[n]$ là hàm sinc rời rạc, chẵn theo $n$, là tín hiệu năng lượng ($\sum |x[n]|^2 < \infty$) nhưng <b>không khả tổng tuyệt đối</b> và <b>không nhân quả</b> (tồn tại cả với $n<0$).`
  },

  // CHƯƠNG 6: VD 1 - 10
  {
    id: "ex_c6_123", chapter: "Chương 6", tag: "Ví dụ 1–3 (tr. 123–124)",
    title: "ZT & ROC của tín hiệu phía phải, phía trái và hai phía",
    promptHtml: R`Tìm biến đổi Z và ROC của:<br/>1) $x_1[n] = a^n u[n]$ (phía phải);<br/>2) $x_2[n] = -a^n u[-n-1]$ (phía trái);<br/>3) $x_3[n] = (-1/5)^n u[n] - (1/3)^n u[-n-1]$ (hai phía).`,
    solutionHtml: R`
      <ul>
        <li><b>1)</b> $X_1(z) = \dfrac{1}{1 - az^{-1}} = \dfrac{z}{z-a}$, ROC: $|z| > |a|$.</li>
        <li><b>2)</b> $X_2(z) = \dfrac{1}{1 - az^{-1}} = \dfrac{z}{z-a}$, ROC: $|z| < |a|$.</li>
        <li><b>3)</b> $X_3(z) = \dfrac{1}{1 + \frac{1}{5}z^{-1}} + \dfrac{1}{1 - \frac{1}{3}z^{-1}}$, ROC giao 2 miền: $\dfrac{1}{5} < |z| < \dfrac{1}{3}$ (hình vành khăn).</li>
      </ul>
    `,
    remarkHtml: R`<b>⚠️ Lưu ý lỗi in trong giáo trình (VD 3, tr. 124):</b> Giáo trình gõ nhầm dòng chữ <code>|z| > |1/3|</code> trong khi hình vẽ 6.3 và phần toán học đúng là hình vành khăn <b>$1/5 < |z| < 1/3$</b>! Vì ROC này không chứa vòng tròn đơn vị $|z|=1$ nên DTFT của $x_3[n]$ không hội tụ.`
  },
  {
    id: "ex_c6_4567", chapter: "Chương 6", tag: "Ví dụ 4–7 (tr. 129–132)",
    title: "ZT ngược bằng phân thức tối giản (cực đơn & cực bội bậc 3)",
    promptHtml: R`Tìm biến đổi Z ngược (tín hiệu nhân quả) của:<br/>• <b>VD 4:</b> $X(z) = \dfrac{1}{2(z-0.8)(z+0.4)}$<br/>• <b>VD 6:</b> $H(z) = \dfrac{(z-1)^2}{z^2 - 0.1z - 0.56}$<br/>• <b>VD 5 & 7:</b> $X(z) = \dfrac{z(z+1)}{(z-1)^3}$`,
    solutionHtml: R`
      <ul>
        <li><b>VD 4:</b> $x[0]=0$; với $n\ge 1$: $x[n] = \dfrac{1}{2.4}\big[(0.8)^{n-1} - (-0.4)^{n-1}\big]u[n-1]$.</li>
        <li><b>VD 6:</b> Chia $H(z)/z = \dfrac{(z-1)^2}{z(z-0.8)(z+0.7)} = \dfrac{-1.7857}{z} + \dfrac{0.0333}{z-0.8} + \dfrac{2.7524}{z+0.7}$
          $$\Rightarrow h[n] = -1.7857\delta[n] + 0.0333(0.8)^n u[n] + 2.7524(-0.7)^n u[n]$$</li>
        <li><b>VD 5 & 7:</b> $\dfrac{X(z)}{z} = \dfrac{z+1}{(z-1)^3} = \dfrac{1}{(z-1)^2} + \dfrac{2}{(z-1)^3} \Rightarrow X(z)=\dfrac{z}{(z-1)^2}+\dfrac{2z}{(z-1)^3}$
          $$\Rightarrow x[n] = n u[n] + n(n-1)u[n] = n^2 u[n]$$</li>
      </ul>
    `,
    remarkHtml: R`VD 4 và VD 6 đều có tất cả các cực nằm trong vòng tròn đơn vị ($|0.8|<1, |-0.4|<1, |-0.7|<1$) nên nếu là hàm truyền đạt hệ nhân quả thì đều <b>ổn định BIBO</b>. VD 7 có cực bội tại $z=1$ nên $n^2 u[n]$ tăng vô hạn (không ổn định).`
  },
  {
    id: "ex_c6_89", chapter: "Chương 6", tag: "Ví dụ 8–9 (tr. 133–134)",
    title: "ZT ngược bằng chia đa thức theo 2 miền ROC",
    promptHtml: R`Tìm biến đổi Z ngược của $X(z) = \dfrac{z}{2z^2 - 3z + 1}$ trong 2 trường hợp:<br/>• <b>VD 8:</b> ROC $|z| < 1/2$ (tín hiệu phía trái)<br/>• <b>VD 9:</b> ROC $|z| > 1$ (tín hiệu phía phải)`,
    solutionHtml: R`
      <ul>
        <li><b>VD 8 ($|z|<1/2$, chia theo lũy thừa tăng của $z$):</b> Chia $z$ cho $1 - 3z + 2z^2$:
          $$X(z) = z + 3z^2 + 7z^3 + 15z^4 + \dots \Rightarrow x[n] = \{\dots, 15, 7, 3, 1, \underset{\uparrow}{0}\}$$</li>
        <li><b>VD 9 ($|z|>1$, chia theo lũy thừa giảm của $z$):</b> Chia $z$ cho $2z^2 - 3z + 1$:
          $$X(z) = \frac{1}{2}z^{-1} + \frac{3}{4}z^{-2} + \frac{7}{8}z^{-3} + \dots \Rightarrow x[n] = \{\underset{\uparrow}{0}, \frac{1}{2}, \frac{3}{4}, \frac{7}{8}, \dots\}$$</li>
      </ul>
    `,
    remarkHtml: R`Phương pháp chia đa thức rất hữu ích để lấy nhanh vài mẫu đầu của $x[n]$: ROC $|z|>r_{\max}$ chia theo bậc giảm $z^{-n}$ (dãy phải); ROC $|z|<r_{\min}$ chia theo bậc tăng $z^{+n}$ (dãy trái).`
  },
  {
    id: "ex_c6_10", chapter: "Chương 6", tag: "Ví dụ 10 (tr. 138–140)",
    title: "Giải PTSP $y[n] - \\frac{3}{4}y[n-1] + \\frac{1}{8}y[n-2] = x[n]$ tìm $H(z)$, $h[n]$ và $s[n]$",
    promptHtml: R`Hệ thống DT–LTI nhân quả mô tả bởi $y[n] - \frac{3}{4}y[n-1] + \frac{1}{8}y[n-2] = x[n]$.<br/>a) Xác định $H(z)$ và ROC.<br/>b) Tìm đáp ứng xung $h[n]$.<br/>c) Tìm đáp ứng nhảy bậc $s[n]$ khi $x[n]=u[n]$.`,
    solutionHtml: R`
      <p><b>a)</b> $H(z) = \dfrac{1}{1-\frac{3}{4}z^{-1}+\frac{1}{8}z^{-2}} = \dfrac{z^2}{(z-1/2)(z-1/4)}$, ROC: $|z| > 1/2$.</p>
      <p><b>b)</b> $\dfrac{H(z)}{z} = \dfrac{2}{z-1/2} - \dfrac{1}{z-1/4} \Rightarrow h[n] = \left[2\left(\frac{1}{2}\right)^n - \left(\frac{1}{4}\right)^n\right]u[n]$.</p>
      <p><b>c)</b> $X(z)=\dfrac{z}{z-1}$ ($|z|>1$) $\Rightarrow Y(z)=X(z)H(z)=\dfrac{z^3}{(z-1)(z-1/2)(z-1/4)}$ ($|z|>1$).</p>
      $$\frac{Y(z)}{z} = \frac{8/3}{z-1} - \frac{2}{z-1/2} + \frac{1/3}{z-1/4} \Rightarrow s[n] = \left[\frac{8}{3} - 2\left(\frac{1}{2}\right)^n + \frac{1}{3}\left(\frac{1}{4}\right)^n\right]u[n]$$
    `,
    remarkHtml: R`Hệ có cực $p_1=1/2, p_2=1/4$ đều nằm hẳn trong vòng tròn đơn vị ($|p_i|<1$) $\Rightarrow$ Hệ <b>IIR, nhân quả và ổn định BIBO</b>. Khi $n\to\infty$, đáp ứng nhảy bậc tiến về giá trị xác lập $s[\infty] = H(1) = \frac{1}{1 - 3/4 + 1/8} = \frac{8}{3}$.`
  }
];

/* ==================== ĐỀ CƯƠNG PDF: LÝ THUYẾT & 8 BÀI TẬP 4 DẠNG ==================== */
const DECUONG_THEORY_SUMMARY = [
  {
    id: "dcs1",
    title: "1. Các loại tín hiệu (6 loại bắt buộc)",
    html: R`
      <ul>
        <li><b>Liên tục $x(t)$ vs Rời rạc $x[n]$:</b> $x(t)$ xác định với mọi $t\in\mathbb{R}$; $x[n]=x(nT_s)$ chỉ xác định tại $n\in\mathbb{Z}$.</li>
        <li><b>Tương tự (Analog) vs Số (Digital):</b> Tương tự liên tục cả thời gian lẫn biên độ (VD: $5\cos(100\pi t)$); Số rời rạc cả thời gian lẫn biên độ (sau lấy mẫu + lượng tử hóa, VD: chuỗi bit $\{0,1\}$).</li>
        <li><b>Nhân quả vs Phi nhân quả:</b> Nhân quả khi $x(t)=0,\forall t<0$ (hoặc $x[n]=0,\forall n<0$, VD: $e^{-2t}u(t)$); Phi nhân quả khi khác $0$ tại ít nhất một giá trị $t<0$ (hoặc $n<0$, VD: $\Pi(t/2)$, $\delta[n+1]+2\delta[n]$).</li>
      </ul>
    `
  },
  {
    id: "dcs2",
    title: "2. Bốn tính chất hệ thống & Cách kiểm tra",
    html: R`
      <ul>
        <li><b>Tuyến tính:</b> $T\{ax_1+bx_2\} = aT\{x_1\}+bT\{x_2\}$ (cộng + đồng nhất).</li>
        <li><b>Bất biến theo thời gian:</b> $x(t)\to y(t) \implies x(t-t_0)\to y(t-t_0)$ (thay $t\leftarrow t-t_0$ vào biểu thức $y(t)$ phải khớp $T\{x(t-t_0)\}$).</li>
        <li><b>Nhân quả:</b> $y(t_0)$ chỉ phụ thuộc $x(\tau)$ với $\tau\le t_0$. Hệ LTI nhân quả $\iff h(t)=0,\forall t<0$ ($h[n]=0,\forall n<0$).</li>
        <li><b>Ổn định BIBO:</b> $|x|\le M_x<\infty \implies |y|\le M_y<\infty$. Hệ LTI ổn định $\iff \int_{-\infty}^{\infty}|h(t)|dt<\infty$ (hoặc $\sum_{n=-\infty}^{\infty}|h[n]|<\infty$).</li>
      </ul>
    `
  },
  {
    id: "dcs3",
    title: "3. Đối chiếu 4 phép biến đổi (CTFT, DTFT, LT, ZT) & ROC",
    html: R`
      <table class="a4-table">
        <thead>
          <tr><th>Phép biến đổi</th><th>Tín hiệu &amp; Biến số</th><th>Điều kiện hội tụ / ROC &amp; Ứng dụng</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><b>CTFT</b></td>
            <td>Liên tục, $s=j\omega$</td>
            <td>Hội tụ nếu $\int_{-\infty}^\infty |x(t)|dt<\infty$; tìm phổ biên độ $|X(\omega)|$, pha $\arg X(\omega)$, lọc liên tục.</td>
          </tr>
          <tr>
            <td><b>DTFT</b></td>
            <td>Rời rạc, $z=e^{j\omega}$</td>
            <td>Hội tụ nếu $\sum |x[n]|<\infty$; phổ tuần hoàn chu kỳ $2\pi$, phân tích đáp ứng tần số $H(e^{j\omega})$.</td>
          </tr>
          <tr>
            <td><b>Laplace (LT)</b></td>
            <td>Liên tục, $s=\sigma+j\omega$</td>
            <td>ROC dạng dải $\sigma_1<\text{Re}(s)<\sigma_2$. Nhân quả: $\text{Re}(s)>\sigma_{\max}$; Ổn định: chứa trục ảo $\text{Re}(s)=0$.</td>
          </tr>
          <tr>
            <td><b>Biến đổi Z 2 phía</b></td>
            <td>Rời rạc, $z=re^{j\omega}$</td>
            <td>ROC dạng vành khăn $r_1<|z|<r_2$. Nhân quả: $|z|>r_{\max}$; Ổn định: chứa $|z|=1$. Vừa NQ + ổn định $\iff |p_i|<1$.</td>
          </tr>
        </tbody>
      </table>
    `
  },
  {
    id: "dcs4",
    title: "4. Hệ LTI, Đáp ứng xung, Tích chập & Hàm truyền đạt",
    html: R`
      <ul>
        <li><b>Đáp ứng xung $h(t)=T\{\delta(t)\}$ ($h[n]=T\{\delta[n]\}$):</b> Đặc trưng hoàn toàn cho hệ LTI.</li>
        <li><b>Tích chập:</b> $y(t)=x(t)*h(t)=\int_{-\infty}^{\infty} x(\tau)h(t-\tau)d\tau$; &nbsp; $y[n]=\sum_{k=-\infty}^{\infty} x[k]h[n-k]$.</li>
        <li><b>Liên hệ 4 đại lượng:</b> Tín hiệu vào $x$ $\xrightarrow{*h}$ Ngõ ra $y$; trong miền biến đổi: $Y(\omega)=X(\omega)H(\omega)$, $Y(s)=X(s)H(s)$, $Y(z)=X(z)H(z)$.</li>
      </ul>
    `
  }
];

const DECUONG_EXERCISES = [
  {
    id: "dc1",
    group: "BT1 · CTFT",
    tag: "Dạng BT 1 · Bài 1",
    chapter: "CTFT & LTI liên tục",
    source: "Đề cương PDF · Phần 2.1",
    title: "CTFT hàm mũ nhân quả, phổ biên độ/pha & CTFT ngược",
    promptHtml: R`Cho hệ thống LTI liên tục có đáp ứng xung $h(t) = e^{-4t}u(t)$ và tín hiệu vào $x(t) = e^{-2t}u(t)$.<br/>a) Tìm $X(\omega)$ và $H(\omega)$ bằng cách tra bảng CTFT.<br/>b) Suy ra biểu thức phổ ngõ ra $Y(\omega) = X(\omega)H(\omega)$.<br/>c) Tìm phổ biên độ $|Y(\omega)|$ và phổ pha $\arg Y(\omega)$ (chú ý dấu của $Y(\omega)$ và các điểm phổ bằng $0$).<br/>d) Dùng CTFT ngược (hoặc kiểm chứng bằng tích chập) để tìm tín hiệu ra $y(t)$.`,
    hintHtml: R`Tra bảng cặp $e^{-at}u(t) \leftrightarrow \frac{1}{a+j\omega}$ ($a>0$). Khi tìm pha $\arg\frac{1}{(8-\omega^2)+j6\omega}$, tránh dùng trực tiếp $-\arctan\frac{6\omega}{8-\omega^2}$ vì dễ sai góc phần tư khi $|\omega| > 2\sqrt{2}$; hãy tách thành $-\arctan(\omega/2) - \arctan(\omega/4)$.`,
    solutionHtml: R`
      <p><b>a) Tra bảng CTFT:</b></p>
      $$X(\omega) = \frac{1}{2+j\omega}, \qquad H(\omega) = \frac{1}{4+j\omega}$$
      <p><b>b) Phổ ngõ ra $Y(\omega)$:</b></p>
      $$Y(\omega) = X(\omega)H(\omega) = \frac{1}{(2+j\omega)(4+j\omega)} = \frac{1}{(8 - \omega^2) + j6\omega}$$
      <p><b>c) Phổ biên độ &amp; Phổ pha:</b></p>
      $$|Y(\omega)| = \frac{1}{\sqrt{(4+\omega^2)(16+\omega^2)}} = \frac{1}{\sqrt{\omega^4 + 20\omega^2 + 64}}$$
      <p>• Tử số bằng $1 \ne 0$ và mẫu số luôn $\ge 8 > 0$, nên phổ $|Y(\omega)|$ <b>không có điểm bằng $0$ hữu hạn</b> (đạt cực đại $|Y(0)| = \frac{1}{8}$ và tiến về $0$ khi $|\omega|\to\infty$).</p>
      $$\arg Y(\omega) = \arg(1) - \arg(2+j\omega) - \arg(4+j\omega) = -\arctan\left(\frac{\omega}{2}\right) - \arctan\left(\frac{\omega}{4}\right)$$
      <p>• Tại $\omega = \pm 2\sqrt{2}$, phần thực mẫu số $8-\omega^2 = 0$ (thuần ảo) nên $\arg Y(\pm 2\sqrt{2}) = \mp\frac{\pi}{2}$; khi $|\omega| > 2\sqrt{2}$, phần thực mẫu số âm nên pha nằm trong khoảng $(-\pi, -\pi/2)$ với $\omega > 0$ và tiến về $-\pi$ khi $\omega \to +\infty$.</p>
      <p><b>d) CTFT ngược tìm $y(t)$:</b> Tách phân thức đơn giản:</p>
      $$Y(\omega) = \frac{1/2}{2+j\omega} - \frac{1/2}{4+j\omega} \xrightarrow{\text{ICTFT}} y(t) = \frac{1}{2}\big(e^{-2t} - e^{-4t}\big)u(t)$$
    `,
    remarkHtml: R`<b>Kiểm chứng bằng tích chập:</b> $y(t) = \int_0^t e^{-2\tau}e^{-4(t-\tau)}d\tau = e^{-4t}\int_0^t e^{2\tau}d\tau = \frac{1}{2}(e^{-2t}-e^{-4t})u(t)$ (khớp 100%). Hệ nhân quả ($h(t)=0,\forall t<0$) và ổn định ($\int_0^\infty e^{-4t}dt = \frac{1}{4} < \infty$).`,
    rubric: [
      { text: "Tra bảng đúng $X(\\omega)$ và $H(\\omega)$", pts: 0.5 },
      { text: "Tìm đúng $Y(\\omega)$ và phổ biên độ $|Y(\\omega)|$ (nêu không có điểm 0 hữu hạn)", pts: 0.5 },
      { text: "Tìm đúng phổ pha $\\arg Y(\\omega)$ (xét đúng dấu phần thực tại $|\\omega|\\ge 2\\sqrt{2}$)", pts: 0.5 },
      { text: "Tách phân thức và biến đổi ngược đúng $y(t)$", pts: 0.5 }
    ]
  },
  {
    id: "dc2",
    group: "BT1 · CTFT",
    tag: "Dạng BT 1 · Bài 2",
    chapter: "CTFT & LTI liên tục",
    source: "Đề cương PDF · Phần 2.1 (Điểm 0 & Dấu phổ)",
    title: "CTFT xung chữ nhật, điểm phổ bằng 0, nhảy pha ±π & trễ thời gian",
    promptHtml: R`Cho tín hiệu vào $x(t) = \Pi\!\left(\dfrac{t}{2}\right)$ (bằng $1$ khi $|t|<1$, bằng $0$ khi $|t|>1$) đi qua hệ thống LTI có đáp ứng xung $h(t) = \delta(t) + \delta(t - 2)$.<br/>a) Tra bảng tìm $X(\omega)$, $H(\omega)$ và suy ra $Y(\omega)$.<br/>b) Tìm phổ biên độ $|Y(\omega)|$, các điểm tại đó phổ bằng $0$ và biểu thức phổ pha $\arg Y(\omega)$ (chú ý dấu của $Y(\omega)$).<br/>c) Dùng CTFT ngược tìm $y(t)$ và kiểm chứng bằng tích chập.`,
    hintHtml: R`Tra bảng: $\Pi(t/\tau) \leftrightarrow \tau\operatorname{Sa}\left(\frac{\omega\tau}{2}\right)$ với $\operatorname{Sa}(u)=\frac{\sin u}{u}$, và $\delta(t-t_0)\leftrightarrow e^{-j\omega t_0}$. Rút $e^{-j\omega}$ làm nhân tử chung trong $H(\omega) = 1 + e^{-j2\omega}$.`,
    solutionHtml: R`
      <p><b>a) Tra bảng CTFT:</b></p>
      $$X(\omega) = 2\operatorname{Sa}(\omega) = \frac{2\sin\omega}{\omega}, \qquad H(\omega) = 1 + e^{-j2\omega} = e^{-j\omega}\big(e^{j\omega}+e^{-j\omega}\big) = 2\cos(\omega)\,e^{-j\omega}$$
      $$Y(\omega) = X(\omega)H(\omega) = \frac{4\sin\omega\cos\omega}{\omega}e^{-j\omega} = \frac{2\sin(2\omega)}{\omega}e^{-j\omega} = 4\operatorname{Sa}(2\omega)\,e^{-j\omega}$$
      <p><b>b) Phổ biên độ, điểm phổ bằng $0$ và phổ pha:</b></p>
      $$|Y(\omega)| = \left|\frac{2\sin(2\omega)}{\omega}\right| = 4|\operatorname{Sa}(2\omega)|$$
      <ul>
        <li><b>Các điểm phổ bằng $0$:</b> $\sin(2\omega)=0$ với $\omega\ne 0 \iff 2\omega = k\pi \iff \omega = \frac{k\pi}{2}$ ($k \in \mathbb{Z}\setminus\{0\}$). Tại $\omega = 0$, giới hạn $Y(0) = 4$.</li>
        <li><b>Phổ pha $\arg Y(\omega)$ (chú ý dấu của $\operatorname{Sa}(2\omega)$):</b>
          $$\arg Y(\omega) = \begin{cases} -\omega, & \text{khi } \operatorname{Sa}(2\omega) > 0 \\ -\omega \pm \pi, & \text{khi } \operatorname{Sa}(2\omega) < 0 \end{cases}$$
          (Tại các điểm $\omega = \frac{k\pi}{2}$ với $k\ne 0$, biên độ bằng $0$ nên pha nhảy $\pm\pi$ và không xác định tại đúng điểm đó).
        </li>
      </ul>
      <p><b>c) CTFT ngược tìm $y(t)$:</b> Vì $\Pi(t/4) \leftrightarrow 4\operatorname{Sa}(2\omega)$, kết hợp tính chất dịch thời gian ($\cdot e^{-j\omega} \leftrightarrow t \to t-1$):</p>
      $$y(t) = \Pi\!\left(\frac{t - 1}{4}\right) = \begin{cases} 1, & -1 < t < 3 \\ 0, & \text{ngược lại} \end{cases}$$
    `,
    remarkHtml: R`<b>Kiểm chứng bằng tích chập:</b> $y(t) = x(t)*[\delta(t)+\delta(t-2)] = \Pi\left(\frac{t}{2}\right) + \Pi\left(\frac{t-2}{2}\right)$ là tổng 2 xung liên tiếp trên $(-1,1)$ và $(1,3)$, ghép thành đúng xung rộng $4$ trên $(-1,3)$: $\Pi\left(\frac{t-1}{4}\right)$. Đây là bài cực hay ra để kiểm tra kỹ năng xử lý dấu của hàm $\operatorname{Sa}$ trong phổ pha.`,
    rubric: [
      { text: "Tra bảng đúng $X(\\omega)$, $H(\\omega)$ và rút gọn được $Y(\\omega)=4\\operatorname{Sa}(2\\omega)e^{-j\\omega}$", pts: 0.5 },
      { text: "Xác định đúng $|Y(\\omega)|$ và các điểm phổ bằng 0 ($\\omega=k\\pi/2, k\\ne 0$)", pts: 0.5 },
      { text: "Viết đúng $\\arg Y(\\omega)$ phân 2 nhánh dấu ($-\\omega$ và $-\\omega\\pm\\pi$)", pts: 0.5 },
      { text: "CTFT ngược tìm đúng $y(t)=\\Pi((t-1)/4)$ và đối chiếu tích chập", pts: 0.5 }
    ]
  },
  {
    id: "dc3",
    group: "BT2 · DTFT",
    tag: "Dạng BT 2 · Bài 3",
    chapter: "Tích chập & DTFT rời rạc",
    source: "Đề cương PDF · Phần 2.2",
    title: "Tích chập dãy xung đơn vị & Kiểm chứng qua DTFT / DTFT ngược",
    promptHtml: R`Cho tín hiệu vào $x[n] = 2\delta[n] - \delta[n-1] + 3\delta[n-2]$ và hệ thống LTI rời rạc có đáp ứng xung $h[n] = \delta[n] + 2\delta[n-1] - \delta[n-2]$.<br/>a) Tính tích chập $y[n] = x[n]*h[n]$ trực tiếp.<br/>b) Tìm DTFT $X(e^{j\omega})$ và $H(e^{j\omega})$.<br/>c) Tính $Y(e^{j\omega}) = X(e^{j\omega})H(e^{j\omega})$, khai triển đa thức theo $e^{-jk\omega}$ và dùng DTFT ngược xác định lại $y[n]$.`,
    hintHtml: R`Nhớ tính chất dịch của xung: $\delta[n-a]*\delta[n-b] = \delta[n-(a+b)]$. Trong miền DTFT, $x[n-k] \leftrightarrow e^{-jk\omega}$ nên nhân $X(e^{j\omega})H(e^{j\omega})$ tương đương hoàn toàn với nhân 2 đa thức.`,
    solutionHtml: R`
      <p><b>a) Tích chập trực tiếp:</b></p>
      $$y[n] = \big(2\delta[n] - \delta[n-1] + 3\delta[n-2]\big) * \big(\delta[n] + 2\delta[n-1] - \delta[n-2]\big)$$
      <ul>
        <li>Hệ số tại $n=0$: $2\cdot 1 = 2$</li>
        <li>Hệ số tại $n=1$: $2\cdot 2 + (-1)\cdot 1 = 3$</li>
        <li>Hệ số tại $n=2$: $2\cdot(-1) + (-1)\cdot 2 + 3\cdot 1 = -1$</li>
        <li>Hệ số tại $n=3$: $(-1)\cdot(-1) + 3\cdot 2 = 7$</li>
        <li>Hệ số tại $n=4$: $3\cdot(-1) = -3$</li>
      </ul>
      $$y[n] = 2\delta[n] + 3\delta[n-1] - \delta[n-2] + 7\delta[n-3] - 3\delta[n-4]$$
      <p><b>b) DTFT của tín hiệu vào &amp; đáp ứng xung:</b></p>
      $$X(e^{j\omega}) = 2 - e^{-j\omega} + 3e^{-j2\omega}, \qquad H(e^{j\omega}) = 1 + 2e^{-j\omega} - e^{-j2\omega}$$
      <p><b>c) Khai triển $Y(e^{j\omega})$ &amp; DTFT ngược:</b></p>
      $$Y(e^{j\omega}) = (2 - e^{-j\omega} + 3e^{-j2\omega})(1 + 2e^{-j\omega} - e^{-j2\omega}) = 2 + 3e^{-j\omega} - e^{-j2\omega} + 7e^{-j3\omega} - 3e^{-j4\omega}$$
      <p>Dùng DTFT ngược ($a_k e^{-jk\omega} \leftrightarrow a_k\delta[n-k]$): $y[n] = 2\delta[n] + 3\delta[n-1] - \delta[n-2] + 7\delta[n-3] - 3\delta[n-4]$ (khớp chính xác câu a).</p>
    `,
    remarkHtml: R`<b>Mẹo kiểm tra nhanh trong phòng thi:</b> Tổng các mẫu ngõ ra luôn bằng tích tổng các mẫu ngõ vào và đáp ứng xung: $\sum y[n] = (\sum x[n])(\sum h[n])$. Ở đây $(2-1+3)(1+2-1) = 4\times 2 = 8$, còn $2+3-1+7-3 = 8$ (khớp tuyệt đối!).`,
    rubric: [
      { text: "Tính đúng tích chập trực tiếp $y[n]$ đủ 5 mẫu ($n=0\\dots 4$)", pts: 0.75 },
      { text: "Viết đúng $X(e^{j\\omega})$ và $H(e^{j\\omega})$", pts: 0.5 },
      { text: "Khai triển đúng $Y(e^{j\\omega})$ và IDTFT đối chiếu lại $y[n]$", pts: 0.75 }
    ]
  },
  {
    id: "dc4",
    group: "BT2 · DTFT",
    tag: "Dạng BT 2 · Bài 4",
    chapter: "Tích chập & DTFT rời rạc",
    source: "Đề cương PDF · Phần 2.2 (Xung hai phía)",
    title: "Tích chập & DTFT với xung dịch sớm δ[n+1] (tín hiệu phi nhân quả)",
    promptHtml: R`Cho tín hiệu phi nhân quả $x[n] = \delta[n+1] + 2\delta[n] + \delta[n-1]$ đi qua hệ thống LTI rời rạc có đáp ứng xung $h[n] = \delta[n] - 2\delta[n-1] + \delta[n-2]$.<br/>a) Tính tích chập $y[n] = x[n]*h[n]$.<br/>b) Tìm $X(e^{j\omega})$, $H(e^{j\omega})$ và tích $Y(e^{j\omega}) = X(e^{j\omega})H(e^{j\omega})$.<br/>c) Khai triển $Y(e^{j\omega})$ và dùng DTFT ngược tìm lại $y[n]$; nhận xét các mẫu bị triệt tiêu.`,
    hintHtml: R`Chú ý dấu của số mũ $e^{+j\omega}$ ứng với $\delta[n+1]$! Để kiểm tra nhanh, tính giá trị tại $\omega=0$: $X(1)=4, H(1)=0 \implies Y(1) = \sum y[n] = 0$.`,
    solutionHtml: R`
      <p><b>a) Tích chập trực tiếp (từ $n = -1$ đến $n = 3$):</b></p>
      <ul>
        <li>$y[-1] = 1\cdot 1 = 1$</li>
        <li>$y[0] = 1\cdot(-2) + 2\cdot 1 = 0$</li>
        <li>$y[1] = 1\cdot 1 + 2\cdot(-2) + 1\cdot 1 = -2$</li>
        <li>$y[2] = 2\cdot 1 + 1\cdot(-2) = 0$</li>
        <li>$y[3] = 1\cdot 1 = 1$</li>
      </ul>
      $$y[n] = \delta[n+1] - 2\delta[n-1] + \delta[n-3] = \{1,\; \underset{\uparrow}{0},\; -2,\; 0,\; 1\}$$
      <p><b>b) Biểu thức DTFT:</b></p>
      $$X(e^{j\omega}) = e^{j\omega} + 2 + e^{-j\omega}, \qquad H(e^{j\omega}) = 1 - 2e^{-j\omega} + e^{-j2\omega}$$
      $$Y(e^{j\omega}) = (e^{j\omega} + 2 + e^{-j\omega})(1 - 2e^{-j\omega} + e^{-j2\omega}) = e^{j\omega} - 2e^{-j\omega} + e^{-j3\omega}$$
      <p><b>c) DTFT ngược:</b></p>
      $$Y(e^{j\omega}) = 1\cdot e^{j\omega} + 0\cdot e^0 - 2\cdot e^{-j\omega} + 0\cdot e^{-j2\omega} + 1\cdot e^{-j3\omega} \xrightarrow{\text{IDTFT}} y[n] = \delta[n+1] - 2\delta[n-1] + \delta[n-3]$$
    `,
    remarkHtml: R`<b>Nhận xét ăn điểm:</b> $X(e^{j\omega}) = 2(1+\cos\omega) = 4\cos^2(\omega/2)$ (lọc thông thấp); $H(e^{j\omega}) = (1-e^{-j\omega})^2 = -4\sin^2(\omega/2)e^{-j\omega}$ (lọc thông cao, triệt tiêu thành phần DC tại $\omega=0$). Vì vậy $Y(e^{j\omega}) = -4\sin^2(\omega)e^{-j\omega}$ triệt tiêu cả DC ($\omega=0$) lẫn tần số cao nhất ($\omega=\pi$), làm các mẫu tại $n=0$ và $n=2$ bằng $0$.`,
    rubric: [
      { text: "Tính đúng tích chập $y[n]=\\delta[n+1]-2\\delta[n-1]+\\delta[n-3]$", pts: 0.75 },
      { text: "Tìm đúng $X(e^{j\\omega})$ (có $e^{+j\\omega}$) và $H(e^{j\\omega})$", pts: 0.5 },
      { text: "Khai triển đúng $Y(e^{j\\omega})$ và IDTFT đối chiếu lại $y[n]$ + nhận xét", pts: 0.75 }
    ]
  },
  {
    id: "dc5",
    group: "BT3 · Sơ đồ Z",
    tag: "Dạng BT 3 · Bài 5",
    chapter: "Biến đổi Z, Cực–Zero & ROC",
    source: "Đề cương PDF · Phần 2.3",
    title: "Từ sơ đồ khối dạng chuẩn II tìm H(z), cực–zero, ROC, ổn định, h[n] & PTSP",
    promptHtml: R`Cho hệ thống LTI rời rạc nhân quả có sơ đồ khối cấu trúc chuẩn dạng II như hình vẽ:
      <div class="block-diagram">
        <svg class="bd-svg" viewBox="0 0 600 225" width="580" height="220">
          <defs><marker id="dc5Arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" class="bd-arrow"/></marker></defs>
          <line x1="15" y1="45" x2="72" y2="45" class="bd-line" marker-end="url(#dc5Arr)"/>
          <text x="18" y="34" class="bd-text">x[n]</text>
          <circle cx="90" cy="45" r="14" class="bd-sum"/>
          <text x="85" y="49" class="bd-text">+</text>
          <text x="85" y="71" class="bd-text">+</text>
          <line x1="104" y1="45" x2="488" y2="45" class="bd-line" marker-end="url(#dc5Arr)"/>
          <text x="275" y="34" text-anchor="middle" class="bd-sub">w[n]</text>
          <circle cx="300" cy="45" r="3.5" class="bd-arrow"/>
          <circle cx="505" cy="45" r="14" class="bd-sum"/>
          <text x="500" y="49" class="bd-text">+</text>
          <text x="500" y="71" class="bd-text">+</text>
          <line x1="519" y1="45" x2="585" y2="45" class="bd-line" marker-end="url(#dc5Arr)"/>
          <text x="556" y="34" class="bd-text">y[n]</text>
          <line x1="300" y1="45" x2="300" y2="85" class="bd-line" marker-end="url(#dc5Arr)"/>
          <rect x="275" y="88" width="50" height="36" rx="6" class="bd-box"/>
          <text x="300" y="111" text-anchor="middle" class="bd-text">z⁻¹</text>
          <line x1="300" y1="124" x2="300" y2="155" class="bd-line" marker-end="url(#dc5Arr)"/>
          <circle cx="300" cy="140" r="3.5" class="bd-arrow"/>
          <rect x="275" y="158" width="50" height="36" rx="6" class="bd-box"/>
          <text x="300" y="181" text-anchor="middle" class="bd-text">z⁻¹</text>
          <!-- Hồi tiếp 5/6 từ tầng 1 về bộ cộng trái -->
          <line x1="300" y1="140" x2="218" y2="140" class="bd-line" marker-end="url(#dc5Arr)"/>
          <rect x="165" y="124" width="48" height="32" rx="6" class="bd-box"/>
          <text x="189" y="145" text-anchor="middle" class="bd-text">5/6</text>
          <polyline points="165,140 90,140 90,62" class="bd-line" marker-end="url(#dc5Arr)"/>
          <!-- Hồi tiếp -1/6 từ tầng 2 về bộ cộng trái -->
          <line x1="300" y1="194" x2="300" y2="210" class="bd-line"/>
          <line x1="300" y1="210" x2="218" y2="210" class="bd-line" marker-end="url(#dc5Arr)"/>
          <rect x="160" y="194" width="54" height="30" rx="6" class="bd-box"/>
          <text x="187" y="214" text-anchor="middle" class="bd-text">−1/6</text>
          <polyline points="160,210 90,210 90,62" class="bd-line"/>
          <!-- Nhánh tiến +2 từ tầng 1 tới bộ cộng phải -->
          <line x1="300" y1="140" x2="388" y2="140" class="bd-line" marker-end="url(#dc5Arr)"/>
          <rect x="392" y="124" width="46" height="32" rx="6" class="bd-box"/>
          <text x="415" y="145" text-anchor="middle" class="bd-text">2</text>
          <polyline points="438,140 505,140 505,62" class="bd-line" marker-end="url(#dc5Arr)"/>
        </svg>
      </div>
      a) Thiết lập hàm truyền đạt $H(z) = \dfrac{Y(z)}{X(z)}$.<br/>b) Xác định các điểm không (zero), điểm cực (pole) và miền hội tụ ROC.<br/>c) Xét tính ổn định BIBO của hệ thống.<br/>d) Tìm đáp ứng xung $h[n]$ và phương trình sai phân mô tả hệ thống.`,
    hintHtml: R`Đặt tín hiệu trung gian ngay sau bộ cộng trái là $w[n] \leftrightarrow W(z)$. Viết $W(z)$ theo $X(z)$ và các nhánh hồi tiếp $z^{-1}W(z), z^{-2}W(z)$; viết $Y(z)$ theo $W(z)$ và nhánh tiến $2z^{-1}W(z)$, rồi chia $\frac{Y(z)}{X(z)}$.`,
    solutionHtml: R`
      <p><b>a) Thiết lập $H(z)$:</b></p>
      $$W(z) = X(z) + \frac{5}{6}z^{-1}W(z) - \frac{1}{6}z^{-2}W(z) \implies \frac{W(z)}{X(z)} = \frac{1}{1 - \frac{5}{6}z^{-1} + \frac{1}{6}z^{-2}}$$
      $$Y(z) = W(z) + 2z^{-1}W(z) = (1 + 2z^{-1})W(z)$$
      $$\implies H(z) = \frac{Y(z)}{X(z)} = \frac{1 + 2z^{-1}}{1 - \frac{5}{6}z^{-1} + \frac{1}{6}z^{-2}} = \frac{z(z+2)}{z^2 - \frac{5}{6}z + \frac{1}{6}} = \frac{z(z+2)}{\left(z - \frac{1}{2}\right)\left(z - \frac{1}{3}\right)}$$
      <p><b>b) Cực, Zero &amp; ROC:</b></p>
      <ul>
        <li>Điểm không (zero): $z_1 = 0$, $z_2 = -2$.</li>
        <li>Điểm cực (pole): $p_1 = \frac{1}{2}$, $p_2 = \frac{1}{3}$.</li>
        <li>Vì hệ nhân quả nên ROC: $|z| > \frac{1}{2}$.</li>
      </ul>
      <p><b>c) Xét ổn định BIBO:</b> ROC $|z| > \frac{1}{2}$ <b>chứa đường tròn đơn vị $|z|=1$</b> (cả $p_1=\frac{1}{2}$ và $p_2=\frac{1}{3}$ đều nằm bên trong $|z|=1$) $\implies$ Hệ thống <b>ổn định BIBO</b>.</p>
      <p><b>d) Đáp ứng xung $h[n]$ &amp; Phương trình sai phân:</b></p>
      $$\frac{H(z)}{z} = \frac{z+2}{(z-1/2)(z-1/3)} = \frac{15}{z - 1/2} - \frac{14}{z - 1/3} \implies h[n] = \left[15\left(\frac{1}{2}\right)^n - 14\left(\frac{1}{3}\right)^n\right]u[n]$$
      <p>Từ $H(z) = \frac{Y(z)}{X(z)} = \frac{1+2z^{-1}}{1 - \frac{5}{6}z^{-1} + \frac{1}{6}z^{-2}}$, nhân chéo và lấy ZT ngược:</p>
      $$y[n] - \frac{5}{6}y[n-1] + \frac{1}{6}y[n-2] = x[n] + 2x[n-1]$$
    `,
    remarkHtml: R`<b>Kiểm tra nhanh 2 mẫu đầu:</b> Từ PTSP với $x[n]=\delta[n]$, $h[0]=1$, $h[1] = \frac{5}{6}(1) + 2 = \frac{17}{6}$. Thay vào công thức nghiệm $h[n]$: $h[0] = 15 - 14 = 1$, $h[1] = \frac{15}{2} - \frac{14}{3} = \frac{17}{6}$ (khớp tuyệt đối!). Hệ có hồi tiếp nên là <b>hệ IIR</b>.`,
    rubric: [
      { text: "Viết đúng $W(z), Y(z)$ và suy ra hàm truyền đạt $H(z)$", pts: 0.5 },
      { text: "Tìm đúng zero ($0, -2$), pole ($1/2, 1/3$) và ROC $|z|>1/2$", pts: 0.5 },
      { text: "Giải thích đúng ổn định BIBO (ROC chứa $|z|=1$)", pts: 0.5 },
      { text: "Tìm đúng $h[n]$ và phương trình sai phân", pts: 0.5 }
    ]
  },
  {
    id: "dc6",
    group: "BT3 · Sơ đồ Z",
    tag: "Dạng BT 3 · Bài 6",
    chapter: "Biến đổi Z, Cực–Zero & ROC",
    source: "Đề cương PDF · Phần 2.3 (Khối thành phần & Bẫy ROC)",
    title: "Sơ đồ khối ghép hồi tiếp âm: xét đồng thời ROC nhân quả & ổn định",
    promptHtml: R`Cho hệ thống LTI rời rạc có sơ đồ khối hồi tiếp âm theo các khối thành phần $H_1(z) = \dfrac{1}{1 - 2.5z^{-1}}$ và $H_2(z) = z^{-2}$ như hình vẽ:
      <div class="block-diagram">
        <svg class="bd-svg" viewBox="0 0 520 150" width="500" height="145">
          <defs><marker id="dc6Arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" class="bd-arrow"/></marker></defs>
          <line x1="20" y1="50" x2="82" y2="50" class="bd-line" marker-end="url(#dc6Arr)"/>
          <text x="26" y="40" class="bd-text">X(z)</text>
          <circle cx="100" cy="50" r="14" class="bd-sum"/>
          <text x="95" y="54" class="bd-text">+</text>
          <text x="96" y="76" class="bd-text">−</text>
          <line x1="114" y1="50" x2="195" y2="50" class="bd-line" marker-end="url(#dc6Arr)"/>
          <rect x="200" y="25" width="135" height="50" rx="6" class="bd-box"/>
          <text x="267" y="48" text-anchor="middle" class="bd-text">H₁(z)</text>
          <text x="267" y="65" text-anchor="middle" class="bd-sub">1 / (1 − 2.5z⁻¹)</text>
          <line x1="335" y1="50" x2="490" y2="50" class="bd-line" marker-end="url(#dc6Arr)"/>
          <text x="458" y="40" class="bd-text">Y(z)</text>
          <circle cx="405" cy="50" r="3.5" class="bd-arrow"/>
          <polyline points="405,50 405,115 320,115" class="bd-line" marker-end="url(#dc6Arr)"/>
          <rect x="195" y="92" width="120" height="44" rx="6" class="bd-box"/>
          <text x="255" y="112" text-anchor="middle" class="bd-text">H₂(z) = z⁻²</text>
          <text x="255" y="128" text-anchor="middle" class="bd-sub">Nhánh hồi tiếp</text>
          <polyline points="195,115 100,115 100,67" class="bd-line" marker-end="url(#dc6Arr)"/>
        </svg>
      </div>
      a) Thiết lập $H(z)$, xác định điểm cực và điểm không.<br/>b) Xác định ROC, xét tính ổn định BIBO và tìm $h[n]$ trong 2 giả thiết: (i) Hệ nhân quả; (ii) Hệ ổn định BIBO.<br/>c) Viết phương trình sai phân mô tả hệ thống.`,
    hintHtml: R`Hồi tiếp âm có công thức $H(z) = \frac{H_1(z)}{1 + H_1(z)H_2(z)}$. Sau khi tìm được 2 cực $p_1 = 0.5$ và $p_2 = 2$, chú ý: cực $p_2 = 2$ nằm <b>ngoài</b> đường tròn đơn vị $|z|=1$ nên cùng một biểu thức $H(z)$ sẽ không thể vừa nhân quả vừa ổn định!`,
    solutionHtml: R`
      <p><b>a) Hàm truyền đạt &amp; Cực – Zero:</b></p>
      $$H(z) = \frac{H_1(z)}{1 + H_1(z)H_2(z)} = \frac{\frac{1}{1 - 2.5z^{-1}}}{1 + \frac{z^{-2}}{1 - 2.5z^{-1}}} = \frac{1}{1 - 2.5z^{-1} + z^{-2}} = \frac{z^2}{(z - 0.5)(z - 2)}$$
      <ul>
        <li>Điểm không (zero): $z_{1,2} = 0$ (bội 2).</li>
        <li>Điểm cực (pole): $p_1 = 0.5$, $p_2 = 2$.</li>
      </ul>
      <p><b>b) Tách phân thức &amp; xét 2 trường hợp ROC:</b></p>
      $$\frac{H(z)}{z} = \frac{z}{(z-0.5)(z-2)} = -\frac{1/3}{z - 0.5} + \frac{4/3}{z - 2} \implies H(z) = -\frac{1/3}{1 - 0.5z^{-1}} + \frac{4/3}{1 - 2z^{-1}}$$
      <ul>
        <li><b>TH (i) Hệ nhân quả:</b> ROC nằm ngoài cực lớn nhất $\implies |z| > 2$. Vì ROC không chứa vòng tròn đơn vị $|z|=1$ nên hệ <b>không ổn định BIBO</b>. Khi đó:
          $$h[n] = \left[-\frac{1}{3}(0.5)^n + \frac{4}{3}2^n\right]u[n]$$</li>
        <li><b>TH (ii) Hệ ổn định BIBO:</b> ROC phải chứa $|z|=1 \implies 0.5 < |z| < 2$ (vành khăn: cực $0.5$ cho dãy phải, cực $2$ cho dãy trái $\implies$ hệ <b>phi nhân quả</b>). Khi đó:
          $$h[n] = -\frac{1}{3}(0.5)^n u[n] - \frac{4}{3}2^n u[-n - 1]$$</li>
      </ul>
      <p><b>c) Phương trình sai phân:</b> Từ $\frac{Y(z)}{X(z)} = \frac{1}{1 - 2.5z^{-1} + z^{-2}} \implies y[n] - 2.5y[n-1] + y[n-2] = x[n]$.</p>
    `,
    remarkHtml: R`Đây là dạng bài phân loại điểm giỏi của Phần 2.3: nhiều bạn mặc định ghi ROC $|z|>2$ rồi kết luận "ổn định" là sai, hoặc chỉ ghi $h[n]$ một phía. Với dãy trái trong vùng $|z|<2$, nhớ dấu trừ ở công thức $\frac{1}{1-az^{-1}} \leftrightarrow -a^n u[-n-1]$.`,
    rubric: [
      { text: "Thiết lập đúng $H(z)$ và tìm cực $0.5; 2$, zero $0$ (bội 2)", pts: 0.5 },
      { text: "TH nhân quả: ROC $|z|>2$, kết luận KHÔNG ổn định và đúng $h[n]$", pts: 0.5 },
      { text: "TH ổn định: ROC $0.5<|z|<2$, kết luận phi nhân quả và đúng $h[n]$ hai phía", pts: 0.5 },
      { text: "Viết đúng phương trình sai phân $y[n]-2.5y[n-1]+y[n-2]=x[n]$", pts: 0.5 }
    ]
  },
  {
    id: "dc7",
    group: "BT4 · Laplace",
    tag: "Dạng BT 4 · Bài 7",
    chapter: "PTVP & Biến đổi Laplace",
    source: "Đề cương PDF · Phần 2.4",
    title: "Từ sơ đồ khối 2 bộ tích phân lập PTVP, giải Y(s) & y(t) với x(t)=u(t)",
    promptHtml: R`Cho hệ thống LTI liên tục mô tả bởi sơ đồ khối gồm 2 bộ tích phân ($\int dt$) và các nhánh hồi tiếp như hình vẽ:
      <div class="block-diagram">
        <svg class="bd-svg" viewBox="0 0 560 175" width="540" height="170">
          <defs><marker id="dc7Arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" class="bd-arrow"/></marker></defs>
          <line x1="15" y1="45" x2="72" y2="45" class="bd-line" marker-end="url(#dc7Arr)"/>
          <text x="20" y="35" class="bd-text">x(t)</text>
          <circle cx="90" cy="45" r="14" class="bd-sum"/>
          <text x="85" y="49" class="bd-text">+</text>
          <text x="85" y="71" class="bd-text">−</text>
          <line x1="104" y1="45" x2="178" y2="45" class="bd-line" marker-end="url(#dc7Arr)"/>
          <text x="140" y="35" text-anchor="middle" class="bd-sub">y''(t)</text>
          <rect x="183" y="25" width="76" height="40" rx="6" class="bd-box"/>
          <text x="221" y="50" text-anchor="middle" class="bd-text">∫ dt</text>
          <line x1="259" y1="45" x2="340" y2="45" class="bd-line" marker-end="url(#dc7Arr)"/>
          <text x="298" y="35" text-anchor="middle" class="bd-sub">y'(t)</text>
          <circle cx="298" cy="45" r="3.5" class="bd-arrow"/>
          <rect x="345" y="25" width="76" height="40" rx="6" class="bd-box"/>
          <text x="383" y="50" text-anchor="middle" class="bd-text">∫ dt</text>
          <line x1="421" y1="45" x2="530" y2="45" class="bd-line" marker-end="url(#dc7Arr)"/>
          <text x="502" y="35" class="bd-text">y(t)</text>
          <circle cx="465" cy="45" r="3.5" class="bd-arrow"/>
          <!-- Hồi tiếp 3 từ y'(t) -->
          <polyline points="298,45 298,100 245,100" class="bd-line" marker-end="url(#dc7Arr)"/>
          <rect x="195" y="84" width="46" height="32" rx="6" class="bd-box"/>
          <text x="218" y="105" text-anchor="middle" class="bd-text">3</text>
          <polyline points="195,100 90,100 90,62" class="bd-line" marker-end="url(#dc7Arr)"/>
          <!-- Hồi tiếp 2 từ y(t) -->
          <polyline points="465,45 465,148 245,148" class="bd-line" marker-end="url(#dc7Arr)"/>
          <rect x="195" y="132" width="46" height="32" rx="6" class="bd-box"/>
          <text x="218" y="153" text-anchor="middle" class="bd-text">2</text>
          <polyline points="195,148 90,148 90,62" class="bd-line" marker-end="url(#dc7Arr)"/>
        </svg>
      </div>
      a) Thiết lập phương trình vi phân liên hệ giữa $x(t)$ và $y(t)$.<br/>b) Với điều kiện nghỉ ban đầu ($y(0^-)=y'(0^-)=0$), biến đổi Laplace tìm $Y(s)$ theo $X(s)$ và hàm truyền $H(s)$.<br/>c) Khi $x(t)=u(t)$, tìm $Y(s)$, tách phân thức đơn giản và dùng Laplace ngược tìm $y(t)$.`,
    hintHtml: R`Đọc ngược từ đầu ra $y(t)$ sang trái: trước bộ tích phân cuối là $y'(t)$, trước bộ tích phân đầu là $y''(t)$. Tại bộ cộng: $y''(t) = x(t) - 3y'(t) - 2y(t)$. Nhớ thay điều kiện đầu bằng $0$ khi lấy Laplace.`,
    solutionHtml: R`
      <p><b>a) Thiết lập phương trình vi phân:</b></p>
      <p>Từ sơ đồ khối, tín hiệu ra của bộ cộng là $y''(t)$:
      $$y''(t) = x(t) - 3y'(t) - 2y(t) \implies y''(t) + 3y'(t) + 2y(t) = x(t)$$</p>
      <p><b>b) Biến đổi Laplace với điều kiện nghỉ ban đầu ($y(0^-)=0,\; y'(0^-)=0$):</b></p>
      $$\big[s^2 Y(s) - s y(0^-) - y'(0^-)\big] + 3\big[sY(s) - y(0^-)\big] + 2Y(s) = X(s)$$
      $$\implies (s^2 + 3s + 2)Y(s) = X(s) \implies Y(s) = \frac{1}{(s+1)(s+2)}X(s), \qquad H(s) = \frac{1}{(s+1)(s+2)}$$
      <p><b>c) Khi $x(t) = u(t) \implies X(s) = \frac{1}{s}$:</b></p>
      $$Y(s) = \frac{1}{s(s+1)(s+2)} = \frac{A}{s} + \frac{B}{s+1} + \frac{C}{s+2}$$
      <ul>
        <li>$A = \left.\frac{1}{(s+1)(s+2)}\right|_{s=0} = \frac{1}{2}$; &nbsp; $B = \left.\frac{1}{s(s+2)}\right|_{s=-1} = -1$; &nbsp; $C = \left.\frac{1}{s(s+1)}\right|_{s=-2} = \frac{1}{2}$.</li>
      </ul>
      $$Y(s) = \frac{1/2}{s} - \frac{1}{s+1} + \frac{1/2}{s+2} \xrightarrow{\text{ILT}} y(t) = \left(\frac{1}{2} - e^{-t} + \frac{1}{2}e^{-2t}\right)u(t)$$
    `,
    remarkHtml: R`<b>Kiểm tra nhanh tránh sai số dấu:</b> Tại $t=0^+$, $y(0^+) = \frac{1}{2} - 1 + \frac{1}{2} = 0$ (khớp $y(0^-)=0$); $y'(0^+) = 1 - 1 = 0$ (khớp $y'(0^-)=0$); giá trị xác lập $y(\infty) = H(0) = \frac{1}{2}$ (khớp). Các cực $s_1=-1, s_2=-2$ nằm bên trái trục ảo $\implies$ hệ ổn định BIBO.`,
    rubric: [
      { text: "Đọc đúng sơ đồ và lập được PTVP $y''+3y'+2y=x$", pts: 0.5 },
      { text: "Áp dụng đúng Laplace với điều kiện nghỉ ban đầu tìm $Y(s)$", pts: 0.5 },
      { text: "Tách đúng phân thức đơn giản với $x(t)=u(t)$", pts: 0.5 },
      { text: "Laplace ngược đúng $y(t)$ (có $u(t)$) và kiểm tra $y(0^+), y(\\infty)$", pts: 0.5 }
    ]
  },
  {
    id: "dc8",
    group: "BT4 · Laplace",
    tag: "Dạng BT 4 · Bài 8",
    chapter: "PTVP & Biến đổi Laplace",
    source: "Đề cương PDF · Phần 2.4 (Nhánh tiến & Cực bội)",
    title: "Sơ đồ tích phân có nhánh tiến (dạng chuẩn II) & Nghiệm cực bội",
    promptHtml: R`Cho hệ thống LTI liên tục gồm 2 bộ tích phân ($\int dt$), 2 nhánh hồi tiếp âm và 2 nhánh tiến cộng vào ngõ ra như hình vẽ:
      <div class="block-diagram">
        <svg class="bd-svg" viewBox="0 0 600 225" width="580" height="220">
          <defs><marker id="dc8Arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" class="bd-arrow"/></marker></defs>
          <line x1="15" y1="45" x2="72" y2="45" class="bd-line" marker-end="url(#dc8Arr)"/>
          <text x="18" y="34" class="bd-text">x(t)</text>
          <circle cx="90" cy="45" r="14" class="bd-sum"/>
          <text x="85" y="49" class="bd-text">+</text>
          <text x="85" y="71" class="bd-text">−</text>
          <line x1="104" y1="45" x2="220" y2="45" class="bd-line"/>
          <text x="165" y="34" text-anchor="middle" class="bd-sub">w''(t)</text>
          <line x1="220" y1="45" x2="275" y2="45" class="bd-line" marker-end="url(#dc8Arr)"/>
          <rect x="278" y="88" width="50" height="36" rx="6" class="bd-box"/>
          <line x1="303" y1="45" x2="303" y2="85" class="bd-line" marker-end="url(#dc8Arr)"/>
          <circle cx="303" cy="45" r="3.5" class="bd-arrow"/>
          <text x="303" y="111" text-anchor="middle" class="bd-text">∫ dt</text>
          <line x1="303" y1="124" x2="303" y2="155" class="bd-line" marker-end="url(#dc8Arr)"/>
          <circle cx="303" cy="140" r="3.5" class="bd-arrow"/>
          <text x="322" y="135" class="bd-sub">w'(t)</text>
          <rect x="278" y="158" width="50" height="36" rx="6" class="bd-box"/>
          <text x="303" y="181" text-anchor="middle" class="bd-text">∫ dt</text>
          <!-- Hồi tiếp âm 4 từ w'(t) -->
          <line x1="303" y1="140" x2="215" y2="140" class="bd-line" marker-end="url(#dc8Arr)"/>
          <rect x="168" y="124" width="42" height="32" rx="6" class="bd-box"/>
          <text x="189" y="145" text-anchor="middle" class="bd-text">4</text>
          <polyline points="168,140 90,140 90,62" class="bd-line" marker-end="url(#dc8Arr)"/>
          <!-- Hồi tiếp âm 4 từ w(t) -->
          <line x1="303" y1="194" x2="303" y2="210" class="bd-line"/>
          <line x1="303" y1="210" x2="215" y2="210" class="bd-line" marker-end="url(#dc8Arr)"/>
          <rect x="168" y="194" width="42" height="30" rx="6" class="bd-box"/>
          <text x="189" y="214" text-anchor="middle" class="bd-text">4</text>
          <polyline points="168,210 90,210 90,62" class="bd-line"/>
          <text x="242" y="203" text-anchor="middle" class="bd-sub">w(t)</text>
          <!-- Bộ cộng phải & 2 nhánh tiến tới y(t) -->
          <circle cx="515" cy="140" r="14" class="bd-sum"/>
          <text x="510" y="144" class="bd-text">+</text>
          <text x="510" y="166" class="bd-text">+</text>
          <line x1="529" y1="140" x2="585" y2="140" class="bd-line" marker-end="url(#dc8Arr)"/>
          <text x="556" y="129" class="bd-text">y(t)</text>
          <!-- Nhánh tiến 1 từ w'(t) -->
          <line x1="303" y1="140" x2="395" y2="140" class="bd-line" marker-end="url(#dc8Arr)"/>
          <rect x="398" y="124" width="42" height="32" rx="6" class="bd-box"/>
          <text x="419" y="145" text-anchor="middle" class="bd-text">1</text>
          <line x1="440" y1="140" x2="498" y2="140" class="bd-line" marker-end="url(#dc8Arr)"/>
          <!-- Nhánh tiến 4 từ w(t) -->
          <line x1="303" y1="210" x2="395" y2="210" class="bd-line" marker-end="url(#dc8Arr)"/>
          <rect x="398" y="194" width="42" height="30" rx="6" class="bd-box"/>
          <text x="419" y="214" text-anchor="middle" class="bd-text">4</text>
          <polyline points="440,210 515,210 515,157" class="bd-line" marker-end="url(#dc8Arr)"/>
        </svg>
      </div>
      a) Thiết lập phương trình vi phân liên hệ giữa $x(t)$ và $y(t)$.<br/>b) Với điều kiện nghỉ ban đầu ($w(0^-)=w'(0^-)=0$), tìm $Y(s)$ và $H(s)$.<br/>c) Khi $x(t)=u(t)$, phân tích $Y(s)$ (có cực bội bậc 2) và dùng Laplace ngược tìm $y(t)$.`,
    hintHtml: R`Đặt tín hiệu trung gian ở đầu vào bộ tích phân trên là $w''(t)$ (tức $w(t)$ ở dưới cùng). Ta có $w''+4w'+4w = x(t)$ và $y(t) = w'(t) + 4w(t)$. Lấy Laplace hai phương trình này rồi khử $W(s)$ để tìm $H(s) = \frac{Y(s)}{X(s)}$.`,
    solutionHtml: R`
      <p><b>a) Thiết lập phương trình vi phân:</b></p>
      <p>Từ nửa trái (vòng hồi tiếp âm): $w''(t) + 4w'(t) + 4w(t) = x(t)$.<br/>
      Từ nửa phải (nhánh tiến): $y(t) = w'(t) + 4w(t)$.</p>
      <p>Áp dụng toán tử vi phân ($w''+4w'+4w=x$) thay vào $y$:
      $$y'' + 4y' + 4y = (w''+4w'+4w)' + 4(w''+4w'+4w) = x'(t) + 4x(t)$$</p>
      <p><b>b) Biến đổi Laplace với điều kiện nghỉ ban đầu:</b></p>
      $$(s^2 + 4s + 4)W(s) = X(s), \qquad Y(s) = (s+4)W(s) \implies H(s) = \frac{Y(s)}{X(s)} = \frac{s+4}{(s+2)^2}$$
      <p><b>c) Khi $x(t)=u(t) \implies X(s)=\frac{1}{s}$:</b></p>
      $$Y(s) = \frac{s+4}{s(s+2)^2} = \frac{A}{s} + \frac{B}{s+2} + \frac{C}{(s+2)^2}$$
      <ul>
        <li>$A = \left.\frac{s+4}{(s+2)^2}\right|_{s=0} = \frac{4}{4} = 1$; &nbsp; $C = \left.\frac{s+4}{s}\right|_{s=-2} = \frac{2}{-2} = -1$.</li>
        <li>So sánh hệ số $s^2$ (hoặc thay $s=1$): $A + B = 0 \implies B = -1$.</li>
      </ul>
      $$Y(s) = \frac{1}{s} - \frac{1}{s+2} - \frac{1}{(s+2)^2} \xrightarrow{\text{ILT}} y(t) = \left(1 - e^{-2t} - t e^{-2t}\right)u(t)$$
    `,
    remarkHtml: R`<b>Lưu ý cực bội khi Laplace ngược:</b> $\frac{1}{(s+a)^2} \leftrightarrow t e^{-at}u(t)$. Kiểm tra nhanh: $y(0^+)=1-1-0=0$, $y(\infty) = H(0) = \frac{4}{4} = 1$ (khớp hoàn toàn!).`,
    rubric: [
      { text: "Lập đúng hệ 2 phương trình cho $w(t)$ và rút ra PTVP $y''+4y'+4y=x'+4x$", pts: 0.5 },
      { text: "Laplace đúng điều kiện nghỉ ban đầu tìm ra $H(s)=\\frac{s+4}{(s+2)^2}$", pts: 0.5 },
      { text: "Tách đúng phân thức cực bội $A=1, B=-1, C=-1$", pts: 0.5 },
      { text: "Laplace ngược đúng $y(t)=(1 - e^{-2t} - t e^{-2t})u(t)$", pts: 0.5 }
    ]
  }
];

const ROADMAP_DATA = [
  {
    day: "Ngày 1",
    phase: "Giai đoạn 1 · Nền tảng Lý thuyết",
    target: "Nắm trọn Phần 1 Đề cương PDF (Tín hiệu, 4 Tính chất, LTI & Tích chập)",
    actionLabel: "Mở Lý thuyết & Tóm tắt PDF",
    actionType: "theory",
    tasks: [
      { id: "rm1_1", text: "Phân biệt đủ 6 loại tín hiệu (liên tục/rời rạc, tương tự/số, nhân quả/phi nhân quả) kèm VD (Mục 1.1)" },
      { id: "rm1_2", text: "Thuộc công thức kiểm tra 4 tính chất hệ thống: Tuyến tính, Bất biến, Nhân quả, BIBO (Mục 1.2)" },
      { id: "rm1_3", text: "Hiểu đáp ứng xung $h(t), h[n]$, tích chập & quan hệ $X - H - Y$ (Mục 1.4); hoàn thành 2 câu tự luận lý thuyết mẫu" }
    ]
  },
  {
    day: "Ngày 2",
    phase: "Giai đoạn 2 · Miền tần số liên tục",
    target: "Làm chủ Dạng BT 1 — CTFT & Hệ LTI liên tục",
    actionLabel: "Luyện ngay BT1 · CTFT",
    actionType: "dc_bt1",
    tasks: [
      { id: "rm2_1", text: "Thuộc 6 cặp CTFT cơ bản ($\\delta, u, e^{-at}u, \\Pi, \\text{Sa}, \\cos$) và 3 tính chất (tuyến tính, dịch thời gian, điều chế)" },
      { id: "rm2_2", text: "Tự giải tay Bài `dc1` & `dc2`: tính $Y(\\omega)$, $|Y(\\omega)|$, tìm điểm phổ bằng 0 và nhảy pha $\\pm\\pi$ khi đổi dấu" },
      { id: "rm2_3", text: "Đối chiếu lại $y(t)$ giữa 2 cách: biến đổi Fourier ngược và tích chập trực tiếp" }
    ]
  },
  {
    day: "Ngày 3",
    phase: "Giai đoạn 2 · Miền thời gian & tần số rời rạc",
    target: "Làm chủ Dạng BT 2 — Tích chập & DTFT rời rạc",
    actionLabel: "Luyện ngay BT2 · DTFT",
    actionType: "dc_bt2",
    tasks: [
      { id: "rm3_1", text: "Thành thạo tích chập tổng xung $\\delta[n-a]*\\delta[n-b] = \\delta[n-(a+b)]$ (kể cả xung dịch sớm $\\delta[n+1]$)" },
      { id: "rm3_2", text: "Tự giải tay Bài `dc3` & `dc4`: tính $X(e^{j\\omega})H(e^{j\\omega})$, khai triển đa thức và IDTFT đối chiếu lại $y[n]$" },
      { id: "rm3_3", text: "Dùng mẹo kiểm tra tổng $\\sum y[n] = (\\sum x[n])(\\sum h[n])$ để chắc chắn không tính nhầm mẫu nào" }
    ]
  },
  {
    day: "Ngày 4",
    phase: "Giai đoạn 3 · Biến đổi Z & Sơ đồ khối rời rạc",
    target: "Làm chủ Dạng BT 3 — Sơ đồ khối Z, Cực–Zero, ROC & Ổn định",
    actionLabel: "Luyện ngay BT3 · Sơ đồ Z",
    actionType: "dc_bt3",
    tasks: [
      { id: "rm4_1", text: "Thành thạo đọc sơ đồ khối dạng chuẩn II & công thức hồi tiếp âm $H = H_1 / (1 + H_1 H_2)$" },
      { id: "rm4_2", text: "Xác định đúng điểm cực, zero, ROC và xét điều kiện ổn định BIBO ($|z|=1 \\subset \\text{ROC}$)" },
      { id: "rm4_3", text: "Tự giải tay Bài `dc5` & `dc6`: tách phân thức $\\frac{H(z)}{z}$, tìm $h[n]$ (cả 2 phía nếu cần) và viết PTSP" }
    ]
  },
  {
    day: "Ngày 5",
    phase: "Giai đoạn 3 · Biến đổi Laplace & Bộ tích phân",
    target: "Làm chủ Dạng BT 4 — Sơ đồ bộ tích phân & PTVP bằng Laplace",
    actionLabel: "Luyện ngay BT4 · Laplace",
    actionType: "dc_bt4",
    tasks: [
      { id: "rm5_1", text: "Thành thạo đọc sơ đồ khối các bộ tích phân $\\int dt$ (đặt biến phụ $w''(t)$ / $y''(t)$) để lập đúng PTVP" },
      { id: "rm5_2", text: "Áp dụng biến đổi Laplace với điều kiện nghỉ ban đầu bằng 0 tìm $Y(s)$ và $H(s)$" },
      { id: "rm5_3", text: "Tự giải tay Bài `dc7` & `dc8` khi $x(t)=u(t)$: tách phân thức đơn & cực bội, Laplace ngược và kiểm tra $y(0^+), y(\\infty)$" }
    ]
  },
  {
    day: "Ngày 6",
    phase: "Giai đoạn 4 · Chuẩn bị A4 & Thi thử #1",
    target: "Hoàn thiện Tờ A4 2 mặt & Bấm giờ 90p Đề thi thử số 3 (Chuẩn PDF)",
    actionLabel: "Mở Đề thi thử số 3 (90p)",
    actionType: "exam3",
    tasks: [
      { id: "rm6_1", text: "Chép xong Tờ A4 viết tay 2 mặt (bảng CTFT, DTFT, LT, ZT, điều kiện ROC/BIBO & quy tắc đọc sơ đồ khối)" },
      { id: "rm6_2", text: "Làm trọn vẹn Đề thi thử số 3 trong 90 phút trên giấy trắng, chỉ dùng đúng Tờ A4 vừa chép" },
      { id: "rm6_3", text: "Tự chấm bằng Rubric, ghi chú các lỗi mất điểm (thiếu $u(t)/u[n]$, sai dấu pha $\\arg Y(\\omega)$) vào lề nháp" }
    ]
  },
  {
    day: "Ngày 7",
    phase: "Giai đoạn 4 · Tổng duyệt & Chốt điểm cao",
    target: "Quét lại câu 'Cần xem lại' + Làm thêm Đề thi thử số 1 hoặc 2",
    actionLabel: "Mở Danh mục A4 & Thi thử",
    actionType: "cheatsheet",
    tasks: [
      { id: "rm7_1", text: "Ôn lại toàn bộ các mục đã đánh dấu 'Cần xem lại' trên Dashboard và bảng đối chiếu Lý thuyết PDF" },
      { id: "rm7_2", text: "Làm thêm ít nhất 2 câu bài tập từ Đề thi thử số 1/2 để tăng tốc độ trình bày tự luận" },
      { id: "rm7_3", text: "Kiểm tra lại máy tính cầm tay (chuyển Rad cho $\\arg Y(\\omega)$ khi cần), bút viết và tờ A4 viết tay trước giờ thi" }
    ]
  }
];

