import { DirectoryPage } from "@/components/site/directory-page";
import { pageMetadata } from "@/i18n/server";
import { listArticles } from "@/lib/articles";

export const generateMetadata = () => pageMetadata("blogTitle", "blogSub");

export default async function Page() {
  // De volledige tekst is hier niet nodig; die hoort bij de detailpagina.
  const items = (await listArticles()).map((article) => ({ ...article, body: undefined }));
  return <DirectoryPage section="blog" items={items} />;
}
