# @example/string-case-tools

[![Support Open Work](https://img.shields.io/badge/Support-Open%20Work-0A0A0A?style=flat&logo=github)](https://github.com/brandonhimpfen/support) 
[![GitHub Sponsor](https://srv-cdn.himpfen.io/badges/github/github-flat.svg)](https://github.com/sponsors/brandonhimpfen) 
[![Buy Me a Coffee](https://srv-cdn.himpfen.io/badges/buymeacoffee/buymeacoffee-flat.svg)](https://buymeacoffee.com/brandonhimpfen) 
[![Ko-Fi](https://srv-cdn.himpfen.io/badges/kofi/kofi-flat.svg)](https://ko-fi.com/brandonhimpfen) 
[![PayPal](https://srv-cdn.himpfen.io/badges/paypal/paypal-flat.svg)](https://paypal.me/brandonhimpfen)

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
