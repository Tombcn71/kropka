import { DirectoryPage } from "@/components/site/directory-page";
import { ads } from "@/data/content";
import { pageMetadata } from "@/i18n/server";

export const generateMetadata = () => pageMetadata("adsTitle", "adsSub");

export default function Page() {
  return <DirectoryPage section="ads" items={ads} />;
}
