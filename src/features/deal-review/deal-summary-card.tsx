import { Card } from "@/components/ui/card";
import { DetailField } from "@/components/dashboard/detail-field";
import { formatNaira } from "@/lib/utils";
import type { DealDetail } from "@/features/deal-review/data";

/** The Overview tab's main card: deal terms plus the trader's own notes on the application. */
export function DealSummaryCard({ detail }: { detail: DealDetail }) {
  return (
    <Card className="gap-5 p-5">
      <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">Deal Summary</p>

      <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
        <DetailField label="Financing Type" value={detail.instrument} />
        <DetailField label="Commodity" value={detail.commodity} />
        <DetailField label="Quantity" value={detail.quantity} />
        <DetailField label="Delivery Location" value={detail.deliveryLocation} />
        <DetailField label="Expected Delivery" value={detail.expectedDelivery} />
        <DetailField label="Buyer / Offtaker" value={detail.buyer} />
        <DetailField label="Requested Financing" value={formatNaira(detail.amountNaira)} />
        <DetailField label="Trade Value" value={formatNaira(detail.tradeValueNaira)} />
        <DetailField label="Payment Terms" value={detail.paymentTerms} bordered={false} />
      </div>

      <div className="rounded-lg bg-muted p-4">
        <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">Purpose of Funds</p>
        <p className="mt-1.5 text-sm text-foreground">{detail.purposeOfFunds}</p>
      </div>

      <div className="rounded-lg bg-status-good/10 p-4">
        <p className="text-xs font-medium tracking-wider text-status-good uppercase">Profitability Declaration</p>
        <p className="mt-1.5 text-sm text-foreground">{detail.profitabilityDeclaration}</p>
      </div>

      <div className="rounded-lg bg-muted p-4">
        <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">Trader Comments</p>
        <p className="mt-1.5 text-sm text-foreground italic">&ldquo;{detail.traderComments}&rdquo;</p>
      </div>
    </Card>
  );
}
