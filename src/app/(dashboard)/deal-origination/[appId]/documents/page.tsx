import { notFound } from "next/navigation";

import { PageTransition } from "@/components/dashboard/page-transition";
import { DocumentsTab } from "@/features/deal-review/documents/documents-tab";
import { getDealDetail } from "@/features/deal-review/data";

export default async function DocumentsPage({ params }: { params: Promise<{ appId: string }> }) {
  const { appId } = await params;
  if (!getDealDetail(appId)) notFound();

  return (
    <PageTransition>
      <DocumentsTab appId={appId} />
    </PageTransition>
  );
}
