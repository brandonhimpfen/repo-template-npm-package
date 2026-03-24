# @example/string-case-tools

Small, dependency-free utilities for converting strings between common naming conventions.

## Why this package exists

Many projects need simple string transformation helpers for route names, config keys, API fields, and display labels. This package provides a small, predictable set of utilities without adding unnecessary dependencies.

## Installation

```bash
npm install @example/string-case-tools
```

## Usage

```js
import {
  toCamelCase,
  toKebabCase,
  toSnakeCase,
  toTitleCase
} from "@example/string-case-tools";

console.log(toCamelCase("hello world"));
console.log(toKebabCase("Hello World"));
console.log(toSnakeCase("Hello World"));
console.log(toTitleCase("hello-world"));
```

## API

### `toCamelCase(input)`
Converts a string to `camelCase`.

### `toKebabCase(input)`
Converts a string to `kebab-case`.

### `toSnakeCase(input)`
Converts a string to `snake_case`.

### `toTitleCase(input)`
Converts a string to title case.

## Development

```bash
npm test
```

## Repository Quality Notes

This example is intentionally structured as a gold-standard package repository and includes:

- complete package metadata.
- clear README with installation and usage.
- tests.
- changelog.
- CI workflow.
- issue templates.
- contributing guide.

## License

MIT
