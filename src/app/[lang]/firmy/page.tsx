import { DirectoryPage } from "@/components/site/directory-page";
import { firms } from "@/data/content";
import { pageMetadata } from "@/i18n/server";

export const generateMetadata = () => pageMetadata("firmsTitle", "firmsSub");

export default function Page() {
  return <DirectoryPage section="firms" items={firms} />;
}
