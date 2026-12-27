# Clone Everything — Start with 90% done

[English](README.md) · **Tiếng Việt**

<!-- [2026-12-08 12:01 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — mở đầu nói với anh em dev; nhãn "mục tiêu" chuyển xuống phần con số -->
<!-- [2026-12-22 02:28 PM Johnny Chu - Chu Hoàng Anh] KSN — chủ 2026-12-22: "10 phút" / "90% đã xong" là tuyên bố, bỏ (target) / (mục tiêu) -->
**Một tài liệu nghiệp vụ. Một ứng dụng. 10 phút.**

Anh em viết ra doanh nghiệp mình vận hành thế nào, trên một trang, bằng lời thường. Đưa cho Claude Code, Cursor, Codex hay Gemini CLI. Mục tiêu là sau 10 phút anh em có một ứng dụng doanh nghiệp chạy được, có kiểm thử, dựng trên Open Backend chứ không phải từ một thư mục trống.

Anh em vẫn là người cầm lái: tài liệu là của anh em, mã là của anh em, cơ sở dữ liệu chạy trên máy chủ của anh em. Agent chỉ tốn thời gian và token vào quy tắc nghiệp vụ riêng, vì đăng nhập, phân quyền, danh mục, chứng từ, quy trình duyệt và đồng bộ đã có sẵn. Nghiệp vụ đổi thì sửa một trang tài liệu rồi đóng gói lại, xong.

<!-- opensilk:campaign:start -->
<p align="center"><a href="https://github.com/hoanganh8389/awesome-kill-saas"><img src="https://raw.githubusercontent.com/hoanganh8389/opensilk-growth/main/brand/kill-saas-now.vi.svg" alt="Bỏ SaaS chỉ trong 10 phút, 90% đã xong, nếu bạn muốn." width="720"></a></p>

**Bỏ SaaS chỉ trong 10 phút, 90% đã xong, nếu bạn muốn.**

**Bỏ một SaaS. Làm chủ doanh nghiệp của bạn.**

- **Sở hữu khách hàng** — [Open Cake](https://github.com/hoanganh8389/open-cake).
- **Sở hữu bán hàng** — [Open-Kiot](https://github.com/hoanganh8389/open-kiot) & [Open POS](https://github.com/hoanganh8389/open-pos).
- **Sở hữu số liệu** — [Open-Kế toán](https://github.com/hoanganh8389/open-ketoan).
- **Sở hữu công nghệ** — [Open Backend](https://github.com/hoanganh8389/open-backend).

**Repo này: Thôi xây lại.**

<sub>Bỏ nghĩa là tự chọn dừng thuê bao, sau khi đã chuyển dữ liệu, sao lưu và nghiệm thu. Thấy SaaS vẫn hợp thì cứ giữ.</sub>
<!-- opensilk:campaign:end -->

<!-- opensilk:value:start -->
> **AI có trí thông minh. Silks trao cho AI kinh nghiệm.**
>
> **Agent Less. Build More.** Tại sao phải trả tiền cho AI để giải quyết lại một vấn đề đã được giải quyết?
>
> - **Less Rebuilding:** dùng lại nền tảng Open Backend.
> - **Less Rewriting:** dùng lại năng lực đã có trong Open BA.
> - **Less Rediscovery:** dùng lại tri thức nghiệp vụ qua Silk Thread.
>
> **Repo này — Less Rebuilding:** một tài liệu nghiệp vụ thành app trên nền có sẵn.
>
> [Thử AgentLess Skill](https://github.com/hoanganh8389/agentless-skill#quick-start) · [Open Backend](https://github.com/hoanganh8389/open-backend) · [Open BA](https://bizcity.vn/open-library/) · [Xem benchmark](https://github.com/hoanganh8389/opensilk-benchmarks/blob/main/BENCHMARKS.md)
>
> **Open Backend — Nền tảng backend mã nguồn mở, tự host được, dẫn dắt bằng kinh nghiệm, cho lập trình viên và AI Agent.** Open Neuralese, chuẩn ngữ nghĩa mở giúp agent AI tìm và dùng lại tri thức, năng lực nghiệp vụ, hiện là bản nháp. Sổ đúng. Dữ liệu của mình.
<!-- opensilk:value:end -->

<!-- [2026-12-08 12:15 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — mục 2: nỗi đau, Dual Trust giúp gì, bảng hai trục (chủ 2026-12-08: README không mang câu rào đón nội bộ) -->
## Viết phần mềm bằng AI đã dễ. Nhưng...

AI viết cho anh em một phần mềm bán hàng, hợp đồng hay tài sản trong một buổi chiều. Giao diện đẹp. Tính năng chạy được.

Rồi tới lúc chuẩn bị dùng thật, câu hỏi bắt đầu xuất hiện:

- AI thiết kế cơ sở dữ liệu đã đúng chưa? Có an toàn không?
- Số liệu doanh thu, tồn kho, lợi nhuận có thật sự đúng không?
- Phần mềm thứ hai viết ra có dùng chung khách hàng, mặt hàng, hay lại phải nhập hai lần?
- Nhân viên có thật sự thao tác được không?
- Thêm tính năng mới, AI có làm hỏng tính năng đang chạy tốt không?
- Khi có lỗi, có ai biết lỗi ở đâu và khôi phục thế nào không?
- Một năm sau, anh em (hay AI agent tiếp theo) còn hiểu hệ thống, còn làm chủ nó không?

Viết một phần mềm chạy được đã dễ. **Viết một phần mềm đủ tin cậy để vận hành doanh nghiệp vẫn khó.** Clone Everything bắt đầu từ tài liệu nghiệp vụ của anh em và xây trên một nền móng chung, để mỗi lần làm app không phải giải lại những bài toán đó từ số 0.

### Vì sao cần Dual Trust

AI hiện nay có thể tạo ra một ứng dụng bán hàng rất nhanh. Nhưng ứng dụng chạy được chưa chắc đã tính đúng tồn kho, công nợ, giá vốn và lợi nhuận. Vì vậy mỗi app Clone Everything dựng ra đứng trên hai thứ: **chuẩn kỹ thuật** lấy từ Open Backend Core, và **chuẩn nghiệp vụ** lấy từ Business Specs (tài liệu của anh em, đọc thành BusinessSpec) cùng Open-Kế Toán (sổ kép thật).

| Technical Trust (Open Backend Core) | Business Trust (Business Specs + Open-Kế Toán) |
| --- | --- |
| Bảo mật | Chuẩn nghiệp vụ |
| Toàn vẹn dữ liệu | Đúng số liệu tồn kho |
| Phân quyền | Đúng doanh thu, chi phí |
| An toàn giao dịch | Truy vết chứng từ |
| Khả năng nâng cấp | Đối soát sổ sách |
| Khôi phục hệ thống | Kiểm soát kế toán |
| SelfCheck & SelfFix | Căn cứ báo cáo thuế |

Mỗi app Clone Everything dựng ra đều bắt đầu trên cả hai cột: phần kỹ thuật đi kèm lõi Open Backend, phần nghiệp vụ đến từ tài liệu của anh em và, chỗ nào có tiền đi qua, từ sổ cái Open-Kế Toán. Anh em viết quy tắc; nền móng giữ cho quy tắc đó đúng đã có sẵn. Từng phép kiểm: [Trust Scoreboard](https://github.com/hoanganh8389/open-silk/blob/main/docs/trust/TRUST-SCOREBOARD.md).

### Từng nỗi đau khi vibe code, và Clone Everything làm gì

| Nỗi đau khi vibe code | Giá trị | Clone Everything làm gì |
| --- | --- | --- |
| Không biết AI thiết kế cơ sở dữ liệu đúng chưa | [Chuẩn](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.vi.md#giá-trị) | AI không tự thiết kế từ đầu: bản ghi ánh xạ vào thực thể Open Backend và dữ liệu gốc dùng chung (hợp đồng Entity / Master Data của BusinessSpec). |
| Không biết hệ thống có lỗ hổng bảo mật không | [Chuẩn](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.vi.md#giá-trị) | Đăng nhập, vai trò, phạm vi dữ liệu lấy từ `authz` của Open Backend; "của mình" / "chi nhánh mình" trong tài liệu đặt phạm vi. |
| Demo chạy tốt, đưa vào vận hành lại phát sinh lỗi | [Tin cậy](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.vi.md#giá-trị) | `check` báo chỗ thiếu trong tài liệu trước khi viết code; "xong" nghĩa là mọi bài nghiệm thu `AT-n` trong tài liệu đều đạt. |
| Không biết số liệu có thực sự chính xác không | [Tin cậy](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.vi.md#giá-trị) | Mỗi quy tắc có một ví dụ số liệu thật, thành một bài test. Tiền đi vào sổ kép thật qua accounting kit. |
| Không biết lỗi ở đâu, không biết cách khôi phục | [Tin cậy](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.vi.md#giá-trị) | Mỗi mã `BR-n` / `AT-n` lần được tới code và test; build report ghi lại đã chạy gì, đạt gì, thiếu gì. |
| Viết thêm phần mềm khác nhưng dữ liệu không liên thông | [Liền mạch](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.vi.md#giá-trị) | `connect` kiểm nhiều tài liệu có khớp nhau không: sự kiện, outbox / inbox, định danh chung ([demo chuỗi cung ứng](examples/supply-chain/)). |
| Mỗi phần mềm một bộ danh mục, phải nhập liệu nhiều lần | [Liền mạch](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.vi.md#giá-trị) | Khách hàng, mặt hàng, nhân viên, chi nhánh là dữ liệu gốc Open Backend dùng chung, một định danh xuyên các app. |
| Giao diện đẹp nhưng nhân viên thao tác khó khăn | [Dễ dùng](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.vi.md#giá-trị) | Màn hình dùng khối danh sách, form, chi tiết, nhập / xuất chung của Open Backend thay vì mỗi app một kiểu. |
| Dữ liệu ngày càng nhiều, phần mềm ngày càng chậm | [Mở rộng](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.vi.md#giá-trị) | App chạy trên lõi Open Backend và PostgreSQL thay vì một bộ công nghệ chắp vá; hiệu năng dữ liệu lớn còn đang được đo. |
| Thêm tính năng mới lại làm hỏng tính năng cũ | [Tiến hóa](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.vi.md#giá-trị) | Đổi tài liệu, không đổi code: thêm `BR-n` và `AT-n`, mọi bài nghiệm thu cũ vẫn phải đạt. |
| Đổi AI agent hoặc developer, người mới không hiểu hệ thống | [Tiến hóa](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.vi.md#giá-trị) | Tài liệu nghiệp vụ và BusinessSpec là nguồn sự thật, người và mọi coding agent đều đọc được. |
| AI sửa code liên tục, tốn token và thời gian | [Đơn giản](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.vi.md#giá-trị) | AI chỉ viết quy tắc nghiệp vụ của anh em, phần còn lại dùng lại. Lập kế hoạch trước, anh em duyệt rồi mới xây. |
| Hàng nghìn người cùng viết lại những tính năng giống nhau | [Kế thừa](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.vi.md#giá-trị) | Mỗi build report ghi Open Backend còn thiếu gì, để lõi tốt lên và app sau bắt đầu xa hơn. |
| Thay thế SaaS nhưng lại phụ thuộc nền tảng vibe code | [Tự chủ](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.vi.md#giá-trị) | Coding agent nào cũng được; `docker compose up -d` trên máy chủ của anh em. Mã của mình, CSDL của mình, máy chủ của mình. |

<!-- [2026-12-08 12:01 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — mục 3: nguyên bảng thời gian từ POSITIONING, nhãn "mục tiêu" một lần, số đã đo có ngày và nguồn -->
## Tiết kiệm được bao nhiêu thời gian

Thời gian tới bản chạy được đầu tiên của luồng chính (lưu dữ liệu thật, qua kiểm thử nghiệm thu, chưa phải bản vận hành chính thức). Clone Everything là dòng cuối:

| Loại phần mềm | Từ đầu (ước tính) | Open Backend, chưa dùng skill (mục tiêu) | Open Backend + skill (mục tiêu) |
| --- | --- | --- | --- |
| Kế toán doanh nghiệp | 4–8 tuần | 1–2 tuần | 1–3 ngày |
| Quản lý kho | 2–4 tuần | 3–5 ngày | 4–8 giờ |
| Cửa hàng cầm đồ | 3–5 tuần | khoảng 1 tuần | 1–2 ngày |
| Cửa hàng thời trang, quần áo | 3–6 tuần | khoảng 1 tuần | 1–2 ngày |
| CRM chăm sóc khách hàng | 2–4 tuần | 3–5 ngày | 4–8 giờ |
| Một file Excel thành ứng dụng | 1–2 tuần | 1–2 ngày | 1–2 giờ |
| Một tài liệu nghiệp vụ thành ứng dụng đơn giản | 1–2 tuần | khoảng 1 ngày | 10 phút |

Không gồm: đào tạo nhân viên, nhập dữ liệu ban đầu, tích hợp ngân hàng/thuế/vận chuyển, rà soát của kế toán viên, triển khai máy chủ, kiểm soát an toàn trước khi vận hành thật.


<!-- [2026-12-08 05:50 PM Johnny Chu - Chu Hoàng Anh] README-STANDARD — chủ 2026-12-08: bỏ ghi chú nội bộ, câu gây hoài nghi -->
<sub>Mục tiêu cho phạm vi thông thường. "Bắt đầu với 90% đã hoàn tất" là mục tiêu thiết kế cho phần nền móng dùng lại được. Nguồn và luật trích dẫn: [POSITIONING](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.vi.md#con-số-được-nói-và-cách-nói).</sub>

10 phút đi vào đâu, khi môi trường đã sẵn, `check` báo READY và app nằm trong [danh sách phù hợp](#clone-được-gì):

| Bước | Phút |
| --- | --- |
| 1. Đọc và kiểm tài liệu nghiệp vụ | 1 |
| 2. Sinh BusinessSpec và bài nghiệm thu | 2 |
| 3. Khởi tạo Open Backend và sinh module | 1 |
| 4. Viết logic nghiệp vụ và giao diện | 3 |
| 5. Kiểm thử, tự sửa lỗi | 2 |
| 6. Khởi chạy và kiểm tra kết nối | 1 |
| **Tổng** | **10** |

**Những gì đã đo** (có ngày và nguồn):

- Kiểm tra tin cậy của lõi OpenSilk: **97 / 100**, đạt 26 / 27 phép kiểm, đo ngày 2026-12-07 trên [Trust Scoreboard](https://github.com/hoanganh8389/open-silk/blob/main/docs/trust/TRUST-SCOREBOARD.md).
- Repo này: `node --test` chạy 10 bài kiểm thử, đạt 10 (chạy trên máy, ngày 2026-12-08); các ví dụ được chính các bài đó kiểm là `READY`.
- Benchmark 10 app đo thời gian từ tài liệu tới app chạy được: **dự kiến**: [benchmarks/](benchmarks/README.md), kết quả sẽ đưa lên [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks).

<!-- opensilk:scoreboard:start -->
## Tầm nhìn và bảng chỉ số cho ứng dụng doanh nghiệp do AI xây dựng

**Tầm nhìn:** Bất kỳ ai cũng có thể dùng AI để tự xây dựng và sở hữu phần mềm tin cậy.

**Sứ mệnh:** Dân chủ hoá quyền làm chủ công nghệ, dữ liệu và nghiệp vụ, để con người và AI xây, dùng, thay thế và nâng cấp ứng dụng độc lập như một hệ thống xuyên suốt, tin cậy, tự chủ.

**North Star:** Thời gian và chi phí để biến một ý định nghiệp vụ thành kết quả đúng, an toàn, kiểm chứng được và duy trì được, không phải số dòng code sinh ra.

| Chỉ số North Star | Mục tiêu D90 | Mục tiêu D365 |
| --- | ---: | ---: |
| PE03 · Cost per accepted app reduction | ≥ 40 % | ≥ 60 % |
| PE04 · Time to trusted app reduction | ≥ 50 % | ≥ 70 % |
| AD11 · Organic agent selection rate | ≥ 15 % | ≥ 35 % |
| BR03 · Business reuse rate | ≥ 40 % | ≥ 65 % |
| FW01 · Verified learning conversion | ≥ 75 % | ≥ 95 % |
| FW03 · Known error recurrence | ≤ 15 / 1000 runs | ≤ 4 / 1000 runs |
| TR08 · Context continuity task success | ≥ 90 % | ≥ 98 % |
| AP01 · Repeat adoption | ≥ 35 % | ≥ 60 % |
| AP03 · Verified cross-app agent task rate | ≥ 90 % | ≥ 98 % |

<sub>Mục tiêu D90 và D365. Trạng thái sống, bằng chứng và cả 59 chỉ số: [Bảng chỉ số áp dụng Open Backend](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/scoreboard.vi.md) · chiến lược: [Bizcity Agent-Centric](https://github.com/hoanganh8389/bizcity-platform/blob/main/docs/strategy/BIZCITY-AGENT-CENTRIC-STRATEGY.md).</sub>
<!-- opensilk:scoreboard:end -->

<!-- [2026-12-08 12:01 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — mục 4: ba lệnh chạy được hôm nay, rồi câu lệnh cho agent -->
## Chạy thử với ba lệnh

Cần [Node.js 22.18+](https://nodejs.org), git và một coding agent (Claude Code, Codex, Cursor hoặc Gemini CLI). Docker chỉ cần về sau, khi đưa app lên máy chủ.

```bash
git clone https://github.com/hoanganh8389/clone-everything.git
node clone-everything/cli.ts install-skill --project my-app      # chép skill vào my-app/.claude và my-app/.agents
node clone-everything/cli.ts new my-app/business-doc.md          # mẫu tài liệu một trang
```

Anh em điền `my-app/business-doc.md` bằng lời thường (ví dụ đầy đủ: [examples/contract-management.md](examples/contract-management.md)), chạy `node clone-everything/cli.ts check my-app/business-doc.md` tới khi báo `READY`, rồi mở `my-app` trong agent và dán:

```text
Xây ứng dụng trong business-doc.md bằng skill clone-everything.
Lập kế hoạch trước, chờ tôi duyệt. Dùng lại OpenSilk cho mọi thứ trừ quy tắc
nghiệp vụ. Xong = mọi bài nghiệm thu đều đạt.
```

Từng bước, kèm lệnh chạy và triển khai: [hướng dẫn đầy đủ](#demo-từ-tài-liệu-nghiệp-vụ-tới-phần-mềm-chạy-được).

<!-- [2026-12-08 12:01 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — mục 5: những gì đã có, mỗi thứ kèm trạng thái thật và liên kết -->
## Những gì đã có sẵn

Chia việc rất gọn. Trước đây AI viết hết; giờ AI chỉ viết quy tắc của anh em:

| | Vibe coding từ đầu | Clone Everything + Open Backend |
| --- | --- | --- |
| Cơ sở dữ liệu, đăng nhập, phân quyền | AI viết | dùng lại Open Backend Core |
| Khách hàng, nhân viên, mặt hàng, chi nhánh | AI viết | dùng lại dữ liệu gốc |
| Luồng duyệt, chứng từ, API, màn hình, đồng bộ | AI viết | dùng lại |
| **Quy tắc nghiệp vụ của anh em** | AI viết | **AI viết: phần mã mới duy nhất** |
| "Xong chưa?" | bấm thử | các bài nghiệm thu trong tài liệu đạt |

**Trong repo này:**

| Thành phần | Trạng thái | Ở đâu |
| --- | --- | --- |
| Định dạng và mẫu tài liệu nghiệp vụ | đã có | [docs/business-document.md](docs/business-document.md), [templates/business-doc.md](templates/business-doc.md) |
| CLI: `new`, `check`, `spec`, `connect`, `prompt`, `install-skill` | đã có, có test | [cli.ts](cli.ts), [mod.ts](mod.ts), [mod.test.ts](mod.test.ts) |
| Schema BusinessSpec, nghiệm thu, báo cáo dựng | đã có | [contracts/](contracts/) |
| Agent Skill và tài liệu tham chiếu | đã có | [skills/clone-everything/](skills/clone-everything/SKILL.md) |
| Ví dụ: quản lý hợp đồng, bảo trì thiết bị, chuỗi cung ứng (3 app kết nối) | đã có, `READY` trong test | [examples/](examples/) |
| Gói JSR `@opensilk/clone-everything` | dự kiến (đã có workflow phát hành, chưa đăng) | [.github/workflows/publish.yml](.github/workflows/publish.yml) |
| Benchmark 10 app với agent | dự kiến | [benchmarks/](benchmarks/README.md) |

**Bên OpenSilk, những gì app dựng ra dựa vào** (trạng thái kiểm với open-silk `3c79fa6` ngày 2026-12-07):

| Năng lực | Trạng thái | Mã |
| --- | --- | --- |
| Identity Framework (đăng nhập) | đã có | [auth.ts](https://github.com/hoanganh8389/open-silk/blob/main/packages/platform/src/core/auth.ts) |
| Permission Framework | một phần: vai trò và row-level security đã chạy; bộ máy chính sách mới đang chạy song song (shadow) | [roles.ts](https://github.com/hoanganh8389/open-silk/blob/main/packages/platform/src/core/roles.ts) |
| Contact Master và Universal Item Framework (dữ liệu gốc) | đã có | [partner.ts](https://github.com/hoanganh8389/open-silk/blob/main/packages/catalog/src/partner.ts), [item-record.ts](https://github.com/hoanganh8389/open-silk/blob/main/packages/platform/src/core/item-record.ts) |
| Universal Document Framework và Workflow | đã có | [document-spine.ts](https://github.com/hoanganh8389/open-silk/blob/main/packages/platform/src/core/document-spine.ts), [workflow.ts](https://github.com/hoanganh8389/open-silk/blob/main/packages/platform/src/core/workflow.ts) |
| View Framework (danh sách, form, chi tiết) | đã có | [web-shell](https://github.com/hoanganh8389/open-silk/tree/main/packages/web-shell/src) |
| Outbox / Inbox (đồng bộ giữa các app) | đã có | [sync-inbox.ts](https://github.com/hoanganh8389/open-silk/blob/main/packages/platform/src/core/sync-inbox.ts) |
| Audit & Traceability | đã có | [audit.ts](https://github.com/hoanganh8389/open-silk/blob/main/packages/platform/src/core/audit.ts) |
| Ghi nhận kế toán | ở repo riêng: sổ kép nằm ở [open-ketoan](https://github.com/hoanganh8389/open-ketoan); Open Backend giữ hợp đồng ghi sổ | [documents.ts](https://github.com/hoanganh8389/open-silk/blob/main/packages/contracts/src/documents.ts) |

<!-- [2026-12-08 12:01 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — mục 6: skill, mỗi skill kèm "dùng khi" và câu lệnh mẫu -->
## Skill đi cùng

| Skill | Dùng khi | Thử |
| --- | --- | --- |
| [clone-everything](skills/clone-everything/SKILL.md) (repo này) | anh em tả được nghiệp vụ trên một trang và muốn ra app | "Xây ứng dụng trong business-doc.md bằng skill clone-everything. Lập kế hoạch trước." |
| [clone-app](skills/clone-everything/references/clone-app.md) / [clone-repo](skills/clone-everything/references/clone-repo.md) | anh em đang dùng một phần mềm, hoặc có sẵn một repo, và muốn bản của riêng mình | "Viết tài liệu nghiệp vụ từ repo này, rồi dựng bằng clone-everything." |
| [excel-to-anything](https://github.com/hoanganh8389/excel-to-anything) | nghiệp vụ đang nằm trong một file Excel | "Biến sales.xlsx thành app. Cho tôi xem tài liệu nghiệp vụ và câu hỏi còn mở trước." |
| [screenshot-to-anything](https://github.com/hoanganh8389/screenshot-to-anything) | anh em chỉ có ảnh chụp màn hình phần mềm đang thuê | "Dựng lại phần mềm trong ./screenshots thành app của tôi bằng skill screenshot-to-anything." |
| [vibe-to-production](https://github.com/hoanganh8389/vibe-to-production) | anh em đã có app viết cùng AI và cần bằng chứng là tin được | "Kiểm app này bằng vibe-to-production và cho tôi xem báo cáo gate." |
| [opensilk-skills](https://github.com/hoanganh8389/opensilk-skills) | muốn cài mọi skill Open Backend vào agent một lần | `npx skills add hoanganh8389/opensilk-skills` |

Cài riêng skill này: `npx skills add hoanganh8389/clone-everything`, hoặc `install-skill` như trên.

<!-- opensilk:ecosystem:start -->
## Hệ sinh thái Open Backend

| Repo | Vai trò | Giảm việc gì |
| --- | --- | --- |
| [opensilk-skills](https://github.com/hoanganh8389/opensilk-skills) | Danh mục Agent Skills và plugin marketplace cho Claude Code | Less Rewriting |
| [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks) | Bằng chứng: benchmark token và chi phí tái lập được | Less Rediscovery |
| [opensilk-growth](https://github.com/hoanganh8389/opensilk-growth) | Phân phối: tuyên bố giá trị, từ khoá, audit SEO | Less Rewriting |
| [open-agent](https://github.com/hoanganh8389/open-agent) | Cầu nối mỏng cho agent AI: danh tính trên máy và biên nhận có chữ ký, không tài khoản, không gửi dữ liệu (thử nghiệm) | Less Rewriting |
| [awesome-ke-toan](https://github.com/hoanganh8389/awesome-ke-toan) | AI skill cho kế toán Việt Nam (trọng tâm bán lẻ), có kiểm thử và bằng chứng | — |
| [awesome-kill-saas](https://github.com/hoanganh8389/awesome-kill-saas) | Danh sách chạy được: phần mềm mã nguồn mở thay thế và công thức để tự làm chủ một quy trình SaaS | Less Rediscovery |
| [opensilk-agent-kit](https://github.com/hoanganh8389/opensilk-agent-kit) | Bắt đầu ở đây: skill + lõi ghim + công cụ `plan/fetch/verify` | Less Rebuilding |
| [opensilk-erp-kit](https://github.com/hoanganh8389/opensilk-erp-kit) | ERP: bán hàng, mua hàng, kho, kế toán, khách hàng | Less Rebuilding |
| [opensilk-accounting-kit](https://github.com/hoanganh8389/opensilk-accounting-kit) | Phần mềm kế toán, hoặc ghi sổ mọi ứng dụng vào sổ cái thật | Less Rediscovery |
| [opensilk-crm-kit](https://github.com/hoanganh8389/opensilk-crm-kit) | CRM: một contact_id xuyên kênh, hộp thư | Less Rebuilding |
| **clone-everything** (repo này) | Một tài liệu nghiệp vụ → một ứng dụng trong 10 phút | Less Rebuilding |
| [excel-to-anything](https://github.com/hoanganh8389/excel-to-anything) | Một file Excel → một ứng dụng chạy được | Less Rediscovery |
| [screenshot-to-anything](https://github.com/hoanganh8389/screenshot-to-anything) | Ảnh chụp phần mềm đang thuê → ứng dụng của bạn | Less Rebuilding |
| [html-to-anything](https://github.com/hoanganh8389/html-to-anything) | Link artifact Claude → trang web nhớ dữ liệu, gửi được bạn bè | Less Rewriting |
| [vibe-to-production](https://github.com/hoanganh8389/vibe-to-production) | Ứng dụng bạn đã làm cùng AI → bằng chứng sẵn sàng đưa vào sử dụng | Less Rebuilding |
| [agentless-skill](https://github.com/hoanganh8389/agentless-skill) | Skill ra quyết định: chọn đường đơn giản mà an toàn trước, cần mới dùng Open Backend (thử nghiệm) | — |
| [open-backend](https://github.com/hoanganh8389/open-backend) | Open Backend: backend tự host được cho lập trình viên và AI Agent, kèm business framework cho phần mềm liên thông kế toán (`@bizcity/*`) | Less Rebuilding |
| [open-ketoan](https://github.com/hoanganh8389/open-ketoan) | Lõi kế toán (Việt Nam, sổ kép) | Less Rediscovery |
| [open-cake](https://github.com/hoanganh8389/open-cake) | Khung khách hàng (CRM web) | Less Rediscovery |
| [open-kiot](https://github.com/hoanganh8389/open-kiot) | POS bán lẻ cho chuỗi cửa hàng (đã có khung API, máy tính giá; màn bán hàng dự kiến) | Less Rediscovery |
| [open-ba](https://github.com/hoanganh8389/open-ba) | Open BA: thư viện BA mã nguồn mở (bản đồ nghiệp vụ, playbook, tra Silk, scoreboard hằng ngày) | Less Rediscovery |
| [tracking-open-library](https://github.com/hoanganh8389/tracking-open-library) | Website Open BA: plugin WordPress cho bizcity.vn (nhận chỉ đọc, đồng bộ có kiểm, API cho agent) | Less Rewriting |
| [opensilk-pilot](https://github.com/hoanganh8389/opensilk-pilot) | Pilot: điều chuyển hàng giữa hai cửa hàng, dựng bằng Business App Starter | Less Rebuilding |

_Càng nhiều dự án. Càng nhiều Silk. Càng nhiều kinh nghiệm để kế thừa._
<!-- opensilk:ecosystem:end -->

## Demo: từ tài liệu nghiệp vụ tới phần mềm chạy được

Không cần biết lập trình. Chỉ cần biết doanh nghiệp mình vận hành thế nào.

**1. Cài một lần (1 phút).** Cần [Node.js 22.18+](https://nodejs.org), git và một coding agent (Claude Code, Codex, Cursor hoặc Gemini CLI).

```bash
git clone https://github.com/hoanganh8389/clone-everything.git
mkdir my-app
node clone-everything/cli.ts install-skill --project my-app
node clone-everything/cli.ts new my-app/business-doc.md
```

**2. Viết tài liệu nghiệp vụ.** Mở `my-app/business-doc.md`, thay từng chỗ `<…>` bằng lời thường: ai dùng, lưu những gì, hồ sơ đi qua những bước nào, quy tắc nào, và mỗi quy tắc một ví dụ có số liệu thật:

```markdown
- BR-3: Hợp đồng vượt hạn mức phải do Quản lý duyệt.
- AT-3: Cho hạn mức 100.000.000 và hợp đồng 150.000.000,
  khi Kinh doanh gửi duyệt, thì chỉ Quản lý duyệt được (BR-3).
```

Tên mục tiếng Việt dùng được (`## Mục đích`, `## Vai trò`, `## Bản ghi`, `## Quy trình`, `## Quy tắc nghiệp vụ`, `## Kết nối`, `## Nghiệm thu`, `## Ngoài phạm vi`). Ví dụ đầy đủ: [examples/contract-management.md](examples/contract-management.md).

**3. Kiểm tài liệu (vài giây).**

```bash
node clone-everything/cli.ts check my-app/business-doc.md
```

`READY` là đủ để dựng. `NOT READY` chỉ rõ thiếu gì, ở dòng nào. Sửa tài liệu, không sửa mã.

**4. Giao cho agent dựng (10 phút).** Mở `my-app` trong coding agent và dán:

```text
Xây ứng dụng trong business-doc.md bằng skill clone-everything.
Lập kế hoạch trước, chờ tôi duyệt. Dùng lại OpenSilk cho mọi thứ trừ quy tắc
nghiệp vụ. Xong = mọi bài nghiệm thu đều đạt.
```

Agent biến tài liệu thành BusinessSpec, trình kế hoạch, chờ bạn đồng ý, chỉ viết quy tắc nghiệp vụ trên Open Backend, biến từng `AT-n` thành test thật và chạy tới khi đạt hết.

**5. Mở ứng dụng.** Agent khởi chạy ứng dụng, viết `docker-compose.yml` (PostgreSQL + ứng dụng) và báo địa chỉ để mở. Lần sau, khi đã cài [Docker](https://www.docker.com/):

```bash
cd my-app && docker compose up -d     # rồi mở địa chỉ agent đã báo
```

**6. Triển khai.** Chép nguyên thư mục lên bất kỳ máy chủ nào có Docker (VPS, máy chủ văn phòng) và chạy đúng lệnh `docker compose up -d`. Mã của bạn, CSDL của bạn, máy chủ của bạn.

**7. Đổi nghiệp vụ, không đổi mã.** Có quy tắc mới? Thêm `BR-n` và `AT-n` vào tài liệu, bảo agent "áp dụng thay đổi trong business-doc.md". Tài liệu luôn là nguồn sự thật.

## Demo: ba ứng dụng, kết nối từ thiết kế

Ba tài liệu, ba ứng dụng độc lập, một nền Open Backend: [examples/supply-chain/](examples/supply-chain/).

```text
   Tài liệu 1            Tài liệu 2            Tài liệu 3
        │                    │                     │
        ▼                    ▼                     ▼
 ┌──────────────┐    ┌──────────────┐     ┌──────────────┐
 │   Mua hàng   │    │  Quản lý kho │     │   Kế toán    │   ứng dụng độc lập
 └──────┬───────┘    └──────┬───────┘     └──────┬───────┘
        └──── REST API · Transactional Outbox / Inbox ────┘
                            OpenSilk
```

1. App mua hàng tạo đơn đặt hàng và gửi chứng từ (`purchase.order.sent`).
2. App kho nhận chứng từ, thực hiện nhập kho (`inventory.receipt.posted`).
3. App kế toán nhận chứng từ nhập kho và hoá đơn, kiểm chuẩn, ghi sổ.
4. Ba app dùng chung định danh hàng hoá, nhà cung cấp và truy xuất được chuỗi chứng từ.
5. Thử gửi trùng sự kiện, mất kết nối và kết nối trở lại để chứng minh tính tin cậy: vẫn một phiếu nhập, một bút toán.

```bash
node cli.ts connect examples/supply-chain/*.md
```

## BusinessSpec: chín contract

`clone-everything spec` đọc tài liệu thành BusinessSpec ([schema](contracts/business-spec.schema.json)). Mỗi contract **tham chiếu năng lực Open Backend đã có**, không định nghĩa lại những chuẩn mà Core đã có.

| BusinessSpec Contract | Trách nhiệm | Open Backend |
| --- | --- | --- |
| Entity Contract | đối tượng, kiểu dữ liệu, quan hệ | `module` |
| Master Data Contract | identity, authority, reference | `master-data` |
| Document Contract | chứng từ và vòng đời | `documents` |
| Workflow Contract | transition, guard, action | `documents` |
| Permission Contract | vai trò, quyền, phạm vi dữ liệu | `authz` |
| Business Rule Contract | quy tắc và bất biến nghiệp vụ | **ứng dụng: phần duy nhất AI viết** |
| Integration Contract | event, API, inbox / outbox | `sync`, `actions-api` |
| Acceptance Contract | tiêu chuẩn nghiệm thu ([schema](contracts/acceptance.schema.json)) | test của ứng dụng |
| Traceability Contract | truy ngược về tài liệu gốc | mã `BR-n` / `AT-n` trong mã và test |

Kèm báo cáo dựng agent điền cuối cùng: số phút từng bước, test đạt, phần dùng lại, phần Open Backend còn thiếu ([schema](contracts/build-report.schema.json)).

## Clone được gì

| Phần mềm | Khả thi với 10 phút |
| --- | --- |
| Quản lý tài sản, hợp đồng, công việc, phê duyệt | Cao |
| Mua hàng, CRM chuyên ngành, bảo trì thiết bị | Cao với MVP |
| Quản lý kho, sản xuất | Có điều kiện |
| HRM, tính lương | Cần kiểm chứng sâu |

Cũng clone được một phần mềm đang dùng ([clone-app](skills/clone-everything/references/clone-app.md)) hoặc một repo mã nguồn có sẵn ([clone-repo](skills/clone-everything/references/clone-repo.md)): agent viết tài liệu nghiệp vụ từ đó trước. Chỉ clone quy trình và quy tắc, không chép mã, thương hiệu hay dữ liệu của sản phẩm khác.

## Gắn với Open Backend thế nào

Clone Everything không mang framework riêng. Nó giao việc dựng cho kit Open Backend đã có sẵn phần lớn nền móng: [opensilk-agent-kit](https://github.com/hoanganh8389/opensilk-agent-kit) (mặc định), [opensilk-crm-kit](https://github.com/hoanganh8389/opensilk-crm-kit), [opensilk-accounting-kit](https://github.com/hoanganh8389/opensilk-accounting-kit), [opensilk-erp-kit](https://github.com/hoanganh8389/opensilk-erp-kit). Mỗi lần agent phải tự viết một năng lực nền, nó ghi vào báo cáo dựng: Clone Everything tạo ứng dụng → phát hiện thiếu sót của Open Backend → hoàn thiện Core → ứng dụng sau nhanh hơn.

## Giấy phép

[MIT](LICENSE). Mã nguồn Open Backend mà các kit ghim (open-silk, open-cake, open-ketoan) có giấy phép riêng (GPL-2.0-or-later).

<!-- opensilk:footer:start -->
---

## [Bỏ SaaS chỉ trong 10 phút](https://github.com/hoanganh8389/awesome-kill-saas)

**90% đã xong, nếu bạn muốn.**

Bỏ một SaaS. Làm chủ doanh nghiệp của bạn.

- **Sở hữu khách hàng** — [Open Cake](https://github.com/hoanganh8389/open-cake).
- **Sở hữu bán hàng** — [Open-Kiot](https://github.com/hoanganh8389/open-kiot) & [Open POS](https://github.com/hoanganh8389/open-pos).
- **Sở hữu số liệu** — [Open-Kế toán](https://github.com/hoanganh8389/open-ketoan).
- **Sở hữu công nghệ** — [Open Backend](https://github.com/hoanganh8389/open-backend).

Bắt đầu với 90% đã làm sẵn. Hướng tới giảm đến 90% token AI.

Công cụ của chiến dịch: [Clone Everything](https://github.com/hoanganh8389/clone-everything) · [Excel to Anything](https://github.com/hoanganh8389/excel-to-anything) · [Screenshot to Anything](https://github.com/hoanganh8389/screenshot-to-anything) · [HTML to Anything](https://github.com/hoanganh8389/html-to-anything) · [AgentLess](https://github.com/hoanganh8389/agentless-skill).

**[Powered by Open Backend](https://github.com/hoanganh8389/open-backend).**

⭐ [Star Open Backend trên GitHub](https://github.com/hoanganh8389/open-backend) · [Báo lỗi](https://github.com/hoanganh8389/clone-everything/issues) — Được xây dựng công khai bởi nhóm Open Backend.
<!-- opensilk:footer:end -->

<!-- opensilk:contact:start -->
**Liên hệ:** Johnny Chu (Chu Hoàng Anh)

📞 0931576886 · ✉️ [hoanganh.itm@gmail.com](mailto:hoanganh.itm@gmail.com) · [x.com/hlvchu](https://x.com/hlvchu) · [x.com/johnnychubiz](https://x.com/johnnychubiz) · [bizcity.vn](https://bizcity.vn)
<!-- opensilk:contact:end -->
