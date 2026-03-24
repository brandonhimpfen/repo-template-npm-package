import test from "node:test";
import assert from "node:assert/strict";
import { toCamelCase, toKebabCase, toSnakeCase, toTitleCase } from "../src/index.js";

test("toCamelCase converts input", () => {
  assert.equal(toCamelCase("hello world"), "helloWorld");
  assert.equal(toCamelCase("Hello-world_again"), "helloWorldAgain");
});

test("toKebabCase converts input", () => {
  assert.equal(toKebabCase("Hello World"), "hello-world");
});

test("toSnakeCase converts input", () => {
  assert.equal(toSnakeCase("Hello World"), "hello_world");
});

test("toTitleCase converts input", () => {
  assert.equal(toTitleCase("hello-world"), "Hello World");
});
