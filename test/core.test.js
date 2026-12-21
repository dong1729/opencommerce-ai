import test from "node:test";
import assert from "node:assert/strict";
import { analyze, draft } from "../docs/core.js";
test("reject blank product", () => assert.throws(() => draft({ name: "  " })));
test("ignore blanks and classify mixed feedback conservatively", () =>
  assert.deepEqual(
    analyze("Tốt nhưng chậm\n\nkhông tốt\nnot bad\nOK"),
    [1, 2, 1],
  ));
test("Vietnamese negation reverses only the following positive keyword", () => {
  for (const word of ["bền", "nhanh", "ổn"]) {
    assert.deepEqual(analyze(word), [1, 0, 0]);
    assert.deepEqual(analyze("không " + word), [0, 0, 1]);
    assert.deepEqual(analyze("Đẹp nhưng không " + word), [0, 1, 0]);
  }
  assert.deepEqual(analyze("Giao hàng KHÔNG  NHANH!"), [0, 0, 1]);
});
test("deduplicate keywords and facts", () =>
  assert.equal(
    draft({ name: "Bình nước", keyword: "bình", features: "Inox;Inox" }).title,
    "Bình nước · Inox",
  ));
test("channel changes photo composition", () => {
  assert.match(draft({ name: "A" }).prompt, /1:1/);
  assert.match(draft({ name: "A", channel: "TikTok Shop" }).prompt, /9:16/);
});
test("English template preserves input and does not invent specifications", () => {
  const data = draft({ name: "Trà xanh", lang: "en" });
  assert.match(data.description, /Trà xanh/);
  assert.match(data.description, /Check product/);
  assert.doesNotMatch(data.description, /weight|grams/);
});
