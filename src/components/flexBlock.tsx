import { ComponentConfig } from "@puckeditor/core";
import { parseCss } from "../utils/parseCss";

type FlexBlockProps = {
  content: React.ComponentType<any>;

  padding?: number;
  margin?: number;
  gap?: number;

  flexDirection?: "row" | "column";
  alignItems?: "flex-start" | "center" | "flex-end" | "stretch";
  justifyContent?:
    | "flex-start"
    | "center"
    | "flex-end"
    | "space-between"
    | "space-around";

  backgroundColor?: string;
  borderRadius?: number;

  hideBelowWidth?: "" | "600" | "800" | "1024";

  customCss?: string;
};

export const FlexBlock: ComponentConfig<FlexBlockProps> = {
  label: "Flex",

  fields: {
    content: {
      type: "slot",
    },

    padding: {
      type: "number",
      label: "Padding (px)",
      min: 0,
      max: 128,
    },

    margin: {
      type: "number",
      label: "Margin (px)",
      min: 0,
      max: 128,
    },

    gap: {
      type: "number",
      label: "Gap (px)",
      min: 0,
      max: 64,
    },

    flexDirection: {
      type: "select",
      label: "Direction",
      options: [
        { label: "Row", value: "row" },
        { label: "Column", value: "column" },
      ],
    },

    alignItems: {
      type: "select",
      label: "Align items",
      options: [
        { label: "Start", value: "flex-start" },
        { label: "Center", value: "center" },
        { label: "End", value: "flex-end" },
        { label: "Stretch", value: "stretch" },
      ],
    },

    justifyContent: {
      type: "select",
      label: "Justify content",
      options: [
        { label: "Start", value: "flex-start" },
        { label: "Center", value: "center" },
        { label: "End", value: "flex-end" },
        { label: "Space between", value: "space-between" },
        { label: "Space around", value: "space-around" },
      ],
    },

    backgroundColor: {
      type: "text",
      label: "Background color",
    },

    borderRadius: {
      type: "number",
      label: "Border radius (px)",
      min: 0,
      max: 64,
    },

    hideBelowWidth: {
      type: "select",
      label: "Скрыть при ширине меньше",
      options: [
        { label: "Не скрывать", value: "" },
        { label: "600px", value: "600" },
        { label: "800px", value: "800" },
        { label: "1024px", value: "1024" },
      ],
    },

    customCss: {
      type: "textarea",
      label: "Custom CSS",
    },
  },

  defaultProps: {
    padding: 16,
    gap: 16,
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "flex-start",
  },

  render: ({
    content: Content,
    padding,
    margin,
    gap,
    flexDirection = "column",
    alignItems = "flex-start",
    justifyContent = "flex-start",
    backgroundColor,
    borderRadius,
    hideBelowWidth,
    customCss,
  }) => {
    const responsiveClass = hideBelowWidth ? `puck-hide-below-${hideBelowWidth}` : undefined;

    return (
      <Content
        className={responsiveClass}
        style={{
          display: "flex",
          flexDirection,
          alignItems,
          justifyContent,
          gap,
          padding,
          margin,
          backgroundColor,
          borderRadius,
          ...parseCss(customCss),
        }}
      />
    );
  },
};
