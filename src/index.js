function normalize(input) {
  return String(input)
    .trim()
    .replace(/([a-z\d])([A-Z])/g, "$1 $2")
    .replace(/[^a-zA-Z\d]+/g, " ")
    .trim()
    .toLowerCase();
}

function words(input) {
  const value = normalize(input);
  return value ? value.split(/\s+/) : [];
}

export function toCamelCase(input) {
  const tokens = words(input);
  if (tokens.length === 0) return "";
  return tokens[0] + tokens.slice(1).map((w) => w[0].toUpperCase() + w.slice(1)).join("");
}

export function toKebabCase(input) {
  return words(input).join("-");
}

export function toSnakeCase(input) {
  return words(input).join("_");
}

export function toTitleCase(input) {
  return words(input).map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
}
