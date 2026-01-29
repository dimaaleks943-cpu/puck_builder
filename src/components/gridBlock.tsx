import { ComponentConfig } from "@puckeditor/core";
import { parseCss } from "../utils/parseCss";
import { generateMobileGridCss, escapeClassName } from "../utils/mobileGridCss";

/**
 * Пропсы блока Grid.
 *
 * mobilePlacement — размещение на мобилке: строки через " | ", ячейки через запятую.
 * Номер = порядок элемента (1, 2, 3…), "*" = на всю ширину ряда.
 * Не указанные элементы на мобилке скрываются.
 *
 * @example "1,3 | 2*" — верх: [1, 3], низ: [2 на всю]
 * @example "1 | 3" — верх: [1], низ: [3]; элемент 2 скрыт
 */
type GridBlockProps = {
  content: React.ComponentType<any>;

  padding?: number;
  margin?: number;
  gap?: number;

  columns?: number;
  rowGap?: number;
  columnGap?: number;

  backgroundColor?: string;
  borderRadius?: number;

  hideBelowWidth?: "" | "600" | "800" | "1024";

  mobileBreakpoint?: "" | "600" | "800" | "1024";
  mobileGridColumns?: number;
  mobilePlacement?: string;

  customCss?: string;
};

export const GridBlock: ComponentConfig<GridBlockProps> = {
  label: "Grid",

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

    columns: {
      type: "number",
      label: "Columns",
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

    mobileBreakpoint: {
      type: "select",
      label: "Мобильная сетка (при ширине ≤)",
      options: [
        { label: "Выкл", value: "" },
        { label: "600px", value: "600" },
        { label: "800px", value: "800" },
        { label: "1024px", value: "1024" },
      ],
    },
    mobileGridColumns: {
      type: "number",
      label: "Колонок на мобилке",
      min: 1,
      max: 4,
    },
    mobilePlacement: {
      type: "text",
      label: "Размещение на мобилке",
    },

    customCss: {
      type: "textarea",
      label: "Custom CSS",
    },
  },

  defaultProps: {
    content: (() => null) as React.ComponentType<any>,
    padding: 16,
    gap: 16,
    columns: 3,
    mobileGridColumns: 2,
  },

  render: ({
    content: Content,
    padding,
    margin,
    gap,
    columns = 3,
    rowGap,
    columnGap,
    backgroundColor,
    borderRadius,
    hideBelowWidth,
    mobileBreakpoint,
    mobileGridColumns = 2,
    mobilePlacement,
    id,
    customCss,
  }) => {
    const responsiveClass = hideBelowWidth ? `puck-hide-below-${hideBelowWidth}` : undefined;

    const rawMobileId =
      mobileBreakpoint && mobilePlacement?.trim()
        ? `puck-mobile-grid-${id ?? mobilePlacement.slice(0, 40).replace(/\s/g, "")}`
        : undefined;
    const mobileGridClass = rawMobileId ? escapeClassName(rawMobileId) : undefined;

    const mobileCss =
      mobileGridClass && mobileBreakpoint && mobilePlacement?.trim()
        ? generateMobileGridCss(
            rawMobileId!,
            Number(mobileBreakpoint),
            Math.max(1, mobileGridColumns ?? 2),
            mobilePlacement,
            gap
          )
        : "";

    const className = [responsiveClass, mobileGridClass].filter(Boolean).join(" ") || undefined;

    return (
      <>
        {mobileCss ? <style dangerouslySetInnerHTML={{ __html: mobileCss }} /> : null}
        <Content
          className={className}
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
            rowGap: rowGap ?? gap,
            columnGap: columnGap ?? gap,
            padding,
            margin,
            backgroundColor,
            borderRadius,
            ...parseCss(customCss),
          }}
        />
      </>
    );
  },
};
