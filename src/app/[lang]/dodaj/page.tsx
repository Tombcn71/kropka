import { container, PageHeading } from "@/components/site/layout-parts";
import { PostWizard } from "@/components/site/post-wizard";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = () => pageMetadata("wizardTitle", "wizardSub");

export default async function PostPage() {
  const { t } = await getI18n();
  return (
    <div className={container}>
      <PageHeading title={t.wizardTitle} sub={t.wizardSub} />
      <PostWizard />
    </div>
  );
}
