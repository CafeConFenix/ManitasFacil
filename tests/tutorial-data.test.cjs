const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "../js/data.js"), "utf8");
const context = {};
vm.runInNewContext(source + "\nglobalThis.__tutoriales = TUTORIALES;", context);
const tutorials = context.__tutoriales;

test("the built-in tutorial catalogue is not empty", () => {
  assert.ok(Array.isArray(tutorials));
  assert.ok(tutorials.length > 0);
});

test("every tutorial has a unique non-empty id", () => {
  const ids = tutorials.map((tutorial) => tutorial.id);
  assert.ok(ids.every((id) => typeof id === "string" && id.trim().length > 0));
  assert.equal(new Set(ids).size, ids.length);
});

test("every tutorial has the fields required by the guide view", () => {
  for (const tutorial of tutorials) {
    assert.equal(typeof tutorial.titulo, "string", tutorial.id);
    assert.ok(tutorial.titulo.trim(), tutorial.id);
    assert.equal(typeof tutorial.categoria, "string", tutorial.id);
    assert.equal(typeof tutorial.tiempo, "string", tutorial.id);
    assert.equal(typeof tutorial.dificultad, "string", tutorial.id);
    assert.ok(Array.isArray(tutorial.herramientas), tutorial.id);
    assert.ok(Array.isArray(tutorial.pasos) && tutorial.pasos.length > 0, tutorial.id);
    for (const step of tutorial.pasos) {
      assert.equal(typeof step.texto, "string", tutorial.id);
      assert.ok(step.texto.trim(), tutorial.id);
    }
  }
});
