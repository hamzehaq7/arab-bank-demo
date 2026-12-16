// Mock agentic pipeline for demo purposes

export interface PipelineStep {
  id: string;
  name: string;
  status: "pending" | "in_progress" | "completed";
  icon: string;
  details?: string;
  extractedData?: string;
}

export const pipelineSteps: PipelineStep[] = [
  {
    id: "1",
    name: "Processing Commercial Registration",
    status: "pending",
    icon: "📄",
    details: "Extracting company name, registration number, capital",
    extractedData: "Jordan Tech Solutions LLC | CR-2024-0047215 | JOD 50,000",
  },
  {
    id: "2",
    name: "Processing National ID",
    status: "pending",
    icon: "📄",
    details: "Extracting applicant name, national ID, date of birth",
    extractedData: "Ahmad Al-Khouri | 9963745296 | 14/05/1985",
  },
  {
    id: "3",
    name: "Processing Financial Statements",
    status: "pending",
    icon: "📄",
    details: "Extracting revenue, profit margin, debt ratio",
    extractedData: "Revenue: JOD 1.2M | Profit: 15% | Debt Ratio: 16.7%",
  },
  {
    id: "4",
    name: "Processing Bank Statement",
    status: "pending",
    icon: "📄",
    details: "Analyzing cash flow, average balance, transaction history",
    extractedData: "Avg Balance: JOD 92,680 | Positive cash flow",
  },
  {
    id: "5",
    name: "Processing Tax Return",
    status: "pending",
    icon: "📄",
    details: "Verifying tax compliance, taxable income",
    extractedData: "Taxable Income: JOD 180,000 | Tax Due: JOD 25,200",
  },
  {
    id: "6",
    name: "Processing Trade Invoice",
    status: "pending",
    icon: "📄",
    details: "Extracting client relationships, payment terms",
    extractedData: "Client: Al-Faisal Trading | Payment: Net 30",
  },
  {
    id: "7",
    name: "Processing Business Plan",
    status: "pending",
    icon: "📄",
    details: "Analyzing financial projections, growth strategy",
    extractedData: "Projected Growth: +25% YoY | 3-year revenue target: JOD 1.8M",
  },
  {
    id: "8",
    name: "Processing Trade Reference",
    status: "pending",
    icon: "📄",
    details: "Verifying payment history, business relationship",
    extractedData: "On-time Payment: 95% | Relationship: 3 years",
  },
  {
    id: "9",
    name: "Validating document integrity",
    status: "pending",
    icon: "✅",
    details: "Checking file formats, signatures, stamps",
    extractedData: "All documents verified: Valid signatures, official stamps present",
  },
  {
    id: "10",
    name: "Cross-checking against credit policy",
    status: "pending",
    icon: "📊",
    details: "Evaluating against 5 credit policy rules",
    extractedData: "Years in Business: 7 (≥3) ✓ | Debt Ratio: 16.7% (≤30%) ✓",
  },
  {
    id: "11",
    name: "Flagging missing items",
    status: "pending",
    icon: "🚩",
    details: "Checking for incomplete documentation",
    extractedData: "No missing items detected. All required documents present.",
  },
  {
    id: "12",
    name: "Drafting risk memo (Arabic + English)",
    status: "pending",
    icon: "📝",
    details: "Generating bilingual risk assessment with confidence score",
    extractedData: "Risk Memo generated | Confidence Score: 87%",
  },
];

export const simulatePipeline = async (
  onStepComplete: (stepIndex: number) => void
): Promise<void> => {
  for (let i = 0; i < pipelineSteps.length; i++) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    onStepComplete(i);
  }
};
