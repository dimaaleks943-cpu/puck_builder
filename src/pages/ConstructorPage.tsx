import { Puck, type Data } from "@puckeditor/core";
import "@puckeditor/core/puck.css";
import { config } from "../app/config";

type ConstructorPageProps = {
  pageId: string;
  data: Data;
  setData: (data: Data) => void;
};

export const ConstructorPage = ({ pageId, data, setData }: ConstructorPageProps) => (
    <div style={{ height: "calc(100vh - 52px)" }}>
      <Puck
        key={pageId}
        config={config}
        data={data}
        onChange={setData}
        overrides={{ headerActions: () => <></> }}
      />
    </div>
);
