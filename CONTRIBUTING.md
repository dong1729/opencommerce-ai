# Contributing · Đóng góp

[Open issues](https://github.com/dong1729/opencommerce-ai/issues) are the starting point. Describe a real seller problem with synthetic input and expected output. For large changes, discuss the design first.

1. Fork and clone your fork. Use Node.js 22 or newer. Run `npm start` and open http://127.0.0.1:4173.
2. Edit the templates in `docs/core.js`, the browser UI in `docs/app.js`, or the Ollama bridge in `server.js`. Keep the demo usable without accounts, analytics or secrets.
3. Add a regression case in `test/`, run `npm test` and check both languages at phone and desktop widths. For workbook changes, download a sample, import it and inspect the exported cells.
4. Submit one focused pull request with the problem, before/after examples and test results. Only submit code you can share under MIT.

## Tiếng Việt

Chọn một vấn đề trong Issues và mô tả tình huống bán hàng bằng dữ liệu giả. Fork dự án, chạy `npm start` với Node.js 22 trở lên. Thêm kiểm thử cho thay đổi, chạy `npm test` và kiểm tra cả hai ngôn ngữ trên điện thoại lẫn máy tính. Nêu rõ kết quả trước và sau trong pull request. Không đăng dữ liệu khách hàng hoặc khóa truy cập.

## ExcelJS

The browser bundle and license in docs are copied from the locked npm package. To refresh after reviewing a dependency update, run `npm ci --ignore-scripts`, then copy `node_modules/exceljs/dist/exceljs.min.js` and the matching license into docs. Avoid editing the bundle by hand.
