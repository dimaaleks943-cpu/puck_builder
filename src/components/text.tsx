import { ComponentConfig } from "@puckeditor/core";
import { parseCss } from "../utils/parseCss";

type TextProps = {
  text?: string;
  as: "p" | "span" | "div";
  fontFamily?: string;
  fontSize?: number;
  lineHeight?: number;
  fontWeight?: string;
  textAlign?: "left" | "center" | "right" | "justify";
  textTransform?: "none" | "uppercase" | "lowercase" | "capitalize";
  letterSpacing?: number;
  color?: string;
  maxWidth?: number;
  customCss?: string;
};

export const Text: ComponentConfig<TextProps> = {
  inline: false,

  fields: {
    text: { type: "textarea", label: "Text" },

    as: {
      type: "select",
      label: "Tag",
      options: [
        { label: "Paragraph", value: "p" },
        { label: "Span", value: "span" },
        { label: "Div", value: "div" },
      ],
    },

    fontFamily: {
      type: "select",
      label: "Font",
      options: [
        { label: "Inter", value: "Inter, sans-serif" },
        { label: "Roboto", value: "Roboto, sans-serif" },
        { label: "Serif", value: "serif" },
      ],
    },

    fontSize: {
      type: "number",
      label: "Font size (px)",
      min: 10,
      max: 40,
    },

    lineHeight: {
      type: "number",
      label: "Line height",
      step: 0.1,
      min: 0.8,
      max: 2.4,
    },

    fontWeight: {
      type: "select",
      label: "Font weight",
      options: [
        { label: "Regular", value: "400" },
        { label: "Medium", value: "500" },
        { label: "Semi-bold", value: "600" },
      ],
    },

    textAlign: {
      type: "select",
      label: "Align",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" },
        { label: "Justify", value: "justify" },
      ],
    },

    textTransform: {
      type: "select",
      label: "Transform",
      options: [
        { label: "None", value: "none" },
        { label: "Uppercase", value: "uppercase" },
        { label: "Lowercase", value: "lowercase" },
        { label: "Capitalize", value: "capitalize" },
      ],
    },

    letterSpacing: {
      type: "number",
      label: "Letter spacing (px)",
      min: -3,
      max: 10,
      step: 0.5,
    },

    color: {
      type: "text",
      label: "Color (CSS)",
    },

    maxWidth: {
      type: "number",
      label: "Max width (px)",
      min: 0,
      max: 1200,
    },

    customCss: {
      type: "textarea",
      label: "Custom CSS",
      description: "Пример: margin-top: 8px; opacity: 0.8;",
    },
  },

  defaultProps: {
    as: "p",
    text: "Text",
    fontFamily: "Inter, sans-serif",
    fontSize: 16,
    lineHeight: 1.5,
    fontWeight: "400",
    textAlign: "left",
    color: "#374151",
    maxWidth: 640,
  },

  render: ({
    as,
    text,
    fontFamily,
    fontSize,
    lineHeight,
    fontWeight,
    textAlign,
    textTransform,
    letterSpacing,
    color,
    maxWidth,
    customCss,
    puck,
  }) => {
    const Tag = as || "p";

    return (
      <Tag
        ref={puck.dragRef}
        style={{
          fontFamily,
          fontSize,
          lineHeight,
          fontWeight,
          textAlign,
          textTransform,
          letterSpacing,
          color,
          maxWidth,
          margin: 0,
          ...parseCss(customCss),
        }}
      >
        {text || "Text"}
      </Tag>
    );
  },
};

