import type { Config } from "@puckeditor/core";
import { Heading } from "../components/heading";
import { Text } from "../components/text";
import { FlexBlock } from "../components/flexBlock";
import { GridBlock } from "../components/gridBlock";
import { LayoutBox } from "../components/layoutBox";
import { Table } from "../components/table";
import { Link } from "../components/link";

export const config: Config = {
  components: {
    Heading,
    Text,
    FlexBlock,
    GridBlock,
    LayoutBox,
    Table,
    Link,
  },

  categories: {
    layout: {
      title: "Layout",
      components: ["LayoutBox", "FlexBlock", "GridBlock"],
      defaultExpanded: true,
    },
    typography: {
      title: "Typography",
      components: ["Heading", "Text", "Link"],
      defaultExpanded: true,
    },
    data: {
      title: "Data",
      components: ["Table"],
      defaultExpanded: true,
    },
  },
};
