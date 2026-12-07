# Clone Everything — Start with 90% done

[English](README.md) · **Tiếng Việt**

**Một tài liệu nghiệp vụ. Một ứng dụng. 10 phút.**

<sub>Bắt đầu với 90% đã hoàn tất, chỉ cần bổ sung thêm tài liệu nghiệp vụ. Con số 90% là mục tiêu thiết kế, chưa phải kết quả đo.</sub>

Viết ra doanh nghiệp của bạn vận hành thế nào, trên một trang, bằng lời thường. Đưa cho Claude Code, Cursor, Codex hay Gemini CLI. Sau 10 phút bạn có một ứng dụng doanh nghiệp chạy được, có kiểm thử, dựng trên OpenSilk thay vì từ một thư mục trống.

## Viết phần mềm bằng AI đã dễ. Nhưng...

AI có thể viết cho bạn một phần mềm bán hàng, hợp đồng hay tài sản trong một buổi chiều. Giao diện đẹp. Tính năng chạy được.

Rồi khi chuẩn bị dùng thật, câu hỏi bắt đầu xuất hiện:

- AI thiết kế cơ sở dữ liệu đã đúng chưa? Có an toàn không?
- Số liệu doanh thu, tồn kho, lợi nhuận có thật sự đúng không?
- Phần mềm thứ hai bạn viết có dùng chung khách hàng, mặt hàng, hay lại phải nhập hai lần?
- Nhân viên có thật sự thao tác được không?
- Thêm tính năng mới, AI có làm hỏng tính năng đang chạy tốt không?
- Khi có lỗi, có ai biết lỗi ở đâu và khôi phục thế nào không?
- Một năm sau, bạn (hay AI agent tiếp theo) còn hiểu hệ thống, còn làm chủ nó không?

Viết một phần mềm chạy được đã dễ. **Viết một phần mềm đủ tin cậy để vận hành doanh nghiệp vẫn khó.** Clone Everything bắt đầu từ tài liệu nghiệp vụ của bạn và xây trên một nền móng chung, để mỗi lần làm app bạn không phải giải lại những bài toán đó từ số 0.

## Nỗi đau khi vibe code, và Clone Everything trả lời thế nào

| Nỗi đau khi vibe code | Giá trị | Clone Everything làm gì |
| --- | --- | --- |
| Không biết AI thiết kế cơ sở dữ liệu đúng chưa | [Chuẩn](https://github.com/hoanganh8389/open-silk/blob/main/README.vi.md#01-chuẩn--standard) | AI không tự thiết kế từ đầu: bản ghi ánh xạ vào thực thể OpenSilk và dữ liệu gốc dùng chung (hợp đồng Entity / Master Data của BusinessSpec). |
| Không biết hệ thống có lỗ hổng bảo mật không | [Chuẩn](https://github.com/hoanganh8389/open-silk/blob/main/README.vi.md#01-chuẩn--standard) | Đăng nhập, vai trò, phạm vi dữ liệu lấy từ `authz` của OpenSilk; "của mình" / "chi nhánh mình" trong tài liệu đặt phạm vi. |
| Demo chạy tốt, đưa vào vận hành lại phát sinh lỗi | [Tin cậy](https://github.com/hoanganh8389/open-silk/blob/main/README.vi.md#02-tin-cậy--trust) | `check` báo chỗ thiếu trong tài liệu trước khi viết code; "xong" nghĩa là mọi bài nghiệm thu `AT-n` trong tài liệu đều đạt. |
| Không biết số liệu có thực sự chính xác không | [Tin cậy](https://github.com/hoanganh8389/open-silk/blob/main/README.vi.md#02-tin-cậy--trust) | Mỗi quy tắc có một ví dụ số liệu thật, thành một bài test. Tiền đi vào sổ kép thật qua accounting kit. |
| Không biết lỗi ở đâu, không biết cách khôi phục | [Tin cậy](https://github.com/hoanganh8389/open-silk/blob/main/README.vi.md#02-tin-cậy--trust) | Mỗi mã `BR-n` / `AT-n` lần được tới code và test; build report ghi lại đã chạy gì, đạt gì, thiếu gì. |
| Viết thêm phần mềm khác nhưng dữ liệu không liên thông | [Liền mạch](https://github.com/hoanganh8389/open-silk/blob/main/README.vi.md#03-liền-mạch--continuity) | `connect` kiểm nhiều tài liệu có khớp nhau không: sự kiện, outbox / inbox, định danh chung ([demo chuỗi cung ứng](examples/supply-chain/)). |
| Mỗi phần mềm một bộ danh mục, phải nhập liệu nhiều lần | [Liền mạch](https://github.com/hoanganh8389/open-silk/blob/main/README.vi.md#03-liền-mạch--continuity) | Khách hàng, mặt hàng, nhân viên, chi nhánh là dữ liệu gốc OpenSilk dùng chung, một định danh xuyên các app. |
| Giao diện đẹp nhưng nhân viên thao tác khó khăn | [Dễ dùng](https://github.com/hoanganh8389/open-silk/blob/main/README.vi.md#04-dễ-dùng--usability) | Màn hình dùng khối danh sách, form, chi tiết, nhập / xuất chung của OpenSilk thay vì mỗi app một kiểu. |
| Dữ liệu ngày càng nhiều, phần mềm ngày càng chậm | [Mở rộng](https://github.com/hoanganh8389/open-silk/blob/main/README.vi.md#05-mở-rộng-và-tiến-hóa--scalability--evolvability) | App chạy trên lõi OpenSilk và PostgreSQL thay vì một bộ công nghệ chắp vá; hiệu năng dữ liệu lớn còn đang được đo. |
| Thêm tính năng mới lại làm hỏng tính năng cũ | [Tiến hóa](https://github.com/hoanganh8389/open-silk/blob/main/README.vi.md#05-mở-rộng-và-tiến-hóa--scalability--evolvability) | Đổi tài liệu, không đổi code: thêm `BR-n` và `AT-n`, mọi bài nghiệm thu cũ vẫn phải đạt. |
| Đổi AI agent hoặc developer, người mới không hiểu hệ thống | [Tiến hóa](https://github.com/hoanganh8389/open-silk/blob/main/README.vi.md#05-mở-rộng-và-tiến-hóa--scalability--evolvability) | Tài liệu nghiệp vụ và BusinessSpec là nguồn sự thật, người và mọi coding agent đều đọc được. |
| AI sửa code liên tục, tốn token và thời gian | [Đơn giản](https://github.com/hoanganh8389/open-silk/blob/main/README.vi.md#06-đơn-giản-và-kế-thừa--simplicity--reusability) | AI chỉ viết quy tắc nghiệp vụ của bạn, phần còn lại dùng lại. Lập kế hoạch trước, bạn duyệt rồi mới xây. |
| Hàng nghìn người cùng viết lại những tính năng giống nhau | [Kế thừa](https://github.com/hoanganh8389/open-silk/blob/main/README.vi.md#06-đơn-giản-và-kế-thừa--simplicity--reusability) | Mỗi build report ghi OpenSilk còn thiếu gì, để lõi tốt lên và app sau bắt đầu xa hơn. |
| Thay thế SaaS nhưng lại phụ thuộc nền tảng vibe code | [Tự chủ](https://github.com/hoanganh8389/open-silk/blob/main/README.vi.md#07-tự-chủ--sovereignty) | Coding agent nào cũng được; `docker compose up -d` trên máy chủ của bạn. Mã của bạn, CSDL của bạn, máy chủ của bạn. |

<!-- opensilk:value:start -->
> **Đừng đốt token AI để xây lại cùng một hạ tầng doanh nghiệp.**
>
> Mỗi lần vibe-code một ứng dụng doanh nghiệp, AI lại dựng lại dữ liệu gốc, luồng chứng từ, phân quyền, cấu trúc cơ sở dữ liệu và tích hợp. Nếu phần lớn nền móng đó đã có sẵn thì sao?
>
> - Bắt đầu với 90% đã hoàn tất. Xây dựng với Dual Trust.
> - AI không cần xây lại nền móng. Con người không cần trở thành chuyên gia kỹ thuật. Cả hai tập trung vào nghiệp vụ.
> - Làm chủ mã nguồn và dữ liệu.
>
> <sub>Con số 90% là mục tiêu thiết kế, chưa phải kết quả đo. Bằng chứng: [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks).</sub>
<!-- opensilk:value:end -->

## Vì sao làm được

Vibe-code một ứng dụng doanh nghiệp, AI dựng lại mọi thứ: cơ sở dữ liệu, đăng nhập, phân quyền, danh mục khách hàng, luồng duyệt, API, màn hình. Phần lớn thời gian và lỗi nằm ở đó.

| | Vibe coding từ đầu | Clone Everything + OpenSilk |
| --- | --- | --- |
| Cơ sở dữ liệu, đăng nhập, phân quyền | AI viết | dùng lại OpenSilk Core |
| Khách hàng, nhân viên, mặt hàng, chi nhánh | AI viết | dùng lại dữ liệu gốc |
| Luồng duyệt, chứng từ, API, màn hình, đồng bộ | AI viết | dùng lại |
| **Quy tắc nghiệp vụ của bạn** | AI viết | **AI viết: phần mã mới duy nhất** |
| "Xong chưa?" | bạn bấm thử | các bài nghiệm thu trong tài liệu đạt |

Clone Everything là **lớp sinh ứng dụng**. OpenSilk là **lớp nền móng** giữ cho mọi ứng dụng sinh ra nhất quán, tin cậy và kết nối xuyên suốt.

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

Agent biến tài liệu thành BusinessSpec, trình kế hoạch, chờ bạn đồng ý, chỉ viết quy tắc nghiệp vụ trên OpenSilk, biến từng `AT-n` thành test thật và chạy tới khi đạt hết.

**5. Mở ứng dụng.** Agent khởi chạy ứng dụng, viết `docker-compose.yml` (PostgreSQL + ứng dụng) và báo địa chỉ để mở. Lần sau, khi đã cài [Docker](https://www.docker.com/):

```bash
cd my-app && docker compose up -d     # rồi mở địa chỉ agent đã báo
```

**6. Triển khai.** Chép nguyên thư mục lên bất kỳ máy chủ nào có Docker (VPS, máy chủ văn phòng) và chạy đúng lệnh `docker compose up -d`. Mã của bạn, CSDL của bạn, máy chủ của bạn.

**7. Đổi nghiệp vụ, không đổi mã.** Có quy tắc mới? Thêm `BR-n` và `AT-n` vào tài liệu, bảo agent "áp dụng thay đổi trong business-doc.md". Tài liệu luôn là nguồn sự thật.

## Demo: ba ứng dụng, kết nối từ thiết kế

Ba tài liệu, ba ứng dụng độc lập, một nền OpenSilk: [examples/supply-chain/](examples/supply-chain/).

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

`clone-everything spec` đọc tài liệu thành BusinessSpec ([schema](contracts/business-spec.schema.json)). Mỗi contract **tham chiếu năng lực OpenSilk đã có**, không định nghĩa lại những chuẩn mà Core đã có.

| BusinessSpec Contract | Trách nhiệm | OpenSilk |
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

Kèm báo cáo dựng agent điền cuối cùng: số phút từng bước, test đạt, phần dùng lại, phần OpenSilk còn thiếu ([schema](contracts/build-report.schema.json)).

## Sáu bước

Đọc và phân tích tài liệu 1 phút · sinh BusinessSpec và Acceptance Tests 2 phút · init OpenSilk và sinh module 1 phút · viết logic nghiệp vụ và giao diện 3 phút · kiểm thử, tự sửa lỗi 2 phút · khởi chạy và kiểm tra kết nối 1 phút. **Tổng: 10 phút.**

## Clone được gì

| Phần mềm | Khả thi với 10 phút |
| --- | --- |
| Quản lý tài sản, hợp đồng, công việc, phê duyệt | Cao |
| Mua hàng, CRM chuyên ngành, bảo trì thiết bị | Cao với MVP |
| Quản lý kho, sản xuất | Có điều kiện |
| HRM, tính lương | Cần kiểm chứng sâu |

Cũng clone được một phần mềm đang dùng ([clone-app](skills/clone-everything/references/clone-app.md)) hoặc một repo mã nguồn có sẵn ([clone-repo](skills/clone-everything/references/clone-repo.md)): agent viết tài liệu nghiệp vụ từ đó trước. Chỉ clone quy trình và quy tắc, không chép mã, thương hiệu hay dữ liệu của sản phẩm khác.

## Gắn với OpenSilk thế nào

Clone Everything không mang framework riêng. Nó giao việc dựng cho kit OpenSilk đã có sẵn phần lớn nền móng: [opensilk-agent-kit](https://github.com/hoanganh8389/opensilk-agent-kit) (mặc định), [opensilk-crm-kit](https://github.com/hoanganh8389/opensilk-crm-kit), [opensilk-accounting-kit](https://github.com/hoanganh8389/opensilk-accounting-kit), [opensilk-erp-kit](https://github.com/hoanganh8389/opensilk-erp-kit). Mỗi lần agent phải tự viết một năng lực nền, nó ghi vào báo cáo dựng: Clone Everything tạo ứng dụng → phát hiện thiếu sót của OpenSilk → hoàn thiện Core → ứng dụng sau nhanh hơn.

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

<sub>Đây là mục tiêu R&D, chưa phải kết quả đo; baseline đang được đo. Trạng thái sống, bằng chứng và cả 59 chỉ số: [Bảng chỉ số áp dụng OpenSilk](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/scoreboard.vi.md) · chiến lược: [Bizcity Agent-Centric](https://github.com/hoanganh8389/bizcity-platform/blob/main/docs/strategy/BIZCITY-AGENT-CENTRIC-STRATEGY.md).</sub>
<!-- opensilk:scoreboard:end -->

<!-- opensilk:ecosystem:start -->
## Hệ sinh thái OpenSilk

| Repo | Vai trò |
| --- | --- |
| [opensilk-skills](https://github.com/hoanganh8389/opensilk-skills) | Danh mục Agent Skills và plugin marketplace cho Claude Code |
| [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks) | Bằng chứng: benchmark token và chi phí tái lập được |
| [opensilk-growth](https://github.com/hoanganh8389/opensilk-growth) | Phân phối: tuyên bố giá trị, từ khoá, audit SEO |
| [opensilk-agent-kit](https://github.com/hoanganh8389/opensilk-agent-kit) | Bắt đầu ở đây: skill + lõi ghim + công cụ `plan/fetch/verify` |
| [opensilk-erp-kit](https://github.com/hoanganh8389/opensilk-erp-kit) | ERP: bán hàng, mua hàng, kho, kế toán, khách hàng |
| [opensilk-accounting-kit](https://github.com/hoanganh8389/opensilk-accounting-kit) | Phần mềm kế toán, hoặc ghi sổ mọi ứng dụng vào sổ cái thật |
| [opensilk-crm-kit](https://github.com/hoanganh8389/opensilk-crm-kit) | CRM: một contact_id xuyên kênh, hộp thư |
| **clone-everything** (repo này) | Một tài liệu nghiệp vụ → một ứng dụng trong 10 phút |
| [excel-to-anything](https://github.com/hoanganh8389/excel-to-anything) | Một file Excel → một ứng dụng chạy được |
| [vibe-to-production](https://github.com/hoanganh8389/vibe-to-production) | Ứng dụng bạn đã làm cùng AI → bằng chứng sẵn sàng đưa vào sử dụng |
| [open-silk](https://github.com/hoanganh8389/open-silk) | Lõi `@bizcity/*`: dữ liệu gốc, chứng từ, đồng bộ |
| [open-ketoan](https://github.com/hoanganh8389/open-ketoan) | Lõi kế toán (Việt Nam, sổ kép) |
| [open-cake](https://github.com/hoanganh8389/open-cake) | Khung khách hàng (CRM web) |
| [open-kiot](https://github.com/hoanganh8389/open-kiot) | POS bán lẻ cho chuỗi cửa hàng (P0: thiết kế, chưa có mã) |

_Bớt xây hạ tầng. Xây thêm nghiệp vụ. Làm chủ mã nguồn. Làm chủ dữ liệu._
<!-- opensilk:ecosystem:end -->

## Giấy phép

[MIT](LICENSE). Mã nguồn OpenSilk mà các kit ghim (open-silk, open-cake, open-ketoan) có giấy phép riêng (GPL-2.0-or-later).

<!-- opensilk:footer:start -->
---

## [Clone Everything](https://github.com/hoanganh8389/clone-everything)

**Bắt đầu với 90% đã hoàn tất.**

Một tài liệu nghiệp vụ. Một ứng dụng. 10 phút.

Không cần xây dựng mọi thứ từ đầu. Chỉ cần tập trung vào nghiệp vụ đặc thù của bạn.

Phát triển nhanh. Tin cậy. Kết nối xuyên suốt.

**[Powered by OpenSilk](https://github.com/hoanganh8389/open-silk).**

⭐ [Star OpenSilk trên GitHub](https://github.com/hoanganh8389/open-silk) · [Báo lỗi](https://github.com/hoanganh8389/clone-everything/issues) — Được xây dựng công khai bởi nhóm OpenSilk.

<sub>Con số 90% là mục tiêu thiết kế, chưa phải kết quả đo.</sub>
<!-- opensilk:footer:end -->

<!-- opensilk:contact:start -->
**Liên hệ:** Johnny Chu (Chu Hoàng Anh)

📞 0931576886 · ✉️ [hoanganh.itm@gmail.com](mailto:hoanganh.itm@gmail.com) · [x.com/hlvchu](https://x.com/hlvchu) · [x.com/johnnychubiz](https://x.com/johnnychubiz) · [bizcity.vn](https://bizcity.vn)
<!-- opensilk:contact:end -->
