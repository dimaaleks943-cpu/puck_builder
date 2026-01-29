import "@puckeditor/core/puck.css";
import { BrowserRouter, Link, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { useCallback, useMemo, useState } from "react";
import type { Data } from "@puckeditor/core";
import { ConstructorPage } from "./pages/ConstructorPage.tsx";
import { PreviewPage } from "./pages/PreviewPage.tsx";
import { initialData } from "./app/initialData.ts";

const STORAGE_KEY = "puck-pages";

const emptyPage: Data = { root: { props: {} }, content: [], zones: {} };

const AppContent = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const pathname = location.pathname;

  const isConstructor = pathname === "/" || pathname.startsWith("/page");

  let pageId = "home";
  if (pathname.startsWith("/page/")) pageId = pathname.slice("/page/".length);
  else if (pathname.startsWith("/preview/")) pageId = pathname.slice("/preview/".length);

  const [pages, setPages] = useState<Record<string, Data>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as Record<string, Data>;
    } catch {
      // ignore
    }
    // initialData может быть одной страницей (root/content) или объектом страниц { home: {...} }
    const init = initialData as Record<string, Data> | Data;
    if (init && "root" in init && !("home" in init)) {
      return { home: init as Data };
    }
    return (init as Record<string, Data>) ?? { home: emptyPage };
  });

  const data = useMemo<Data>(
    () => pages[pageId] ?? emptyPage,
    [pages, pageId]
  );

  const setData = useCallback(
    (next: Data) => {
      setPages((prev) => ({ ...prev, [pageId]: next }));
    },
    [pageId]
  );

  const allPageIds = useMemo(
    () => Object.keys(pages).sort((a, b) => a.localeCompare(b)),
    [pages]
  );

  const saveAll = useCallback(() => {
    console.log("SAVED PAGES JSON:", JSON.stringify(pages, null, 2));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pages));
    const blob = new Blob([JSON.stringify(pages, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "puck-pages.json";
    a.click();
    URL.revokeObjectURL(url);
  }, [pages]);

  const addPage = useCallback(() => {
    const nextId = prompt("New page id (e.g. about, contact)")?.trim();
    if (!nextId) return;
    setPages((prev) => {
      if (prev[nextId]) return prev;
      return {
        ...prev,
        [nextId]: { root: { props: {} }, content: [], zones: {} },
      };
    });
    navigate(`/page/${nextId}`);
  }, [navigate]);

  return (
    <>
      <nav
        style={{
          borderBottom: "1px solid #e5e7eb",
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "12px 16px",
          background: "rgba(255,255,255,0.95)",
          flexWrap: "wrap",
        }}
      >
        {isConstructor ? (
          <>
            <strong>Page:</strong>
            <select
              value={pageId}
              onChange={(e) => navigate(`/page/${e.target.value}`)}
              style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid #e5e7eb" }}
            >
              {allPageIds.map((id) => (
                <option key={id} value={id}>
                  {id}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={addPage}
              style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid #e5e7eb", cursor: "pointer" }}
            >
              + Add page
            </button>
            <button
              type="button"
              onClick={() => navigate(`/preview/${pageId}`)}
              style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid #e5e7eb", cursor: "pointer" }}
            >
              Preview
            </button>
            <button
              type="button"
              onClick={saveAll}
              style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid #3b82f6", background: "#3b82f6", color: "white", cursor: "pointer", marginLeft: "auto" }}
            >
              Save
            </button>
          </>
        ) : (
          <>
            <Link to="/" style={{ marginRight: 8 }}>
              ← Back to constructor
            </Link>
            <span style={{ color: "#6b7280" }}>Page: {pageId}</span>
          </>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<ConstructorPage pageId={pageId} data={data} setData={setData} />} />
        <Route path="/page/:pageId" element={<ConstructorPage pageId={pageId} data={data} setData={setData} />} />
        <Route path="/preview" element={<PreviewPage />} />
        <Route path="/preview/:pageId" element={<PreviewPage />} />
      </Routes>
    </>
  );
};

const App = () => (
  <BrowserRouter>
    <AppContent />
  </BrowserRouter>
);

export default App;
