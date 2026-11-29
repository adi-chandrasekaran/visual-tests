// Run: node 'Enhanced tests 2/check-records.cjs' (no dependencies or network).
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const windowMock = { addEventListener() {} };
vm.runInNewContext(
  fs.readFileSync(path.join(__dirname, "bc-demo.js"), "utf8"),
  {
    window: windowMock,
    parent: windowMock,
    location: { search: "" },
    URLSearchParams,
  },
);
const data = windowMock.BC;
assert.equal(data.dataset, "BC-DEMO-01");
assert.equal(data.clones.length, 4);
assert.equal(new Set(data.clones.map((c) => c.id)).size, 4);
assert.equal(data.clones.filter((c) => !c.parent).length, 1);
for (const clone of data.clones) {
  const ancestry = data.path(clone.id);
  assert.equal(new Set(ancestry.map((c) => c.id)).size, ancestry.length);
  if (clone.parent) assert.ok(data.clone(clone.parent).birth <= clone.birth);
  for (let t = 0; t < 4; t++) {
    if (t < clone.birth) {
      assert.equal(data.cell(clone.id, t), null);
      assert.equal(data.molecular(clone.id, t), null);
      assert.equal(data.inherited(clone.id, t).length, 0);
      continue;
    }
    const cell = data.cell(clone.id, t);
    assert.ok(cell.nucleus > 0 && cell.mitochondria > 0 && cell.vesicles > 0);
    const molecular = data.molecular(clone.id, t);
    assert.equal(molecular.sequence.length, 145);
    for (const variant of data.inherited(clone.id, t)) {
      assert.ok(ancestry.some((c) => c.id === variant.clone));
      assert.ok(variant.observation <= t);
      assert.equal(molecular.sequence[variant.residue - 1], variant.amino);
    }
  }
}
for (const history of [
  ...Object.values(data.histories),
  ...data.scenarios.map((s) => s.counts),
]) {
  assert.equal(history.length, 4);
  history.forEach((row, t) => {
    assert.equal(row.length, 4);
    assert.ok(row.every((x) => Number.isInteger(x) && x >= 0));
    assert.ok(row.reduce((a, b) => a + b, 0) > 0);
    data.clones.forEach((clone, i) => {
      if (t < clone.birth) assert.equal(row[i], 0);
    });
  });
}
assert.equal(
  new Set(data.variants.map((v) => v.id)).size,
  data.variants.length,
);
for (const variant of data.variants) {
  assert.ok(data.available(variant.clone, variant.observation));
  assert.ok(variant.residue >= 1 && variant.residue <= 145);
  assert.ok(
    variant.position >= 1 &&
      variant.position <= (variant.chr === "chr1" ? 160000 : 120000),
  );
  assert.notEqual(variant.ref, variant.alt);
}
for (const site of data.tissue)
  assert.ok(data.available(site.clone, site.observation));
assert.deepEqual(
  Array.from(data.inherited("BC-03", 3), (v) => v.id),
  ["DEMO-V0", "DEMO-V1", "DEMO-V3"],
);
data.set({ clone: "unknown", observation: 99, compare: "unknown" });
assert.equal(data.state.clone, "BC-00");
assert.equal(data.state.observation, 3);
assert.equal(data.state.compare, null);
console.log(
  "PASS: clone topology, availability, counts, inherited variants, protein links, cellular and tissue records.",
);
