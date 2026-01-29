import type { Data } from "@puckeditor/core";

export const initialData: Data = {
  "home": {
    "root": {
      "props": {}
    },
    "content": [
      {
        "type": "FlexBlock",
        "props": {
          "content": [
            {
              "type": "Heading",
              "props": {
                "as": "h1",
                "text": "Home Page",
                "fontFamily": "Inter, sans-serif",
                "fontSize": 36,
                "lineHeight": 1.2,
                "fontWeight": "700",
                "textAlign": "left",
                "color": "#111827",
                "id": "Heading-a6d5dc47-69dd-4cf0-a2b4-4f41f165be66"
              }
            },
            {
              "type": "GridBlock",
              "props": {
                "content": [
                  {
                    "type": "Text",
                    "props": {
                      "id": "Text-27b854b9-c617-47c4-b207-7dadc75abb7b",
                      "as": "p",
                      "text": "Text1",
                      "fontFamily": "Inter, sans-serif",
                      "fontSize": 16,
                      "lineHeight": 1.5,
                      "fontWeight": "400",
                      "textAlign": "left",
                      "color": "#374151",
                      "maxWidth": 640
                    }
                  },
                  {
                    "type": "Text",
                    "props": {
                      "id": "Text-47d4e9ed-ccc5-4789-bded-316c1c2ec532",
                      "as": "p",
                      "text": "Text2",
                      "fontFamily": "Inter, sans-serif",
                      "fontSize": 16,
                      "lineHeight": 1.5,
                      "fontWeight": "400",
                      "textAlign": "left",
                      "color": "#374151",
                      "maxWidth": 640
                    }
                  },
                  {
                    "type": "Text",
                    "props": {
                      "id": "Text-453ca27b-1e9a-4efc-bceb-d71d6fd2615e",
                      "as": "p",
                      "text": "Text3",
                      "fontFamily": "Inter, sans-serif",
                      "fontSize": 16,
                      "lineHeight": 1.5,
                      "fontWeight": "400",
                      "textAlign": "left",
                      "color": "#374151",
                      "maxWidth": 640
                    }
                  }
                ],
                "padding": 16,
                "gap": 20,
                "columns": 3,
                "mobileGridColumns": 1,
                "id": "GridBlock-522e5f0a-5609-48d0-b11b-bd84f126fe91",
                "mobileBreakpoint": "600",
                "mobilePlacement": "2* | 1 |  "
              }
            }
          ],
          "padding": 16,
          "gap": 16,
          "flexDirection": "column",
          "alignItems": "flex-start",
          "justifyContent": "flex-start",
          "id": "FlexBlock-f14e5043-82cf-4c1f-815f-1c81ac3baf12"
        }
      },
      {
        "type": "Table",
        "props": {
          "id": "Table-acf086c7-c8b6-4a27-a49d-e6220c61d5c9",
          "columns": "name, email",
          "customCss": "background-color: #f9fafb; padding: 16px;\nborder-radius: 8px;\nbox-shadow: 0 1px 3px rgba(0,0,0,0.1);"
        }
      },
      {
        "type": "Link",
        "props": {
          "text": "To => About",
          "kind": "page",
          "pageId": "about",
          "url": "http://localhost:5173/about",
          "target": "_self",
          "variant": "default",
          "fontSize": 16,
          "fontWeight": "400",
          "color": "#3b82f6",
          "id": "Link-acf9ed1a-7997-4769-be17-de7e385d2348"
        }
      }
    ],
    "zones": {}
  },
  "about": {
    "root": {
      "props": {
        "title": "About"
      }
    },
    "content": [
      {
        "type": "LayoutBlock",
        "props": {
          "content": [
            {
              "type": "Heading",
              "props": {
                "as": "h1",
                "text": "About page",
                "fontFamily": "Inter, sans-serif",
                "fontSize": 36,
                "lineHeight": 1.2,
                "fontWeight": "700",
                "textAlign": "left",
                "color": "#111827",
                "id": "Heading-e8d61ddc-da7e-475f-958e-4c94a69f0f11"
              }
            }
          ],
          "layout": "block",
          "padding": 16,
          "gap": 16,
          "id": "LayoutBlock-c59681e3-aefd-4a3c-908a-2560ddf5cb9d"
        }
      }
    ],
    "zones": {}
  }
}