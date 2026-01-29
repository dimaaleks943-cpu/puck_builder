import { ComponentConfig } from "@puckeditor/core";
import { parseCss } from "../utils/parseCss";

type LayoutMode = "block" | "flex" | "grid";

type LayoutBlockProps = {
  content: React.ComponentType<any>;

  layout?: LayoutMode;

  padding?: number;
  margin?: number;
  gap?: number;

  // Flex
  flexDirection?: "row" | "column";
  alignItems?: "flex-start" | "center" | "flex-end" | "stretch";
  justifyContent?:
    | "flex-start"
    | "center"
    | "flex-end"
    | "space-between"
    | "space-around";

  // Grid
  columns?: number;
  rowGap?: number;
  columnGap?: number;

  backgroundColor?: string;
  borderRadius?: number;

  customCss?: string;
};

export const LayoutBlock: ComponentConfig<LayoutBlockProps> = {
  label: "Layout block",

  fields: {
    content: {
      type: "slot",
    },

    layout: {
      type: "select",
      label: "Layout",
      options: [
        { label: "Block", value: "block" },
        { label: "Flex", value: "flex" },
        { label: "Grid", value: "grid" },
      ],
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
      label: "Flex direction",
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

    columns: {
      type: "number",
      label: "Grid columns",
      min: 1,
      max: 12,
    },

    rowGap: {
      type: "number",
      label: "Row gap (px)",
      min: 0,
      max: 64,
    },

    columnGap: {
      type: "number",
      label: "Column gap (px)",
      min: 0,
      max: 64,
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

    customCss: {
      type: "textarea",
      label: "Custom CSS",
      description: "Пример: border: 1px solid #eee;",
    },
  },

  defaultProps: {
    layout: "block",
    padding: 16,
    gap: 16,
  },

  render: ({
    content: Content,
    layout = "block",
    padding,
    margin,
    gap,
    flexDirection = "column",
    alignItems = "flex-start",
    justifyContent = "flex-start",
    columns = 3,
    rowGap,
    columnGap,
    backgroundColor,
    borderRadius,
    customCss,
  }) => {
    const isFlex = layout === "flex";
    const isGrid = layout === "grid";

    return (
      <Content
        style={{
          display: isFlex ? "flex" : isGrid ? "grid" : "block",
          flexDirection: isFlex ? flexDirection : undefined,
          alignItems: isFlex ? alignItems : undefined,
          justifyContent: isFlex ? justifyContent : undefined,
          gap: isFlex ? gap : undefined,
          gridTemplateColumns: isGrid ? `repeat(${columns}, minmax(0, 1fr))` : undefined,
          rowGap: isGrid ? rowGap ?? gap : undefined,
          columnGap: isGrid ? columnGap ?? gap : undefined,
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

