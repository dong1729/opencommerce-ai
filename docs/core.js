export function analyze(text = "") {
  const rows = text.split(/\r?\n/).filter((s) => s.trim());
  const counts = [0, 0, 0];
  for (let row of rows) {
    row = row
      .toLowerCase()
      .normalize("NFC")
      .replace(/không tệ|not bad/g, "good")
      .replace(
        /(^|[^\p{L}])không\s+(?:tốt|đẹp|hài lòng|bền|nhanh|ổn)(?!\p{L})/gu,
        "$1bad",
      )
      .replace(/not good/g, "bad");
    const pos =
      /(^|[^\p{L}])(tốt|đẹp|ổn|nhanh|ưng|hài lòng|bền|good|great|love|fast|excellent)(?!\p{L})/u.test(
        row,
      );
    const neg =
      /(^|[^\p{L}])(tệ|chậm|vỡ|lỗi|hỏng|xấu|thất vọng|bad|slow|broken|poor|damaged)(?!\p{L})/u.test(
        row,
      );
    counts[pos === neg ? 1 : pos ? 0 : 2]++;
  }
  return counts;
}
export function draft({
  name,
  features = "",
  keyword = "",
  reviews = "",
  channel = "Shopee",
  lang = "vi",
}) {
  name = name.trim();
  if (!name)
    throw Error(lang === "vi" ? "Cần tên sản phẩm" : "Product name required");
  const vi = lang === "vi",
    short = channel === "TikTok Shop";
  const facts = [
    ...new Set(
      features
        .split(/[;\n]/)
        .map((s) => s.trim())
        .filter(Boolean),
    ),
  ];
  const title = [name, keyword.trim(), ...facts.slice(0, short ? 1 : 2)].reduce(
    (s, v) =>
      v && !s.toLowerCase().includes(v.toLowerCase())
        ? [s, v].filter(Boolean).join(" · ")
        : s,
    "",
  );
  const description = [
    name,
    facts.length
      ? short
        ? vi
          ? "Điểm nổi bật"
          : "Highlights"
        : vi
          ? "Thông tin sản phẩm"
          : "Product details"
      : "",
    facts.map((f) => "• " + f).join("\n"),
    short
      ? vi
        ? "Xem sản phẩm trong giỏ hàng."
        : "Find it in the shopping bag."
      : vi
        ? "Kiểm tra thông tin sản phẩm trước khi đặt hàng."
        : "Check product details before ordering.",
  ]
    .filter(Boolean)
    .join("\n");
  const prompt = [
    name,
    ...facts,
    vi
      ? "Ảnh thương mại, ánh sáng cửa sổ dịu, nền màu kem, bóng đổ tự nhiên, giữ nguyên hình dáng và nhãn gốc, không thêm chữ"
      : "Commercial packshot, soft window light, cream background, natural shadows, preserve geometry and original label, no text overlay",
    short ? "9:16" : "1:1",
  ].join(", ");
  return { title, description, prompt, counts: analyze(reviews) };
}

export const fields = ["name", "keyword", "features", "reviews"];

export class MissingProductName extends Error {}

export function readProductRow(row, lang) {
  const values = fields.map((_, i) => row.getCell(i + 1).text.trim());
  if (!values.some(Boolean)) return;
  if (!values[0])
    throw new MissingProductName(
      lang === "vi"
        ? `Dòng ${row.number}: Cần tên sản phẩm`
        : `Row ${row.number}: Product name required`,
    );
  return values;
}
