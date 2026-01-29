import { ComponentConfig } from "@puckeditor/core";
import { tableData } from "../app/tableData";
import { parseCss } from "../utils/parseCss";

type TableProps = {
  title?: string;
  /**
   * Список колонок через запятую, например: "id,name,email".
   * Если не задано — показываем все поля из данных.
   */
  columns?: string;
  customCss?: string;
};

export const Table: ComponentConfig<TableProps> = {
  label: "Table",

  fields: {
    title: {
      type: "text",
      label: "Title",
    },
    columns: {
      type: "text",
      label: "Columns",
    },
    customCss: {
      type: "textarea",
      label: "Custom CSS",
    },
  },

  render: ({ title, columns, customCss, puck }) => {
    const rows = tableData;

    if (!rows.length) {
      return (
        <div ref={puck.dragRef} style={parseCss(customCss)}>
          <em>Нет данных для таблицы</em>
        </div>
      );
    }

    const allColumns = Object.keys(rows[0]);

    const selectedColumns = columns
      ? columns
          .split(",")
          .map((c) => c.trim())
          .filter((c) => allColumns.includes(c))
      : allColumns;

    return (
      <div ref={puck.dragRef} style={parseCss(customCss)}>
        {title && <h3 style={{ marginBottom: 12 }}>{title}</h3>}

        <table
          style={{
            borderCollapse: "collapse",
            width: "100%",
          }}
        >
          <thead>
            <tr>
              {selectedColumns.map((col) => (
                <th
                  key={col}
                  style={{
                    textAlign: "left",
                    padding: "8px 12px",
                    borderBottom: "1px solid #e5e7eb",
                    fontSize: 12,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    color: "#6b7280",
                  }}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={(row as any).id ?? JSON.stringify(row)}>
                {selectedColumns.map((col) => (
                  <td
                    key={col}
                    style={{
                      padding: "8px 12px",
                      borderBottom: "1px solid #f3f4f6",
                      fontSize: 14,
                    }}
                  >
                    {(row as any)[col]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  },
};

