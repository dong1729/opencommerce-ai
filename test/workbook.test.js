import test from "node:test";
import assert from "node:assert/strict";
import ExcelJS from "exceljs";
import { fields, readProductRow, MissingProductName } from "../docs/core.js";

test("missing names report the sheet row without exposing product data", () => {
  const sheet = new ExcelJS.Workbook().addWorksheet("Products");
  sheet.addRows([fields, ["Cup", "Glass"], [" ", "private keyword"]]);
  sheet.getRow(5).values = ["", "", "", "private review"];

  assert.deepEqual(readProductRow(sheet.getRow(2), "en"), [
    "Cup", "Glass", "", "",
  ]);
  assert.equal(readProductRow(sheet.getRow(4), "vi"), undefined);
  assert.throws(() => readProductRow(sheet.getRow(3), "en"), {
    constructor: MissingProductName,
    message: "Row 3: Product name required",
  });
  assert.throws(() => readProductRow(sheet.getRow(5), "vi"), {
    constructor: MissingProductName,
    message: "Dòng 5: Cần tên sản phẩm",
  });
});
