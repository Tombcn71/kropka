import { DirectoryPage } from "@/components/site/directory-page";
import { organisations } from "@/data/content";
import { pageMetadata } from "@/i18n/server";

export const generateMetadata = () => pageMetadata("orgsTitle", "orgsSub");

export default function Page() {
  return <DirectoryPage section="orgs" items={organisations} />;
}
