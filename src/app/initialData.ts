import type { Data } from "@puckeditor/core";

export const initialData: Data = {
  "home": {
    "root": {
      "props": {}
    },
    "content": [
      {
        "type": "LayoutBlock",
        "props": {
          "content": [
            {
              "type": "Heading",
              "props": {
                "id": "Heading-69c7ea74-641a-4656-9162-e9da22612d97",
                "as": "h1",
                "text": "Heading",
                "fontFamily": "Inter, sans-serif",
                "fontSize": 36,
                "lineHeight": 1.2,
                "fontWeight": "700",
                "textAlign": "left",
                "color": "#111827"
              }
            },
            {
              "type": "LayoutBlock",
              "props": {
                "content": [
                  {
                    "type": "LayoutBlock",
                    "props": {
                      "content": [
                        {
                          "type": "Text",
                          "props": {
                            "id": "Text-37f82fa8-58bf-42d9-a383-d369e4b58ac6",
                            "as": "p",
                            "text": "Text",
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
                            "id": "Text-3954b920-4c02-41fc-b707-97b45ac0008e",
                            "as": "p",
                            "text": "Text",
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
                            "id": "Text-1bed3eee-e929-45be-990a-eca23e46017d",
                            "as": "p",
                            "text": "Text",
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
                            "id": "Text-5a318bb3-81c6-48dd-a474-61337348ec69",
                            "as": "p",
                            "text": "Text",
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
                      "id": "LayoutBlock-6fa8e44a-1ac8-4199-9f13-0ebc30ba7d45",
                      "layout": "block",
                      "padding": 16,
                      "gap": 16
                    }
                  },
                  {
                    "type": "LayoutBlock",
                    "props": {
                      "content": [
                        {
                          "type": "Text",
                          "props": {
                            "id": "Text-0f6a2831-9f09-452a-80a4-dd3b529fd09e",
                            "as": "p",
                            "text": "Text",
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
                            "id": "Text-4f1a24df-d093-42ec-9d56-8135957d8db6",
                            "as": "p",
                            "text": "Text",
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
                            "id": "Text-972eb219-cef3-468f-be95-8e163a052cb7",
                            "as": "p",
                            "text": "Text",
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
                            "id": "Text-c5d3a521-5cd4-4a54-855e-2e92d0cbb9b2",
                            "as": "p",
                            "text": "Text",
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
                      "id": "LayoutBlock-f67872b8-0f2f-4b19-a435-68bf67aa1fbc",
                      "layout": "block",
                      "padding": 16,
                      "gap": 16,
                      "customCss": "backgroundColor: red"
                    }
                  }
                ],
                "layout": "flex",
                "padding": 16,
                "gap": 16,
                "id": "LayoutBlock-252a75ae-c754-4303-b30d-6d72f012b6ed",
                "flexDirection": "row"
              }
            }
          ],
          "layout": "flex",
          "padding": 16,
          "gap": 16,
          "id": "LayoutBlock-fdd0e683-0e3a-4e02-81d9-79c498f0a8d9",
          "flexDirection": "column"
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