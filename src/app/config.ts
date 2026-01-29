import type { Config } from "@puckeditor/core";
import { Heading } from "../components/heading";
import { Text } from "../components/text";
import { LayoutBlock } from "../components/layoutBlock";
import { Table } from "../components/table";
import { Link } from "../components/link";

export const config: Config = {
  components: {
    Heading,
    Text,
    LayoutBlock,
    Table,
    Link,
  },

  categories: {
    layout: {
      title: "Layout",
      components: ["LayoutBlock"],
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
