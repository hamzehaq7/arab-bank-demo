export interface ApplicantData {
  name: string;
  company: string;
  sector: string;
  yearsInBusiness: number;
  requestedCredit: number;
  currency: string;
  purpose: string;
  registrationNumber: string;
  nationalId: string;
  taxNumber: string;
  financials: {
    annualRevenue: number;
    netProfit: number;
    profitMargin: number;
    totalDebt: number;
    debtRatio: number;
    existingCreditLines: number;
  };
  tradeReferences: {
    count: number;
    regions: string[];
    onTimePaymentRate: number;
  };
  documents: Array<{
    id: string;
    name: string;
    type: string;
    meta?: string;
    status: string;
  }>;
}
