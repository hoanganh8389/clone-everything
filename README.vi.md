# Clone Everything

[English](README.md) · **Tiếng Việt**

<!-- opensilk:value:start -->
> **Đừng đốt token AI để xây lại cùng một hạ tầng doanh nghiệp.**
>
> Mỗi lần vibe-code một ứng dụng doanh nghiệp, AI lại dựng lại dữ liệu gốc, luồng chứng từ, phân quyền, cấu trúc cơ sở dữ liệu và tích hợp. Nếu phần lớn nền móng đó đã có sẵn thì sao?
>
> - Bắt đầu với 90% đã hoàn tất, chỉ cần bổ sung thêm tài liệu nghiệp vụ.
> - Dồn AI vào nghiệp vụ riêng của bạn.
> - Làm chủ mã nguồn và dữ liệu.
>
> <sub>Con số 90% là mục tiêu thiết kế, chưa phải kết quả đo. Bằng chứng: [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks).</sub>
<!-- opensilk:value:end -->

### Một tài liệu nghiệp vụ. Một ứng dụng. Mười phút.

**Bắt đầu với 90% đã hoàn tất, chỉ cần bổ sung thêm tài liệu nghiệp vụ.**

Viết ra doanh nghiệp của bạn vận hành thế nào, trên một trang, bằng lời thường. Đưa cho Claude Code, Cursor, Codex hay Gemini CLI. Sau 10 phút bạn có một ứng dụng doanh nghiệp chạy được, có kiểm thử, dựng trên OpenSilk thay vì từ một thư mục trống.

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

<sub>Con số 90% là mục tiêu thiết kế, chưa phải kết quả đo.</sub>
<!-- opensilk:footer:end -->
