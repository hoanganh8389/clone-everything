# Clone Everything

[English](README.md) · **Tiếng Việt**

<!-- opensilk:value:start -->
> **Đừng đốt token AI để xây lại cùng một hạ tầng doanh nghiệp.**
>
> Mỗi lần vibe-code một ứng dụng doanh nghiệp, AI lại dựng lại dữ liệu gốc, luồng chứng từ, phân quyền, cấu trúc cơ sở dữ liệu và tích hợp. Nếu phần lớn nền móng đó đã có sẵn thì sao?
>
> - Bắt đầu với 90% nền móng chung đã sẵn.
> - Giảm tới 90% token AI tiêu thụ.
> - Dồn AI vào nghiệp vụ riêng của bạn.
> - Làm chủ mã nguồn và dữ liệu.
>
> <sub>Các con số 90% là mục tiêu thiết kế, chưa phải kết quả đo. Bằng chứng: [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks).</sub>
<!-- opensilk:value:end -->

### Một tài liệu nghiệp vụ. Một ứng dụng. Mười phút.

Viết ra doanh nghiệp của bạn vận hành thế nào, trên một trang, bằng lời thường. Đưa cho Claude Code, Cursor, Codex hay Gemini CLI. Nhận về một ứng dụng doanh nghiệp chạy được, có kiểm thử, dựng trên nền móng dùng chung thay vì từ một thư mục trống.

> **10 phút là mục tiêu thiết kế, chưa phải kết quả đo.** Điều kiện: môi trường đã chuẩn bị, tài liệu rõ ràng, nghiệp vụ nằm trong phạm vi hỗ trợ (xem [Clone được gì](#clone-được-gì)). Chúng tôi đang đo trong [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks); xem [BENCHMARKS.md](BENCHMARKS.md).

## Vì sao làm được

Vibe-code một ứng dụng doanh nghiệp, AI dựng lại mọi thứ: cơ sở dữ liệu, đăng nhập, phân quyền, danh mục khách hàng, luồng duyệt, API, màn hình. Phần lớn thời gian, token và lỗi nằm ở đó.

Clone Everything chia việc làm hai:

| | Vibe coding từ đầu | Clone Everything + OpenSilk |
| --- | --- | --- |
| Cơ sở dữ liệu, đăng nhập, phân quyền | AI viết | dùng lại OpenSilk Core |
| Khách hàng, nhân viên, mặt hàng, chi nhánh | AI viết | dùng lại dữ liệu gốc |
| Luồng duyệt, chứng từ, API, màn hình | AI viết | dùng lại |
| **Quy tắc nghiệp vụ của bạn** | AI viết | **AI viết: phần mã mới duy nhất** |
| "Xong chưa?" | bạn bấm thử | các bài nghiệm thu trong tài liệu đạt |

Clone Everything là **lớp sinh ứng dụng**. OpenSilk là **lớp nền móng** giữ cho mọi ứng dụng sinh ra nhất quán, tin cậy và kết nối xuyên suốt.

## Bắt đầu nhanh

Cần Node ≥ 22.18 (hoặc Deno 2) và git.

```bash
git clone https://github.com/hoanganh8389/clone-everything.git
cd clone-everything
node cli.ts install-skill --project ../my-app     # agent trong my-app đã có skill
node cli.ts new ../my-app/business-doc.md          # mẫu tài liệu nghiệp vụ
node cli.ts check ../my-app/business-doc.md        # READY / NOT READY
```

Hoặc: `npx skills add hoanganh8389/clone-everything` · Deno: `deno run -A jsr:@opensilk/clone-everything/cli help`.

Ví dụ đã điền: [examples/contract-management.md](examples/contract-management.md). Mở `my-app` trong coding agent và dán:

```text
Xây ứng dụng trong business-doc.md bằng skill clone-everything.
Lập kế hoạch trước, chờ tôi duyệt. Dùng lại OpenSilk cho mọi thứ trừ quy tắc
nghiệp vụ. Xong = mọi bài nghiệm thu đều đạt.
```

Agent sẽ kiểm tài liệu, sinh `.clone/business-spec.json` và `.clone/acceptance-tests.md`, chọn kit OpenSilk phù hợp, trình kế hoạch, chỉ viết logic nghiệp vụ, biến từng bài nghiệm thu thành test thật và báo số phút từng bước.

## Tài liệu nghiệp vụ

Một trang Markdown. Mục in đậm là bắt buộc: **`# App: <tên>`**, **Purpose / Mục đích**, **Users and roles / Vai trò**, Master data / Dữ liệu gốc, **Records / Bản ghi**, Workflow / Quy trình, **Business rules / Quy tắc** (`BR-n`), Reports / Báo cáo, Integrations / Kết nối, **Acceptance tests / Nghiệm thu** (`AT-n`, Given / When / Then), Out of scope / Ngoài phạm vi. Bảng đầy đủ ở [README.md](README.md#the-business-document).

- **Bài nghiệm thu là hợp đồng.** Agent dừng khi chúng đạt. Ghi con số mong đợi, không ghi "chạy được".
- Đánh dấu tham chiếu danh mục chung: `khách hàng (partner)`, `người phụ trách (employee)`. Agent dùng lại, không tạo bảng khách hàng thứ hai.
- Làm lại phần mềm nội bộ cũ: mô tả quy trình và quy tắc, không chép mã, thương hiệu hay dữ liệu của sản phẩm khác.

## Sáu bước và ngân sách thời gian

Ngân sách thiết kế, chưa phải benchmark thực nghiệm: đọc và phân tích tài liệu 1 phút · sinh BusinessSpec và Acceptance Tests 2 phút · init OpenSilk và sinh module 1 phút · viết logic nghiệp vụ và giao diện 3 phút · kiểm thử, tự sửa lỗi 2 phút · khởi chạy và kiểm tra kết nối 1 phút. **Tổng mục tiêu: 10 phút.**

## Clone được gì

| Phần mềm | Khả thi với mục tiêu 10 phút |
| --- | --- |
| Quản lý tài sản, hợp đồng, công việc, phê duyệt | Cao |
| Mua hàng, CRM chuyên ngành, bảo trì thiết bị | Cao với MVP |
| Quản lý kho, sản xuất | Có điều kiện |
| HRM, tính lương, thuế, giá vốn | Cần kiểm chứng sâu |

## Gắn với OpenSilk thế nào

Clone Everything không mang framework riêng. Nó đọc tài liệu và giao việc dựng cho kit OpenSilk đã có sẵn phần lớn nền móng: [opensilk-agent-kit](https://github.com/hoanganh8389/opensilk-agent-kit) (mặc định), [opensilk-crm-kit](https://github.com/hoanganh8389/opensilk-crm-kit), [opensilk-accounting-kit](https://github.com/hoanganh8389/opensilk-accounting-kit), [opensilk-erp-kit](https://github.com/hoanganh8389/opensilk-erp-kit).

Mỗi lần agent phải tự viết một năng lực nền, nó báo lại. Đó là vòng lặp: Clone Everything tạo ứng dụng → phát hiện thiếu sót của OpenSilk → hoàn thiện Core → ứng dụng sau nhanh hơn.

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
| **clone-everything** (repo này) | Một tài liệu nghiệp vụ → một ứng dụng (mục tiêu 10 phút) |
| [open-silk](https://github.com/hoanganh8389/open-silk) | Lõi `@bizcity/*`: dữ liệu gốc, chứng từ, đồng bộ |
| [open-ketoan](https://github.com/hoanganh8389/open-ketoan) | Lõi kế toán (Việt Nam, sổ kép) |
| [open-cake](https://github.com/hoanganh8389/open-cake) | Khung khách hàng (CRM web) |

_Bớt xây hạ tầng. Xây thêm nghiệp vụ. Làm chủ mã nguồn. Làm chủ dữ liệu._
<!-- opensilk:ecosystem:end -->

## Giấy phép

[MIT](LICENSE). Mã nguồn OpenSilk mà các kit ghim (open-silk, open-cake, open-ketoan) có giấy phép riêng (GPL-2.0-or-later).
