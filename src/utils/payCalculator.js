// Pay calculation rules from the assignment spec.
export const REGULAR_HOURS = 40;
export const OVERTIME_MULTIPLIER = 1.5;

// Converts a text input into a number. Returns NaN for empty/invalid text.
export function parseNumber(text) {
  const cleaned = String(text ?? '').trim();
  if (cleaned === '') return NaN;
  // Only allow plain decimal numbers like "40", "22.5", ".5"
  if (!/^\d*\.?\d+$|^\d+\.$/.test(cleaned)) return NaN;
  return Number(cleaned);
}

// Checks the three inputs. Returns an object of error messages (empty if all valid).
export function validateInputs(hoursText, rateText, taxText) {
  const errors = {};
  const hours = parseNumber(hoursText);
  const rate = parseNumber(rateText);
  const tax = parseNumber(taxText);

  if (Number.isNaN(hours)) errors.hours = 'Enter a valid number of hours.';
  else if (hours > 168) errors.hours = 'Hours cannot exceed 168 in a week.';

  if (Number.isNaN(rate)) errors.rate = 'Enter a valid hourly rate.';

  if (Number.isNaN(tax)) errors.tax = 'Enter a valid tax rate.';
  else if (tax > 100) errors.tax = 'Tax rate must be between 0 and 100.';

  return errors;
}

// hours: hours worked, rate: hourly rate, taxPercent: tax rate as a percentage (e.g. 13 = 13%)
export function calculatePay(hours, rate, taxPercent) {
  const taxRate = taxPercent / 100;

  let pay;
  let overtimePay;

  if (hours <= REGULAR_HOURS) {
    pay = hours * rate;
    overtimePay = 0;
  } else {
    pay = REGULAR_HOURS * rate;
    overtimePay = (hours - REGULAR_HOURS) * rate * OVERTIME_MULTIPLIER;
  }

  const totalPay = pay + overtimePay;
  const tax = pay * taxRate; // spec: tax = pay x tax_rate

  return { pay, overtimePay, totalPay, tax };
}

export function formatMoney(value) {
  return `$${value.toFixed(2)}`;
}
