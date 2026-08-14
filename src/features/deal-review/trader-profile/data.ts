import { dealApplications } from "@/features/deal-queue/data";

export type TraderProfile = {
  businessName: string;
  rcNumber: string;
  tin: string;
  businessAddress: string;
  yearIncorporated: string;
  businessType: string;
  contactPerson: string;
  phone: string;
  email: string;
  tradeProfile: string;
  commodityTypes: string;
  avgMonthlyVolume: string;
  keyBuyers: string;
  keySuppliers: string;
};

export type BsaStatus = "Acceptable" | "Under Review" | "Concerns Identified";

export type TraderRiskSnapshot = {
  kybStatus: "Verified" | "Pending" | "Rejected";
  priorFinancing: string;
  repaymentHistory: string;
  activeExposure: string;
  bsaStatus: BsaStatus;
};

const profileByAppId: Record<string, TraderProfile> = {
  "APP-2026-001": {
    businessName: "Agro Ventures Ltd",
    rcNumber: "RC-1045923",
    tin: "TIN-0034829100",
    businessAddress: "24 Apapa Road, Lagos Island, Lagos State",
    yearIncorporated: "2018",
    businessType: "Agricultural Commodity Trading",
    contactPerson: "Ibrahim Al-Amin",
    phone: "+234-803-456-7890",
    email: "ibrahim@agroventures.ng",
    tradeProfile: "Grain procurement from northern Nigeria for southern food manufacturers",
    commodityTypes: "Maize, Sorghum, Millet, Groundnuts",
    avgMonthlyVolume: "₦35,000,000",
    keyBuyers: "Flour Mills Nigeria, Honeywell Group, Nestle Nigeria",
    keySuppliers: "Kano Grains Cooperative, Central Farm Alliance, Katsina Agro",
  },
};

const riskSnapshotByAppId: Record<string, TraderRiskSnapshot> = {
  "APP-2026-001": {
    kybStatus: "Verified",
    priorFinancing: "No prior Credence financing",
    repaymentHistory: "No delinquency on record",
    activeExposure: "₦0 (no current obligations)",
    bsaStatus: "Under Review",
  },
};

/** Falls back to a thin, honest profile (derived from the queue row) for applications that haven't had full trader onboarding captured yet. */
export function getTraderProfile(appId: string): TraderProfile {
  const existing = profileByAppId[appId];
  if (existing) return existing;

  const application = dealApplications.find((a) => a.appId === appId);
  return {
    businessName: application?.traderName ?? "Unknown Trader",
    rcNumber: "Not yet captured",
    tin: "Not yet captured",
    businessAddress: "Not yet captured",
    yearIncorporated: "—",
    businessType: "Agricultural Commodity Trading",
    contactPerson: "Not yet captured",
    phone: "Not yet captured",
    email: "Not yet captured",
    tradeProfile: `${application?.commodity ?? "Commodity"} trading`,
    commodityTypes: application?.commodity ?? "—",
    avgMonthlyVolume: "Not yet captured",
    keyBuyers: "Not yet captured",
    keySuppliers: "Not yet captured",
  };
}

export function getTraderRiskSnapshot(appId: string): TraderRiskSnapshot {
  return (
    riskSnapshotByAppId[appId] ?? {
      kybStatus: dealApplications.find((a) => a.appId === appId)?.kyb ?? "Pending",
      priorFinancing: "No prior Credence financing",
      repaymentHistory: "No history on record",
      activeExposure: "₦0 (no current obligations)",
      bsaStatus: "Under Review",
    }
  );
}
