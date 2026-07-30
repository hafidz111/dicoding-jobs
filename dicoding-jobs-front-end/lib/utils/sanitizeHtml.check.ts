import assert from "node:assert/strict";
import { htmlToPlainText, sanitizeHtml } from "./sanitizeHtml";

assert.equal(
  sanitizeHtml('<img src=x onerror="alert(1)"><p>ok</p>'),
  '<img src="x"><p>ok</p>',
);
assert.equal(sanitizeHtml('<script>alert(1)</script>hi'), "hi");
assert.equal(htmlToPlainText("<p><br></p>"), "");
assert.equal(htmlToPlainText("<p>Ada isi</p>"), "Ada isi");

console.log("sanitizeHtml.check: ok");
