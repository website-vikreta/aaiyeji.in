import { bodyHtml } from "./body";
import { AaryaBehaviour } from "./behaviour";

export default function Page() {
  return (
    <>
      <div className="aarya-demo" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
      <AaryaBehaviour />
    </>
  );
}
