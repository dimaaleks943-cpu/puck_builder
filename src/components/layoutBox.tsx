import { ComponentConfig } from "@puckeditor/core";
import { parseCss } from "../utils/parseCss";

/**
 * Универсальный блок в стиле Webflow: один компонент с полями
 * Display, Size, Position, Spacing, Border, Typography, Background.
 * Контент — слот, стили применяются к контейнеру (и типографика наследуется детьми).
 */

type LayoutBoxProps = {
  content: React.ComponentType<any>;

  /** Display: block | flex | grid | none */
  display?: "block" | "flex" | "grid" | "none";

  /** Size — width, height, min/max, overflow. Значения как в CSS: auto, 100%, 100px. */
  width?: string;
  height?: string;
  minWidth?: string;
  minHeight?: string;
  maxWidth?: string;
  maxHeight?: string;
  overflow?: "visible" | "hidden" | "scroll" | "auto";

  /** Position */
  position?: "static" | "relative" | "absolute" | "fixed" | "sticky";
  top?: string;
  right?: string;
  bottom?: string;
  left?: string;

  /** Spacing — margin и padding. Пример: 10px, 10px 20px. */
  margin?: string;
  padding?: string;

  /** Flex (используется при display: flex) */
  flexDirection?: "row" | "column";
  alignItems?: "flex-start" | "center" | "flex-end" | "stretch";
  justifyContent?:
    | "flex-start"
    | "center"
    | "flex-end"
    | "space-between"
    | "space-around";
  gap?: string;

  /** Grid (при display: grid) */
  gridColumns?: number;
  gridGap?: string;

  /** Border */
  borderWidth?: string;
  borderStyle?: "none" | "solid" | "dashed" | "dotted" | "double";
  borderColor?: string;
  borderRadius?: string;

  /** Typography (наследуется детьми) */
  fontFamily?: string;
  fontSize?: string;
  fontWeight?: string;
  color?: string;
  textAlign?: "left" | "center" | "right" | "justify";
  lineHeight?: string;

  /** Background */
  backgroundColor?: string;

  /** Effects */
  opacity?: number;
  boxShadow?: string;

  /** Скрыть при ширине меньше */
  hideBelowWidth?: "" | "600" | "800" | "1024";

  customCss?: string;
};

export const LayoutBox: ComponentConfig<LayoutBoxProps> = {
  label: "Layout (Box)",

  fields: {
    content: {
      type: "slot",
    },

    /* ---------- Display ---------- */
    display: {
      type: "select",
      label: "Display",
      options: [
        { label: "Block", value: "block" },
        { label: "Flex", value: "flex" },
        { label: "Grid", value: "grid" },
        { label: "None", value: "none" },
      ],
    },

    /* ---------- Size ---------- */
    width: {
      type: "text",
      label: "Width",
    },
    height: {
      type: "text",
      label: "Height",
    },
    minWidth: {
      type: "text",
      label: "Min width",
    },
    minHeight: {
      type: "text",
      label: "Min height",
    },
    maxWidth: {
      type: "text",
      label: "Max width",
    },
    maxHeight: {
      type: "text",
      label: "Max height",
    },
    overflow: {
      type: "select",
      label: "Overflow",
      options: [
        { label: "Visible", value: "visible" },
        { label: "Hidden", value: "hidden" },
        { label: "Scroll", value: "scroll" },
        { label: "Auto", value: "auto" },
      ],
    },

    /* ---------- Position ---------- */
    position: {
      type: "select",
      label: "Position",
      options: [
        { label: "Static", value: "static" },
        { label: "Relative", value: "relative" },
        { label: "Absolute", value: "absolute" },
        { label: "Fixed", value: "fixed" },
        { label: "Sticky", value: "sticky" },
      ],
    },
    top: { type: "text", label: "Top" },
    right: { type: "text", label: "Right" },
    bottom: { type: "text", label: "Bottom" },
    left: { type: "text", label: "Left" },

    /* ---------- Spacing ---------- */
    margin: {
      type: "text",
      label: "Margin",
    },
    padding: {
      type: "text",
      label: "Padding",
    },

    /* ---------- Flex ---------- */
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
    gap: {
      type: "text",
      label: "Gap",
    },

    /* ---------- Grid ---------- */
    gridColumns: {
      type: "number",
      label: "Grid columns",
      min: 1,
      max: 12,
    },
    gridGap: {
      type: "text",
      label: "Grid gap",
    },

    /* ---------- Border ---------- */
    borderWidth: {
      type: "text",
      label: "Border width",
    },
    borderStyle: {
      type: "select",
      label: "Border style",
      options: [
        { label: "None", value: "none" },
        { label: "Solid", value: "solid" },
        { label: "Dashed", value: "dashed" },
        { label: "Dotted", value: "dotted" },
        { label: "Double", value: "double" },
      ],
    },
    borderColor: {
      type: "text",
      label: "Border color",
    },
    borderRadius: {
      type: "text",
      label: "Border radius",
    },

    /* ---------- Typography ---------- */
    fontFamily: {
      type: "text",
      label: "Font family",
    },
    fontSize: {
      type: "text",
      label: "Font size",
    },
    fontWeight: {
      type: "text",
      label: "Font weight",
    },
    color: {
      type: "text",
      label: "Color",
    },
    textAlign: {
      type: "select",
      label: "Text align",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" },
        { label: "Justify", value: "justify" },
      ],
    },
    lineHeight: {
      type: "text",
      label: "Line height",
    },

    /* ---------- Background ---------- */
    backgroundColor: {
      type: "text",
      label: "Background color",
    },

    /* ---------- Effects ---------- */
    opacity: {
      type: "number",
      label: "Opacity",
      min: 0,
      max: 1,
      step: 0.1,
    },
    boxShadow: {
      type: "text",
      label: "Box shadow",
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
    content: [],
    display: "block",
    gridColumns: 3,
  },

  render: ({
    content: Content,
    display = "block",
    width,
    height,
    minWidth,
    minHeight,
    maxWidth,
    maxHeight,
    overflow,
    position,
    top,
    right,
    bottom,
    left,
    margin,
    padding,
    flexDirection = "column",
    alignItems,
    justifyContent,
    gap,
    gridColumns = 3,
    gridGap,
    borderWidth,
    borderStyle,
    borderColor,
    borderRadius,
    fontFamily,
    fontSize,
    fontWeight,
    color,
    textAlign,
    lineHeight,
    backgroundColor,
    opacity,
    boxShadow,
    hideBelowWidth,
    customCss,
  }) => {
    const responsiveClass = hideBelowWidth ? `puck-hide-below-${hideBelowWidth}` : undefined;

    const baseStyle: React.CSSProperties = {
      display: display === "none" ? "none" : display,
      width: width || undefined,
      height: height || undefined,
      minWidth: minWidth || undefined,
      minHeight: minHeight || undefined,
      maxWidth: maxWidth || undefined,
      maxHeight: maxHeight || undefined,
      overflow: overflow || undefined,
      position: position || undefined,
      top: top || undefined,
      right: right || undefined,
      bottom: bottom || undefined,
      left: left || undefined,
      margin: margin || undefined,
      padding: padding || undefined,
      borderWidth: borderWidth || undefined,
      borderStyle: borderStyle || undefined,
      borderColor: borderColor || undefined,
      borderRadius: borderRadius || undefined,
      fontFamily: fontFamily || undefined,
      fontSize: fontSize || undefined,
      fontWeight: fontWeight || undefined,
      color: color || undefined,
      textAlign: textAlign || undefined,
      lineHeight: lineHeight || undefined,
      backgroundColor: backgroundColor || undefined,
      opacity: opacity != null ? opacity : undefined,
      boxShadow: boxShadow || undefined,
      ...parseCss(customCss),
    };

    if (display === "flex") {
      baseStyle.flexDirection = flexDirection;
      baseStyle.alignItems = alignItems;
      baseStyle.justifyContent = justifyContent;
      baseStyle.gap = gap || undefined;
    }

    if (display === "grid") {
      baseStyle.gridTemplateColumns = `repeat(${gridColumns}, minmax(0, 1fr))`;
      baseStyle.gap = gridGap || gap || undefined;
    }

    // Слот при пустом состоянии может прийти как [] или не-компонент — рендер тогда падает в DropZoneChild
    const Wrapper =
      typeof Content === "function" ? Content : "div";
    return (
      <Wrapper
        className={responsiveClass}
        style={baseStyle}
      />
    );
  },
};
