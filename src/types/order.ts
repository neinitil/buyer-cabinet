export type ProcessingStageKey =
  | 'received'
  | 'matching'
  | 'proposal_ready'
  | 'in_delivery';

export type PaymentStatusKey =
  | 'not_issued'
  | 'unpaid'
  | 'paid';

export type ItemStatus = 'matched' | 'pending';

export interface PayerInfo {
  name: string;
  inn: string;
  kpp: string;
  address: string;
  email: string;
  isFictional: boolean;
  note: string;
}

export interface InvoiceInfo {
  number: string;
  filename: string;
  url: string;
  isTraining: boolean;
  note: string;
  available: boolean;
}

export interface OrderItem {
  id: number;
  clientName: string;
  supplierName: string | null;
  supplierSku: string | null;
  quantity: number;
  unit: string;
  unitPriceKopecks: number | null;
  lineTotalKopecks: number | null;
  shippingEta: string | null;
  status: ItemStatus;
}

export interface OrderData {
  scenarioId: string;
  scenarioLabel: string;
  scenarioShortHint: string;
  number: string;
  createdAt: string;
  updatedAt: string;
  processingStage: ProcessingStageKey;
  paymentStatus: PaymentStatusKey;
  processedCount: number;
  totalCount: number;
  currency: 'RUB';
  totalKopecks: number;
  payer: PayerInfo;
  supplier: {
    name: string;
    note: string;
  };
  invoice: InvoiceInfo;
  items: OrderItem[];
  customerActionTitle: string;
  customerActionDescription: string;
  requiresCustomerAction: boolean;
  processingNote: string;
}
