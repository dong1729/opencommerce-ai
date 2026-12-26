import { draft, fields, MissingProductName, readProductRow } from "./core.js";
const $ = (id) => document.getElementById(id);
const t = (vi, en) => ($("lang").value === "vi" ? vi : en);
const read = () =>
  Object.fromEntries(
    [...fields, "channel", "lang"].map((k) => [k, $(k).value]),
  );
const sample = () =>
  t(
    [
      "Bình giữ nhiệt Mộc 500 ml",
      "Bình nước inox",
      "Inox 304\nNắp vặn kín\nMàu xanh rêu",
      "Màu đẹp, giao nhanh\nNắp bị lỗi\nĐóng gói tốt",
    ],
    [
      "Moc thermal bottle 500 ml",
      "Steel water bottle",
      "304 stainless steel\nScrew cap\nMoss green",
      "Great color\nBroken cap\nFast shipping",
    ],
  );
let timer,
  version = 0,
  example = true;
function notify(message) {
  const out = document.querySelector("output");
  clearTimeout(timer);
  out.textContent = message;
  out.hidden = false;
  timer = setTimeout(() => (out.hidden = true), 4500);
}
function render(data, ai = false) {
  $("mode").textContent = ai ? "Ollama" : t("Theo mẫu", "Template");
  $("results").replaceChildren();
  for (const [key, label] of Object.entries({
    title: t("Tiêu đề", "Title"),
    description: t("Mô tả", "Description"),
    prompt: t("Câu lệnh tạo ảnh", "Image prompt"),
  })) {
    const card = document.createElement("article");
    card.innerHTML = '<div class="row"><h3></h3><button></button></div><p></p>';
    card.querySelector("h3").textContent = label;
    card.querySelector("p").textContent = data[key];
    const btn = card.querySelector("button");
    btn.textContent = t("Sao chép", "Copy");
    btn.onclick = async () => {
      try {
        await navigator.clipboard.writeText(data[key]);
        notify(t("Đã sao chép", "Copied"));
      } catch {
        notify(t("Hãy chọn và sao chép thủ công", "Select and copy manually"));
      }
    };
    $("results").append(card);
  }
  $("stats").replaceChildren(
    ...t(
      ["Tích cực", "Chưa rõ", "Tiêu cực"],
      ["Positive", "Unclear", "Negative"],
    ).map((label, i) => {
      const div = document.createElement("div"),
        n = document.createElement("strong");
      n.textContent = data.counts[i];
      div.append(n, label);
      return div;
    }),
  );
}
function update() {
  version++;
  if (example) fields.forEach((k, i) => ($(k).value = sample()[i]));
  const data = read();
  render(
    data.name.trim()
      ? draft(data)
      : { title: "—", description: "—", prompt: "—", counts: [0, 0, 0] },
  );
}
$("example").onclick = () => {
  example = true;
  update();
};
fields.forEach(
  (k) =>
    ($(k).oninput = () => {
      example = false;
      update();
    }),
);
$("channel").onchange = update;
$("lang").onchange = () => {
  document.documentElement.lang = $("lang").value;
  document.querySelectorAll("[data-en]").forEach((el) => {
    el.dataset.vi ??= el.textContent;
    el.textContent = t(el.dataset.vi, el.dataset.en);
  });
  update();
};
$("local").hidden = !["localhost", "127.0.0.1"].includes(location.hostname);
document.querySelector("form").onsubmit = async (e) => {
  e.preventDefault();
  const data = read();
  if (!data.name.trim())
    return notify(t("Nhập tên sản phẩm", "Enter a product name"));
  update();
  if (!$("ai").checked) return;
  const current = version;
  $("mode").textContent = t("AI đang viết…", "Writing…");
  try {
    const response = await fetch("/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, reviews: "" }),
    });
    if (!response.ok) throw Error();
    const result = await response.json();
    if (current === version)
      render({ ...result, counts: draft(data).counts }, true);
  } catch {
    if (current === version) {
      update();
      notify(
        t(
          "Không kết nối được Ollama. Đã dùng mẫu.",
          "Ollama unavailable. Using template.",
        ),
      );
    }
  }
};
update();
async function download(rows, file) {
  const book = new ExcelJS.Workbook();
  const sheet = book.addWorksheet("Products", {
    views: [{ state: "frozen", ySplit: 1 }],
  });
  sheet.addRows(rows);
  sheet.columns.forEach((col, i) => {
    col.width = i < 2 ? 30 : 45;
    col.alignment = { wrapText: true, vertical: "top" };
  });
  sheet.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
  sheet.getRow(1).fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF18483A" },
  };
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([await book.xlsx.writeBuffer()]));
  a.download = file + ".xlsx";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
$("sample").onclick = () => download([fields, sample()], "template");
$("bulk").onclick = () => $("file").click();
$("file").onchange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  e.target.value = "";
  try {
    if (file.size > 2000000) throw Error();
    const book = new ExcelJS.Workbook();
    await book.xlsx.load(await file.arrayBuffer());
    const sheet = book.worksheets[0];
    if (
      sheet.rowCount > 501 ||
      fields.some(
        (k, i) =>
          sheet
            .getRow(1)
            .getCell(i + 1)
            .text.trim() !== k,
      )
    )
      throw Error();
    const rows = [
      [
        ...fields,
        "title",
        "description",
        "prompt",
        "positive",
        "unclear",
        "negative",
      ],
    ];
    sheet.eachRow((row, n) => {
      if (n === 1) return;
      const values = readProductRow(row, $("lang").value);
      if (!values) return;
      const [name, keyword, features, reviews] = values;
      const out = draft({
        name,
        keyword,
        features,
        reviews,
        channel: $("channel").value,
        lang: $("lang").value,
      });
      rows.push([
        ...values,
        out.title,
        out.description,
        out.prompt,
        ...out.counts,
      ]);
    });
    if (rows.length === 1) throw Error();
    await download(rows, "opencommerce");
    notify(
      t("Số sản phẩm đã xuất", "Products exported") + " · " + (rows.length - 1),
    );
  } catch (error) {
    if (error instanceof MissingProductName) return notify(error.message);
    notify(
      t(
        "Kiểm tra mẫu Excel, cột name, giới hạn 500 dòng và 2 MB.",
        "Check template, name column, 500 rows and 2 MB limit.",
      ),
    );
  }
};
$("clear").onclick = () => {
  example = false;
  fields.forEach((k) => ($(k).value = ""));
  update();
  $("name").focus();
};
