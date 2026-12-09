import { columns, getReportRows } from "./report-data.js";

const report = document.querySelector("#report");
const statusFilter = document.querySelector("#status-filter");
const dateOrder = document.querySelector("#date-order");
const clearFilter = document.querySelector("#clear-filter");
const result = document.querySelector("#report-result");
const tableRegion = document.querySelector(".table-container");
const tableHead = report.querySelector("thead tr");
const tableBody = report.querySelector("tbody");
const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});
const amountFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

for (const { key, label } of columns) {
  const heading = document.createElement("th");
  heading.scope = "col";
  heading.className = key;
  heading.textContent = label;
  tableHead.append(heading);
}

function renderReport() {
  const rows = getReportRows(statusFilter.value, dateOrder.value);
  const fragment = document.createDocumentFragment();

  for (const sale of rows) {
    const row = document.createElement("tr");

    for (const { key } of columns) {
      const cell = row.insertCell();
      const value = sale[key];
      cell.className = key;

      if (key === "date") {
        const time = document.createElement("time");
        time.dateTime = value;
        time.textContent = dateFormat.format(new Date(value));
        cell.append(time);
      } else if (key === "amount") {
        cell.textContent = amountFormat.format(value);
      } else {
        cell.textContent = value;
      }
    }

    fragment.append(row);
  }

  tableBody.replaceChildren(fragment);
  tableRegion.hidden = rows.length === 0;
  result.textContent = rows.length
    ? `${rows.length} sales ${rows.length === 1 ? "record" : "records"}`
    : "No sales records match this status. Clear the filter to see all records.";
}

statusFilter.addEventListener("change", renderReport);
dateOrder.addEventListener("change", renderReport);
clearFilter.addEventListener("click", () => {
  statusFilter.value = "";
  renderReport();
  statusFilter.focus();
});

renderReport();
report.hidden = false;
