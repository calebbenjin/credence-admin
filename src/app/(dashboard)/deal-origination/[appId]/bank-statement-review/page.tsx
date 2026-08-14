import { notFound } from "next/navigation";

import { PageTransition } from "@/components/dashboard/page-transition";
import { BankStatementTab } from "@/features/deal-review/bank-statement/bank-statement-tab";
import { getDealDetail } from "@/features/deal-review/data";

export default async function BankStatementReviewPage({ params }: { params: Promise<{ appId: string }> }) {
  const { appId } = await params;
  if (!getDealDetail(appId)) notFound();

  return (
    <PageTransition>
      <BankStatementTab appId={appId} />
    </PageTransition>
  );
}
