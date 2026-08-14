import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { DetailField } from "@/components/dashboard/detail-field";
import { kybTone } from "@/features/deal-queue/data";
import { getTraderProfile, getTraderRiskSnapshot } from "@/features/deal-review/trader-profile/data";

const bsaTone = {
  Acceptable: "good",
  "Under Review": "warning",
  "Concerns Identified": "critical",
} as const;

/** Trader Profile tab: business/trade details on the left, a risk snapshot + admin notes on the right. */
export function TraderProfileTab({ appId }: { appId: string }) {
  const profile = getTraderProfile(appId);
  const risk = getTraderRiskSnapshot(appId);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="flex flex-col gap-6 lg:col-span-2">
        <Card className="gap-1 p-5">
          <p className="mb-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">
            Business Information
          </p>
          <DetailField label="Business Name" value={profile.businessName} />
          <DetailField label="RC Number" value={profile.rcNumber} />
          <DetailField label="TIN" value={profile.tin} />
          <DetailField label="Business Address" value={profile.businessAddress} />
          <DetailField label="Year Incorporated" value={profile.yearIncorporated} />
          <DetailField label="Business Type" value={profile.businessType} />
          <DetailField label="Contact Person" value={profile.contactPerson} />
          <DetailField label="Phone" value={profile.phone} />
          <DetailField label="Email" value={profile.email} bordered={false} />
        </Card>

        <Card className="gap-1 p-5">
          <p className="mb-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">Trade Profile</p>
          <DetailField label="Trade Profile" value={profile.tradeProfile} />
          <DetailField label="Commodity Types" value={profile.commodityTypes} />
          <DetailField label="Avg Monthly Vol" value={profile.avgMonthlyVolume} />
          <DetailField label="Key Buyers" value={profile.keyBuyers} />
          <DetailField label="Key Suppliers" value={profile.keySuppliers} bordered={false} />
        </Card>
      </div>

      <Card className="gap-4 p-5">
        <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">Trader Risk Snapshot</p>
        <div className="flex flex-col gap-0">
          <div className="flex items-center justify-between border-b border-border py-3 text-sm">
            <span className="text-muted-foreground">KYB Status</span>
            <Badge variant={kybTone[risk.kybStatus]}>{risk.kybStatus}</Badge>
          </div>
          <DetailField label="Prior Financing" value={risk.priorFinancing} />
          <DetailField label="Repayment Hist." value={risk.repaymentHistory} />
          <DetailField label="Active Exposure" value={risk.activeExposure} />
          <div className="flex items-center justify-between py-3 text-sm">
            <span className="text-muted-foreground">BSA Status</span>
            <Badge variant={bsaTone[risk.bsaStatus]}>{risk.bsaStatus}</Badge>
          </div>
        </div>

        <div>
          <p className="mb-1.5 text-xs font-medium tracking-wider text-muted-foreground uppercase">Admin Notes</p>
          {/* No persistence yet — wire this up once a Server Action exists. */}
          <Textarea placeholder="Add internal notes about this trader..." className="min-h-20" />
        </div>
      </Card>
    </div>
  );
}
