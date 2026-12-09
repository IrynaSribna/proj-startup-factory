const sales = [
  { date: "2026-12-08", customer: "Juniper Studio", amount: 1240, status: "Paid" },
  { date: "2026-12-07", customer: "Harbor Paper Co.", amount: 385.50, status: "Pending" },
  { date: "2026-12-04", customer: "Cedar & Finch", amount: 720, status: "Paid" },
  { date: "2026-12-02", customer: "Northline Goods", amount: 156, status: "Refunded" },
];

export const columns = [
  { key: "date", label: "Date" },
  { key: "customer", label: "Customer" },
  { key: "amount", label: "Amount (USD)" },
  { key: "status", label: "Status" },
];

export function getReportRows(status, dateOrder) {
  const direction = dateOrder === "oldest" ? 1 : -1;
  return sales
    .filter((sale) => !status || sale.status === status)
    .sort((first, second) => direction * first.date.localeCompare(second.date));
}
