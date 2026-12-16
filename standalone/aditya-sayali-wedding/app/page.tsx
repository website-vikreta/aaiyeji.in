import { DEFAULT_LANG } from "@/content/invite.config";
import { InviteShell } from "@/components/InviteShell";

export default function RootPage() {
  return <InviteShell lang={DEFAULT_LANG} />;
}
