import { DirectoryPage } from "@/components/site/directory-page";
import { articles } from "@/data/content";
import { pageMetadata } from "@/i18n/server";

export const generateMetadata = () => pageMetadata("blogTitle", "blogSub");

export default function Page() {
  return <DirectoryPage section="blog" items={articles} />;
}
