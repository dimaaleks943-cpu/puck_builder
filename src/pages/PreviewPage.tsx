import { Render } from "@puckeditor/core";
import "@puckeditor/core/puck.css";
import type { Data } from "@puckeditor/core";
import { useMemo } from "react";
import { useParams } from "react-router-dom";
import { config } from "../app/config";
import { initialData } from "../app/initialData";

export const PreviewPage = () => {
  const params = useParams();
  const pageId = params.pageId || "home";
  const storageKey = "puck-pages";

  const data = useMemo<Data>(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return initialData;
      const pages = JSON.parse(raw) as Record<string, Data>;
      return pages[pageId] ?? initialData;
    } catch {
      return initialData;
    }
  }, [pageId]);

  return (
    <div>
      <Render
        config={config}
        data={data}
      />
    </div>
  );
};
