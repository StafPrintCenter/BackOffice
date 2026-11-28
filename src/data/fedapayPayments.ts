export type FedaPayResource = "customers" | "transactions";

export type FedaPayMeta = {
  currentPage: number;
  lastPage: number;
  perPage: number;
  total: number;
};

export type FedaPayListResponse<T> = {
  data: T[];
  meta: FedaPayMeta;
};

export type FedaPayListItem = {
  id: string | number;
};

export type FedaPayCustomerListItem = FedaPayListItem & {
  firstname: string;
  lastname: string;
  email: string;
  phoneNumber?: string | null;
  createdAt: string;
};

export type FedaPayTransactionListItem = FedaPayListItem & {
  reference: string;
  amount: number;
  status: string;
  description: string;
  customerId: string | number;
  createdAt: string;
  local: {
    id: string;
    status: string;
    payableType: string;
    payableId: string;
    payerType: string | null;
    paidAt: string | null;
  } | null;
};

export type FedaPayDetail = Record<string, unknown> & {
  id: string | number;
};

export function formatFedaPayDate(value?: string | null): string {
  if (!value) return "-";

  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleString("fr-FR", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
}

export function formatFedaPayAmount(amount: number): string {
  return `${amount.toLocaleString("fr-FR")} FCFA`;
}
