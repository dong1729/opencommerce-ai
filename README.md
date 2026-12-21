# OpenCommerce AI

[Try the studio](https://dong1729.github.io/opencommerce-ai/) · [Tiếng Việt](#tiếng-việt) · [Contribute](CONTRIBUTING.md) · [MIT](LICENSE)

Turn product details into a Shopee or TikTok Shop listing in Vietnamese or English. Start with a keyword, paste the product specifications and copy a title, description and photo prompt. A local Ollama model can rewrite the draft without a cloud API key.

## First contribution · Bắt đầu đóng góp

**Can you make the studio work better for a seller?** Try the [live demo](https://dong1729.github.io/opencommerce-ai/), then pick an [open starter issue](https://github.com/dong1729/opencommerce-ai/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22+no%3Aassignee). Check the comments for work in progress and share your proposed test case. No API key or model download is needed for template work. [See the first PR guide](CONTRIBUTING.md).

**Bạn có thể thử ngay** bằng cách nhập “Đẹp nhưng không bền” vào ô đánh giá. Đây là ví dụ về một lỗi đã được [Eljees sửa trong PR #4](https://github.com/dong1729/opencommerce-ai/pull/4). Bạn thấy trường hợp nào khác? [Gửi ví dụ đã ẩn dữ liệu cá nhân](https://github.com/dong1729/opencommerce-ai/issues/new/choose) hoặc [chọn việc đang cần hỗ trợ](https://github.com/dong1729/opencommerce-ai/contribute). Có thể trao đổi bằng tiếng Việt hoặc tiếng Anh.

## Choose a mode

| Feature | GitHub Pages | Local server |
| --- | --- | --- |
| Listing templates and photo prompts | Yes | Yes |
| Review keyword counts and Excel batch export | Yes | Yes |
| AI rewriting for one product | No | Optional via Ollama |

The language switch changes labels and template text. It preserves your own product terms. The photo prompt is text for an image tool. No marketplace login, automatic publishing or ranking guarantee.

## Run locally

With Node.js 22+ and Git installed, run

```sh
git clone https://github.com/dong1729/opencommerce-ai.git
cd opencommerce-ai
npm test
npm start
```

Open [the local studio](http://127.0.0.1:4173). The ExcelJS browser build is included, so no npm install is needed to run the app.

For optional AI, start [Ollama](https://ollama.com/) locally, run `ollama pull qwen2.5:7b` once if needed, then select the local AI checkbox and generate. To use a different local model with JSON support, run `OLLAMA_MODEL=your-model npm start`. The server sends draft text to Ollama on loopback. Review text is excluded. If generation fails, the template remains available. Check specifications and wording before publishing.

## Excel and reviews

Download the sample workbook. Keep the first row unchanged and fill the first worksheet with up to 500 products in a trusted .xlsx file of at most 2 MB.

| name | keyword | features | reviews |
| --- | --- | --- | --- |
| Canvas tote | everyday bag | Cotton; Inner pocket | Great color |

Only name is required. Separate features with semicolons or newlines and reviews with newlines. Choose a channel and language before import. A new workbook downloads with the original four fields, listing text, prompt and three review counts. Formatting and extra columns are discarded. Batch mode always uses templates. Review counts use a small keyword dictionary. Mixed or unmatched lines are marked unclear. Sarcasm and complex negation can be misclassified.

## Tiếng Việt

[Chạy thử trên trình duyệt](https://dong1729.github.io/opencommerce-ai/). Nhấn **Xóa** để bỏ dữ liệu mẫu, chọn kênh bán và nhập tên, từ khóa, đặc điểm sản phẩm. Mỗi đánh giá đặt trên một dòng. Kiểm tra bản xem trước rồi sao chép nội dung cần dùng.

- **Excel** — Tải mẫu, giữ nguyên bốn tiêu đề cột. Điền tối đa 500 sản phẩm vào trang tính đầu tiên và nhập lại tệp .xlsx tối đa 2 MB. Kết quả tự tải xuống. Chỉ dùng tệp từ nguồn tin cậy.
- **AI trên máy** — Chạy các lệnh ở mục Run locally. Mở Ollama với mô hình qwen2.5:7b, bật tùy chọn viết lại bằng AI và nhấn Tạo nội dung. Bản GitHub Pages và xử lý Excel dùng mẫu có sẵn.
- **Quyền riêng tư** — Tệp Excel và đánh giá được xử lý trong trình duyệt. Tránh nhập thông tin cá nhân. Kiểm tra lại nội dung do AI tạo trước khi đăng.

## Roadmap

Next improvements include better Vietnamese review analysis, workbook validation by row and editable channel presets. [Report a problem](https://github.com/dong1729/opencommerce-ai/issues/new/choose) using fictional examples.

Original code is licensed under MIT. The bundled [ExcelJS](docs/ExcelJS-LICENSE.txt) retains its own license.
