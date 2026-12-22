/* ==================== DỮ LIỆU MÔN LINH KIỆN & MẠCH ĐIỆN TỬ (ELE13105 - PTIT) ==================== */
/* Tổng hợp từ Slide Chương 1–7, Bài kiểm tra 1 (9.10.26) & Bài kiểm tra 2 (16.10.26) lớp D25CQVT02N */

const R = String.raw;

/* ==================== SƠ ĐỒ MẠCH SVG (Không dùng ký tự $ bên trong SVG) ==================== */
const LKDT_SVG = {
  bjt_fb: `
    <div class="ckt-box">
      <svg class="ckt-svg" viewBox="0 0 480 275" width="460" role="img" aria-label="Mạch phân cực BJT hồi tiếp cực góp">
        <!-- VCC rail -->
        <circle cx="318" cy="18" r="4" class="ckt-comp"/>
        <text x="330" y="22" class="ckt-label">+VCC</text>
        <line x1="318" y1="22" x2="318" y2="38" class="ckt-wire"/>
        <!-- RC -->
        <rect x="309" y="38" width="18" height="44" rx="2" class="ckt-comp"/>
        <text x="334" y="64" class="ckt-label">RC</text>
        <line x1="318" y1="82" x2="318" y2="148" class="ckt-wire"/>
        <circle cx="318" cy="96" r="3.5" class="ckt-dot"/>
        <!-- Output C2 -> Vo -->
        <line x1="318" y1="96" x2="368" y2="96" class="ckt-wire"/>
        <line x1="368" y1="84" x2="368" y2="108" class="ckt-wire"/>
        <line x1="376" y1="84" x2="376" y2="108" class="ckt-wire"/>
        <text x="372" y="78" text-anchor="middle" class="ckt-sub">C2</text>
        <line x1="376" y1="96" x2="424" y2="96" class="ckt-wire"/>
        <circle cx="428" cy="96" r="3.5" class="ckt-comp"/>
        <text x="438" y="100" class="ckt-label">Vo</text>
        <!-- Feedback R2 + R1 -->
        <line x1="318" y1="96" x2="262" y2="96" class="ckt-wire"/>
        <rect x="220" y="88" width="42" height="16" rx="2" class="ckt-comp"/>
        <text x="241" y="81" text-anchor="middle" class="ckt-label">R2</text>
        <line x1="220" y1="96" x2="176" y2="96" class="ckt-wire"/>
        <!-- Middle bypass cap to GND -->
        <circle cx="198" cy="96" r="3.2" class="ckt-dot"/>
        <line x1="198" y1="96" x2="198" y2="115" class="ckt-wire"/>
        <line x1="187" y1="115" x2="209" y2="115" class="ckt-wire"/>
        <line x1="187" y1="122" x2="209" y2="122" class="ckt-wire"/>
        <text x="216" y="123" class="ckt-sub">10µF</text>
        <line x1="198" y1="122" x2="198" y2="134" class="ckt-wire"/>
        <line x1="186" y1="134" x2="210" y2="134" class="ckt-wire"/>
        <line x1="190" y1="139" x2="206" y2="139" class="ckt-wire"/>
        <line x1="194" y1="144" x2="202" y2="144" class="ckt-wire"/>
        <!-- R1 -->
        <rect x="134" y="88" width="42" height="16" rx="2" class="ckt-comp"/>
        <text x="155" y="81" text-anchor="middle" class="ckt-label">R1</text>
        <polyline points="134,96 112,96 112,170 282,170" class="ckt-wire"/>
        <!-- Input Vi + C1 -->
        <circle cx="32" cy="170" r="3.5" class="ckt-comp"/>
        <text x="18" y="160" class="ckt-label">Vi</text>
        <line x1="36" y1="170" x2="66" y2="170" class="ckt-wire"/>
        <line x1="66" y1="158" x2="66" y2="182" class="ckt-wire"/>
        <line x1="74" y1="158" x2="74" y2="182" class="ckt-wire"/>
        <text x="70" y="152" text-anchor="middle" class="ckt-sub">C1</text>
        <line x1="74" y1="170" x2="112" y2="170" class="ckt-wire"/>
        <circle cx="112" cy="170" r="3.5" class="ckt-dot"/>
        <text x="236" y="162" class="ckt-sub">IB →</text>
        <!-- BJT NPN (center 304,170, r=22) -->
        <circle cx="304" cy="170" r="22" class="ckt-comp"/>
        <line x1="296" y1="154" x2="296" y2="186" class="ckt-wire" style="stroke-width:3"/>
        <line x1="282" y1="170" x2="296" y2="170" class="ckt-wire"/>
        <line x1="296" y1="162" x2="318" y2="148" class="ckt-wire"/>
        <line x1="296" y1="178" x2="318" y2="192" class="ckt-wire"/>
        <polygon points="317,191 307,189 311,182" class="ckt-dot"/>
        <!-- RE + CE -->
        <line x1="318" y1="192" x2="318" y2="206" class="ckt-wire"/>
        <circle cx="318" cy="198" r="3.2" class="ckt-dot"/>
        <rect x="309" y="206" width="18" height="38" rx="2" class="ckt-comp"/>
        <text x="284" y="229" class="ckt-label">RE</text>
        <line x1="318" y1="244" x2="318" y2="256" class="ckt-wire"/>
        <polyline points="318,198 378,198 378,220" class="ckt-wire"/>
        <line x1="367" y1="220" x2="389" y2="220" class="ckt-wire"/>
        <line x1="367" y1="227" x2="389" y2="227" class="ckt-wire"/>
        <text x="396" y="228" class="ckt-sub">CE</text>
        <polyline points="378,227 378,256 318,256" class="ckt-wire"/>
        <!-- Ground -->
        <line x1="318" y1="256" x2="318" y2="262" class="ckt-wire"/>
        <line x1="304" y1="262" x2="332" y2="262" class="ckt-wire"/>
        <line x1="309" y1="267" x2="327" y2="267" class="ckt-wire"/>
        <line x1="314" y1="272" x2="322" y2="272" class="ckt-wire"/>
      </svg>
      <div class="ckt-caption">Mạch phân cực BJT hồi tiếp cực góp (RB = R1 + R2 ở chế độ DC, tụ chỉ nối tắt AC)</div>
    </div>
  `,
  bjt_div: `
    <div class="ckt-box">
      <svg class="ckt-svg" viewBox="0 0 460 265" width="440" role="img" aria-label="Mạch phân cực BJT phân áp 4 điện trở">
        <line x1="126" y1="28" x2="300" y2="28" class="ckt-wire"/>
        <circle cx="213" cy="14" r="4" class="ckt-comp"/>
        <line x1="213" y1="18" x2="213" y2="28" class="ckt-wire"/>
        <text x="225" y="18" class="ckt-label">+VCC</text>
        <!-- R1, R2 -->
        <line x1="126" y1="28" x2="126" y2="52" class="ckt-wire"/>
        <rect x="117" y="52" width="18" height="46" rx="2" class="ckt-comp"/>
        <text x="94" y="79" class="ckt-label">R1</text>
        <line x1="126" y1="98" x2="126" y2="162" class="ckt-wire"/>
        <circle cx="126" cy="136" r="3.5" class="ckt-dot"/>
        <rect x="117" y="162" width="18" height="46" rx="2" class="ckt-comp"/>
        <text x="94" y="189" class="ckt-label">R2</text>
        <line x1="126" y1="208" x2="126" y2="236" class="ckt-wire"/>
        <!-- Input Vi + C1 -->
        <circle cx="32" cy="136" r="3.5" class="ckt-comp"/>
        <text x="20" y="126" class="ckt-label">Vi</text>
        <line x1="36" y1="136" x2="68" y2="136" class="ckt-wire"/>
        <line x1="68" y1="124" x2="68" y2="148" class="ckt-wire"/>
        <line x1="76" y1="124" x2="76" y2="148" class="ckt-wire"/>
        <text x="72" y="118" text-anchor="middle" class="ckt-sub">C1</text>
        <line x1="76" y1="136" x2="264" y2="136" class="ckt-wire"/>
        <!-- RC -->
        <line x1="300" y1="28" x2="300" y2="48" class="ckt-wire"/>
        <rect x="291" y="48" width="18" height="44" rx="2" class="ckt-comp"/>
        <text x="316" y="74" class="ckt-label">RC</text>
        <line x1="300" y1="92" x2="300" y2="114" class="ckt-wire"/>
        <circle cx="300" cy="102" r="3.5" class="ckt-dot"/>
        <!-- Output C2 -> Vo -->
        <line x1="300" y1="102" x2="352" y2="102" class="ckt-wire"/>
        <line x1="352" y1="90" x2="352" y2="114" class="ckt-wire"/>
        <line x1="360" y1="90" x2="360" y2="114" class="ckt-wire"/>
        <text x="356" y="84" text-anchor="middle" class="ckt-sub">C2</text>
        <line x1="360" y1="102" x2="404" y2="102" class="ckt-wire"/>
        <circle cx="408" cy="102" r="3.5" class="ckt-comp"/>
        <text x="418" y="106" class="ckt-label">Vo</text>
        <!-- BJT NPN -->
        <circle cx="286" cy="136" r="22" class="ckt-comp"/>
        <line x1="278" y1="120" x2="278" y2="152" class="ckt-wire" style="stroke-width:3"/>
        <line x1="264" y1="136" x2="278" y2="136" class="ckt-wire"/>
        <line x1="278" y1="128" x2="300" y2="114" class="ckt-wire"/>
        <line x1="278" y1="144" x2="300" y2="158" class="ckt-wire"/>
        <polygon points="299,157 289,155 293,148" class="ckt-dot"/>
        <!-- RE -->
        <line x1="300" y1="158" x2="300" y2="174" class="ckt-wire"/>
        <rect x="291" y="174" width="18" height="42" rx="2" class="ckt-comp"/>
        <text x="316" y="199" class="ckt-label">RE</text>
        <line x1="300" y1="216" x2="300" y2="236" class="ckt-wire"/>
        <!-- Ground rail -->
        <line x1="126" y1="236" x2="300" y2="236" class="ckt-wire"/>
        <line x1="213" y1="236" x2="213" y2="246" class="ckt-wire"/>
        <line x1="199" y1="246" x2="227" y2="246" class="ckt-wire"/>
        <line x1="204" y1="251" x2="222" y2="251" class="ckt-wire"/>
        <line x1="209" y1="256" x2="217" y2="256" class="ckt-wire"/>
      </svg>
      <div class="ckt-caption">Mạch phân cực phân áp BJT (dùng tương đương Thevenin: Rth = R1 // R2, Vth = VCC·R2/(R1+R2))</div>
    </div>
  `,
  jfet_div: `
    <div class="ckt-box">
      <svg class="ckt-svg" viewBox="0 0 460 265" width="440" role="img" aria-label="Mạch phân cực JFET kênh N phân áp">
        <line x1="124" y1="28" x2="300" y2="28" class="ckt-wire"/>
        <circle cx="212" cy="14" r="4" class="ckt-comp"/>
        <line x1="212" y1="18" x2="212" y2="28" class="ckt-wire"/>
        <text x="224" y="18" class="ckt-label">+VDD</text>
        <!-- R1, R2 -->
        <line x1="124" y1="28" x2="124" y2="52" class="ckt-wire"/>
        <rect x="115" y="52" width="18" height="46" rx="2" class="ckt-comp"/>
        <text x="92" y="79" class="ckt-label">R1</text>
        <line x1="124" y1="98" x2="124" y2="162" class="ckt-wire"/>
        <circle cx="124" cy="138" r="3.5" class="ckt-dot"/>
        <rect x="115" y="162" width="18" height="46" rx="2" class="ckt-comp"/>
        <text x="92" y="189" class="ckt-label">R2</text>
        <line x1="124" y1="208" x2="124" y2="236" class="ckt-wire"/>
        <!-- Input Vi + C1 -->
        <circle cx="32" cy="138" r="3.5" class="ckt-comp"/>
        <text x="20" y="128" class="ckt-label">Vi</text>
        <line x1="36" y1="138" x2="68" y2="138" class="ckt-wire"/>
        <line x1="68" y1="126" x2="68" y2="150" class="ckt-wire"/>
        <line x1="76" y1="126" x2="76" y2="150" class="ckt-wire"/>
        <text x="72" y="120" text-anchor="middle" class="ckt-sub">C1</text>
        <line x1="76" y1="138" x2="282" y2="138" class="ckt-wire"/>
        <text x="252" y="130" class="ckt-sub">G</text>
        <!-- RD -->
        <line x1="300" y1="28" x2="300" y2="48" class="ckt-wire"/>
        <rect x="291" y="48" width="18" height="44" rx="2" class="ckt-comp"/>
        <text x="316" y="74" class="ckt-label">RD</text>
        <line x1="300" y1="92" x2="300" y2="124" class="ckt-wire"/>
        <circle cx="300" cy="102" r="3.5" class="ckt-dot"/>
        <!-- Output C2 -> Vo -->
        <line x1="300" y1="102" x2="352" y2="102" class="ckt-wire"/>
        <line x1="352" y1="90" x2="352" y2="114" class="ckt-wire"/>
        <line x1="360" y1="90" x2="360" y2="114" class="ckt-wire"/>
        <text x="356" y="84" text-anchor="middle" class="ckt-sub">C2</text>
        <line x1="360" y1="102" x2="404" y2="102" class="ckt-wire"/>
        <circle cx="408" cy="102" r="3.5" class="ckt-comp"/>
        <text x="418" y="106" class="ckt-label">Vo</text>
        <!-- JFET N-channel (center 292,138, r=22) -->
        <circle cx="292" cy="138" r="22" class="ckt-comp"/>
        <line x1="285" y1="120" x2="285" y2="156" class="ckt-wire" style="stroke-width:3"/>
        <line x1="270" y1="138" x2="283" y2="138" class="ckt-wire"/>
        <polygon points="284,138 276,133 276,143" class="ckt-dot"/>
        <polyline points="285,124 300,124 300,114" class="ckt-wire"/>
        <polyline points="285,152 300,152 300,174" class="ckt-wire"/>
        <text x="307" y="122" class="ckt-sub">D</text>
        <text x="307" y="162" class="ckt-sub">S</text>
        <!-- RS + CS -->
        <circle cx="300" cy="166" r="3.2" class="ckt-dot"/>
        <rect x="291" y="174" width="18" height="42" rx="2" class="ckt-comp"/>
        <text x="266" y="199" class="ckt-label">RS</text>
        <line x1="300" y1="216" x2="300" y2="236" class="ckt-wire"/>
        <polyline points="300,166 360,166 360,192" class="ckt-wire"/>
        <line x1="349" y1="192" x2="371" y2="192" class="ckt-wire"/>
        <line x1="349" y1="199" x2="371" y2="199" class="ckt-wire"/>
        <text x="378" y="200" class="ckt-sub">CS</text>
        <polyline points="360,199 360,236 124,236" class="ckt-wire"/>
        <!-- Ground -->
        <line x1="240" y1="236" x2="240" y2="246" class="ckt-wire"/>
        <line x1="226" y1="246" x2="254" y2="246" class="ckt-wire"/>
        <line x1="231" y1="251" x2="249" y2="251" class="ckt-wire"/>
        <line x1="236" y1="256" x2="244" y2="256" class="ckt-wire"/>
      </svg>
      <div class="ckt-caption">Mạch phân cực JFET kênh N phân áp (IG ≈ 0 nên VG = VDD·R2/(R1+R2), VGS = VG − ID·RS)</div>
    </div>
  `,
  opamp_3: `
    <div class="ckt-box">
      <svg class="ckt-svg" viewBox="0 0 580 268" width="550" role="img" aria-label="Mạch Op-Amp 3 tầng ghép liên tiếp">
        <!-- Input Uv -->
        <circle cx="22" cy="130" r="3.5" class="ckt-comp"/>
        <text x="12" y="118" class="ckt-label">Uv</text>
        <line x1="26" y1="130" x2="54" y2="130" class="ckt-wire"/>
        <circle cx="54" cy="130" r="3.5" class="ckt-dot"/>
        <!-- Branch 1 -> R1 -> IC1 (voltage follower) -->
        <polyline points="54,130 54,68 78,68" class="ckt-wire"/>
        <rect x="78" y="60" width="40" height="16" rx="2" class="ckt-comp"/>
        <text x="98" y="53" text-anchor="middle" class="ckt-label">R1</text>
        <line x1="118" y1="68" x2="152" y2="68" class="ckt-wire"/>
        <!-- IC1 -->
        <polygon points="152,32 152,84 210,58" class="ckt-comp"/>
        <text x="159" y="50" class="ckt-label">−</text>
        <text x="159" y="72" class="ckt-label">+</text>
        <text x="174" y="62" class="ckt-sub">IC1</text>
        <!-- IC1 unity feedback -->
        <polyline points="210,58 232,58 232,16 136,16 136,46 152,46" class="ckt-wire"/>
        <circle cx="232" cy="58" r="3.2" class="ckt-dot"/>
        <text x="238" y="48" class="ckt-sub">Ura1</text>
        <!-- R5 -->
        <line x1="232" y1="58" x2="274" y2="58" class="ckt-wire"/>
        <rect x="274" y="50" width="42" height="16" rx="2" class="ckt-comp"/>
        <text x="295" y="43" text-anchor="middle" class="ckt-label">R5</text>
        <polyline points="316,58 356,58 356,114" class="ckt-wire"/>
        <!-- Branch 2 -> R2 -> IC2 (non-inverting) -->
        <line x1="54" y1="130" x2="78" y2="130" class="ckt-wire"/>
        <rect x="78" y="122" width="40" height="16" rx="2" class="ckt-comp"/>
        <text x="98" y="115" text-anchor="middle" class="ckt-label">R2</text>
        <line x1="118" y1="130" x2="152" y2="130" class="ckt-wire"/>
        <!-- IC2 -->
        <polygon points="152,116 152,168 210,142" class="ckt-comp"/>
        <text x="159" y="135" class="ckt-label">+</text>
        <text x="159" y="158" class="ckt-label">−</text>
        <text x="174" y="146" class="ckt-sub">IC2</text>
        <!-- IC2 feedback R3 & R4 -->
        <polyline points="152,154 132,154 132,196 164,196" class="ckt-wire"/>
        <circle cx="132" cy="196" r="3.2" class="ckt-dot"/>
        <line x1="132" y1="196" x2="132" y2="208" class="ckt-wire"/>
        <rect x="124" y="208" width="16" height="32" rx="2" class="ckt-comp"/>
        <text x="104" y="229" class="ckt-label">R4</text>
        <line x1="132" y1="240" x2="132" y2="250" class="ckt-wire"/>
        <line x1="120" y1="250" x2="144" y2="250" class="ckt-wire"/>
        <line x1="124" y1="255" x2="140" y2="255" class="ckt-wire"/>
        <line x1="128" y1="260" x2="136" y2="260" class="ckt-wire"/>
        <!-- R3 -->
        <rect x="164" y="188" width="44" height="16" rx="2" class="ckt-comp"/>
        <text x="186" y="219" text-anchor="middle" class="ckt-label">R3</text>
        <polyline points="208,196 232,196 232,142 210,142" class="ckt-wire"/>
        <circle cx="232" cy="142" r="3.2" class="ckt-dot"/>
        <text x="238" y="133" class="ckt-sub">Ura2</text>
        <!-- R6 -->
        <line x1="232" y1="142" x2="274" y2="142" class="ckt-wire"/>
        <rect x="274" y="134" width="42" height="16" rx="2" class="ckt-comp"/>
        <text x="295" y="127" text-anchor="middle" class="ckt-label">R6</text>
        <polyline points="316,142 356,142 356,114 396,114" class="ckt-wire"/>
        <circle cx="356" cy="114" r="3.5" class="ckt-dot"/>
        <!-- IC3 inverting summer -->
        <polygon points="396,98 396,154 458,126" class="ckt-comp"/>
        <text x="403" y="118" class="ckt-label">−</text>
        <text x="403" y="142" class="ckt-label">+</text>
        <text x="418" y="130" class="ckt-sub">IC3</text>
        <polyline points="396,138 378,138 378,176" class="ckt-wire"/>
        <line x1="366" y1="176" x2="390" y2="176" class="ckt-wire"/>
        <line x1="370" y1="181" x2="386" y2="181" class="ckt-wire"/>
        <line x1="374" y1="186" x2="382" y2="186" class="ckt-wire"/>
        <!-- R7 feedback -->
        <polyline points="356,114 356,66 404,66" class="ckt-wire"/>
        <rect x="404" y="58" width="44" height="16" rx="2" class="ckt-comp"/>
        <text x="426" y="51" text-anchor="middle" class="ckt-label">R7</text>
        <polyline points="448,66 488,66 488,126 458,126" class="ckt-wire"/>
        <circle cx="488" cy="126" r="3.5" class="ckt-dot"/>
        <line x1="488" y1="126" x2="530" y2="126" class="ckt-wire"/>
        <circle cx="534" cy="126" r="3.5" class="ckt-comp"/>
        <text x="544" y="130" class="ckt-label">Ura</text>
      </svg>
      <div class="ckt-caption">Mạch Op-Amp 3 tầng (Câu 3 KT1): IC1 lặp áp, IC2 khuếch đại không đảo, IC3 cộng đảo</div>
    </div>
  `,
  otl_b: `
    <div class="ckt-box">
      <svg class="ckt-svg" viewBox="0 0 480 250" width="450" role="img" aria-label="Mạch khuếch đại công suất đẩy kéo bổ phụ chế độ B OTL">
        <circle cx="256" cy="18" r="4" class="ckt-comp"/>
        <text x="268" y="22" class="ckt-label">+E</text>
        <line x1="256" y1="22" x2="256" y2="52" class="ckt-wire"/>
        <!-- T1 NPN (center 242,74, r=22) -->
        <circle cx="242" cy="74" r="22" class="ckt-comp"/>
        <line x1="234" y1="58" x2="234" y2="90" class="ckt-wire" style="stroke-width:3"/>
        <line x1="186" y1="74" x2="234" y2="74" class="ckt-wire"/>
        <line x1="234" y1="66" x2="256" y2="52" class="ckt-wire"/>
        <line x1="234" y1="82" x2="256" y2="96" class="ckt-wire"/>
        <polygon points="255,95 245,93 249,86" class="ckt-dot"/>
        <text x="272" y="78" class="ckt-label">T1 (NPN)</text>
        <!-- Middle node -->
        <line x1="256" y1="96" x2="256" y2="148" class="ckt-wire"/>
        <circle cx="256" cy="122" r="3.5" class="ckt-dot"/>
        <!-- Output Cp + Rr -->
        <line x1="256" y1="122" x2="322" y2="122" class="ckt-wire"/>
        <line x1="322" y1="110" x2="322" y2="134" class="ckt-wire"/>
        <line x1="330" y1="110" x2="330" y2="134" class="ckt-wire"/>
        <text x="326" y="103" text-anchor="middle" class="ckt-sub">Cp</text>
        <polyline points="330,122 390,122 390,150" class="ckt-wire"/>
        <rect x="381" y="150" width="18" height="44" rx="2" class="ckt-comp"/>
        <text x="406" y="176" class="ckt-label">Rr</text>
        <line x1="390" y1="194" x2="390" y2="220" class="ckt-wire"/>
        <!-- T2 PNP (center 242,170, r=22) -->
        <circle cx="242" cy="170" r="22" class="ckt-comp"/>
        <line x1="234" y1="154" x2="234" y2="186" class="ckt-wire" style="stroke-width:3"/>
        <line x1="186" y1="170" x2="234" y2="170" class="ckt-wire"/>
        <line x1="234" y1="162" x2="256" y2="148" class="ckt-wire"/>
        <polygon points="236,161 246,159 242,152" class="ckt-dot"/>
        <line x1="234" y1="178" x2="256" y2="192" class="ckt-wire"/>
        <text x="272" y="174" class="ckt-label">T2 (PNP)</text>
        <line x1="256" y1="192" x2="256" y2="220" class="ckt-wire"/>
        <!-- Drive input -->
        <line x1="186" y1="74" x2="186" y2="170" class="ckt-wire"/>
        <circle cx="186" cy="122" r="3.5" class="ckt-dot"/>
        <line x1="126" y1="122" x2="186" y2="122" class="ckt-wire"/>
        <circle cx="122" cy="122" r="3.5" class="ckt-comp"/>
        <text x="112" y="126" text-anchor="end" class="ckt-label">Uv (tầng kích)</text>
        <!-- Ground rail -->
        <line x1="210" y1="220" x2="410" y2="220" class="ckt-wire"/>
        <line x1="318" y1="220" x2="318" y2="230" class="ckt-wire"/>
        <line x1="304" y1="230" x2="332" y2="230" class="ckt-wire"/>
        <line x1="309" y1="235" x2="327" y2="235" class="ckt-wire"/>
        <line x1="314" y1="240" x2="322" y2="240" class="ckt-wire"/>
      </svg>
      <div class="ckt-caption">Mạch khuếch đại công suất đẩy-kéo bổ phụ chế độ B (OTL dùng tụ ghép tải Cp, nguồn đơn +E)</div>
    </div>
  `,
  wien: `
    <div class="ckt-box">
      <svg class="ckt-svg" viewBox="0 0 490 252" width="460" role="img" aria-label="Mạch dao động cầu Wien dùng Op-Amp">
        <!-- Op-Amp -->
        <polygon points="222,82 222,146 294,114" class="ckt-comp"/>
        <text x="230" y="105" class="ckt-label">+</text>
        <text x="230" y="133" class="ckt-label">−</text>
        <!-- Output -->
        <line x1="294" y1="114" x2="424" y2="114" class="ckt-wire"/>
        <circle cx="428" cy="114" r="3.5" class="ckt-comp"/>
        <text x="438" y="118" class="ckt-label">Ura</text>
        <circle cx="366" cy="114" r="3.5" class="ckt-dot"/>
        <!-- Positive feedback: series R & C -->
        <polyline points="366,114 366,38 302,38" class="ckt-wire"/>
        <rect x="260" y="30" width="42" height="16" rx="2" class="ckt-comp"/>
        <text x="281" y="23" text-anchor="middle" class="ckt-label">R</text>
        <line x1="260" y1="38" x2="218" y2="38" class="ckt-wire"/>
        <line x1="218" y1="26" x2="218" y2="50" class="ckt-wire"/>
        <line x1="210" y1="26" x2="210" y2="50" class="ckt-wire"/>
        <text x="214" y="20" text-anchor="middle" class="ckt-label">C</text>
        <polyline points="210,38 124,38 124,100 222,100" class="ckt-wire"/>
        <circle cx="124" cy="100" r="3.5" class="ckt-dot"/>
        <!-- Parallel R || C to GND -->
        <polyline points="124,100 84,100 84,142" class="ckt-wire"/>
        <rect x="75" y="142" width="18" height="42" rx="2" class="ckt-comp"/>
        <text x="56" y="167" class="ckt-label">R</text>
        <line x1="84" y1="184" x2="84" y2="224" class="ckt-wire"/>
        <polyline points="124,100 152,100 152,158" class="ckt-wire"/>
        <line x1="141" y1="158" x2="163" y2="158" class="ckt-wire"/>
        <line x1="141" y1="166" x2="163" y2="166" class="ckt-wire"/>
        <text x="170" y="166" class="ckt-label">C</text>
        <line x1="152" y1="166" x2="152" y2="224" class="ckt-wire"/>
        <!-- Negative feedback Rf & R1 -->
        <polyline points="366,114 366,164 314,164" class="ckt-wire"/>
        <rect x="270" y="156" width="44" height="16" rx="2" class="ckt-comp"/>
        <text x="292" y="187" text-anchor="middle" class="ckt-label">Rf</text>
        <polyline points="270,164 202,164 202,128 222,128" class="ckt-wire"/>
        <circle cx="202" cy="164" r="3.5" class="ckt-dot"/>
        <line x1="202" y1="164" x2="202" y2="176" class="ckt-wire"/>
        <rect x="194" y="176" width="16" height="36" rx="2" class="ckt-comp"/>
        <text x="218" y="199" class="ckt-label">R1</text>
        <line x1="202" y1="212" x2="202" y2="224" class="ckt-wire"/>
        <!-- Ground rail -->
        <line x1="70" y1="224" x2="222" y2="224" class="ckt-wire"/>
        <line x1="146" y1="224" x2="146" y2="234" class="ckt-wire"/>
        <line x1="132" y1="234" x2="160" y2="234" class="ckt-wire"/>
        <line x1="137" y1="239" x2="155" y2="239" class="ckt-wire"/>
        <line x1="142" y1="244" x2="150" y2="244" class="ckt-wire"/>
      </svg>
      <div class="ckt-caption">Mạch dao động cầu Wien dùng Op-Amp: f0 = 1 / (2πRC), điều kiện duy trì dao động Ku = 1 + Rf/R1 ≥ 3</div>
    </div>
  `,
  zener_bjt: `
    <div class="ckt-box">
      <svg class="ckt-svg" viewBox="0 0 490 232" width="460" role="img" aria-label="Mạch ổn áp nối tiếp dùng BJT và Diode Zener">
        <!-- Input U1 -->
        <circle cx="34" cy="48" r="3.5" class="ckt-comp"/>
        <text x="16" y="40" class="ckt-label">+U1</text>
        <line x1="38" y1="48" x2="196" y2="48" class="ckt-wire"/>
        <circle cx="96" cy="48" r="3.5" class="ckt-dot"/>
        <text x="148" y="39" class="ckt-sub">IC →</text>
        <!-- R1 -->
        <line x1="96" y1="48" x2="96" y2="66" class="ckt-wire"/>
        <rect x="87" y="66" width="18" height="42" rx="2" class="ckt-comp"/>
        <text x="64" y="92" class="ckt-label">R1</text>
        <text x="112" y="92" class="ckt-sub">↓ IR1</text>
        <polyline points="96,108 96,124 220,124 220,76" class="ckt-wire"/>
        <circle cx="220" cy="124" r="3.5" class="ckt-dot"/>
        <text x="228" y="108" class="ckt-sub">↑ IB</text>
        <!-- Zener Dz -->
        <line x1="220" y1="124" x2="220" y2="146" class="ckt-wire"/>
        <polygon points="209,168 231,168 220,146" class="ckt-comp"/>
        <polyline points="205,141 210,146 230,146 235,151" class="ckt-wire"/>
        <text x="184" y="162" class="ckt-label">Dz</text>
        <text x="236" y="162" class="ckt-sub">↓ Iz</text>
        <line x1="220" y1="168" x2="220" y2="202" class="ckt-wire"/>
        <!-- BJT series pass T (center 220,58, r=22) -->
        <circle cx="220" cy="58" r="22" class="ckt-comp"/>
        <line x1="204" y1="67" x2="236" y2="67" class="ckt-wire" style="stroke-width:3"/>
        <line x1="220" y1="67" x2="220" y2="80" class="ckt-wire"/>
        <line x1="196" y1="48" x2="212" y2="67" class="ckt-wire"/>
        <line x1="228" y1="67" x2="244" y2="48" class="ckt-wire"/>
        <polygon points="243,49 233,53 239,59" class="ckt-dot"/>
        <text x="220" y="28" text-anchor="middle" class="ckt-label">T (NPN)</text>
        <!-- Output U2 -->
        <line x1="244" y1="48" x2="432" y2="48" class="ckt-wire"/>
        <text x="272" y="39" class="ckt-sub">IE →</text>
        <circle cx="316" cy="48" r="3.5" class="ckt-dot"/>
        <!-- RE -->
        <line x1="316" y1="48" x2="316" y2="100" class="ckt-wire"/>
        <rect x="307" y="100" width="18" height="44" rx="2" class="ckt-comp"/>
        <text x="282" y="126" class="ckt-label">RE</text>
        <text x="331" y="126" class="ckt-sub">↓ IRE</text>
        <line x1="316" y1="144" x2="316" y2="202" class="ckt-wire"/>
        <!-- Rt -->
        <circle cx="402" cy="48" r="3.5" class="ckt-dot"/>
        <line x1="402" y1="48" x2="402" y2="100" class="ckt-wire"/>
        <rect x="393" y="100" width="18" height="44" rx="2" class="ckt-comp"/>
        <text x="418" y="126" class="ckt-label">Rt</text>
        <text x="418" y="86" class="ckt-sub">↓ IRt</text>
        <line x1="402" y1="144" x2="402" y2="202" class="ckt-wire"/>
        <circle cx="436" cy="48" r="3.5" class="ckt-comp"/>
        <text x="446" y="52" class="ckt-label">+U2</text>
        <!-- Ground rail -->
        <line x1="34" y1="202" x2="436" y2="202" class="ckt-wire"/>
        <line x1="220" y1="202" x2="220" y2="212" class="ckt-wire"/>
        <line x1="206" y1="212" x2="234" y2="212" class="ckt-wire"/>
        <line x1="211" y1="217" x2="229" y2="217" class="ckt-wire"/>
        <line x1="216" y1="222" x2="224" y2="222" class="ckt-wire"/>
      </svg>
      <div class="ckt-caption">Mạch ổn áp nối tiếp BJT + Diode Zener (Câu 2 KT2): U2 = Uz − UBE, IR1 = Iz + IB, IE = IRE + IRt</div>
    </div>
  `
};

/* ==================== LÝ THUYẾT 7 CHƯƠNG (ELE13105) ==================== */
const LKDT_THEORY = [
  {
    id: "ch1", num: 1, title: "Chương 1: Cấu kiện điện tử thụ động",
    tag: "R, C, L, Biến áp",
    summaryHtml: R`
      <ul>
        <li><b>Điện trở ($R$):</b> Cản trở dòng điện, tiêu tán công suất $P = I^2 R = U^2/R$. Quy ước vạch màu (4 vạch: 2 số đầu × $10^{\text{vạch 3}}$ ± sai số; 5 vạch: 3 số đầu × $10^{\text{vạch 4}}$).</li>
        <li><b>Tụ điện ($C$):</b> Tích trữ năng lượng điện trường $W_C = \frac{1}{2}Cu^2$, $i_C = C\frac{du_C}{dt}$, dung kháng $X_C = \frac{1}{\omega C}$ — <b>chặn DC, cho AC đi qua</b> (dùng làm tụ nối tầng, tụ thoát cực $C_E, C_S$, tụ lọc nguồn).</li>
        <li><b>Cuộn cảm ($L$):</b> Tích trữ năng lượng từ trường $W_L = \frac{1}{2}Li^2$, $u_L = L\frac{di_L}{dt}$, cảm kháng $X_L = \omega L$ — <b>cho DC qua, cản AC tần số cao</b>.</li>
        <li><b>Biến áp:</b> Truyền năng lượng qua cảm ứng điện từ, tỉ số biến áp $n = \frac{W_1}{W_2} = \frac{U_1}{U_2} = \frac{I_2}{I_1}$, biến đổi trở kháng $Z_1 = n^2 Z_2$.</li>
      </ul>
    `
  },
  {
    id: "ch2", num: 2, title: "Chương 2: Linh kiện bán dẫn (Diode, BJT, FET)",
    tag: "PN, Zener, BJT, JFET, MOSFET",
    summaryHtml: R`
      <ul>
        <li><b>Chất bán dẫn:</b> Độ rộng vùng cấm $0 < E_G < 2\text{ eV}$ (Si: $1{,}12\text{ eV}$, Ge: $0{,}67\text{ eV}$). Bán dẫn loại N (pha tạp hóa trị V: P, As — hạt dẫn đa số là electron); loại P (hóa trị III: B, In — hạt dẫn đa số là lỗ trống).</li>
        <li><b>Diode tiếp giáp PN &amp; Zener:</b> Phân cực thuận dẫn khi $U_D \ge U_\gamma$ (Si $\approx 0{,}7\text{V}$, Ge $\approx 0{,}3\text{V}$). <b>Diode Zener</b> làm việc ở vùng đánh thủng ngược, giữ điện áp $U_z$ gần như không đổi khi dòng $I_{z\min} \le I_z \le I_{z\max}$.</li>
        <li><b>BJT (NPN / PNP):</b> Điều khiển bằng <b>dòng điện</b> ($I_C = \beta I_B$, $I_E = I_B + I_C = (\beta+1)I_B$). Ba chế độ: <i>Khuếch đại tích cực</i> (BE thuận, BC ngược), <i>Bão hòa</i> (cả 2 thuận, $V_{CE\text{sat}} \approx 0{,}2\text{V}$), <i>Ngắt</i> (cả 2 ngược).</li>
        <li><b>FET (JFET &amp; MOSFET):</b> Điều khiển bằng <b>điện áp</b> ($I_G \approx 0$, trở kháng vào rất lớn).
          <br/>– JFET &amp; D-MOSFET: phương trình Shockley $I_D = I_{DSS}\left(1 - \dfrac{V_{GS}}{V_P}\right)^2$.
          <br/>– E-MOSFET (kênh cảm ứng): $I_D = k(V_{GS} - V_{GS(\text{th})})^2$ với $V_{GS} > V_{GS(\text{th})}$.</li>
      </ul>
    `
  },
  {
    id: "ch3", num: 3, title: "Chương 3: Mạch khuếch đại bán dẫn, Op-Amp & KĐ Công suất",
    tag: "CE/CB/CC, Hồi tiếp, KĐTT, Chế độ A/B",
    summaryHtml: R`
      <ul>
        <li><b>Chỉ tiêu KĐ:</b> Hệ số KĐ điện áp $K_u = U_{ra}/U_v$, dòng $K_i$, công suất $K_p = K_u K_i$; dải thông $BW = f_h - f_l$; méo phi tuyến $\gamma$; hiệu suất $\eta = P_{ra}/P_0$.</li>
        <li><b>Hồi tiếp âm:</b> Giảm hệ số KĐ ($K_{ht} = \frac{K}{1+\beta K}$) nhưng <b>ổn định $K$, mở rộng dải thông $BW$, giảm méo phi tuyến và tạp âm</b>.</li>
        <li><b>3 cách mắc BJT:</b> <b>EC (CE)</b>: $K_u, K_i$ lớn, đảo pha $180^\circ$; <b>BC (CB)</b>: $K_u$ lớn, $K_i < 1$, $R_v$ nhỏ, làm việc tốt ở tần cao; <b>CC (lặp E)</b>: $K_u \approx 1$, $K_i$ lớn, $R_v$ rất lớn, $R_{ra}$ nhỏ (dùng phối hợp trở kháng).</li>
        <li><b>Op-Amp lý tưởng:</b> $K_0 \to \infty$, $R_v \to \infty \Rightarrow I_+ = I_- = 0$, $R_{ra} \to 0$, khi có hồi tiếp âm thì $U_+ \approx U_-$ (ngắn mạch ảo).</li>
        <li><b>KĐ Công suất:</b> Chế độ A ($\eta_{\max}=25\%$ tải $R$, $50\%$ biến áp, méo nhỏ); Chế độ B đẩy-kéo ($\eta_{\max}=\frac{\pi}{4}\approx 78{,}5\%$, có méo xuyên tâm); Chế độ AB (khắc phục méo xuyên tâm).</li>
      </ul>
    `
  },
  {
    id: "ch4", num: 4, title: "Chương 4: Mạch tạo dao động điều hòa",
    tag: "Barkhausen, 3 điểm LC, Cầu Wien, Thạch anh",
    summaryHtml: R`
      <ul>
        <li><b>Điều kiện Barkhausen (tự kích &amp; duy trì dao động sin):</b>
          <br/>– Cân bằng biên độ: $|K \cdot \beta| \ge 1$ (khởi động $>1$, xác lập $=1$).
          <br/>– Cân bằng pha: $\varphi_K + \varphi_\beta = 2n\pi\ (n\in\mathbb{Z})$ (hồi tiếp dương).</li>
        <li><b>Mạch dao động 3 điểm LC:</b> Tần số $f_0 = \frac{1}{2\pi\sqrt{L_{td}C_{td}}}$.
          <br/>– <b>3 điểm điện cảm (Hartley):</b> $X_1, X_2$ là cuộn cảm ($L_1, L_2$), $X_3$ là tụ $C$.
          <br/>– <b>3 điểm điện dung (Colpitts):</b> $X_1, X_2$ là tụ ($C_1, C_2$), $X_3$ là cuộn cảm $L$.</li>
        <li><b>Mạch dao động cầu Wien (RC):</b> Dùng cho âm tần; $f_0 = \dfrac{1}{2\pi RC}$; hệ số truyền đạt mạch hồi tiếp tại $f_0$ là $\beta = \frac{1}{3}$ ($\varphi_\beta = 0$) $\Rightarrow$ cần KĐ không đảo có $K_u = 1 + \frac{R_f}{R_1} \ge 3 \Leftrightarrow R_f \ge 2R_1$.</li>
        <li><b>Dao động thạch anh:</b> Độ ổn định tần số cực cao nhờ hệ số phẩm chất $Q$ rất lớn ($10^4 - 10^6$).</li>
      </ul>
    `
  },
  {
    id: "ch5", num: 5, title: "Chương 5: Các mạch biến đổi tần số (Điều chế, Tách sóng, Trộn tần)",
    tag: "AM, FM, PM, Tách sóng, Trộn tần",
    summaryHtml: R`
      <ul>
        <li><b>Điều biên (AM):</b> $u_{AM}(t) = U_0[1 + m\cos(\Omega t)]\cos(\omega_0 t)$, hệ số điều chế $m = \frac{U_{\Omega}}{U_0} \le 1$ (nếu $m>1$ gây quá điều chế, méo tín hiệu). Phổ gồm 3 vạch: $\omega_0, \omega_0 \pm \Omega$; băng thông $BW_{AM} = 2F_{\max}$.</li>
        <li><b>Điều tần (FM) &amp; Điều pha (PM):</b> Biên độ không đổi, tần số/pha tức thời biến thiên tuyến tính theo tin tức; chống nhiễu tốt hơn AM nhưng băng thông rộng hơn ($BW_{FM} \approx 2(\Delta f + F_{\max})$ theo quy tắc Carson).</li>
        <li><b>Tách sóng AM:</b> Thường dùng mạch tách sóng đường bao (Diode + lọc $RC$ với $\frac{1}{\omega_0} \ll RC \ll \frac{1}{\Omega_{\max}}$).</li>
        <li><b>Trộn tần (Mixer):</b> Dịch phổ tín hiệu cao tần $f_{TH}$ về tần số trung tần cố định $f_{tr} = |f_{nd} - f_{TH}|$ nhờ phần tử phi tuyến (Diode, BJT, FET).</li>
      </ul>
    `
  },
  {
    id: "ch6", num: 6, title: "Chương 6: Chuyển đổi Tương tự – Số (ADC) & Số – Tương tự (DAC)",
    tag: "Shannon, Lượng tử, SAR, Flash, R-2R",
    summaryHtml: R`
      <ul>
        <li><b>3 bước chuyển đổi A/D:</b> (1) <b>Lấy mẫu</b> ($f_s \ge 2f_{\max}$ theo định lý Shannon) $\to$ (2) <b>Lượng tử hóa</b> (bước lượng tử $q = \frac{U_{\text{ref}}}{2^n}$, sai số lượng tử tối đa $\pm q/2$) $\to$ (3) <b>Mã hóa</b> thành từ mã $n$ bit.</li>
        <li><b>Các loại ADC phổ biến:</b>
          <br/>– <i>ADC song song (Flash):</i> nhanh nhất (1 nhịp), nhưng cần $2^n - 1$ bộ so sánh (tốn phần cứng).
          <br/>– <i>ADC xấp xỉ liên tiếp (SAR):</i> cân bằng tốt tốc độ &amp; phần cứng (cần $n$ chu kỳ xung nhịp).
          <br/>– <i>ADC tích phân 2 sườn (Dual-Slope):</i> chậm nhưng chống nhiễu lưới điện cực tốt (dùng trong đồng hồ đo số).</li>
        <li><b>Các loại DAC phổ biến:</b> Mạch điện trở trọng số nhị phân ($R, 2R, 4R, \dots, 2^{n-1}R$) và <b>Mạch thang $R-2R$</b> (chỉ cần 2 giá trị điện trở, dễ chế tạo vi mạch chính xác cao).</li>
      </ul>
    `
  },
  {
    id: "ch7", num: 7, title: "Chương 7: Mạch cung cấp nguồn & Ổn áp một chiều",
    tag: "Chỉnh lưu, Lọc tụ, Ổn áp Zener/BJT",
    summaryHtml: R`
      <ul>
        <li><b>Sơ đồ khối bộ nguồn DC tuyến tính:</b> Biến áp $\to$ Chỉnh lưu $\to$ Mạch lọc (tụ $C$, $LC$, $\Pi$) $\to$ Ổn áp $\to$ Tải.</li>
        <li><b>Chỉnh lưu không lọc:</b>
          <br/>– <i>Nửa chu kỳ (1 diode):</i> $U_0 = \frac{U_{2m}}{\pi} \approx 0{,}45 U_2$; $U_{\text{ngược max}} = U_{2m}$; $f_{\text{gợn}} = f$.
          <br/>– <i>Cả chu kỳ / Cầu (4 diode):</i> $U_0 = \frac{2U_{2m}}{\pi} \approx 0{,}9 U_2$; $U_{\text{ngược max}} = U_{2m}$ (cầu) hoặc $2U_{2m}$ (2 diode có điểm giữa); $f_{\text{gợn}} = 2f$.</li>
        <li><b>Ổn áp tham số (Zener) &amp; Ổn áp nối tiếp (BJT + Zener):</b> Thêm BJT mắc lặp E giúp tăng dòng tải lên $(\beta+1)$ lần; $U_2 = U_z - U_{BE}$, $I_z = I_{R1} - I_B = \frac{U_1 - U_z}{R_1} - \frac{I_E}{\beta+1}$.</li>
        <li><b>Nguồn chuyển mạch (Switching):</b> Transistor đóng/ngắt tần số cao $\Rightarrow$ hiệu suất rất cao ($80-95\%$), gọn nhẹ nhưng nhiễu cao tần lớn hơn nguồn tuyến tính.</li>
      </ul>
    `
  }
];

/* ==================== MINI-QUIZ 12 CÂU CHỐT LÝ THUYẾT 7 CHƯƠNG ==================== */
const LKDT_QUIZ = [
  { id: "lq1", ch: "Ch.1", q: "Trong mạch khuếch đại dùng BJT, tụ nối tầng $C_1, C_2$ có tác dụng gì?", opts: ["Cho tín hiệu DC qua và chặn AC", "Chặn thành phần DC (giữ điểm làm việc tĩnh Q) và cho tín hiệu AC đi qua", "Tăng điện áp nguồn $V_{CC}$", "Làm giảm hệ số khuếch đại dòng $\\beta$"], ans: 1, exp: "Tụ điện có $X_C = \\frac{1}{\\omega C}$: với DC ($\\omega=0$) thì $X_C = \\infty$ (hở mạch), còn với AC thì $X_C$ nhỏ nên cho tín hiệu đi qua." },
  { id: "lq2", ch: "Ch.2", q: "Để BJT làm việc ở chế độ <b>khuếch đại tích cực</b>, hai tiếp giáp BE và BC phải được phân cực như thế nào?", opts: ["Cả BE và BC phân cực thuận", "Cả BE và BC phân cực ngược", "BE phân cực thuận, BC phân cực ngược", "BE phân cực ngược, BC phân cực thuận"], ans: 2, exp: "Chế độ khuếch đại: BE thuận ($V_{BE}\\approx 0{,}7\\text{V}$ với Si), BC ngược." },
  { id: "lq3", ch: "Ch.2", q: "Đặc điểm nổi bật của JFET và MOSFET so với BJT là gì?", opts: ["Điều khiển bằng dòng điện cực G lớn", "Điều khiển bằng điện áp $V_{GS}$, dòng $I_G \\approx 0$ và trở kháng vào rất lớn", "Chỉ hoạt động ở điện áp âm", "Không thể khuếch đại tín hiệu"], ans: 1, exp: "FET là linh kiện điều khiển bằng điện trường (điện áp $V_{GS}$), có trở kháng vào cực lớn ($I_G \\approx 0$)." },
  { id: "lq4", ch: "Ch.3", q: "Tác dụng chính của <b>hồi tiếp âm</b> trong mạch khuếch đại là gì?", opts: ["Tăng hệ số khuếch đại lên vô cùng", "Tạo dao động hình sin tự kích", "Ổn định hệ số khuếch đại, mở rộng dải thông và giảm méo phi tuyến", "Giảm hiệu suất nguồn"], ans: 2, exp: "Hồi tiếp âm hy sinh bớt độ lợi ($K_{ht}=K/(1+\\beta K)$) để đổi lấy độ ổn định, băng thông rộng và giảm méo." },
  { id: "lq5", ch: "Ch.3", q: "Mạch khuếch đại BJT mắc cực góp chung (CC — lặp E) thường dùng để làm gì?", opts: ["Đảo pha tín hiệu $180^\\circ$", "Phối hợp trở kháng (tầng đệm) nhờ $R_v$ rất lớn, $R_{ra}$ nhỏ, $K_u \\approx 1$", "Khuếch đại điện áp cực đại", "Tạo dao động thạch anh"], ans: 1, exp: "Mạch CC có $K_u \\approx 1$, $K_i$ lớn, trở kháng vào rất lớn và trở kháng ra nhỏ." },
  { id: "lq6", ch: "Ch.3", q: "Hiệu suất lý thuyết cực đại $\\eta_{\\max}$ của mạch khuếch đại công suất đẩy-kéo chế độ B là bao nhiêu?", opts: ["$25\\%$", "$50\\%$", "$\\frac{\\pi}{4} \\approx 78{,}5\\%$", "$100\\%$"], ans: 2, exp: "Chế độ B đẩy-kéo đạt hiệu suất cực đại $\\eta_{\\max} = \\pi/4 \\approx 78{,}5\\%$." },
  { id: "lq7", ch: "Ch.4", q: "Trong mạch dao động cầu Wien dùng Op-Amp không đảo, điều kiện để mạch tự kích và duy trì dao động là gì?", opts: ["$K_u = 1 + R_f/R_1 \\ge 1$", "$K_u = 1 + R_f/R_1 \\ge 3$ (tức $R_f \\ge 2R_1$)", "$K_u = -R_f/R_1 \\le -3$", "$R_f = R_1$"], ans: 1, exp: "Tại $f_0 = \\frac{1}{2\\pi RC}$, mạch hồi tiếp cầu Wien suy giảm $1/3$ ($\\beta=1/3, \\varphi_\\beta=0$) nên cần $K_u \\ge 3$." },
  { id: "lq8", ch: "Ch.4", q: "Mạch dao động 3 điểm <b>Colpitts</b> (3 điểm điện dung) có đặc điểm gì?", opts: ["Hai phần tử $X_1, X_2$ là tụ điện $C_1, C_2$; $X_3$ là cuộn cảm $L$", "Hai phần tử $X_1, X_2$ là cuộn cảm $L_1, L_2$; $X_3$ là tụ điện $C$", "Chỉ dùng điện trở và tụ điện", "Không cần điều kiện pha Barkhausen"], ans: 0, exp: "Colpitts = 3 điểm điện dung ($C_1, C_2$ phân áp hồi tiếp, $L$ song song); Hartley = 3 điểm điện cảm ($L_1, L_2, C$)." },
  { id: "lq9", ch: "Ch.5", q: "Tín hiệu điều biên AM có tần số tin tức tối đa $F_{\\max} = 5\\text{ kHz}$ thì băng thông phổ $BW_{AM}$ bằng bao nhiêu?", opts: ["$5\\text{ kHz}$", "$10\\text{ kHz}$", "$2{,}5\\text{ kHz}$", "$20\\text{ kHz}$"], ans: 1, exp: "Phổ AM gồm 2 dải biên trên và dưới quanh $f_0$, nên $BW_{AM} = 2F_{\\max} = 10\\text{ kHz}$." },
  { id: "lq10", ch: "Ch.6", q: "Một bộ ADC $8\\text{ bit}$ có điện áp chuẩn $U_{\\text{ref}} = 5{,}12\\text{ V}$. Bước lượng tử $q$ (độ phân giải) bằng bao nhiêu?", opts: ["$10\\text{ mV}$", "$20\\text{ mV}$", "$40\\text{ mV}$", "$64\\text{ mV}$"], ans: 1, exp: "$q = \\frac{U_{\\text{ref}}}{2^n} = \\frac{5{,}12}{2^8} = \\frac{5{,}12}{256} = 0{,}02\\text{ V} = 20\\text{ mV}$." },
  { id: "lq11", ch: "Ch.7", q: "Mạch chỉnh lưu cầu (4 diode) có điện áp thứ cấp hiệu dụng $U_2 = 10\\text{ V}$ (không lọc, diode lý tưởng). Điện áp một chiều trung bình $U_0$ xấp xỉ:", opts: ["$4{,}5\\text{ V}$", "$9{,}0\\text{ V}$", "$14{,}1\\text{ V}$", "$20{,}0\\text{ V}$"], ans: 1, exp: "Chỉnh lưu cả chu kỳ/cầu: $U_0 = \\frac{2\\sqrt{2}}{\\pi} U_2 \\approx 0{,}9 U_2 = 9{,}0\\text{ V}$." },
  { id: "lq12", ch: "Ch.7", q: "Trong mạch ổn áp nối tiếp BJT + Diode Zener ($U_z = 12\\text{ V}, U_{BE} = 0{,}6\\text{ V}$), điện áp ra $U_2$ trên tải xấp xỉ bằng:", opts: ["$12{,}6\\text{ V}$", "$12{,}0\\text{ V}$", "$11{,}4\\text{ V}$", "$6{,}0\\text{ V}$"], ans: 2, exp: "BJT mắc lặp E nên $U_2 = U_E = U_B - U_{BE} = U_z - U_{BE} = 12 - 0{,}6 = 11{,}4\\text{ V}$." }
];

/* ==================== 6 DẠNG BÀI TẬP CHUẨN PTIT (CÓ KT1 & KT2) ==================== */
const LKDT_DANG_META = {
  d1: {
    key: "d1",
    badge: "Dạng 1 · Chương 3",
    title: "Phân cực một chiều (DC) cho BJT",
    subtitle: "Tìm điểm làm việc tĩnh $Q(I_B, I_C, V_C, V_{CE})$ cho mạch hồi tiếp cực góp & mạch phân áp",
    methodSteps: [
      { title: "Bước 1: Chuyển sang sơ đồ tương đương DC", body: "Ở chế độ một chiều DC, mọi tụ điện ($C_1, C_2, C_E$, tụ lọc giữa $R_1, R_2$) đều <b>hở mạch</b> (loại bỏ khỏi sơ đồ)." },
      { title: "Bước 2: Viết vòng KVL đầu vào (BE)", body: "– Hồi tiếp cực góp: $V_{CC} - (I_C+I_B)R_C - I_B R_B - V_{BE} - I_E R_E = 0$, với $I_E = I_C+I_B = (\\beta+1)I_B$.<br/>– Phân áp 4 điện trở: tính $V_{th} = V_{CC}\\frac{R_2}{R_1+R_2}$, $R_{th} = R_1 \\parallel R_2$, rồi $I_B = \\frac{V_{th} - V_{BE}}{R_{th} + (\\beta+1)R_E}$." },
      { title: "Bước 3: Tính $I_B, I_C, I_E$", body: "Lấy $V_{BE} = 0{,}7\\text{ V}$ (Si) nếu đề không cho. Suy ra $I_C = \\beta I_B$, $I_E = (\\beta+1)I_B$." },
      { title: "Bước 4: Tính điện áp nút $V_C, V_E, V_{CE}$ & kiểm tra chế độ", body: "$V_C = V_{CC} - I_{RC} R_C$ (chú ý mạch hồi tiếp cực góp dòng qua $R_C$ là $I_C + I_B = I_E$!), $V_E = I_E R_E$, $V_{CE} = V_C - V_E$. Kiểm tra $V_{CE} > 0{,}2\\text{ V}$ để khẳng định BJT ở chế độ khuếch đại." }
    ],
    formulas: R`
      <ul>
        <li><b>Hồi tiếp cực góp (có $R_E$):</b> $I_B = \dfrac{V_{CC} - V_{BE}}{R_B + (\beta+1)(R_C + R_E)}$</li>
        <li><b>Phân áp (Thevenin):</b> $V_{th} = V_{CC}\dfrac{R_2}{R_1+R_2}$, $R_{th} = \dfrac{R_1 R_2}{R_1+R_2}$, $I_B = \dfrac{V_{th}-V_{BE}}{R_{th}+(\beta+1)R_E}$</li>
        <li>$I_C = \beta I_B$, $I_E = (\beta+1)I_B$, $V_{CE} = V_{CC} - I_C R_C - I_E R_E$ (phân áp) hoặc $V_{CC} - I_E(R_C+R_E)$ (hồi tiếp góp)</li>
      </ul>
    `,
    pitfall: "Trong mạch hồi tiếp cực góp có 2 điện trở $R_1, R_2$ nối tiếp với tụ ở giữa xuống mass (Câu 1 KT1): ở chế độ DC tụ hở mạch nên $R_B = R_1 + R_2$ (tuyệt đối không tính song song!), và dòng qua $R_C$ là $I_C + I_B = I_E$!",
    exercises: [
      {
        id: "d1_1", tag: "Câu 1 · Đề KT1 (9.10.26)",
        title: "Mạch BJT hồi tiếp cực góp $R_1, R_2, R_C, R_E$",
        promptHtml: R`
          ${LKDT_SVG.bjt_fb}
          <p>Cho mạch điện như hình vẽ. Biết $V_{CC} = +18\text{ V}$; $R_1 = 91\text{ k}\Omega$; $R_2 = 110\text{ k}\Omega$; $R_C = 3{,}3\text{ k}\Omega$; $R_E = 510\ \Omega$; $\beta_0 = 75$ (lấy $V_{BE} = 0{,}7\text{ V}$).</p>
          <p>Hãy xác định các giá trị một chiều $I_B$ và $V_C$.</p>
        `,
        hintHtml: R`Ở chế độ DC, mọi tụ điện ($10\ \mu\text{F}, 50\ \mu\text{F}$) đều hở mạch $\Rightarrow R_B = R_1 + R_2 = 201\text{ k}\Omega$. Viết vòng KVL từ $V_{CC} \to R_C \to R_2 \to R_1 \to BE \to R_E \to \text{mass}$.`,
        solutionHtml: R`
          <p><b>Bước 1 (Sơ đồ DC):</b> Các tụ điện hở mạch ở chế độ DC nên $R_1$ nối tiếp $R_2$: $R_B = R_1 + R_2 = 91 + 110 = 201\text{ k}\Omega$.</p>
          <p><b>Bước 2 (Tính $I_B$):</b> Dòng qua $R_C$ bằng $I_C + I_B = I_E = (\beta_0 + 1)I_B$. Áp dụng KVL vòng đầu vào:</p>
          $$V_{CC} - I_E R_C - I_B R_B - V_{BE} - I_E R_E = 0$$
          $$I_B = \frac{V_{CC} - V_{BE}}{R_B + (\beta_0 + 1)(R_C + R_E)} = \frac{18 - 0{,}7}{201\cdot 10^3 + 76\cdot(3300 + 510)} = \frac{17{,}3}{490560} \approx 35{,}27\ \mu\text{A}$$
          <p><b>Bước 3 (Tính $I_C, I_E, V_C$):</b></p>
          $$I_C = \beta_0 I_B = 75 \times 35{,}27\ \mu\text{A} \approx 2{,}645\text{ mA}, \qquad I_E = I_C + I_B \approx 2{,}680\text{ mA}$$
          $$V_C = V_{CC} - I_E R_C = 18 - (2{,}680\cdot 10^{-3})(3300) \approx 9{,}16\text{ V}$$
          <p><i>Kiểm tra thêm:</i> $V_E = I_E R_E \approx 1{,}37\text{ V} \Rightarrow V_{CE} = V_C - V_E \approx 7{,}79\text{ V} > 0{,}2\text{ V}$ (BJT hoạt động đúng vùng khuếch đại tích cực).</p>
        `,
        remarkHtml: R`Rất nhiều bạn nhầm $R_B = R_1 \parallel R_2$ vì thấy tụ $10\ \mu\text{F}$ nối xuống mass ở điểm giữa — nhớ kỹ: tụ đó chỉ nối tắt ở chế độ <b>AC</b> (khử hồi tiếp âm xoay chiều), còn ở chế độ <b>DC</b> tụ hở mạch nên $R_1$ nối tiếp $R_2$!`,
        rubric: [
          { text: "Xác định đúng $R_B = R_1 + R_2 = 201\\text{ k}\\Omega$ ở chế độ DC", pts: 0.75 },
          { text: "Lập đúng phương trình KVL và tính $I_B \\approx 35{,}27\\ \\mu\\text{A}$", pts: 1.0 },
          { text: "Tính đúng $I_E \\approx 2{,}68\\text{ mA}$ và $V_C \\approx 9{,}16\\text{ V}$", pts: 0.75 }
        ]
      },
      {
        id: "d1_2", tag: "Bài mẫu 2 · Phân áp chuẩn",
        title: "Mạch BJT phân cực phân áp 4 điện trở (Thevenin)",
        promptHtml: R`
          ${LKDT_SVG.bjt_div}
          <p>Cho mạch phân cực phân áp dùng BJT Si ($V_{BE}=0{,}7\text{ V}$, $\beta = 100$) với $V_{CC} = 20\text{ V}$, $R_1 = 40\text{ k}\Omega$, $R_2 = 10\text{ k}\Omega$, $R_C = 2{,}2\text{ k}\Omega$, $R_E = 1\text{ k}\Omega$.</p>
          <p>Tính chính xác $I_B, I_C, V_{CE}$ bằng phương pháp tương đương Thevenin.</p>
        `,
        hintHtml: R`Tính $V_{th} = V_{CC}\frac{R_2}{R_1+R_2} = 4\text{ V}$ và $R_{th} = R_1 \parallel R_2 = 8\text{ k}\Omega$, sau đó áp dụng KVL vòng BE.`,
        solutionHtml: R`
          <p><b>Bước 1 (Tương đương Thevenin cực B):</b></p>
          $$V_{th} = V_{CC}\frac{R_2}{R_1+R_2} = 20\cdot\frac{10}{40+10} = 4\text{ V}, \qquad R_{th} = R_1 \parallel R_2 = \frac{40\times 10}{40+10} = 8\text{ k}\Omega$$
          <p><b>Bước 2 (Tính $I_B, I_C, I_E$):</b></p>
          $$I_B = \frac{V_{th} - V_{BE}}{R_{th} + (\beta+1)R_E} = \frac{4 - 0{,}7}{8 + 101\times 1} = \frac{3{,}3}{109\text{ k}\Omega} \approx 30{,}28\ \mu\text{A}$$
          $$I_C = 100 \times 30{,}28\ \mu\text{A} \approx 3{,}03\text{ mA}, \qquad I_E \approx 3{,}06\text{ mA}$$
          <p><b>Bước 3 (Tính $V_{CE}$):</b></p>
          $$V_{CE} = V_{CC} - I_C R_C - I_E R_E = 20 - 3{,}03(2{,}2) - 3{,}06(1) \approx 10{,}27\text{ V}$$
        `,
        remarkHtml: R`Phương pháp Thevenin cho kết quả chính xác tuyệt đối trong mọi trường hợp (kể cả khi điều kiện gần đúng $\beta R_E \ge 10 R_2$ không thỏa mãn).`,
        rubric: [
          { text: "Tính đúng $V_{th}=4\\text{ V}$ và $R_{th}=8\\text{ k}\\Omega$", pts: 0.75 },
          { text: "Tính đúng $I_B \\approx 30{,}28\\ \\mu\\text{A}$ và $I_C \\approx 3{,}03\\text{ mA}$", pts: 1.0 },
          { text: "Tính đúng $V_{CE} \\approx 10{,}27\\text{ V}$", pts: 0.75 }
        ]
      }
    ]
  },
  d2: {
    key: "d2",
    badge: "Dạng 2 · Chương 2 & 3",
    title: "Phân cực một chiều (DC) cho JFET / MOSFET",
    subtitle: "Giải hệ phương trình Shockley & đường tải đầu vào để tìm $V_{GSQ}, I_{DQ}, V_{DS}$",
    methodSteps: [
      { title: "Bước 1: Tính điện áp cực cửa $V_G$", body: "Do cực cửa cách ly / tiếp giáp phân cực ngược nên $I_G \\approx 0$. Với mạch phân áp: $V_G = V_{DD}\\dfrac{R_2}{R_1+R_2}$. Với mạch tự phân cực: $V_G = 0$." },
      { title: "Bước 2: Lập phương trình đường tải cực cửa", body: "$V_{GS} = V_G - I_D R_S \\iff I_D = \\dfrac{V_G - V_{GS}}{R_S}$." },
      { title: "Bước 3: Giải phương trình bậc 2 với Shockley", body: "Thế vào $I_D = I_{DSS}\\left(1 - \\dfrac{V_{GS}}{V_P}\\right)^2$, giải phương trình bậc 2 ẩn $V_{GS}$ (hoặc $I_D$). <b>Bắt buộc chọn nghiệm thỏa mãn $V_P < V_{GSQ} \\le 0$</b> (kênh N) và $0 < I_{DQ} \\le I_{DSS}$!" },
      { title: "Bước 4: Tính $I_{DQ}$ và $V_{DS}$", body: "$I_{DQ} = \\dfrac{V_G - V_{GSQ}}{R_S}$ và $V_{DS} = V_{DD} - I_{DQ}(R_D + R_S)$. Kiểm tra vùng bão hòa (thắt kênh): $V_{DS} > V_{GSQ} - V_P$." }
    ],
    formulas: R`
      <ul>
        <li><b>Phương trình Shockley (JFET / D-MOSFET):</b> $I_D = I_{DSS}\left(1 - \dfrac{V_{GS}}{V_P}\right)^2$</li>
        <li><b>Mạch phân áp:</b> $V_G = V_{DD}\dfrac{R_2}{R_1+R_2}$, $V_{GS} = V_G - I_D R_S$</li>
        <li><b>Mạch tự phân cực ($V_G=0$):</b> $V_{GS} = -I_D R_S$</li>
        <li><b>Vòng đầu ra:</b> $V_{DS} = V_{DD} - I_D(R_D + R_S)$</li>
      </ul>
    `,
    pitfall: "Giải phương trình bậc 2 luôn ra 2 nghiệm $V_{GS}$ — tuyệt đối phải loại nghiệm ngoài khoảng $(V_P, 0]$ (ví dụ $V_{GS} = -7{,}16\text{ V} < V_P = -3\text{ V}$ là vô lý vì lúc đó kênh đã bị thắt hoàn toàn $I_D=0$)!",
    exercises: [
      {
        id: "d2_1", tag: "Câu 2 · Đề KT1 (9.10.26)",
        title: "Mạch phân cực JFET kênh N phân áp",
        promptHtml: R`
          ${LKDT_SVG.jfet_div}
          <p>Cho mạch điện như hình vẽ. Biết $R_1 = 110\text{ M}\Omega$; $R_2 = 10\text{ M}\Omega$; $V_{DD} = 18\text{ V}$; $R_D = 1{,}8\text{ k}\Omega$; $R_S = 750\ \Omega$; $I_{DSS} = 6\text{ mA}$; $V_{GS0} = V_P = -3\text{ V}$.</p>
          <p>Hãy xác định $V_{GSQ}$, $I_{DQ}$ và $V_{DS}$.</p>
        `,
        hintHtml: R`Vì $I_G \approx 0$ nên $V_G = 18 \cdot \frac{10}{110+10} = 1{,}5\text{ V}$. Thế $I_D = \frac{1{,}5 - V_{GS}}{0{,}75\text{ k}\Omega}$ vào phương trình Shockley để giải tìm $V_{GSQ}$.`,
        solutionHtml: R`
          <p><b>Bước 1 (Tính $V_G$):</b> Vì $I_G \approx 0$:</p>
          $$V_G = V_{DD}\frac{R_2}{R_1 + R_2} = 18\cdot\frac{10}{110 + 10} = 1{,}5\text{ V}$$
          <p><b>Bước 2 (Lập phương trình bậc 2 tìm $V_{GSQ}$):</b> Ta có $I_D = \dfrac{V_G - V_{GS}}{R_S} = \dfrac{1{,}5 - V_{GS}}{0{,}75}$ (đơn vị mA, $R_S = 0{,}75\text{ k}\Omega$). Kết hợp với phương trình Shockley:</p>
          $$\frac{1{,}5 - V_{GS}}{0{,}75} = 6\left(1 - \frac{V_{GS}}{-3}\right)^2 = 6\left(1 + \frac{V_{GS}}{3}\right)^2$$
          $$2 - \frac{4}{3}V_{GS} = 6\left(1 + \frac{2}{3}V_{GS} + \frac{V_{GS}^2}{9}\right) \iff \frac{2}{3}V_{GS}^2 + \frac{16}{3}V_{GS} + 4 = 0 \iff V_{GS}^2 + 8V_{GS} + 6 = 0$$
          <p>Giải phương trình bậc 2: $V_{GS} = -4 \pm \sqrt{10} \Rightarrow V_{GS1} \approx -0{,}838\text{ V}$ (thỏa mãn $-3 < V_{GS} \le 0$) và $V_{GS2} \approx -7{,}162\text{ V}$ (loại vì $< V_P = -3\text{ V}$).</p>
          <p><b>Bước 3 (Tính $I_{DQ}$ và $V_{DS}$):</b></p>
          $$V_{GSQ} \approx -0{,}838\text{ V}, \qquad I_{DQ} = \frac{1{,}5 - (-0{,}838)}{0{,}75\text{ k}\Omega} \approx 3{,}117\text{ mA}$$
          $$V_{DS} = V_{DD} - I_{DQ}(R_D + R_S) = 18 - 3{,}117\cdot(1{,}8 + 0{,}75) \approx 10{,}05\text{ V}$$
          <p><i>Kiểm tra vùng bão hòa:</i> $V_{DS} = 10{,}05\text{ V} > V_{GSQ} - V_P = 2{,}16\text{ V}$ (Thỏa mãn!).</p>
        `,
        remarkHtml: R`Mẹo đổi đơn vị siêu gọn: giữ $I_D$ theo <b>mA</b> và điện trở theo <b>k$\Omega$</b> thì tích $I_D \cdot R$ ra ngay <b>V</b>, không bao giờ bị nhầm $10^{-3}$!`,
        rubric: [
          { text: "Tính đúng $V_G = 1{,}5\\text{ V}$ và phương trình đường tải $V_{GS} = 1{,}5 - I_D R_S$", pts: 0.75 },
          { text: "Giải đúng PT bậc 2 và chọn đúng nghiệm $V_{GSQ} \\approx -0{,}838\\text{ V}$", pts: 1.0 },
          { text: "Tính đúng $I_{DQ} \\approx 3{,}12\\text{ mA}$ và $V_{DS} \\approx 10{,}05\\text{ V}$", pts: 0.75 }
        ]
      },
      {
        id: "d2_2", tag: "Bài mẫu 2 · Tự phân cực JFET",
        title: "Mạch JFET tự phân cực ($V_G = 0$, không có $R_1$)",
        promptHtml: R`
          <p>Cho mạch JFET kênh N tự phân cực ($R_G = 1\text{ M}\Omega$ nối xuống mass nên $V_G = 0$), biết $V_{DD} = 20\text{ V}$, $R_D = 2\text{ k}\Omega$, $R_S = 1\text{ k}\Omega$, $I_{DSS} = 8\text{ mA}$, $V_P = -4\text{ V}$.</p>
          <p>Xác định $V_{GSQ}$, $I_{DQ}$ và $V_{DS}$.</p>
        `,
        hintHtml: R`Với tự phân cực, $V_{GS} = -I_D R_S = -I_D$ (khi $I_D$ tính bằng mA, $R_S = 1\text{ k}\Omega$). Thay trực tiếp vào Shockley để giải tìm $I_D$!`,
        solutionHtml: R`
          <p><b>Bước 1:</b> $V_G = 0 \Rightarrow V_{GS} = -I_D R_S = -I_D$ (với $I_D$ tính bằng mA).</p>
          <p><b>Bước 2 (Thay vào Shockley):</b></p>
          $$I_D = 8\left(1 - \frac{-I_D}{-4}\right)^2 = 8\left(1 - \frac{I_D}{4}\right)^2 = 8 - 4I_D + 0{,}5I_D^2$$
          $$\iff 0{,}5I_D^2 - 5I_D + 8 = 0 \iff I_D^2 - 10I_D + 16 = 0 \iff (I_D - 2)(I_D - 8) = 0$$
          <p>Nếu $I_D = 8\text{ mA} \Rightarrow V_{GS} = -8\text{ V} < V_P = -4\text{ V}$ (loại). Vậy chọn:</p>
          $$I_{DQ} = 2\text{ mA}, \qquad V_{GSQ} = -2\text{ V}$$
          <p><b>Bước 3:</b> $V_{DS} = 20 - 2(2 + 1) = 14\text{ V}$ (thỏa mãn $V_{DS} = 14 > V_{GSQ} - V_P = 2\text{ V}$).</p>
        `,
        remarkHtml: R`Bài tự phân cực có nghiệm đẹp $(I_D-2)(I_D-8)=0$ — nhớ thử lại $V_{GS} = -I_D R_S$ với $V_P$ để loại nghiệm ngoại lai!`,
        rubric: [
          { text: "Viết đúng $V_{GS} = -I_D R_S$ và thế vào Shockley", pts: 0.75 },
          { text: "Giải đúng $I_{DQ} = 2\\text{ mA}$ và loại nghiệm $8\\text{ mA}$", pts: 1.0 },
          { text: "Tính đúng $V_{GSQ} = -2\\text{ V}$ và $V_{DS} = 14\\text{ V}$", pts: 0.75 }
        ]
      }
    ]
  },
  d3: {
    key: "d3",
    badge: "Dạng 3 · Chương 3",
    title: "Mạch Khuếch đại thuật toán (Op-Amp / KĐTT)",
    subtitle: "Nhận diện từng tầng (lặp áp, đảo, không đảo, cộng, trừ) và thiết lập biểu thức $U_{ra}$",
    methodSteps: [
      { title: "Bước 1: Áp dụng 2 nguyên tắc vàng Op-Amp lý tưởng", body: "1) Dòng vào hai cực bằng 0: $I_+ = I_- = 0$.<br/>2) Khi có hồi tiếp âm: ngắn mạch ảo $U_+ = U_-$." },
      { title: "Bước 2: Tách mạch nhiều tầng thành từng khối cơ bản", body: "Do $R_{ra} \\approx 0$ và $R_v \\to \\infty$, tầng sau không gây tải cho tầng trước — ta tính độc lập $U_{ra1}, U_{ra2}, \\dots$ từ trái sang phải!" },
      { title: "Bước 3: Áp dụng công thức hoặc viết KCL tại nút $(-)$", body: "– Lặp áp: $U_{ra} = U_v$.<br/>– Đảo: $U_{ra} = -\\frac{R_f}{R_1}U_v$.<br/>– Không đảo: $U_{ra} = \\left(1 + \\frac{R_f}{R_1}\\right)U_v$.<br/>– Cộng đảo: $U_{ra} = -R_f\\left(\\frac{U_1}{R_a} + \\frac{U_2}{R_b}\\right)$." },
      { title: "Bước 4: Ghép biểu thức tổng & kiểm tra đơn vị", body: "Thay $U_{ra1}, U_{ra2}$ vào tầng cuối. Kiểm tra mọi tỉ số điện trở đều không thứ nguyên và dấu $\\pm$ khớp chiều đảo/không đảo." }
    ],
    formulas: R`
      <ul>
        <li><b>Lặp điện áp (Buffer):</b> $U_{ra} = U_v$ ($K_u = 1$)</li>
        <li><b>KĐ đảo:</b> $U_{ra} = -\dfrac{R_f}{R_1}U_v$ &nbsp;|&nbsp; <b>KĐ không đảo:</b> $U_{ra} = \left(1+\dfrac{R_f}{R_1}\right)U_v$</li>
        <li><b>Cộng đảo:</b> $U_{ra} = -R_f\left(\dfrac{U_1}{R_1}+\dfrac{U_2}{R_2}\right)$</li>
        <li><b>Trừ (vi sai cân bằng $R_1=R_3, R_2=R_4$):</b> $U_{ra} = \dfrac{R_2}{R_1}(U_2 - U_1)$</li>
        <li><b>Tích phân:</b> $U_{ra} = -\dfrac{1}{RC}\int U_v dt$ &nbsp;|&nbsp; <b>Vi phân:</b> $U_{ra} = -RC\dfrac{dU_v}{dt}$</li>
      </ul>
    `,
    pitfall: "Ở tầng lặp điện áp hoặc KĐ không đảo có điện trở $R_1, R_2$ mắc nối tiếp ở cửa $(+)$: vì $I_+ = 0$ nên không có sụt áp trên $R_1, R_2$ ($U_+ = U_v$), điện trở đó chỉ có tác dụng cân bằng dòng thiên vị chứ không làm giảm áp!",
    exercises: [
      {
        id: "d3_1", tag: "Câu 3 · Đề KT1 (9.10.26)",
        title: "Mạch Op-Amp 3 tầng ($IC_1$ lặp áp, $IC_2$ không đảo, $IC_3$ cộng đảo)",
        promptHtml: R`
          ${LKDT_SVG.opamp_3}
          <p>Cho mạch khuếch đại thuật toán 3 tầng lý tưởng như hình vẽ (đầu vào chung $U_v$). Hãy xác định biểu thức điện áp ra $U_{ra}$ theo $U_v$ và các điện trở $R_1 \dots R_7$.</p>
        `,
        hintHtml: R`Tính lần lượt: $IC_1$ là mạch lặp điện áp ($U_{ra1}=U_v$); $IC_2$ là mạch KĐ không đảo ($U_{ra2}=(1+R_3/R_4)U_v$); $IC_3$ là mạch cộng đảo nhận $U_{ra1}, U_{ra2}$ qua $R_5, R_6$ với hồi tiếp $R_7$.`,
        solutionHtml: R`
          <p><b>Bước 1 (Xét tầng $IC_1$):</b> Vì $I_{+1} = 0$ nên không có sụt áp trên $R_1 \Rightarrow U_{+1} = U_v$. Do hồi tiếp âm trực tiếp từ đầu ra về cực $(-)$:</p>
          $$U_{ra1} = U_{-1} = U_{+1} = U_v$$
          <p><b>Bước 2 (Xét tầng $IC_2$):</b> Vì $I_{+2} = 0 \Rightarrow U_{+2} = U_v$. Mạch $IC_2$ có cấu trúc khuếch đại không đảo với nhánh hồi tiếp $R_3, R_4$:</p>
          $$U_{-2} = U_{ra2}\frac{R_4}{R_3 + R_4} = U_{+2} = U_v \Rightarrow U_{ra2} = \left(1 + \frac{R_3}{R_4}\right)U_v$$
          <p><b>Bước 3 (Xét tầng $IC_3$):</b> Cực $(+)$ nối đất $\Rightarrow U_{-3} = U_{+3} = 0$ (đất ảo). Viết KCL tại nút $(-)$ của $IC_3$ (do $I_{-3}=0$):</p>
          $$\frac{U_{ra1} - 0}{R_5} + \frac{U_{ra2} - 0}{R_6} + \frac{U_{ra} - 0}{R_7} = 0 \Rightarrow U_{ra} = -R_7\left(\frac{U_{ra1}}{R_5} + \frac{U_{ra2}}{R_6}\right)$$
          <p><b>Bước 4 (Thay $U_{ra1}, U_{ra2}$ vào $U_{ra}$):</b></p>
          $$U_{ra} = -R_7\left[\frac{1}{R_5} + \frac{1}{R_6}\left(1 + \frac{R_3}{R_4}\right)\right]U_v$$
        `,
        remarkHtml: R`Lưu ý cực kỳ quan trọng: $R_1$ và $R_2$ không xuất hiện trong công thức cuối cùng vì dòng vào cực $(+)$ của Op-Amp lý tưởng bằng $0$! Hãy ghi rõ dòng giải thích $I_{+1}=I_{+2}=0$ để ăn trọn điểm lý luận.`,
        rubric: [
          { text: "Giải thích $I_{+1}=0$ và tìm đúng $U_{ra1} = U_v$", pts: 0.75 },
          { text: "Tìm đúng $U_{ra2} = (1 + R_3/R_4)U_v$", pts: 0.75 },
          { text: "Viết đúng KCL tại nút $(-)$ của $IC_3$ và rút ra biểu thức $U_{ra}$", pts: 1.0 }
        ]
      },
      {
        id: "d3_2", tag: "Bài mẫu 2 · Mạch trừ & KĐ đo lường",
        title: "Mạch khuếch đại vi sai (trừ 2 tín hiệu)",
        promptHtml: R`
          <p>Cho mạch khuếch đại vi sai dùng 1 Op-Amp lý tưởng: $U_1$ nối qua $R_1 = 10\text{ k}\Omega$ vào cực $(-)$, hồi tiếp $R_2 = 50\text{ k}\Omega$ từ $U_{ra}$ về cực $(-)$; $U_2$ nối qua $R_3 = 10\text{ k}\Omega$ vào cực $(+)$ và cực $(+)$ nối đất qua $R_4 = 50\text{ k}\Omega$.</p>
          <p>a) Thiết lập biểu thức $U_{ra}$ theo $U_1, U_2$.<br/>b) Tính $U_{ra}$ khi $U_1 = 1{,}2\text{ V}$, $U_2 = 1{,}8\text{ V}$.</p>
        `,
        hintHtml: R`Tính $U_+ = U_2\frac{R_4}{R_3+R_4}$, đặt $U_- = U_+$ rồi viết KCL tại nút $(-)$.`,
        solutionHtml: R`
          <p><b>a) Thiết lập biểu thức:</b></p>
          $$U_+ = U_2\frac{R_4}{R_3+R_4} = \frac{5}{6}U_2$$
          <p>Tại nút $(-)$ với $U_- = U_+$: $\dfrac{U_1 - U_-}{R_1} = \dfrac{U_- - U_{ra}}{R_2} \Rightarrow U_{ra} = \left(1+\dfrac{R_2}{R_1}\right)U_+ - \dfrac{R_2}{R_1}U_1$.</p>
          <p>Vì $\dfrac{R_2}{R_1} = \dfrac{R_4}{R_3} = 5$ nên: $U_{ra} = 6\cdot\dfrac{5}{6}U_2 - 5U_1 = 5(U_2 - U_1)$.</p>
          <p><b>b) Thay số:</b> $U_{ra} = 5(1{,}8 - 1{,}2) = 3{,}0\text{ V}$.</p>
        `,
        remarkHtml: R`Khi tỉ số cầu điện trở cân bằng ($R_2/R_1 = R_4/R_3$), mạch triệt hoàn toàn thành phần đồng pha (CMRR lý tưởng) và cho đúng $U_{ra} = \frac{R_2}{R_1}(U_2 - U_1)$.`,
        rubric: [
          { text: "Tính đúng $U_+ = U_2 R_4/(R_3+R_4)$", pts: 0.75 },
          { text: "Chứng minh được $U_{ra} = 5(U_2 - U_1)$", pts: 1.0 },
          { text: "Thay số đúng $U_{ra} = 3{,}0\\text{ V}$", pts: 0.75 }
        ]
      }
    ]
  },
  d4: {
    key: "d4",
    badge: "Dạng 4 · Chương 3",
    title: "Mạch Khuếch đại công suất (Đẩy-kéo chế độ B / OTL)",
    subtitle: "Tính dòng cực đại $I_{cm}$, điện áp $U_{CE0}$, nguồn cung cấp $E$, công suất tiêu tán & hiệu suất $\\eta$",
    methodSteps: [
      { title: "Bước 1: Tính biên độ dòng $I_{cm}$ và áp $U_{rm}$ trên tải", body: "Từ công suất ra hình sin không méo $P_{ra} = \\dfrac{U_{rm}^2}{2 R_r} = \\dfrac{I_{cm}^2 R_r}{2}$ $\\Rightarrow I_{cm} = \\sqrt{\\dfrac{2 P_{ra}}{R_r}}$ và $U_{rm} = I_{cm} R_r = \\sqrt{2 P_{ra} R_r}$." },
      { title: "Bước 2: Tính điện áp tĩnh $U_{CE0}$ trên mỗi transistor", body: "Để không bị cắt đỉnh bão hòa, phải cộng thêm điện áp dư bão hòa $U_{\\text{dư}}$: $U_{CE0} = U_{rm} + U_{\\text{dư}}$." },
      { title: "Bước 3: Tính điện áp nguồn cung cấp $E$", body: "Với mạch OTL dùng nguồn đơn $+E$ và 2 transistor mắc nối tiếp DC ($T_1$ nối tiếp $T_2$): $E = 2 U_{CE0}$. (Nếu dùng nguồn đối xứng $\\pm E_c$ thì $E_c = U_{CE0}$)." },
      { title: "Bước 4: Tính công suất nguồn $P_0$, hiệu suất $\\eta$ và dòng cực B", body: "$P_0 = \\dfrac{E}{\\pi}I_{cm} = \\dfrac{2 U_{CE0}}{\\pi}I_{cm}$; $\\eta = \\dfrac{P_{ra}}{P_0} = \\dfrac{\\pi}{4}\\cdot\\dfrac{U_{rm}}{U_{CE0}}$; dòng cực B cực đại $I_{bm} = \\dfrac{I_{cm}}{\\beta_{\\min}}$; công suất tiêu tán cực đại trên 1 transistor $P_{c1\\max} = \\dfrac{U_{CE0}^2}{\\pi^2 R_r} \\approx 0{,}2 P_{ra\\max}$." }
    ],
    formulas: R`
      <ul>
        <li>$P_{ra} = \dfrac{U_{rm} I_{cm}}{2} = \dfrac{I_{cm}^2 R_r}{2} \Rightarrow I_{cm} = \sqrt{\dfrac{2 P_{ra}}{R_r}},\ U_{rm} = I_{cm} R_r$</li>
        <li>$U_{CE0} = U_{rm} + U_{\text{dư}}$, &nbsp; $E = 2 U_{CE0}$ (nguồn đơn OTL)</li>
        <li>$P_0 = \dfrac{E}{\pi} I_{cm}$, &nbsp; $\eta = \dfrac{P_{ra}}{P_0} \le \dfrac{\pi}{4} \approx 78{,}5\%$</li>
        <li>$P_{c1\max} = \dfrac{U_{CE0}^2}{\pi^2 R_r}$, &nbsp; $I_{bm} = \dfrac{I_{cm}}{\beta_{\min}}$</li>
      </ul>
    `,
    pitfall: "Quên hệ số $2$ trong $P_{ra} = \\frac{1}{2} I_{cm}^2 R_r$ (vì $I_{cm}$ là giá trị <b>cực đại / biên độ</b>, không phải hiệu dụng!), hoặc quên nhân đôi $E = 2 U_{CE0}$ đối với mạch OTL nguồn đơn!",
    exercises: [
      {
        id: "d4_1", tag: "Câu 1 · Đề KT2 (16.10.26)",
        title: "Mạch KĐ công suất đẩy-kéo bổ phụ chế độ B (OTL)",
        promptHtml: R`
          ${LKDT_SVG.otl_b}
          <p>Cho mạch khuếch đại công suất đẩy-kéo chế độ B như hình vẽ. Biết $R_r = 10\ \Omega$, $P_{ra} = 10\text{ W}$, hệ số khuếch đại $\beta_{1\min} = \beta_{2\min} = 70$, $U_{\text{dư}} = 0{,}5\text{ V}$, $|U_{BE01}| = |U_{BE02}| = 0{,}2\text{ V}$.</p>
          <p>a) Tính dòng cực đại qua transistor $I_{cm}$ (và dòng $I_{bm}$).<br/>b) Tính điện áp $U_{CE0}$.<br/>c) Tính điện áp nguồn cung cấp $E$.<br/>d) Tính công suất nguồn $P_0$, hiệu suất $\eta$ và công suất ra cực đại không méo.</p>
        `,
        hintHtml: R`Dùng $I_{cm} = \sqrt{2 P_{ra} / R_r}$, $U_{rm} = I_{cm} R_r$, $U_{CE0} = U_{rm} + U_{\text{dư}}$ và $E = 2 U_{CE0}$.`,
        solutionHtml: R`
          <p><b>a) Dòng cực đại qua transistor:</b></p>
          $$I_{cm} = \sqrt{\frac{2 P_{ra}}{R_r}} = \sqrt{\frac{2 \times 10}{10}} = \sqrt{2} \approx 1{,}414\text{ A}$$
          <p>Dòng cực B cực đại cần cung cấp: $I_{bm} = \dfrac{I_{cm}}{\beta_{\min}} = \dfrac{1{,}414}{70} \approx 20{,}2\text{ mA}$.</p>
          <p><b>b) Điện áp tĩnh $U_{CE0}$:</b> Biên độ điện áp trên tải $U_{rm} = I_{cm} R_r = 10\sqrt{2} \approx 14{,}142\text{ V}$.</p>
          $$U_{CE0} = U_{rm} + U_{\text{dư}} = 14{,}142 + 0{,}5 \approx 14{,}64\text{ V}$$
          <p><b>c) Điện áp nguồn cung cấp $E$:</b> Vì mạch OTL dùng nguồn đơn cấp cho 2 transistor mắc nối tiếp DC:</p>
          $$E = 2 U_{CE0} = 2 \times 14{,}642 \approx 29{,}28\text{ V} \quad (\text{thực tế chọn } E = 30\text{ V})$$
          <p><b>d) Công suất nguồn, hiệu suất &amp; công suất ra cực đại:</b></p>
          $$P_0 = \frac{E}{\pi} I_{cm} = \frac{29{,}284}{\pi}\times 1{,}414 \approx 13{,}18\text{ W}, \qquad \eta = \frac{P_{ra}}{P_0} = \frac{10}{13{,}18} \approx 75{,}9\%$$
          <p>Công suất ra cực đại không méo ứng với $U_{rm\max} = U_{CE0} - U_{\text{dư}} = 14{,}142\text{ V}$ đúng bằng $P_{ra\max} = 10\text{ W}$ (nếu chọn nguồn $E=30\text{ V} \Rightarrow U_{rm\max}=14{,}5\text{ V} \Rightarrow P_{ra\max}=\frac{14{,}5^2}{20}\approx 10{,}51\text{ W}$).</p>
        `,
        remarkHtml: R`Ghi thêm dòng kiểm tra công suất tiêu tán cực đại trên 1 transistor $P_{c1\max} = \frac{U_{CE0}^2}{\pi^2 R_r} \approx 2{,}17\text{ W}$ để chọn tản nhiệt — rất được giảng viên đánh giá cao!`,
        rubric: [
          { text: "Tính đúng $I_{cm} = \\sqrt{2} \\approx 1{,}414\\text{ A}$", pts: 0.75 },
          { text: "Tính đúng $U_{CE0} \\approx 14{,}64\\text{ V}$", pts: 0.75 },
          { text: "Tính đúng $E = 2U_{CE0} \\approx 29{,}28\\text{ V}$", pts: 0.5 },
          { text: "Tính đúng $P_0, \\eta$ và công suất ra cực đại", pts: 0.5 }
        ]
      },
      {
        id: "d4_2", tag: "Bài mẫu 2 · KĐCS nguồn đối xứng",
        title: "Mạch đẩy-kéo chế độ B dùng nguồn đối xứng $\\pm 15\\text{ V}$",
        promptHtml: R`
          <p>Cho mạch KĐ công suất đẩy-kéo chế độ B dùng nguồn đối xứng $\pm E_c = \pm 15\text{ V}$, loa $R_r = 8\ \Omega$, $U_{\text{dư}} = 1\text{ V}$.</p>
          <p>Tính: a) $U_{rm\max}, I_{cm\max}$ và $P_{ra\max}$; b) Công suất tiêu tán cực đại trên mỗi transistor $P_{c1\max}$ và hiệu suất $\eta_{\max}$.</p>
        `,
        hintHtml: R`Với nguồn đối xứng $\pm E_c$, mỗi transistor có $U_{CE0} = E_c = 15\text{ V}$ nên $U_{rm\max} = E_c - U_{\text{dư}} = 14\text{ V}$.`,
        solutionHtml: R`
          <p><b>a)</b> $U_{rm\max} = 15 - 1 = 14\text{ V}$; $I_{cm\max} = \dfrac{14}{8} = 1{,}75\text{ A}$; $P_{ra\max} = \dfrac{14^2}{2\times 8} = 12{,}25\text{ W}$.</p>
          <p><b>b)</b> $P_0 = \dfrac{2 E_c}{\pi} I_{cm\max} = \dfrac{30 \times 1{,}75}{\pi} \approx 16{,}71\text{ W} \Rightarrow \eta_{\max} = \dfrac{12{,}25}{16{,}71} \approx 73{,}3\%$.</p>
          <p>Công suất tiêu tán cực đại trên 1 transistor (xảy ra khi $U_{rm} = \frac{2}{\pi}E_c$): $P_{c1\max} = \dfrac{E_c^2}{\pi^2 R_r} = \dfrac{225}{8\pi^2} \approx 2{,}85\text{ W}$.</p>
        `,
        remarkHtml: R`Điểm bẫy kinh điển: $P_{c1\max}$ KHÔNG xảy ra ở $P_{ra\max}$ mà xảy ra ở mức biên độ $U_{rm} = \frac{2}{\pi}U_{CE0} \approx 0{,}637 U_{CE0}$!`,
        rubric: [
          { text: "Tính đúng $U_{rm\\max}=14\\text{ V}, I_{cm\\max}=1{,}75\\text{ A}, P_{ra\\max}=12{,}25\\text{ W}$", pts: 1.25 },
          { text: "Tính đúng $\\eta_{\\max} \\approx 73{,}3\\%$ và $P_{c1\\max} \\approx 2{,}85\\text{ W}$", pts: 1.25 }
        ]
      }
    ]
  },
  d5: {
    key: "d5",
    badge: "Dạng 5 · Chương 4",
    title: "Thiết kế Mạch dao động Cầu Wien & 3 điểm LC",
    subtitle: "Áp dụng điều kiện Barkhausen thiết kế mạch tạo dao động hình sin tần số $f_0$ cho trước",
    methodSteps: [
      { title: "Bước 1: Vẽ sơ đồ nguyên lý mạch dao động cầu Wien", body: "Gồm 1 Op-Amp mắc khuếch đại không đảo ($R_f, R_1$ hồi tiếp âm) và cầu hồi tiếp dương RC ($R$ nối tiếp $C$ nối tiếp với $R \\parallel C$ xuống mass)." },
      { title: "Bước 2: Chọn tụ $C$ chuẩn và tính điện trở $R$", body: "Chọn giá trị tụ chuẩn (thường $1\\text{ nF}, 10\\text{ nF}, 100\\text{ nF}$) sao cho $R = \\dfrac{1}{2\\pi f_0 C}$ nằm trong khoảng đẹp $1\\text{ k}\\Omega \\div 100\\text{ k}\\Omega$." },
      { title: "Bước 3: Tính mạch khuếch đại thỏa mãn Barkhausen", body: "Tại $f_0$, cầu Wien có $\\beta = \\frac{1}{3}$ và $\\varphi_\\beta = 0$. Để tự kích dao động cần $K_u = 1 + \\dfrac{R_f}{R_1} \\ge 3 \\Rightarrow R_f \\ge 2 R_1$ (thực tế chọn $R_f$ lớn hơn $2R_1$ một chút hoặc dùng biến trở + diode ổn định biên độ)." },
      { title: "Bước 4: Chốt bộ linh kiện & kiểm tra lại $f_0$", body: "Liệt kê rõ giá trị chuẩn của $C, R, R_1, R_f$ và tên Op-Amp thông dụng (VD: LM741, TL072, LM358, nguồn $\\pm 12\\text{ V}$)." }
    ],
    formulas: R`
      <ul>
        <li><b>Cầu Wien:</b> $f_0 = \dfrac{1}{2\pi RC}$, &nbsp; $\beta(f_0) = \dfrac{1}{3}$, &nbsp; $K_u = 1 + \dfrac{R_f}{R_1} \ge 3 \Rightarrow R_f \ge 2 R_1$</li>
        <li><b>Mạch dịch pha RC (3 mắt):</b> $f_0 = \dfrac{1}{2\pi RC\sqrt{6}}$, &nbsp; $K_u \ge 29$ (KĐ đảo)</li>
        <li><b>3 điểm Colpitts:</b> $f_0 = \dfrac{1}{2\pi\sqrt{L C_{td}}}$ với $C_{td} = \dfrac{C_1 C_2}{C_1+C_2}$</li>
        <li><b>3 điểm Hartley:</b> $f_0 = \dfrac{1}{2\pi\sqrt{L_{td} C}}$ với $L_{td} = L_1 + L_2$ (không hỗ cảm)</li>
      </ul>
    `,
    pitfall: "Chọn $C$ quá lớn (vd $100\ \mu\text{F}$) làm $R$ xuống vài Ohm (gây tải nặng cho Op-Amp) hoặc chọn $R_f < 2R_1$ khiến $K_u < 3$ mạch không dao động được!",
    exercises: [
      {
        id: "d5_1", tag: "Câu 3 · Đề KT2 (16.10.26)",
        title: "Thiết kế mạch dao động cầu Wien tạo sóng sin $f_0 = 1500\\text{ Hz}$",
        promptHtml: R`
          ${LKDT_SVG.wien}
          <p>Thiết kế mạch dao động cầu Wien dùng Op-Amp để tạo dao động hình sin có tần số $f_0 = 1500\text{ Hz}$.</p>
        `,
        hintHtml: R`Chọn tụ $C = 10\text{ nF}$ (chuẩn), suy ra $R = \frac{1}{2\pi \cdot 1500 \cdot 10^{-8}} \approx 10{,}61\text{ k}\Omega$. Chọn $R_1 = 10\text{ k}\Omega \Rightarrow R_f \ge 20\text{ k}\Omega$.`,
        solutionHtml: R`
          <p><b>Bước 1 (Chọn cấu trúc mạch):</b> Dùng mạch dao động cầu Wien với Op-Amp (như sơ đồ trên, VD: TL072 hoặc LM741, nguồn $\pm 12\text{ V}$). Nhánh hồi tiếp dương là cầu $R-C$ đối xứng; nhánh hồi tiếp âm là mạch KĐ không đảo $R_f, R_1$.</p>
          <p><b>Bước 2 (Tính nhánh chọn tần số $R, C$):</b> Tần số dao động của cầu Wien là $f_0 = \dfrac{1}{2\pi RC}$.</p>
          <p>Chọn giá trị tụ chuẩn $C = 10\text{ nF} = 10^{-8}\text{ F}$:</p>
          $$R = \frac{1}{2\pi f_0 C} = \frac{1}{2\pi \times 1500 \times 10^{-8}} \approx 10610\ \Omega \approx 10{,}6\text{ k}\Omega$$
          <p>(Có thể ghép $10\text{ k}\Omega$ nối tiếp biến trở tinh chỉnh $1\text{ k}\Omega$ để chỉnh chính xác $1500\text{ Hz}$).</p>
          <p><b>Bước 3 (Tính nhánh khuếch đại $R_f, R_1$ thỏa mãn Barkhausen):</b> Tại $f_0$, hệ số hồi tiếp cầu Wien là $\beta = \frac{1}{3}$ ($\varphi_\beta = 0$). Để mạch tự kích dao động:</p>
          $$K_u = 1 + \frac{R_f}{R_1} \ge 3 \iff R_f \ge 2 R_1$$
          <p>Chọn $R_1 = 10\text{ k}\Omega \Rightarrow R_f \ge 20\text{ k}\Omega$. Để dễ tự kích và ổn định biên độ không cắt đỉnh, chọn $R_f = 22\text{ k}\Omega$ (hoặc biến trở $25\text{ k}\Omega$ mắc song song 2 diode ngược chiều nối tiếp điện trở hạn biên).</p>
        `,
        remarkHtml: R`Khi làm bài thiết kế tự luận, 4 ý ăn trọn điểm là: (1) Vẽ đúng sơ đồ, (2) Viết đủ 2 điều kiện Barkhausen ($\beta=1/3, K_u \ge 3$), (3) Chọn $C$ hợp lý để $R$ rơi vào cỡ $\text{k}\Omega$, (4) Đề xuất cách ổn định biên độ.`,
        rubric: [
          { text: "Vẽ đúng sơ đồ mạch dao động cầu Wien dùng Op-Amp", pts: 0.75 },
          { text: "Chọn tụ $C$ hợp lý và tính đúng $R = 1/(2\\pi f_0 C)$", pts: 1.0 },
          { text: "Nêu đúng điều kiện $K_u = 1 + R_f/R_1 \\ge 3$ và chọn $R_1, R_f$ phù hợp", pts: 0.75 }
        ]
      },
      {
        id: "d5_2", tag: "Bài mẫu 2 · Dao động Colpitts",
        title: "Tính tần số & điều kiện tự kích mạch 3 điểm điện dung Colpitts",
        promptHtml: R`
          <p>Cho mạch dao động 3 điểm điện dung (Colpitts) có $L = 100\ \mu\text{H}$, $C_1 = 100\text{ pF}$, $C_2 = 400\text{ pF}$.</p>
          <p>Tính tần số dao động $f_0$ và hệ số khuếch đại tối thiểu $K_{u\min}$ (hoặc tỉ số $C_2/C_1$) để duy trì dao động.</p>
        `,
        hintHtml: R`Tính $C_{td} = \frac{C_1 C_2}{C_1+C_2} = 80\text{ pF}$, rồi $f_0 = \frac{1}{2\pi\sqrt{L C_{td}}}$. Hệ số hồi tiếp $\beta = C_1 / C_2$.`,
        solutionHtml: R`
          <p><b>1. Điện dung tương đương &amp; tần số dao động:</b></p>
          $$C_{td} = \frac{C_1 C_2}{C_1 + C_2} = \frac{100 \times 400}{100 + 400} = 80\text{ pF} = 80\cdot 10^{-12}\text{ F}$$
          $$f_0 = \frac{1}{2\pi\sqrt{L C_{td}}} = \frac{1}{2\pi\sqrt{100\cdot 10^{-6} \times 80\cdot 10^{-12}}} \approx 1{,}779\text{ MHz}$$
          <p><b>2. Điều kiện tự kích:</b> Hệ số hồi tiếp $\beta = \dfrac{C_1}{C_2} = \dfrac{100}{400} = 0{,}25 \Rightarrow K_{u\min} = \dfrac{1}{\beta} = \dfrac{C_2}{C_1} = 4$.</p>
        `,
        remarkHtml: R`Cẩn thận đổi đơn vị: $\mu\text{H} = 10^{-6}\text{ H}$, $\text{pF} = 10^{-12}\text{ F} \Rightarrow \sqrt{10^{-6}\cdot 10^{-12}} = 10^{-9}$.`,
        rubric: [
          { text: "Tính đúng $C_{td} = 80\\text{ pF}$ và $f_0 \\approx 1{,}78\\text{ MHz}$", pts: 1.5 },
          { text: "Tính đúng $K_{u\\min} = C_2/C_1 = 4$", pts: 1.0 }
        ]
      }
    ]
  },
  d6: {
    key: "d6",
    badge: "Dạng 6 · Chương 7",
    title: "Mạch Chỉnh lưu & Ổn áp nối tiếp BJT + Diode Zener",
    subtitle: "Phân tích dòng trong mạch ổn áp khi hở tải / có tải & tính thông số chỉnh lưu nguồn DC",
    methodSteps: [
      { title: "Bước 1: Đánh dấu chiều các dòng điện trên sơ đồ", body: "Tại nút cực B: $I_{R1} = I_z + I_B$. Tại nút cực E: $I_E = I_{RE} + I_{Rt}$. Quan hệ BJT: $I_E = (\\beta+1)I_B$, $I_C = \\beta I_B$." },
      { title: "Bước 2: Tính điện áp ra $U_2$ & dòng tải $I_E$", body: "Khi Zener đang ổn áp ($U_1 > U_z$): $U_2 = U_z - U_{BE}$.<br/>– Khi hở tải ($R_t = \\infty$): $I_{Rt} = 0 \\Rightarrow I_E = I_{RE} = \\dfrac{U_2}{R_E}$.<br/>– Khi có tải $R_t$: $I_{Rt} = \\dfrac{U_2}{R_t} \\Rightarrow I_E = I_{RE} + I_{Rt}$." },
      { title: "Bước 3: Tính $I_B$ và $I_{R1}$", body: "$I_B = \\dfrac{I_E}{\\beta+1}$ và $I_{R1} = \\dfrac{U_1 - U_z}{R_1}$." },
      { title: "Bước 4: Suy ra dòng qua Diode Zener $I_z$", body: "$I_z = I_{R1} - I_B$. Kiểm tra $I_z > 0$ (nếu $U_1 \\le U_z$ thì Zener không đánh thủng, $I_z = 0$!)." }
    ],
    formulas: R`
      <ul>
        <li><b>Ổn áp BJT + Zener:</b> $U_2 = U_z - U_{BE}$; &nbsp; $I_{R1} = \dfrac{U_1 - U_z}{R_1}$</li>
        <li>$I_E = \dfrac{U_2}{R_E} + \dfrac{U_2}{R_t}$; &nbsp; $I_B = \dfrac{I_E}{\beta+1}$; &nbsp; $I_z = I_{R1} - I_B$</li>
        <li><b>Chỉnh lưu cầu:</b> $U_0 = \dfrac{2\sqrt{2}}{\pi}U_2 \approx 0{,}9 U_2$; $I_{D\text{tb}} = \dfrac{I_0}{2}$; $U_{\text{ngược max}} = \sqrt{2}U_2$</li>
      </ul>
    `,
    pitfall: "Luôn kiểm tra điều kiện $U_1 > U_z$ trước khi tính $I_{R1} = \\frac{U_1-U_z}{R_1}$! Nếu $U_1 < U_z$, diode Zener chưa tới ngưỡng đánh thủng nên $I_z = 0$ (mạch mất tác dụng ổn áp).",
    exercises: [
      {
        id: "d6_1", tag: "Câu 2 · Đề KT2 (16.10.26)",
        title: "Mạch ổn áp nối tiếp BJT + Diode Zener (hở tải & có tải)",
        promptHtml: R`
          ${LKDT_SVG.zener_bjt}
          <p>Cho mạch ổn áp như hình vẽ. Biết $U_z = 12\text{ V}$, $r_z = 10\ \Omega$, $R_1 = 390\ \Omega$, $R_E = 12\text{ k}\Omega$, $R_t = 240\ \Omega$, $\beta = 50$, $U_{BE} = 0{,}6\text{ V}$, nguồn vào $U_1 = 15\text{ V}$.</p>
          <p>a) Vẽ và nêu quan hệ các dòng điện chạy trong mạch.<br/>b) Tính dòng qua diode Zener $I_z$ khi hở tải ($R_t = \infty$) và khi có tải ($R_t = 240\ \Omega$).<br/><i>(Lưu ý: nêu rõ nhận xét nếu $U_1$ tụt xuống $10\text{ V}$ như ghi chú trong đề in).</i></p>
        `,
        hintHtml: R`Tính $U_2 = U_z - U_{BE} = 11{,}4\text{ V}$, $I_{R1} = (15-12)/390 \approx 7{,}69\text{ mA}$. Sau đó tính $I_E, I_B$ cho từng trường hợp rồi suy ra $I_z = I_{R1} - I_B$.`,
        solutionHtml: R`
          <p><b>a) Quan hệ các dòng điện (như sơ đồ SVG ở trên):</b></p>
          $$I_{R1} = I_z + I_B, \qquad I_E = I_C + I_B = (\beta+1)I_B = I_{RE} + I_{Rt}$$
          <p><b>b) Tính dòng qua diode Zener $I_z$ (với $U_1 = 15\text{ V} > U_z = 12\text{ V}$):</b></p>
          <p>• Điện áp ra ổn định: $U_2 = U_z - U_{BE} = 12 - 0{,}6 = 11{,}4\text{ V}$.</p>
          <p>• Dòng qua $R_1$: $I_{R1} = \dfrac{U_1 - U_z}{R_1} = \dfrac{15 - 12}{390} \approx 7{,}692\text{ mA}$.</p>
          <p><b>Trường hợp 1 — Hở tải ($R_t = \infty \Rightarrow I_{Rt} = 0$):</b></p>
          $$I_E = I_{RE} = \frac{U_2}{R_E} = \frac{11{,}4}{12000} = 0{,}95\text{ mA} \Rightarrow I_B = \frac{I_E}{\beta+1} = \frac{0{,}95}{51} \approx 0{,}0186\text{ mA}$$
          $$I_z = I_{R1} - I_B = 7{,}692 - 0{,}019 \approx 7{,}67\text{ mA}$$
          <p><b>Trường hợp 2 — Có tải ($R_t = 240\ \Omega$, $U_1 = 15\text{ V}$):</b></p>
          $$I_{Rt} = \frac{U_2}{R_t} = \frac{11{,}4}{240} = 47{,}5\text{ mA} \Rightarrow I_E = 47{,}5 + 0{,}95 = 48{,}45\text{ mA}$$
          $$I_B = \frac{48{,}45}{51} = 0{,}95\text{ mA} \Rightarrow I_z = I_{R1} - I_B = 7{,}692 - 0{,}95 \approx 6{,}74\text{ mA}$$
          <p><i>Nhận xét khi $U_1 = 10\text{ V} < U_z = 12\text{ V}$ (nếu đề cho $U_1$ tụt xuống $10\text{ V}$):</i> Lúc này điện áp vào nhỏ hơn ngưỡng đánh thủng $U_z$, diode Zener bị ngắt ($I_z = 0$) và mạch mất khả năng ổn áp.</p>
        `,
        remarkHtml: R`Nhờ có BJT hệ số $\beta = 50$, dù dòng tải tăng tới $47{,}5\text{ mA}$ nhưng dòng $I_B$ chỉ tăng $0{,}93\text{ mA}$ nên dòng $I_z$ chỉ giảm nhẹ từ $7{,}67\text{ mA}$ xuống $6{,}74\text{ mA}$ — mạch ổn áp rất tốt!`,
        rubric: [
          { text: "Vẽ và viết đúng quan hệ $I_{R1}=I_z+I_B$, $I_E=I_{RE}+I_{Rt}$", pts: 0.5 },
          { text: "Tính đúng $U_2 = 11{,}4\\text{ V}$ và $I_{R1} \\approx 7{,}69\\text{ mA}$", pts: 0.75 },
          { text: "Tính đúng $I_z \\approx 7{,}67\\text{ mA}$ (hở tải) và $I_z \\approx 6{,}74\\text{ mA}$ (có tải)", pts: 1.25 }
        ]
      },
      {
        id: "d6_2", tag: "Bài mẫu 2 · Chỉnh lưu cầu",
        title: "Tính thông số mạch chỉnh lưu cầu 4 diode",
        promptHtml: R`
          <p>Một mạch chỉnh lưu cầu dùng 4 diode Si ($U_D = 0{,}7\text{ V}$) cấp cho tải thuần trở $R_t = 100\ \Omega$ (không lọc), điện áp lưới $U_1 = 220\text{ V}$ ($50\text{ Hz}$), biến áp có tỉ số $n = W_1/W_2 = 11$.</p>
          <p>Tính: a) $U_2, U_{2m}$; b) Điện áp DC trung bình $U_0$, dòng trung bình $I_0$; c) Điện áp ngược cực đại trên mỗi diode và tần số gợn sóng.</p>
        `,
        hintHtml: R`$U_2 = U_1/n = 20\text{ V}$, $U_{2m} = U_2\sqrt{2}$. Mỗi nửa chu kỳ dòng đi qua 2 diode nối tiếp nên $U_{0m} = U_{2m} - 2U_D$.`,
        solutionHtml: R`
          <p><b>a)</b> $U_2 = \dfrac{220}{11} = 20\text{ V}$; $U_{2m} = 20\sqrt{2} \approx 28{,}28\text{ V}$.</p>
          <p><b>b)</b> Đỉnh áp trên tải $U_{0m} = U_{2m} - 2U_D = 28{,}28 - 1{,}4 = 26{,}88\text{ V}$.</p>
          $$U_0 = \frac{2 U_{0m}}{\pi} \approx 17{,}11\text{ V}, \qquad I_0 = \frac{U_0}{R_t} \approx 171{,}1\text{ mA}$$
          <p><b>c)</b> Điện áp ngược cực đại trên mỗi diode: $U_{\text{ngược max}} = U_{2m} - U_D \approx 27{,}58\text{ V}$ (xấp xỉ $U_{2m}$). Tần số gợn sóng $f_{\text{gợn}} = 2f = 100\text{ Hz}$.</p>
        `,
        remarkHtml: R`Chú ý sự khác nhau: mạch cầu mỗi nửa chu kỳ có <b>2 diode</b> dẫn nối tiếp (sụt $2U_D$) nhưng $U_{\text{ngược max}} \approx U_{2m}$; còn mạch 2 diode có điểm giữa chỉ sụt $1U_D$ nhưng $U_{\text{ngược max}} \approx 2U_{2m}$.`,
        rubric: [
          { text: "Tính đúng $U_2=20\\text{ V}, U_{2m}\\approx 28{,}28\\text{ V}$", pts: 0.75 },
          { text: "Tính đúng $U_0 \\approx 17{,}11\\text{ V}$ và $I_0 \\approx 171{,}1\\text{ mA}$", pts: 1.0 },
          { text: "Nêu đúng $U_{\\text{ngược max}}$ và $f_{\\text{gợn}}=100\\text{ Hz}$", pts: 0.75 }
        ]
      }
    ]
  }
};

/* ==================== ROADMAP 7 NGÀY ÔN THI ELE13105 ==================== */
const LKDT_ROADMAP = [
  {
    day: "Ngày 1", phase: "Nền tảng Ch.1 & Ch.2",
    target: "Nắm chắc Linh kiện thụ động, Diode, BJT & FET + Phân cực BJT (Dạng 1)",
    actionLabel: "Mở Dạng 1 · BJT", actionType: "d1",
    tasks: [
      { id: "lr1_1", text: "Đọc tóm tắt Chương 1 & Chương 2 (R, C, L, Biến áp, PN/Zener, 3 chế độ BJT, Shockley FET)" },
      { id: "lr1_2", text: "Giải tay lại Câu 1 Đề KT1 (BJT hồi tiếp cực góp $R_1, R_2$) và bài BJT phân áp Thevenin" },
      { id: "lr1_3", text: "Sinh ít nhất 2 bài BJT ngẫu nhiên và tự kiểm tra đáp số đạt 100%" }
    ]
  },
  {
    day: "Ngày 2", phase: "Ch.2 & Ch.3 — FET",
    target: "Làm chủ Dạng 2: Phân cực JFET phân áp & tự phân cực",
    actionLabel: "Mở Dạng 2 · JFET", actionType: "d2",
    tasks: [
      { id: "lr2_1", text: "Thuộc công thức Shockley $I_D=I_{DSS}(1-V_{GS}/V_P)^2$ và quy tắc loại nghiệm ngoài $(V_P, 0]$" },
      { id: "lr2_2", text: "Giải tay Câu 2 Đề KT1 ($R_1=110\\text{M}\\Omega, R_2=10\\text{M}\\Omega$) và bài tự phân cực" },
      { id: "lr2_3", text: "Sinh 2 bài JFET ngẫu nhiên, luyện bấm phương trình bậc 2 trên máy tính Casio" }
    ]
  },
  {
    day: "Ngày 3", phase: "Ch.3 — Op-Amp (KĐTT)",
    target: "Thành thạo Dạng 3: Phân tích mạch Op-Amp nhiều tầng",
    actionLabel: "Mở Dạng 3 · Op-Amp", actionType: "d3",
    tasks: [
      { id: "lr3_1", text: "Thuộc 6 cấu trúc Op-Amp cơ bản (lặp áp, đảo, không đảo, cộng, trừ, tích phân/vi phân)" },
      { id: "lr3_2", text: "Tự viết lời giải đầy đủ Câu 3 Đề KT1 (3 tầng $IC_1, IC_2, IC_3$) không xem đáp án" },
      { id: "lr3_3", text: "Làm 2 bài sinh ngẫu nhiên Dạng 3 để phản xạ nhanh dấu $\\pm$" }
    ]
  },
  {
    day: "Ngày 4", phase: "Ch.3 — KĐ Công suất",
    target: "Chắc điểm Dạng 4: Mạch khuếch đại công suất đẩy-kéo chế độ B (OTL)",
    actionLabel: "Mở Dạng 4 · KĐCS", actionType: "d4",
    tasks: [
      { id: "lr4_1", text: "Phân biệt chế độ A, B, AB và nhớ công thức $I_{cm}, U_{CE0}, E=2U_{CE0}, P_0, \\eta, P_{c1\\max}$" },
      { id: "lr4_2", text: "Giải tay Câu 1 Đề KT2 ($R_r=10\\Omega, P_{ra}=10\\text{W}$) và bài nguồn đối xứng $\\pm 15\\text{V}$" },
      { id: "lr4_3", text: "Sinh 2 bài KĐCS ngẫu nhiên và kiểm tra đủ 4 thông số $I_{cm}, U_{CE0}, E, \\eta$" }
    ]
  },
  {
    day: "Ngày 5", phase: "Ch.4 — Dao động điều hòa",
    target: "Làm chủ Dạng 5: Điều kiện Barkhausen, Cầu Wien & 3 điểm LC",
    actionLabel: "Mở Dạng 5 · Cầu Wien", actionType: "d5",
    tasks: [
      { id: "lr5_1", text: "Thuộc điều kiện Barkhausen ($|K\\beta|\\ge 1, \\varphi_K+\\varphi_\\beta=2n\\pi$) và phân biệt Hartley vs Colpitts" },
      { id: "lr5_2", text: "Luyện vẽ nhanh sơ đồ cầu Wien và giải Câu 3 Đề KT2 ($f_0=1500\\text{Hz}$)" },
      { id: "lr5_3", text: "Sinh 2 đề thiết kế cầu Wien ở tần số mới và kiểm tra nhanh $R, R_f$" }
    ]
  },
  {
    day: "Ngày 6", phase: "Ch.5, Ch.6 & Ch.7 — Nguồn",
    target: "Ôn Lý thuyết Ch.5–6 (AM/FM, ADC/DAC) & Làm chủ Dạng 6 (Ổn áp Zener)",
    actionLabel: "Mở Dạng 6 · Zener", actionType: "d6",
    tasks: [
      { id: "lr6_1", text: "Giải tay Câu 2 Đề KT2 (Ổn áp BJT + Zener hở tải/có tải) và bài chỉnh lưu cầu" },
      { id: "lr6_2", text: "Đọc lý thuyết Chương 5 (AM/FM/Trộn tần) và Chương 6 (ADC Flash/SAR, DAC R-2R)" },
      { id: "lr6_3", text: "Làm trọn 12 câu Mini-Quiz Lý thuyết 7 chương đạt tối thiểu 11/12" }
    ]
  },
  {
    day: "Ngày 7", phase: "Tổng duyệt & Thi thử 90p",
    target: "Hoàn thiện Tờ A4 2 mặt & Bấm giờ 90 phút làm 2 Đề thi thử",
    actionLabel: "Làm Đề thi thử 90p", actionType: "exam",
    tasks: [
      { id: "lr7_1", text: "Rà soát và chép gọn Tờ A4 Công thức & Lý thuyết (2 mặt)" },
      { id: "lr7_2", text: "Bấm giờ 90 phút làm Đề thi thử số 1 (Tổng hợp chuẩn KT1 + KT2) và tự chấm" },
      { id: "lr7_3", text: "Làm thêm Đề thi thử số 2 (Tổng hợp 7 chương) và rà soát các mục 'Cần xem lại'" }
    ]
  }
];

/* ==================== 2 ĐỀ THI THỬ TỰ LUẬN (90 PHÚT, THANG 10 ĐIỂM) ==================== */
const LKDT_EXAMS = [
  {
    id: "exam1",
    title: "Đề thi thử số 1 – Tổng hợp chuẩn KT1 & KT2 (Lớp D25CQVT02N)",
    subtitle: "4 câu tự luận bám sát cấu trúc đề giảng viên: BJT/JFET, Op-Amp, KĐCS chế độ B, Cầu Wien & Ổn áp Zener",
    durationMinutes: 90,
    questions: [
      {
        id: "e1q1", pts: 2.5,
        title: "Câu 1 (2,5 điểm) — Phân cực BJT hồi tiếp cực góp",
        promptHtml: R`
          ${LKDT_SVG.bjt_fb}
          <p>Cho mạch BJT hồi tiếp cực góp như hình vẽ với $V_{CC} = 15\text{ V}$, $R_1 = 68\text{ k}\Omega$, $R_2 = 82\text{ k}\Omega$, $R_C = 2{,}7\text{ k}\Omega$, $R_E = 470\ \Omega$, $\beta = 80$, $V_{BE} = 0{,}7\text{ V}$. Xác định $I_B, I_C, V_C$ và $V_{CE}$.</p>
        `,
        solutionHtml: R`
          <p>Ở chế độ DC, $R_B = R_1 + R_2 = 150\text{ k}\Omega$.</p>
          $$I_B = \frac{15 - 0{,}7}{150000 + 81\cdot(2700 + 470)} = \frac{14{,}3}{406770} \approx 35{,}16\ \mu\text{A}$$
          $$I_C = 80 \times 35{,}16\ \mu\text{A} \approx 2{,}81\text{ mA}, \qquad I_E \approx 2{,}85\text{ mA}$$
          $$V_C = 15 - 2{,}85\cdot 2{,}7 \approx 7{,}31\text{ V}, \qquad V_E = 2{,}85\cdot 0{,}47 \approx 1{,}34\text{ V}, \qquad V_{CE} \approx 5{,}97\text{ V}$$
        `,
        rubric: [
          { text: "Xác định đúng $R_B = 150\\text{ k}\\Omega$ và lập KVL", pts: 0.75 },
          { text: "Tính đúng $I_B \\approx 35{,}16\\ \\mu\\text{A}, I_C \\approx 2{,}81\\text{ mA}$", pts: 1.0 },
          { text: "Tính đúng $V_C \\approx 7{,}31\\text{ V}, V_{CE} \\approx 5{,}97\\text{ V}$", pts: 0.75 }
        ]
      },
      {
        id: "e1q2", pts: 2.5,
        title: "Câu 2 (2,5 điểm) — Mạch Op-Amp 3 tầng",
        promptHtml: R`
          ${LKDT_SVG.opamp_3}
          <p>Cho mạch Op-Amp 3 tầng như hình vẽ với $R_3 = 20\text{ k}\Omega$, $R_4 = 10\text{ k}\Omega$, $R_5 = 10\text{ k}\Omega$, $R_6 = 15\text{ k}\Omega$, $R_7 = 30\text{ k}\Omega$.<br/>a) Thiết lập biểu thức $U_{ra}$ theo $U_v$.<br/>b) Tính hệ số khuếch đại điện áp $K_u = U_{ra}/U_v$.</p>
        `,
        solutionHtml: R`
          <p>a) $U_{ra1} = U_v$; $U_{ra2} = \left(1 + \dfrac{R_3}{R_4}\right)U_v = 3U_v$; $U_{ra} = -R_7\left(\dfrac{U_{ra1}}{R_5} + \dfrac{U_{ra2}}{R_6}\right)$.</p>
          <p>b) $K_u = -30\left(\dfrac{1}{10} + \dfrac{3}{15}\right) = -30(0{,}1 + 0{,}2) = -9$.</p>
        `,
        rubric: [
          { text: "Tìm đúng $U_{ra1}=U_v$ và $U_{ra2}=3U_v$", pts: 1.0 },
          { text: "Viết đúng công thức cộng đảo $IC_3$", pts: 0.75 },
          { text: "Tính đúng $K_u = -9$", pts: 0.75 }
        ]
      },
      {
        id: "e1q3", pts: 2.5,
        title: "Câu 3 (2,5 điểm) — KĐ Công suất đẩy-kéo chế độ B (OTL)",
        promptHtml: R`
          ${LKDT_SVG.otl_b}
          <p>Cho mạch OTL chế độ B tải $R_r = 8\ \Omega$, công suất ra $P_{ra} = 16\text{ W}$, $\beta_{\min} = 60$, $U_{\text{dư}} = 1\text{ V}$. Tính $I_{cm}, I_{bm}, U_{CE0}, E$ và hiệu suất $\eta$.</p>
        `,
        solutionHtml: R`
          $$I_{cm} = \sqrt{\frac{2\times 16}{8}} = 2\text{ A}, \qquad I_{bm} = \frac{2}{60} \approx 33{,}3\text{ mA}$$
          $$U_{rm} = 2 \times 8 = 16\text{ V} \Rightarrow U_{CE0} = 16 + 1 = 17\text{ V} \Rightarrow E = 2 U_{CE0} = 34\text{ V}$$
          $$P_0 = \frac{34}{\pi}\times 2 \approx 21{,}65\text{ W} \Rightarrow \eta = \frac{16}{21{,}65} \approx 73{,}9\%$$
        `,
        rubric: [
          { text: "Tính đúng $I_{cm}=2\\text{ A}, I_{bm}\\approx 33{,}3\\text{ mA}$", pts: 0.75 },
          { text: "Tính đúng $U_{CE0}=17\\text{ V}, E=34\\text{ V}$", pts: 1.0 },
          { text: "Tính đúng $P_0 \\approx 21{,}65\\text{ W}$ và $\\eta \\approx 73{,}9\\%$", pts: 0.75 }
        ]
      },
      {
        id: "e1q4", pts: 2.5,
        title: "Câu 4 (2,5 điểm) — Thiết kế mạch dao động cầu Wien",
        promptHtml: R`
          <p>Thiết kế mạch dao động cầu Wien dùng Op-Amp để tạo dao động hình sin tần số $f_0 = 2000\text{ Hz}$ (vẽ sơ đồ, nêu điều kiện Barkhausen và chọn đầy đủ giá trị $C, R, R_1, R_f$).</p>
        `,
        solutionHtml: R`
          <p>Chọn $C = 10\text{ nF} \Rightarrow R = \dfrac{1}{2\pi \times 2000 \times 10^{-8}} \approx 7{,}96\text{ k}\Omega$ (chọn $8{,}2\text{ k}\Omega$ hoặc $7{,}5\text{ k}\Omega$ nối tiếp biến trở $1\text{ k}\Omega$).</p>
          <p>Điều kiện Barkhausen: $K_u = 1 + \dfrac{R_f}{R_1} \ge 3 \Rightarrow$ chọn $R_1 = 10\text{ k}\Omega$, $R_f = 22\text{ k}\Omega$ (kèm mạch ổn định biên độ).</p>
        `,
        rubric: [
          { text: "Vẽ đúng sơ đồ cầu Wien & nêu điều kiện Barkhausen", pts: 1.0 },
          { text: "Chọn $C$ hợp lý và tính đúng $R \\approx 7{,}96\\text{ k}\\Omega$", pts: 0.75 },
          { text: "Chọn đúng $R_1, R_f$ thỏa mãn $R_f \\ge 2R_1$", pts: 0.75 }
        ]
      }
    ]
  },
  {
    id: "exam2",
    title: "Đề thi thử số 2 – Tổng hợp cuối kỳ 7 Chương",
    subtitle: "Lý thuyết (Hồi tiếp, AM/FM, ADC/DAC) + Phân cực JFET + Ổn áp BJT-Zener + Chỉnh lưu cầu",
    durationMinutes: 90,
    questions: [
      {
        id: "e2q1", pts: 2.5,
        title: "Câu 1 (2,5 điểm) — Lý thuyết tổng hợp (Ch.3, Ch.5, Ch.6)",
        promptHtml: R`
          <p>a) Trình bày tác dụng của hồi tiếp âm trong mạch khuếch đại và công thức $K_{ht}$.<br/>b) Nêu 3 bước chuyển đổi A/D và tính bước lượng tử $q$ của ADC 10 bit có $U_{\text{ref}} = 5{,}12\text{ V}$.<br/>c) So sánh ngắn gọn điều biên (AM) và điều tần (FM) về băng thông và khả năng chống nhiễu.</p>
        `,
        solutionHtml: R`
          <p>a) $K_{ht} = \dfrac{K}{1+\beta K}$; tác dụng: ổn định hệ số KĐ, mở rộng dải thông, giảm méo phi tuyến và nhiễu nội.</p>
          <p>b) 3 bước A/D: Lấy mẫu ($f_s \ge 2f_{\max}$) $\to$ Lượng tử hóa $\to$ Mã hóa. Với $n=10$: $q = \dfrac{5{,}12}{2^{10}} = \dfrac{5{,}12}{1024} = 5\text{ mV}$.</p>
          <p>c) AM có băng thông hẹp hơn ($BW_{AM}=2F_{\max}$) nhưng nhạy nhiễu biên độ; FM có băng thông rộng hơn ($BW_{FM} \approx 2(\Delta f + F_{\max})$) nhưng chống nhiễu tốt hơn nhiều vì tin tức nằm ở tần số.</p>
        `,
        rubric: [
          { text: "Nêu đúng công thức $K_{ht}$ và tác dụng hồi tiếp âm", pts: 0.75 },
          { text: "Nêu đủ 3 bước A/D và tính đúng $q = 5\\text{ mV}$", pts: 1.0 },
          { text: "So sánh đúng AM vs FM", pts: 0.75 }
        ]
      },
      {
        id: "e2q2", pts: 2.5,
        title: "Câu 2 (2,5 điểm) — Phân cực JFET kênh N phân áp",
        promptHtml: R`
          ${LKDT_SVG.jfet_div}
          <p>Cho mạch JFET phân áp như hình vẽ: $V_{DD} = 16\text{ V}$, $R_1 = 90\text{ M}\Omega$, $R_2 = 10\text{ M}\Omega$, $R_D = 1{,}5\text{ k}\Omega$, $R_S = 1\text{ k}\Omega$, $I_{DSS} = 8\text{ mA}$, $V_P = -4\text{ V}$. Tìm $V_{GSQ}, I_{DQ}, V_{DS}$.</p>
        `,
        solutionHtml: R`
          <p>$V_G = 16\cdot\dfrac{10}{100} = 1{,}6\text{ V}$. Đường tải: $I_D = 1{,}6 - V_{GS}$ (mA).</p>
          <p>Shockley: $1{,}6 - V_{GS} = 8\left(1 + \dfrac{V_{GS}}{4}\right)^2 = 8 + 4V_{GS} + 0{,}5V_{GS}^2 \iff V_{GS}^2 + 10V_{GS} + 12{,}8 = 0$.</p>
          <p>Nghiệm: $V_{GS} = -5 \pm \sqrt{12{,}2} \Rightarrow V_{GSQ} \approx -1{,}507\text{ V}$ (loại $-8{,}493\text{ V} < -4\text{ V}$).</p>
          $$I_{DQ} = 1{,}6 - (-1{,}507) \approx 3{,}11\text{ mA}, \qquad V_{DS} = 16 - 3{,}11(1{,}5 + 1) \approx 8{,}23\text{ V}$$
        `,
        rubric: [
          { text: "Tính đúng $V_G = 1{,}6\\text{ V}$", pts: 0.5 },
          { text: "Lập và giải đúng PT bậc 2 chọn $V_{GSQ} \\approx -1{,}51\\text{ V}$", pts: 1.25 },
          { text: "Tính đúng $I_{DQ} \\approx 3{,}11\\text{ mA}, V_{DS} \\approx 8{,}23\\text{ V}$", pts: 0.75 }
        ]
      },
      {
        id: "e2q3", pts: 2.5,
        title: "Câu 3 (2,5 điểm) — Mạch ổn áp nối tiếp BJT + Zener",
        promptHtml: R`
          ${LKDT_SVG.zener_bjt}
          <p>Cho mạch ổn áp BJT + Zener như hình vẽ: $U_1 = 18\text{ V}$, $U_z = 10\text{ V}$, $R_1 = 400\ \Omega$, $R_E = 10\text{ k}\Omega$, $R_t = 186\ \Omega$, $\beta = 49$, $U_{BE} = 0{,}7\text{ V}$. Tính $U_2$ và dòng $I_z$ khi hở tải và khi có tải.</p>
        `,
        solutionHtml: R`
          <p>$U_2 = U_z - U_{BE} = 9{,}3\text{ V}$; $I_{R1} = \dfrac{18 - 10}{400} = 20\text{ mA}$.</p>
          <p>• Hở tải: $I_E = I_{RE} = \dfrac{9{,}3}{10000} = 0{,}93\text{ mA} \Rightarrow I_B = \dfrac{0{,}93}{50} = 0{,}0186\text{ mA} \Rightarrow I_z \approx 19{,}98\text{ mA}$.</p>
          <p>• Có tải: $I_{Rt} = \dfrac{9{,}3}{186} = 50\text{ mA} \Rightarrow I_E = 50{,}93\text{ mA} \Rightarrow I_B = \dfrac{50{,}93}{50} \approx 1{,}02\text{ mA} \Rightarrow I_z = 20 - 1{,}02 = 18{,}98\text{ mA}$.</p>
        `,
        rubric: [
          { text: "Tính đúng $U_2 = 9{,}3\\text{ V}, I_{R1} = 20\\text{ mA}$", pts: 0.75 },
          { text: "Tính đúng $I_z \\approx 19{,}98\\text{ mA}$ (hở tải)", pts: 0.75 },
          { text: "Tính đúng $I_z \\approx 18{,}98\\text{ mA}$ (có tải)", pts: 1.0 }
        ]
      },
      {
        id: "e2q4", pts: 2.5,
        title: "Câu 4 (2,5 điểm) — Chỉnh lưu cầu 4 diode",
        promptHtml: R`
          <p>Mạch chỉnh lưu cầu (4 diode lý tưởng) có $U_2 = 15\text{ V}$ ($50\text{ Hz}$), tải $R_t = 50\ \Omega$ (không lọc). Tính $U_{2m}, U_0, I_0$, dòng trung bình qua mỗi diode $I_{D\text{tb}}$ và điện áp ngược cực đại $U_{\text{ngược max}}$.</p>
        `,
        solutionHtml: R`
          $$U_{2m} = 15\sqrt{2} \approx 21{,}21\text{ V}, \qquad U_0 = \frac{2 U_{2m}}{\pi} \approx 13{,}5\text{ V}$$
          $$I_0 = \frac{13{,}5}{50} = 0{,}27\text{ A} = 270\text{ mA}, \qquad I_{D\text{tb}} = \frac{I_0}{2} = 135\text{ mA}, \qquad U_{\text{ngược max}} = U_{2m} \approx 21{,}21\text{ V}$$
        `,
        rubric: [
          { text: "Tính đúng $U_{2m}\\approx 21{,}21\\text{ V}, U_0\\approx 13{,}5\\text{ V}$", pts: 1.25 },
          { text: "Tính đúng $I_0=270\\text{ mA}, I_{D\\text{tb}}=135\\text{ mA}, U_{\\text{ngược max}}\\approx 21{,}21\\text{ V}$", pts: 1.25 }
        ]
      }
    ]
  }
];

/* ==================== TỜ A4 CÔNG THỨC & LÝ THUYẾT (2 MẶT) ==================== */
const LKDT_CHEATSHEET = {
  side1: {
    title: "MẶT 1 – Chương 1, 2 & 3 (Linh kiện, Phân cực BJT/FET, Op-Amp)",
    col1: [
      {
        id: "la1", title: "1. Linh kiện thụ động, Mã màu & Bán dẫn (Ch.1–2)",
        html: R`
          • <b>Tụ $C$:</b> $X_C=\frac{1}{\omega C}$ (chặn DC, qua AC). <b>Cuộn $L$:</b> $X_L=\omega L$. <b>Biến áp:</b> $n=\frac{W_1}{W_2}=\frac{U_1}{U_2}=\frac{I_2}{I_1}$, $Z_1=n^2 Z_2$.<br/>
          • <b>Mã màu 4 vạch:</b> Đen(0) Nâu(1,$\pm 1\%$) Đỏ(2,$\pm 2\%$) Cam(3) Vàng(4) Lục(5) Lam(6) Tím(7) Xám(8) Trắng(9). V3: $\times 10^n$ (Kim $\times 0{,}1$, Bạc $\times 0{,}01$); V4: Kim $\pm 5\%$, Bạc $\pm 10\%$.<br/>
          • <b>Diode:</b> Si $0{,}7\text{V}$, Ge $0{,}3\text{V}$. <b>Zener:</b> đánh thủng ngược giữ $U_z$. <b>BJT:</b> $I_C=\beta I_B, I_E=(\beta+1)I_B$; $V_{CE\text{sat}}\approx 0{,}2\text{V}$.<br/>
          • <b>3 kiểu mắc:</b> <b>EC</b> ($K_u, K_i$ lớn, đảo pha); <b>BC</b> ($R_v$ nhỏ, tần cao); <b>CC</b> ($K_u\approx 1, R_v$ lớn).
        `
      },
      {
        id: "la2", title: "2. Phân cực DC & Tín hiệu nhỏ AC — BJT / Cascode (Dạng 1)",
        html: R`
          • <i>DC:</i> Tụ <b>hở mạch</b>. <b>Hồi tiếp góp ($R_B=R_1+R_2$):</b> $I_B = \dfrac{V_{CC}-V_{BE}}{R_B+(\beta+1)(R_C+R_E)}$; $V_C=V_{CC}-I_E R_C$.<br/>
          • <b>Phân áp 4R:</b> $V_{th}=V_{CC}\frac{R_2}{R_1+R_2}$, $R_{th}=R_1\parallel R_2$, $I_B=\frac{V_{th}-V_{BE}}{R_{th}+(\beta+1)R_E}$, $V_{CE}=V_{CC}-I_C R_C-I_E R_E$.<br/>
          • <b>Ổn định nhiệt:</b> $S=\frac{(1+\beta)(1+R_{th}/R_E)}{1+\beta+R_{th}/R_E}$ ($S$ nhỏ $\Rightarrow$ ổn định). <b>AC:</b> $r_e=\frac{26\text{mV}}{I_E}$, $r_\pi=\beta r_e$.<br/>
          • <b>CE có $C_E$:</b> $A_v=-\frac{R_C\parallel R_L}{r_e}$ ($R_L=Z_{\text{in,sau}}$; $A\parallel B=\frac{AB}{A+B}$), $Z_{\text{in}}=R_{th}\parallel r_\pi=\frac{R_{th}r_\pi}{R_{th}+r_\pi}$, $Z_{\text{out}}=R_C$. <b>Không $C_E$:</b> $A_v\approx-\frac{R_C\parallel R_L}{r_e+R_E}$, $Z_{\text{in}}=R_{th}\parallel\beta(r_e+R_E)$.<br/>
          • <b>CB:</b> $A_v=+\frac{R_C\parallel R_L}{r_e}$, $Z_{\text{in}}=R_E\parallel r_e$. <b>Cascode:</b> $A_v\approx-\frac{R_C}{r_e}$, $Z_{\text{in}}=R_{B2}\parallel R_{B3}\parallel\beta r_e$, $Z_{\text{out}}=R_C$.
          <div class="a4-fig-row">
            <div class="a4-fig">
              <svg viewBox="0 0 150 112" aria-label="BJT hồi tiếp cực góp">
                <text x="96" y="10" text-anchor="middle" class="hl">+VCC</text>
                <line x1="96" y1="13" x2="96" y2="19" class="w"/>
                <rect x="92" y="19" width="8" height="20" class="c"/>
                <text x="104" y="32">RC</text>
                <line x1="96" y1="39" x2="96" y2="52" class="w"/>
                <circle cx="96" cy="45" r="2" class="d"/>
                <polyline points="96,45 46,45 46,64 82,64" class="a"/>
                <rect x="61" y="41" width="20" height="8" class="c"/>
                <text x="71" y="38" text-anchor="middle" class="hl">RB</text>
                <circle cx="88" cy="64" r="13" class="w"/>
                <line x1="82" y1="56" x2="82" y2="72" class="w"/>
                <line x1="82" y1="60" x2="96" y2="52" class="w"/>
                <line x1="82" y1="68" x2="96" y2="76" class="w"/>
                <polygon points="95,75 89,74 92,70" class="d"/>
                <text x="72" y="75" text-anchor="end">B</text>
                <text x="105" y="55">C</text>
                <text x="105" y="77">E</text>
                <line x1="96" y1="76" x2="96" y2="81" class="w"/>
                <rect x="92" y="81" width="8" height="19" class="c"/>
                <text x="104" y="94">RE</text>
                <line x1="96" y1="100" x2="96" y2="105" class="w"/>
                <line x1="89" y1="105" x2="103" y2="105" class="w"/>
                <line x1="92" y1="108" x2="100" y2="108" class="w"/>
                <line x1="94.5" y1="110.5" x2="97.5" y2="110.5" class="w"/>
              </svg>
              <div class="a4-fig-cap">Hồi tiếp cực góp</div>
            </div>
            <div class="a4-fig">
              <svg viewBox="0 0 150 112" aria-label="BJT phân áp 4 điện trở">
                <text x="75" y="10" text-anchor="middle" class="hl">+VCC</text>
                <line x1="42" y1="14" x2="106" y2="14" class="w"/>
                <line x1="42" y1="14" x2="42" y2="21" class="w"/>
                <rect x="38" y="21" width="8" height="20" class="c"/>
                <text x="34" y="34" text-anchor="end">R1</text>
                <line x1="42" y1="41" x2="42" y2="77" class="w"/>
                <circle cx="42" cy="64" r="2" class="d"/>
                <line x1="42" y1="64" x2="88" y2="64" class="a"/>
                <rect x="38" y="77" width="8" height="20" class="c"/>
                <text x="34" y="90" text-anchor="end">R2</text>
                <line x1="42" y1="97" x2="42" y2="105" class="w"/>
                <line x1="106" y1="14" x2="106" y2="21" class="w"/>
                <rect x="102" y="21" width="8" height="20" class="c"/>
                <text x="114" y="34">RC</text>
                <line x1="106" y1="41" x2="106" y2="52" class="w"/>
                <circle cx="98" cy="64" r="13" class="w"/>
                <line x1="92" y1="56" x2="92" y2="72" class="w"/>
                <line x1="92" y1="60" x2="106" y2="52" class="w"/>
                <line x1="92" y1="68" x2="106" y2="76" class="w"/>
                <polygon points="105,75 99,74 102,70" class="d"/>
                <line x1="106" y1="76" x2="106" y2="81" class="w"/>
                <rect x="102" y="81" width="8" height="19" class="c"/>
                <text x="114" y="94">RE</text>
                <line x1="106" y1="100" x2="106" y2="105" class="w"/>
                <line x1="35" y1="105" x2="113" y2="105" class="w"/>
                <line x1="69" y1="108" x2="79" y2="108" class="w"/>
                <line x1="72" y1="110.5" x2="76" y2="110.5" class="w"/>
              </svg>
              <div class="a4-fig-cap">Phân áp 4 điện trở</div>
            </div>
          </div>
        `
      },
      {
        id: "la3", title: "3. Phân cực DC & AC tín hiệu nhỏ — JFET / MOS (Dạng 2)",
        html: R`
          • <b>Đặc trưng:</b> $I_G \approx 0$. <b>Shockley:</b> $I_D = I_{DSS}\left(1-\frac{V_{GS}}{V_P}\right)^2$. <b>E-MOS:</b> $I_D=k(V_{GS}-V_{th})^2$.<br/>
          • <b>Phân áp:</b> $V_G=V_{DD}\frac{R_2}{R_1+R_2}$, $V_{GS}=V_G-I_D R_S$. <b>Tự phân cực:</b> $V_G=0 \Rightarrow V_{GS}=-I_D R_S$.<br/>
          • <b>Chọn nghiệm:</b> $V_P < V_{GSQ} \le 0$ và $0 < I_{DQ} \le I_{DSS}$; $V_{DS}=V_{DD}-I_D(R_D+R_S)$.<br/>
          • <b>AC (CS có $C_S$):</b> $g_{m0}=\frac{2I_{DSS}}{|V_P|}$, $g_m=g_{m0}\left(1-\frac{V_{GSQ}}{V_P}\right)$, $Z_{\text{in}}=R_G$, $Z_{\text{out}}=R_D$, $A_v=-g_m(R_D\parallel Z_{\text{in,sau}})$ với $R_D\parallel Z_{\text{in,sau}}=\dfrac{R_D\cdot Z_{\text{in,sau}}}{R_D+Z_{\text{in,sau}}}$ (tầng cuối hở tải: $=R_D$).<br/>
          • <b>CS không $C_S$:</b> $A_v=\frac{-g_m R_D}{1+g_m R_S}$. <b>CD:</b> $A_v\approx 1, Z_{\text{out}}\approx\frac{1}{g_m}$. <b>2 tầng:</b> $A_v=A_{v1}A_{v2}$; $V_o=A_v V_i$; $\text{dB}=20\log|A_v|$.
          <div class="a4-fig-row">
            <div class="a4-fig">
              <svg viewBox="0 0 150 110" aria-label="JFET phân áp">
                <text x="75" y="10" text-anchor="middle" class="hl">+VDD</text>
                <line x1="42" y1="14" x2="106" y2="14" class="w"/>
                <line x1="42" y1="14" x2="42" y2="21" class="w"/>
                <rect x="38" y="21" width="8" height="20" class="c"/>
                <text x="34" y="34" text-anchor="end">R1</text>
                <line x1="42" y1="41" x2="42" y2="75" class="w"/>
                <circle cx="42" cy="63" r="2" class="d"/>
                <line x1="42" y1="63" x2="92" y2="63" class="a"/>
                <polygon points="92,63 86,60 86,66" class="d"/>
                <text x="67" y="59" text-anchor="middle" class="hl">IG=0</text>
                <rect x="38" y="75" width="8" height="20" class="c"/>
                <text x="34" y="88" text-anchor="end">R2</text>
                <line x1="42" y1="95" x2="42" y2="103" class="w"/>
                <line x1="106" y1="14" x2="106" y2="21" class="w"/>
                <rect x="102" y="21" width="8" height="20" class="c"/>
                <text x="114" y="34">RD</text>
                <line x1="106" y1="41" x2="106" y2="54" class="w"/>
                <circle cx="99" cy="63" r="12" class="w"/>
                <line x1="93" y1="53" x2="93" y2="73" class="w"/>
                <polyline points="93,54 106,54" class="w"/>
                <polyline points="93,72 106,72" class="w"/>
                <line x1="106" y1="72" x2="106" y2="78" class="w"/>
                <rect x="102" y="78" width="8" height="18" class="c"/>
                <text x="114" y="90">RS</text>
                <line x1="106" y1="96" x2="106" y2="103" class="w"/>
                <line x1="35" y1="103" x2="113" y2="103" class="w"/>
                <line x1="69" y1="106" x2="79" y2="106" class="w"/>
                <line x1="72" y1="108.5" x2="76" y2="108.5" class="w"/>
              </svg>
              <div class="a4-fig-cap">JFET phân áp (VG ≠ 0)</div>
            </div>
            <div class="a4-fig">
              <svg viewBox="0 0 150 110" aria-label="JFET tự phân cực">
                <text x="98" y="10" text-anchor="middle" class="hl">+VDD</text>
                <line x1="98" y1="14" x2="98" y2="21" class="w"/>
                <rect x="94" y="21" width="8" height="20" class="c"/>
                <text x="106" y="34">RD</text>
                <line x1="98" y1="41" x2="98" y2="54" class="w"/>
                <circle cx="91" cy="63" r="12" class="w"/>
                <line x1="85" y1="53" x2="85" y2="73" class="w"/>
                <polyline points="85,54 98,54" class="w"/>
                <polyline points="85,72 98,72" class="w"/>
                <line x1="46" y1="63" x2="84" y2="63" class="a"/>
                <polygon points="84,63 78,60 78,66" class="d"/>
                <text x="63" y="58" text-anchor="middle" class="hl">VG=0</text>
                <line x1="46" y1="63" x2="46" y2="75" class="w"/>
                <rect x="42" y="75" width="8" height="20" class="c"/>
                <text x="38" y="88" text-anchor="end">RG</text>
                <line x1="46" y1="95" x2="46" y2="103" class="w"/>
                <line x1="98" y1="72" x2="98" y2="78" class="w"/>
                <rect x="94" y="78" width="8" height="18" class="c"/>
                <text x="106" y="90">RS</text>
                <line x1="98" y1="96" x2="98" y2="103" class="w"/>
                <line x1="39" y1="103" x2="106" y2="103" class="w"/>
                <line x1="67" y1="106" x2="77" y2="106" class="w"/>
                <line x1="70" y1="108.5" x2="74" y2="108.5" class="w"/>
              </svg>
              <div class="a4-fig-cap">JFET tự phân cực (VG = 0)</div>
            </div>
          </div>
        `
      }
    ],
    col2: [
      {
        id: "la4", title: "4. Mạch Op-Amp lý tưởng (Dạng 3)",
        html: R`
          • <b>2 nguyên tắc vàng:</b> $I_+ = I_- = 0$; có hồi tiếp âm $\Rightarrow U_+ = U_-$.<br/>
          <table class="a4-table">
            <tr><th>Cấu trúc mạch</th><th>Biểu thức $U_{ra}$</th></tr>
            <tr><td>Lặp điện áp (Buffer)</td><td>$U_{ra} = U_v$</td></tr>
            <tr><td>KĐ đảo</td><td>$U_{ra} = -\dfrac{R_f}{R_1}U_v$</td></tr>
            <tr><td>KĐ không đảo</td><td>$U_{ra} = \left(1+\dfrac{R_f}{R_1}\right)U_v$</td></tr>
            <tr><td>Cộng đảo</td><td>$U_{ra} = -R_f\left(\dfrac{U_1}{R_a}+\dfrac{U_2}{R_b}\right)$</td></tr>
            <tr><td>Trừ cân bằng ($R_2/R_1=R_4/R_3$)</td><td>$U_{ra} = \dfrac{R_2}{R_1}(U_2 - U_1)$</td></tr>
            <tr><td>Tích phân / Vi phân</td><td>$-\frac{1}{RC}\int U_v dt$ &nbsp;/&nbsp; $-RC\frac{dU_v}{dt}$</td></tr>
          </table>
          • <i>Nhiều tầng:</i> Tính từ trái sang phải; $R$ nối tiếp cửa $(+)$ không sụt áp ($I_+=0$). <b>Chú ý:</b> nếu $R_3$ nối tiếp $R_4$ vào cửa $(-)$ (đất ảo $0\text{V}$) thì $R_3, R_4$ tạo cầu phân áp $U_{+}=U_1\frac{R_4}{R_3+R_4}$!
          <div class="a4-fig-row">
            <div class="a4-fig">
              <svg viewBox="0 0 160 88" aria-label="Op-Amp khuếch đại đảo">
                <text x="12" y="45" text-anchor="middle" class="hl">Uv</text>
                <line x1="21" y1="42" x2="29" y2="42" class="w"/>
                <rect x="29" y="38" width="22" height="8" class="c"/>
                <text x="40" y="34" text-anchor="middle">R1</text>
                <line x1="51" y1="42" x2="72" y2="42" class="w"/>
                <circle cx="62" cy="42" r="2" class="d"/>
                <polyline points="62,42 62,16 132,16 132,50" class="a"/>
                <rect x="85" y="12" width="24" height="8" class="c"/>
                <text x="97" y="9" text-anchor="middle" class="hl">Rf</text>
                <polygon points="72,30 72,70 112,50" class="c"/>
                <text x="76" y="45">−</text>
                <text x="76" y="61">+</text>
                <polyline points="72,58 58,58 58,76" class="w"/>
                <line x1="51" y1="76" x2="65" y2="76" class="w"/>
                <line x1="54" y1="79" x2="62" y2="79" class="w"/>
                <line x1="56.5" y1="81.5" x2="59.5" y2="81.5" class="w"/>
                <line x1="112" y1="50" x2="142" y2="50" class="w"/>
                <circle cx="132" cy="50" r="2" class="d"/>
                <text x="148" y="53" text-anchor="middle" class="hl">Ura</text>
              </svg>
              <div class="a4-fig-cap">KĐ đảo (Uv vào cửa −)</div>
            </div>
            <div class="a4-fig">
              <svg viewBox="0 0 160 88" aria-label="Op-Amp khuếch đại không đảo">
                <text x="15" y="68" text-anchor="middle" class="hl">Uv</text>
                <polyline points="24,65 60,65 60,59 72,59" class="a"/>
                <polygon points="72,29 72,71 112,50" class="c"/>
                <text x="76" y="44">−</text>
                <text x="76" y="62">+</text>
                <polyline points="72,41 58,41 58,16 132,16 132,50" class="a"/>
                <rect x="85" y="12" width="24" height="8" class="c"/>
                <text x="97" y="9" text-anchor="middle" class="hl">Rf</text>
                <circle cx="58" cy="41" r="2" class="d"/>
                <line x1="58" y1="41" x2="50" y2="41" class="w"/>
                <rect x="28" y="37" width="22" height="8" class="c"/>
                <text x="39" y="33" text-anchor="middle">R1</text>
                <polyline points="28,41 18,41 18,50" class="w"/>
                <line x1="12" y1="50" x2="24" y2="50" class="w"/>
                <line x1="14.5" y1="53" x2="21.5" y2="53" class="w"/>
                <line x1="16.5" y1="55.5" x2="19.5" y2="55.5" class="w"/>
                <line x1="112" y1="50" x2="142" y2="50" class="w"/>
                <circle cx="132" cy="50" r="2" class="d"/>
                <text x="148" y="53" text-anchor="middle" class="hl">Ura</text>
              </svg>
              <div class="a4-fig-cap">KĐ không đảo (Uv vào cửa +)</div>
            </div>
          </div>
        `
      },
      {
        id: "la5", title: "5. Hồi tiếp âm & KĐ Công suất (Dạng 4)",
        html: R`
          • <b>Hồi tiếp âm:</b> $K_{ht}=\dfrac{K}{1+\beta K}$ (ổn định $K$, tăng $BW$, giảm méo &amp; nhiễu).<br/>
          • <b>KĐCS đẩy-kéo chế độ B (OTL nguồn đơn $+E$):</b><br/>
          &nbsp;&nbsp;– $P_{ra} = \dfrac{U_{rm}I_{cm}}{2} = \dfrac{I_{cm}^2 R_r}{2} \Rightarrow I_{cm}=\sqrt{\dfrac{2P_{ra}}{R_r}}$, $U_{rm}=I_{cm}R_r$.<br/>
          &nbsp;&nbsp;– $U_{CE0} = U_{rm} + U_{\text{dư}}$; &nbsp; $E = 2U_{CE0}$ (nguồn đối xứng: $E_c = U_{CE0}$).<br/>
          &nbsp;&nbsp;– $P_0 = \dfrac{E}{\pi}I_{cm}$; &nbsp; $\eta = \dfrac{P_{ra}}{P_0} \le \dfrac{\pi}{4}\approx 78{,}5\%$; &nbsp; $I_{bm}=\dfrac{I_{cm}}{\beta_{\min}}$.<br/>
          &nbsp;&nbsp;– Tiêu tán cực đại 1 BJT: $P_{c1\max} = \dfrac{U_{CE0}^2}{\pi^2 R_r}$ (tại $U_{rm}=\frac{2}{\pi}U_{CE0}$).
          <div class="a4-fig-row single">
            <div class="a4-fig">
              <svg viewBox="0 0 260 96" aria-label="Mạch khuếch đại công suất đẩy kéo OTL nguồn đơn">
                <text x="112" y="10" text-anchor="middle" class="hl">+E (2·UCE0)</text>
                <line x1="112" y1="13" x2="112" y2="21" class="w"/>
                <!-- T1 NPN -->
                <circle cx="105" cy="30" r="11" class="w"/>
                <line x1="100" y1="23" x2="100" y2="37" class="w"/>
                <line x1="100" y1="26" x2="112" y2="21" class="w"/>
                <line x1="100" y1="34" x2="112" y2="40" class="w"/>
                <polygon points="111,39 106,38.5 108,35" class="d"/>
                <text x="122" y="33">T1 (NPN)</text>
                <!-- Input uv -->
                <text x="26" y="51" text-anchor="middle" class="hl">uv</text>
                <line x1="36" y1="48" x2="76" y2="48" class="a"/>
                <circle cx="76" cy="48" r="2" class="d"/>
                <polyline points="76,48 76,30 100,30" class="w"/>
                <polyline points="76,48 76,66 100,66" class="w"/>
                <!-- Midpoint E1-E2 -->
                <line x1="112" y1="40" x2="112" y2="56" class="w"/>
                <circle cx="112" cy="48" r="2" class="d"/>
                <!-- T2 PNP -->
                <circle cx="105" cy="66" r="11" class="w"/>
                <line x1="100" y1="59" x2="100" y2="73" class="w"/>
                <line x1="100" y1="62" x2="112" y2="56" class="w"/>
                <polygon points="101,61.5 106,61 104,57.5" class="d"/>
                <line x1="100" y1="70" x2="112" y2="76" class="w"/>
                <text x="122" y="70">T2 (PNP)</text>
                <line x1="112" y1="76" x2="112" y2="86" class="w"/>
                <!-- Coupling C + Load Rr -->
                <line x1="112" y1="48" x2="176" y2="48" class="a"/>
                <line x1="176" y1="41" x2="176" y2="55" class="w"/>
                <line x1="181" y1="41" x2="181" y2="55" class="w"/>
                <text x="178" y="37" text-anchor="middle">C</text>
                <line x1="181" y1="48" x2="214" y2="48" class="a"/>
                <line x1="214" y1="48" x2="214" y2="56" class="w"/>
                <rect x="210" y="56" width="8" height="22" class="c"/>
                <text x="223" y="70" class="hl">Rr</text>
                <line x1="214" y1="78" x2="214" y2="86" class="w"/>
                <!-- Ground rail -->
                <line x1="104" y1="86" x2="222" y2="86" class="w"/>
                <line x1="158" y1="89" x2="168" y2="89" class="w"/>
                <line x1="161" y1="92" x2="165" y2="92" class="w"/>
              </svg>
              <div class="a4-fig-cap">Mạch KĐCS đẩy-kéo OTL nguồn đơn (+E) — T1 đẩy nửa dương, T2 kéo nửa âm</div>
            </div>
          </div>
        `
      }
    ]
  },
  side2: {
    title: "MẶT 2 – Chương 4, 5, 6 & 7 (Dao động, Điều chế, ADC/DAC, Nguồn & Ổn áp)",
    col1: [
      {
        id: "la6", title: "6. Mạch tạo dao động điều hòa (Ch.4 — Dạng 5)",
        html: R`
          • <b>Barkhausen:</b> $|K\beta| \ge 1$ và $\varphi_K + \varphi_\beta = 2n\pi$ (hồi tiếp dương).<br/>
          • <b>Cầu Wien (RC):</b> $f_0 = \frac{1}{2\pi RC} \Rightarrow C=\frac{1}{2\pi f_0 R}$; &nbsp; $K_u = 1+\frac{R_N}{R_1} \ge 3 \Leftrightarrow R_N \ge 2R_1$.<br/>
          &nbsp;&nbsp;– <i>Diode $D_1, D_2$ song song ngược với $R_N$:</i> tự giảm $K_u \to 3$ khi biên độ lớn $\Rightarrow$ <b>ổn định biên độ &amp; giảm méo sin</b>.<br/>
          • <b>Di pha RC (3 khâu):</b> $C$ nối tiếp $R$ song song: $f_0 = \frac{1}{2\pi RC\sqrt{6}}$; ($R$ nối tiếp $C$ song song: $f_0 = \frac{\sqrt{6}}{2\pi RC}$); $|K_u| \ge 29$; <b>FET:</b> $g_m(R_D\parallel r_{ds}) \ge 29$.<br/>
          • <b>3 điểm LC:</b> $f_0 = \frac{1}{2\pi\sqrt{L_{td}C_{td}}} \Rightarrow C=\frac{1}{(2\pi f_0)^2 L_{td}}$. <i>Colpitts:</i> $C_{td}=\frac{C_1C_2}{C_1+C_2}$; <i>Hartley:</i> $L_{td}=L_1+L_2$.<br/>
          • <b>Thạch anh:</b> $Q$ cực lớn $\Rightarrow$ ổn định tần số rất cao.
          <div class="a4-fig-row single">
            <div class="a4-fig">
              <svg viewBox="0 0 260 98" aria-label="Mạch dao động Cầu Wien">
                <!-- Op-Amp -->
                <polygon points="104,24 104,64 144,44" class="c"/>
                <text x="108" y="39">−</text>
                <text x="108" y="55">+</text>
                <!-- Negative feedback Rf, R1 -->
                <polyline points="104,35 84,35 84,12 162,12 162,44" class="w"/>
                <rect x="114" y="8" width="22" height="8" class="c"/>
                <text x="125" y="7" text-anchor="middle">Rf</text>
                <circle cx="84" cy="35" r="2" class="d"/>
                <polyline points="84,35 56,35 56,42" class="w"/>
                <rect x="52" y="42" width="8" height="20" class="c"/>
                <text x="48" y="55" text-anchor="end">R1</text>
                <line x1="56" y1="62" x2="56" y2="88" class="w"/>
                <!-- Output -->
                <line x1="144" y1="44" x2="232" y2="44" class="w"/>
                <circle cx="162" cy="44" r="2" class="d"/>
                <circle cx="218" cy="44" r="2" class="d"/>
                <text x="244" y="47" text-anchor="middle" class="hl">Ura</text>
                <!-- Positive feedback: series R-C -->
                <polyline points="218,44 218,74 188,74" class="a"/>
                <rect x="166" y="70" width="22" height="8" class="c"/>
                <text x="177" y="67" text-anchor="middle" class="hl">R</text>
                <line x1="166" y1="74" x2="152" y2="74" class="a"/>
                <line x1="152" y1="68" x2="152" y2="80" class="w"/>
                <line x1="147" y1="68" x2="147" y2="80" class="w"/>
                <text x="149" y="65" text-anchor="middle" class="hl">C</text>
                <polyline points="147,74 90,74 90,53 104,53" class="a"/>
                <circle cx="114" cy="74" r="2" class="d"/>
                <circle cx="90" cy="74" r="2" class="d"/>
                <!-- Parallel R || C to GND -->
                <line x1="90" y1="74" x2="90" y2="78" class="w"/>
                <rect x="86" y="78" width="8" height="10" class="c"/>
                <text x="82" y="86" text-anchor="end">R</text>
                <line x1="114" y1="74" x2="114" y2="80" class="w"/>
                <line x1="108" y1="80" x2="120" y2="80" class="w"/>
                <line x1="108" y1="84" x2="120" y2="84" class="w"/>
                <text x="123" y="86">C</text>
                <line x1="114" y1="84" x2="114" y2="88" class="w"/>
                <!-- Ground rail -->
                <line x1="48" y1="88" x2="126" y2="88" class="w"/>
                <line x1="82" y1="91" x2="92" y2="91" class="w"/>
                <line x1="85" y1="94" x2="89" y2="94" class="w"/>
              </svg>
              <div class="a4-fig-cap">Dao động Cầu Wien — Hồi tiếp dương R-C nối tiếp &amp; R∥C (f0 = 1/2πRC, Rf ≥ 2R1)</div>
            </div>
          </div>
        `
      },
      {
        id: "la7", title: "7. Biến đổi tần số & Chuyển đổi DAC / ADC (Ch.5–6)",
        html: R`
          • <b>AM/FM/Trộn tần:</b> $BW_{AM}=2F_{\max}$; $BW_{FM}\approx 2(\Delta f+F_{\max})$; $f_{tr}=|f_{nd}-f_{TH}|$.<br/>
          • <b>DAC trọng số ($R,2R,4R,8R$):</b> $U_A = -U_{ch}\frac{R_N}{2^{N-1}R}\cdot D$; $|1\,U_{\text{LSB}}|=U_{ch}\frac{R_N}{2^{N-1}R}$; $U_{FS}=(2^N-1)U_{\text{LSB}}$.<br/>
          • <b>Thang $R\text{–}2R$:</b> $U_A=-U_{ch}\frac{R_N}{R}\frac{D}{2^N}$. <b>DA806 (8-bit):</b> $I_{\text{ref}}=\frac{U_{\text{REF}}}{R_{14}}$, $1\,U_{\text{LSB}}=\frac{I_{\text{ref}}R_N}{256}$, $U_{FS}=255\,U_{\text{LSB}}$.<br/>
          • <b>AD tiệm cận / đếm xung ($N$ bit):</b> $\Delta U=\frac{U_{A\max}}{2^N-1}$ (thử từ MSB hoặc dừng khi $U_M \ge U_A$).<br/>
          • <b>Lấy mẫu &amp; độ rộng bit:</b> $f_{s\min}=2f_{\max}$; lớn hơn $p\% \Rightarrow f_s=(1+p)f_{s\min}$; $T_s=\frac{1}{f_s}$; $T_b=\frac{T_s}{N}$.<br/>
          • <b>Kiến trúc ADC:</b> <i>Flash</i> ($2^n-1$ so sánh, nhanh nhất), <i>SAR</i> ($n$ nhịp), <i>2 sườn</i> (chống nhiễu tốt).
        `
      }
    ],
    col2: [
      {
        id: "la8", title: "8. Chỉnh lưu & Mạch lọc nguồn (Ch.7)",
        html: R`
          <table class="a4-table">
            <tr><th>Mạch (không lọc)</th><th>$U_0$</th><th>$U_{\text{ngược max}}$</th><th>$f_{\text{gợn}}$</th></tr>
            <tr><td>Nửa chu kỳ (1 D)</td><td>$\frac{U_{2m}}{\pi}\approx 0{,}45 U_2$</td><td>$U_{2m}$</td><td>$f$</td></tr>
            <tr><td>2 nửa CK (2 D)</td><td>$\frac{2U_{2m}}{\pi}\approx 0{,}9 U_2$</td><td>$2U_{2m}$</td><td>$2f$</td></tr>
            <tr><td>Cầu (4 D)</td><td>$\frac{2U_{2m}}{\pi}\approx 0{,}9 U_2$</td><td>$U_{2m}$</td><td>$2f$</td></tr>
          </table>
          • Với diode Si ($U_D=0{,}7\text{V}$): cầu trừ $2U_D$ vào $U_{2m}$; 2 diode trừ $1U_D$.<br/>
          • Dòng trung bình mỗi diode (cầu/2D): $I_{D\text{tb}} = I_0 / 2$.<br/>
          • <b>Lọc tụ $C$:</b> $U_0 \approx U_{2m} - \frac{I_0}{4fC}$ (cả chu kỳ); chọn $R_t C \gg T/2$.
          <div class="a4-fig-row single">
            <div class="a4-fig">
              <svg viewBox="0 0 260 80" aria-label="Chỉnh lưu cầu 4 diode và lọc tụ C">
                <!-- AC input U2 -->
                <circle cx="24" cy="40" r="11" class="c"/>
                <path d="M19,40 Q21.5,35 24,40 T29,40" class="w"/>
                <text x="24" y="23" text-anchor="middle" class="hl">U2 (~)</text>
                <polyline points="35,34 62,34 62,14 102,14" class="w"/>
                <polyline points="35,46 62,46 62,66 102,66" class="w"/>
                <!-- Bridge diamond -->
                <polygon points="102,14 134,40 102,66 70,40" class="a"/>
                <text x="102" y="43" text-anchor="middle" class="hl">Cầu 4D</text>
                <circle cx="102" cy="14" r="2" class="d"/>
                <circle cx="102" cy="66" r="2" class="d"/>
                <circle cx="134" cy="40" r="2" class="d"/>
                <circle cx="70" cy="40" r="2" class="d"/>
                <!-- + output rail from right vertex, - rail from left vertex -->
                <polyline points="134,40 154,40 154,18 228,18" class="w"/>
                <polyline points="70,40 54,40 54,74 228,74" class="w"/>
                <!-- Filter capacitor C -->
                <line x1="176" y1="18" x2="176" y2="42" class="w"/>
                <line x1="168" y1="42" x2="184" y2="42" class="w"/>
                <line x1="168" y1="47" x2="184" y2="47" class="w"/>
                <line x1="176" y1="47" x2="176" y2="74" class="w"/>
                <text x="187" y="48">C</text>
                <!-- Load Rt -->
                <line x1="214" y1="18" x2="214" y2="32" class="w"/>
                <rect x="210" y="32" width="8" height="24" class="c"/>
                <line x1="214" y1="56" x2="214" y2="74" class="w"/>
                <text x="223" y="47" class="hl">Rt</text>
                <text x="236" y="21" class="hl">+</text>
                <text x="242" y="48" class="hl">U0</text>
                <text x="236" y="76">−</text>
              </svg>
              <div class="a4-fig-cap">Chỉnh lưu cầu 4 Diode + Tụ lọc C (trừ 2·UD, tần số gợn 2f)</div>
            </div>
          </div>
        `
      },
      {
        id: "la9", title: "9. Mạch Ổn áp nối tiếp BJT + Zener (Dạng 6)",
        html: R`
          • <b>Zener dẫn ($U_1 > U_z$):</b> $U_2 = U_z - U_{BE}$; &nbsp; $I_{R1} = \frac{U_1 - U_z}{R_1}$.<br/>
          • <b>Nút E &amp; B:</b> Hở tải: $I_E = \frac{U_2}{R_E}$; Có tải $R_t$: $I_E = \frac{U_2}{R_E} + \frac{U_2}{R_t}$; $I_B = \frac{I_E}{\beta + 1} \Rightarrow \mathbf{I_z = I_{R1} - I_B}$.<br/>
          • <b>Khi $U_1 \le U_z$ (Zener ngắt, $I_z = 0$, hết ổn áp):</b> Đặt $R = R_E \parallel R_t \Rightarrow I_B = \frac{U_1 - U_{BE}}{R_1 + (\beta+1)R}$; &nbsp; $U_2 = (\beta+1)I_B R$.<br/>
          • <b>Mẹo đơn vị &amp; Casio:</b> $\text{mA}\cdot\text{k}\Omega = \text{V}$; $\text{mS}\cdot\text{k}\Omega =$ số thuần; đổi BIN$\leftrightarrow$DEC: <code>MENU 3 (Base-N)</code>; nguồn xung $\eta = 80\div 95\%$.
          <div class="a4-fig-row single">
            <div class="a4-fig">
              <svg viewBox="0 0 260 92" aria-label="Mạch ổn áp nối tiếp BJT và Diode Zener">
                <!-- Input U1 -->
                <text x="16" y="21" text-anchor="middle" class="hl">+U1</text>
                <line x1="28" y1="18" x2="108" y2="18" class="w"/>
                <circle cx="56" cy="18" r="2" class="d"/>
                <!-- R1 + Zener branch -->
                <line x1="56" y1="18" x2="56" y2="23" class="w"/>
                <rect x="52" y="23" width="8" height="19" class="c"/>
                <text x="48" y="36" text-anchor="end">R1</text>
                <line x1="56" y1="42" x2="56" y2="57" class="w"/>
                <circle cx="56" cy="49" r="2" class="d"/>
                <!-- Zener symbol pointing UP (reverse biased) -->
                <polygon points="50,69 62,69 56,57" class="c"/>
                <polyline points="49,59 51,57 61,57 63,55" class="a"/>
                <text x="45" y="68" text-anchor="end" class="hl">Dz</text>
                <text x="66" y="68">Uz</text>
                <line x1="56" y1="69" x2="56" y2="82" class="w"/>
                <!-- Base connection to BJT (horizontal pass transistor) -->
                <polyline points="56,49 124,49 124,33" class="a"/>
                <text x="90" y="45" text-anchor="middle" class="hl">IB</text>
                <!-- Pass BJT NPN horizontal -->
                <circle cx="124" cy="24" r="12" class="w"/>
                <line x1="115" y1="31" x2="133" y2="31" class="w"/>
                <line x1="119" y1="31" x2="108" y2="18" class="w"/>
                <line x1="129" y1="31" x2="140" y2="18" class="w"/>
                <polygon points="139,19 133,21 136,24.5" class="d"/>
                <text x="124" y="10" text-anchor="middle">T (NPN)</text>
                <!-- Output U2 rail -->
                <line x1="140" y1="18" x2="226" y2="18" class="w"/>
                <text x="242" y="21" text-anchor="middle" class="hl">+U2</text>
                <!-- RE -->
                <circle cx="176" cy="18" r="2" class="d"/>
                <line x1="176" y1="18" x2="176" y2="38" class="w"/>
                <rect x="172" y="38" width="8" height="22" class="c"/>
                <text x="168" y="53" text-anchor="end">RE</text>
                <line x1="176" y1="60" x2="176" y2="82" class="w"/>
                <!-- Rt -->
                <circle cx="212" cy="18" r="2" class="d"/>
                <line x1="212" y1="18" x2="212" y2="38" class="w"/>
                <rect x="208" y="38" width="8" height="22" class="c"/>
                <text x="221" y="53" class="hl">Rt</text>
                <line x1="212" y1="60" x2="212" y2="82" class="w"/>
                <!-- GND rail -->
                <line x1="48" y1="82" x2="222" y2="82" class="w"/>
                <line x1="130" y1="85" x2="140" y2="85" class="w"/>
                <line x1="133" y1="88" x2="137" y2="88" class="w"/>
              </svg>
              <div class="a4-fig-cap">Ổn áp nối tiếp BJT + Zener — U2 = Uz − UBE, Iz = IR1 − IB</div>
            </div>
          </div>
        `
      }
    ]
  }
};
