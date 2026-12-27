import { DirectoryPage } from "@/components/site/directory-page";
import { schools } from "@/data/content";
import { pageMetadata } from "@/i18n/server";

export const generateMetadata = () => pageMetadata("schoolsTitle", "schoolsSub");

export default function Page() {
  return <DirectoryPage section="schools" items={schools} />;
}
