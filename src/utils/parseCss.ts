import type { CSSProperties } from "react";

export const parseCss = (css?: string): CSSProperties => {
  if (!css) return {};

  return css
    .split(";")
    .map((rule) => rule.split(":"))
    .reduce((acc, [prop, value]) => {
      if (!prop || !value) return acc;

      const jsProp = prop
        .trim()
        .replace(/-([a-z])/g, (_, l) => l.toUpperCase());

      (acc as Record<string, string>)[jsProp] = value.trim();
      return acc;
    }, {} as CSSProperties);
};
