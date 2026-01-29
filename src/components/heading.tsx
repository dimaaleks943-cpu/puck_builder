import { ComponentConfig } from "@puckeditor/core";
import { parseCss } from "../utils/parseCss";

type HeadingProps = {
  text?: string;
  as: "h1" | "h2" | "h3" | "h4";
  fontFamily?: string;
  fontSize?: number;
  lineHeight?: number;
  fontWeight?: string;
  textAlign?: "left" | "center" | "right";
  textTransform?: "none" | "uppercase" | "lowercase" | "capitalize";
  letterSpacing?: number;
  color?: string;
  customCss?: string;
};

export const Heading: ComponentConfig<HeadingProps> = {
  inline: false,

  fields: {
    text: { type: "text", label: "Text" },

    as: {
      type: "select",
      label: "Tag",
      options: [
        { label: "H1", value: "h1" },
        { label: "H2", value: "h2" },
        { label: "H3", value: "h3" },
        { label: "H4", value: "h4" },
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
      min: 12,
      max: 80,
    },

    lineHeight: {
      type: "number",
      label: "Line height",
      step: 0.1,
      min: 0.8,
      max: 2,
    },

    fontWeight: {
      type: "select",
      label: "Font weight",
      options: [
        { label: "Light", value: "300" },
        { label: "Regular", value: "400" },
        { label: "Medium", value: "500" },
        { label: "Semi-bold", value: "600" },
        { label: "Bold", value: "700" },
      ],
    },

    textAlign: {
      type: "select",
      label: "Align",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" },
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
      min: -5,
      max: 20,
      step: 0.5,
    },

    color: {
      type: "text",
      label: "Color (CSS)",
    },

    customCss: {
      type: "textarea",
      label: "Custom CSS",
      description: "Пример: margin-bottom: 16px; text-shadow: 0 2px 4px rgba(0,0,0,0.1);",
    },
  },

  defaultProps: {
    as: "h1",
    text: "Heading",
    fontFamily: "Inter, sans-serif",
    fontSize: 36,
    lineHeight: 1.2,
    fontWeight: "700",
    textAlign: "left",
    color: "#111827",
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
    customCss,
    puck,
  }) => {
    const Tag = as || "h1";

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
          margin: 0,
          ...parseCss(customCss),
        }}
      >
        {text || "Heading"}
      </Tag>
    );
  },
};

