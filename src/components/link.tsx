import { ComponentConfig } from "@puckeditor/core";
import { Link as RouterLink } from "react-router-dom";
import { parseCss } from "../utils/parseCss";

type LinkProps = {
  text?: string;
  kind?: "page" | "url";
  pageId?: string;
  url?: string;
  target?: "_self" | "_blank" | "_parent" | "_top";
  variant?: "default" | "button";
  fontSize?: number;
  fontWeight?: string;
  color?: string;
  customCss?: string;
};

export const Link: ComponentConfig<LinkProps> = {
  label: "Link",
  inline: true,

  fields: {
    text: {
      type: "text",
      label: "Text",
    },
    kind: {
      type: "select",
      label: "Type",
      options: [
        { label: "Page", value: "page" },
        { label: "URL", value: "url" },
      ],
    },
    pageId: {
      type: "text",
      label: "Page id",
      description: "Например: home, about, contact",
    },
    url: {
      type: "text",
      label: "URL",
      description: "Например: https://example.com или /some-route",
    },
    target: {
      type: "select",
      label: "Target",
      options: [
        { label: "Same window", value: "_self" },
        { label: "New window", value: "_blank" },
        { label: "Parent frame", value: "_parent" },
        { label: "Top frame", value: "_top" },
      ],
    },
    variant: {
      type: "select",
      label: "Variant",
      options: [
        { label: "Default", value: "default" },
        { label: "Button", value: "button" },
      ],
    },
    fontSize: {
      type: "number",
      label: "Font size (px)",
      min: 10,
      max: 40,
    },
    fontWeight: {
      type: "select",
      label: "Font weight",
      options: [
        { label: "Regular", value: "400" },
        { label: "Medium", value: "500" },
        { label: "Semi-bold", value: "600" },
        { label: "Bold", value: "700" },
      ],
    },
    color: {
      type: "text",
      label: "Color (CSS)",
    },
    customCss: {
      type: "textarea",
      label: "Custom CSS",
      description: `Примеры:
- Подчёркивание: text-decoration: underline;
- Отступы: padding: 8px 16px; margin: 4px;
- Границы: border: 1px solid #3b82f6; border-radius: 4px;
- Фон кнопки: background-color: #3b82f6; color: white;`,
    },
  },

  defaultProps: {
    text: "Link",
    kind: "page",
    pageId: "home",
    url: "https://example.com",
    target: "_self",
    variant: "default",
    fontSize: 16,
    fontWeight: "400",
    color: "#3b82f6",
  },

  render: ({
    text,
    kind = "page",
    pageId = "home",
    url,
    target = "_self",
    variant = "default",
    fontSize,
    fontWeight,
    color,
    customCss,
    puck,
  }) => {
    const isButton = variant === "button";

    const baseStyle: React.CSSProperties = {
      fontSize,
      fontWeight,
      color,
      textDecoration: isButton ? "none" : "underline",
      display: "inline-block",
      ...parseCss(customCss),
    };

    if (isButton) {
      baseStyle.padding = baseStyle.padding || "8px 16px";
      baseStyle.borderRadius = baseStyle.borderRadius || "4px";
      baseStyle.backgroundColor = baseStyle.backgroundColor || "#3b82f6";
      baseStyle.color = baseStyle.color || "#ffffff";
      baseStyle.border = baseStyle.border || "none";
      baseStyle.cursor = "pointer";
    }

    if (kind === "page") {
      const to = puck.isEditing ? `/page/${pageId}` : `/preview/${pageId}`;
      return (
        <RouterLink ref={puck.dragRef as any} to={to} style={baseStyle}>
          {text || "Link"}
        </RouterLink>
      );
    }

    return (
      <a
        ref={puck.dragRef}
        href={url || "#"}
        target={target}
        style={baseStyle}
      >
        {text || "Link"}
      </a>
    );
  },
};
