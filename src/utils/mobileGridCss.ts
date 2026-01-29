/**
 * Парсит строку размещения мобильной сетки и генерирует CSS.
 * Формат: строки через " | ", в строке — ячейки через запятую.
 * Ячейка: номер элемента (1-based), опционально "*" = span на всю ширину ряда.
 * Элементы, не указанные в строке, на мобилке скрываются (display: none).
 *
 * Примеры:
 * "1,3 | 2*" — ряд 1: [1,3], ряд 2: [2 на всю].
 * "1 | 3" — ряд 1: [1], ряд 2: [3]; элемент 2 скрыт.
 */

export type MobilePlacement = {
  childIndex: number; // 1-based
  row: number;
  colStart: number;
  colEnd: number;
};

/**
 * Парсит одну ячейку: "2" → { index: 2, span: 1 }, "2*" → { index: 2, span: 999 } (на всю ширину ряда).
 */
const parseCell = (cell: string): { index: number; span: number } => {
  const trimmed = cell.trim();
  const starCount = (trimmed.match(/\*+$/)?.[0]?.length ?? 0);
  const num = trimmed.replace(/\*+$/, "").trim();
  const index = parseInt(num, 10);
  if (Number.isNaN(index) || index < 1) return { index: 0, span: 1 };
  const span = starCount > 0 ? 999 : 1;
  return { index, span };
};

export const parseMobilePlacement = (
  placement: string,
  columns: number
): MobilePlacement[] => {
  if (!placement.trim() || columns < 1) return [];

  const rows = placement.split("|").map((r) => r.split(",").map((c) => c.trim()).filter(Boolean));
  const result: MobilePlacement[] = [];

  rows.forEach((rowCells, rowIndex) => {
    let colCursor = 1;
    rowCells.forEach((cellStr) => {
      const { index, span } = parseCell(cellStr);
      if (index < 1) return;
      const colSpan =
        span >= 999 ? Math.max(1, columns - colCursor + 1) : Math.min(span, columns - colCursor + 1);
      const colEnd = Math.min(colCursor + colSpan, columns + 1);
      result.push({
        childIndex: index,
        row: rowIndex + 1,
        colStart: colCursor,
        colEnd: colEnd > columns ? columns + 1 : colEnd,
      });
      colCursor = colEnd > columns ? columns + 1 : colEnd;
    });
  });

  return result;
};

export const escapeClassName = (id: string): string =>
  id.replace(/[^a-zA-Z0-9-]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "") || "layout";

/**
 * Генерирует CSS для мобильной сетки: медиа-запрос + grid + правила для nth-child.
 */
export const generateMobileGridCss = (
  className: string,
  breakpointPx: number,
  columns: number,
  placement: string,
  gap?: number
): string => {
  const placements = parseMobilePlacement(placement, columns);
  if (placements.length === 0) return "";

  const safeClass = escapeClassName(className);
  const gapVal = gap != null && gap >= 0 ? `${gap}px` : "0";

  const rules: string[] = [
    `.${safeClass} { display: grid !important; grid-template-columns: repeat(${columns}, minmax(0, 1fr)) !important; gap: ${gapVal} !important; }`,
  ];

  // Сначала скрываем все дочерние элементы, затем показываем только указанные в placement.
  // Иначе элементы, не упомянутые в строке (например 3 при "2* | 1 |"), оставались бы видимыми.
  rules.push(`.${safeClass} > * { display: none !important; }`);

  placements.forEach(({ childIndex, row, colStart, colEnd }) => {
    const colSpan = colEnd === columns + 1 ? "-1" : colEnd;
    rules.push(
      `.${safeClass} > *:nth-child(${childIndex}) { display: block !important; grid-row: ${row}; grid-column: ${colStart} / ${colSpan}; }`
    );
  });

  return `@media (max-width: ${breakpointPx}px) { ${rules.join(" ")} }`;
};
