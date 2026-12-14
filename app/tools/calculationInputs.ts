const decimal = /^-?(?:[0-9]+(?:[.][0-9]*)?|[.][0-9]+)(?:[eE][+-]?[0-9]+)?$/;

export function parseDays(raw: string) {
  const value = Number(raw);
  return decimal.test(raw.trim()) && Number.isSafeInteger(value) && value >= 0 &&
    value <= 2147483647 ? value : null;
}

export function inventoryInputs(stock: string, sales: string, lead: string, buffer: string) {
  const raw = [stock, sales, lead, buffer];
  const invalid = "Invalid input. Use non-negative whole units and days, and positive daily sales.";
  if (raw.some(v => typeof v !== "string")) return { error: invalid } as const;
  if (raw.some(v => v.trim() && (!decimal.test(v.trim()) || !Number.isFinite(Number(v)) || Number(v) < 0 ||
      Number(v) > Number.MAX_SAFE_INTEGER))) return { error: invalid } as const;
  if (!sales.trim() || Number(sales) === 0)
    return { error: "UNKNOWN — cannot estimate without positive daily sales." } as const;
  if (raw.some(v => !v.trim()))
    return { error: "UNKNOWN — enter inventory, lead time and any required buffer." } as const;
  const leadDays = parseDays(lead);
  const bufferDays = parseDays(buffer);
  const units = Number(stock);
  const coverage = units / Number(sales);
  if (leadDays === null || bufferDays === null || !Number.isSafeInteger(units) ||
      !Number.isFinite(coverage) || !Number.isFinite(new Date(Date.now() + coverage * 86400000).getTime()))
    return { error: invalid } as const;
  return { coverage, units, leadDays, windowDays: coverage - leadDays - bufferDays } as const;
}
