// Format a Date (or yyyy-mm-dd string) as DD.MM.YYYY
export function formatDateDMY(dateInput) {
  if (!dateInput) return "";

  let year, month, day;
  if (typeof dateInput === "string") {
    const [y, m, d] = dateInput.split("-").map(Number);
    year = y;
    month = m;
    day = d;
  } else {
    year = dateInput.getFullYear();
    month = dateInput.getMonth() + 1;
    day = dateInput.getDate();
  }

  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(day)}.${pad(month)}.${year}`;
}

// Local (not UTC) today as yyyy-mm-dd, suitable for <input type="date">
export function todayLocalISODate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Add `days` to a yyyy-mm-dd date string, returning yyyy-mm-dd (local calendar math)
export function addDaysToISODate(isoDate, days) {
  if (!isoDate) return "";
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + days);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Build the download filename: "Coupon <PROMOCODE> <Title> <Name>.png"
export function buildFileName({ promoCode, title, customerName }) {
  const sanitize = (s) =>
    (s || "")
      .replace(/\./g, "")
      .replace(/[^a-zA-Z0-9 ]/g, "")
      .trim();

  const parts = ["Coupon", sanitize(promoCode), sanitize(title), sanitize(customerName)].filter(
    Boolean
  );

  return `${parts.join(" ")}.png`;
}
