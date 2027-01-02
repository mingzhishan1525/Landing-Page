"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { trackToolEvent } from "../../components/growth-tracking";
import ToolCtas from "../components/ToolCtas";

type Row = { id: number; sku: string; lead: string; transit: string; buffer: string };

type Result = {
  id: number;
  sku: string;
  lead: number;
  transit: number;
  buffer: number;
  orderBy: string;
  orderByLabel: string;
  daysLeft: number;
};

const CNY_2027 = "2027-02-06";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/** Local-time "today" as YYYY-MM-DD. Never uses UTC, so a user in UTC+13 or UTC-8 sees their own date. */
function localToday() {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/** Parse YYYY-MM-DD into a local noon Date. Noon avoids DST gaps changing the day count. */
function parseISO(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const [, y, m, d] = match;
  const year = Number(y);
  const month = Number(m);
  const day = Number(d);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const date = new Date(year, month - 1, day, 12, 0, 0, 0);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }
  return date;
}

function toISO(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function addDays(date: Date, days: number) {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0, 0);
  next.setDate(next.getDate() + days);
  return next;
}

function dayDiff(from: Date, to: Date) {
  return Math.round((to.getTime() - from.getTime()) / 86400000);
}

function formatLabel(date: Date) {
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** Neutralises spreadsheet formula injection in exported text cells; real numbers are written as numbers. */
function csvCell(value: string | number) {
  if (typeof value === "number") return String(value);
  const text = value;
  const risky = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
  return /[",\n]/.test(risky) ? `"${risky.replace(/"/g, '""')}"` : risky;
}

function parseDayInput(value: string) {
  const trimmed = value.trim();
  if (trimmed === "") return { value: null as number | null, error: "is empty" };
  const number = Number(trimmed);
  if (!Number.isFinite(number)) return { value: null as number | null, error: "is not a number" };
  if (number < 0) return { value: null as number | null, error: "cannot be negative" };
  if (number > 365) return { value: null as number | null, error: "looks wrong — cap it at 365 days" };
  return { value: Math.round(number), error: null as string | null };
}

const initialRows: Row[] = [
  { id: 1, sku: "SKU-A (sample)", lead: "45", transit: "32", buffer: "14" },
  { id: 2, sku: "SKU-B (sample)", lead: "60", transit: "32", buffer: "14" },
  { id: 3, sku: "SKU-C (sample)", lead: "30", transit: "25", buffer: "10" },
];

const dayFields = [
  { key: "lead", label: "Supplier Lead (d)", placeholder: "45" },
  { key: "transit", label: "Transit (d)", placeholder: "32" },
  { key: "buffer", label: "Buffer (d)", placeholder: "14" },
] as const;

function OrderStatus({ daysLeft }: { daysLeft: number }) {
  const status =
    daysLeft < 0
      ? { label: `Missed ${Math.abs(daysLeft)}d`, className: "bg-slate-700 text-white" }
      : daysLeft <= 7
        ? { label: `P1 · ${daysLeft}d`, className: "bg-rose-600 text-white" }
        : daysLeft <= 21
          ? { label: `P2 · ${daysLeft}d`, className: "border border-amber-600 text-amber-700 dark:text-amber-300" }
          : { label: `P3 · ${daysLeft}d`, className: "border border-slate-300 text-slate-600 dark:border-slate-600 dark:text-slate-300" };
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${status.className}`}>
      {status.label}
    </span>
  );
}

export default function ReorderDeadlineCalculator() {
  const [targetDate, setTargetDate] = useState(CNY_2027);
  const [rows, setRows] = useState<Row[]>(initialRows);
  const [showErrors, setShowErrors] = useState(false);
  const [results, setResults] = useState<Result[] | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const resultsRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (results && window.matchMedia("(width < 48rem)").matches) {
      resultsRef.current?.focus({ preventScroll: true });
      resultsRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [results]);

  const today = useMemo(() => parseISO(localToday())!, []);

  function update(id: number, key: keyof Row, value: string) {
    setRows((current) =>
      current.map((row) => (row.id === id ? { ...row, [key]: value } : row)),
    );
    setResults(null);
  }

  function addRow() {
    setRows((current) => [
      ...current,
      { id: Date.now(), sku: "", lead: "", transit: "", buffer: "" },
    ]);
    setResults(null);
  }

  function removeRow(id: number) {
    setRows((current) => (current.length > 1 ? current.filter((row) => row.id !== id) : current));
    setResults(null);
  }

  function calculate() {
    const found: string[] = [];
    const target = parseISO(targetDate);
    if (!target) {
      found.push("Pick a valid target date (YYYY-MM-DD) for the goods to be on shelf.");
    }
    const seen = new Set<string>();
    const computed: Result[] = [];
    rows.forEach((row, index) => {
      const label = row.sku.trim() || `Row ${index + 1}`;
      const lead = parseDayInput(row.lead);
      const transit = parseDayInput(row.transit);
      const buffer = parseDayInput(row.buffer);
      if (lead.error) found.push(`${label}: supplier lead time ${lead.error}.`);
      if (transit.error) found.push(`${label}: transit days ${transit.error}.`);
      if (buffer.error) found.push(`${label}: buffer days ${buffer.error}.`);
      if (lead.error || transit.error || buffer.error || !target) return;
      const key = label.toLowerCase();
      if (seen.has(key)) found.push(`${label}: duplicate SKU name — give each SKU its own row label.`);
      seen.add(key);
      const totalDays = (lead.value as number) + (transit.value as number) + (buffer.value as number);
      const orderBy = addDays(target, -totalDays);
      computed.push({
        id: row.id,
        sku: label,
        lead: lead.value as number,
        transit: transit.value as number,
        buffer: buffer.value as number,
        orderBy: toISO(orderBy),
        orderByLabel: formatLabel(orderBy),
        daysLeft: dayDiff(today, orderBy),
      });
    });

    setErrors(found);
    setShowErrors(true);
    if (found.length) {
      setResults(null);
      return;
    }
    computed.sort((a, b) => a.daysLeft - b.daysLeft);
    setResults(computed);
    trackToolEvent("calculator_used");
  }

  function downloadCsv() {
    if (!results) return;
    const header = ["sku", "supplier_lead_days", "transit_days", "buffer_days", "order_by", "days_left"];
    const lines = [header.join(",")];
    results.forEach((row) => {
      lines.push(
        [row.sku, row.lead, row.transit, row.buffer, row.orderBy, row.daysLeft]
          .map(csvCell)
          .join(","),
      );
    });
    const blob = new Blob([`${lines.join("\n")}\n`], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `reorder-deadline-${targetDate}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    trackToolEvent("csv_export");
  }

  const scenario = !results
    ? null
    : results.every((row) => row.daysLeft < 0)
      ? "all_past"
      : results.some((row) => row.daysLeft < 0)
        ? "some_past"
        : "all_open";

  const openRows = results ? results.filter((row) => row.daysLeft >= 0).length : 0;

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
            Goods must be on shelf by
            <input
              type="date"
              value={targetDate}
              onChange={(event) => {
                setTargetDate(event.target.value);
                setResults(null);
              }}
              className="mt-2 block min-h-11 w-52 rounded-md border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 dark:border-slate-600 dark:bg-slate-950 dark:text-white"
            />
          </label>
          <p className="max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">
            Default is Chinese New Year 2027 (6 February). Any date works — Black Friday, a
            launch, a promotion. This date is your own target, not a supplier commitment.
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold">Your SKUs</h2>
          <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-200">
            Rows are sample data — replace with your own numbers
          </span>
        </div>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          One row per SKU. Days are whole numbers; leave nothing blank. Nothing you type is
          sent anywhere or stored.
        </p>

        <div className="mt-5 hidden gap-3 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:grid sm:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))_2.5rem] dark:text-slate-400">
          <span>SKU</span>
          {dayFields.map(({ key, label }) => <span key={key}>{label}</span>)}
          <span />
        </div>

        <div className="mt-2 space-y-3">
          {rows.map((row, index) => (
            <div
              key={row.id}
              className="grid grid-cols-2 gap-3 rounded-md border border-slate-200 p-3 sm:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))_2.5rem] items-end sm:items-center sm:border-0 sm:p-0 dark:border-slate-700"
            >
              <input
                type="text"
                value={row.sku}
                placeholder={`SKU ${index + 1}`}
                aria-label={`SKU name, row ${index + 1}`}
                onChange={(event) => update(row.id, "sku", event.target.value)}
                className="col-span-2 min-h-11 w-full min-w-0 rounded-md border border-slate-300 px-3 py-2 text-base dark:border-slate-600 dark:bg-slate-950 dark:text-white sm:col-span-1"
              />
              {dayFields.map(({ key, label, placeholder }) => (
                <label key={key} className="min-w-0">
                  <span className="mb-1 block text-xs font-semibold text-slate-600 sm:sr-only dark:text-slate-300">
                    {label}
                    <span className="sr-only">, row {index + 1}</span>
                  </span>
                  <input
                    type="number"
                    inputMode="numeric"
                    min="0"
                    step="1"
                    value={row[key]}
                    placeholder={placeholder}
                    onChange={(event) => update(row.id, key, event.target.value)}
                    className="min-h-11 w-full min-w-0 rounded-md border border-slate-300 px-3 py-2 text-base dark:border-slate-600 dark:bg-slate-950 dark:text-white"
                  />
                </label>
              ))}
              <button
                type="button"
                onClick={() => removeRow(row.id)}
                aria-label={`Remove row ${index + 1}`}
                className="min-h-11 rounded-md border border-slate-300 text-slate-500 hover:border-slate-400 hover:text-slate-900 dark:border-slate-600 dark:hover:text-white"
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={addRow}
            className="inline-flex min-h-11 items-center rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-slate-400 dark:border-slate-600 dark:text-slate-200"
          >
            + Add SKU
          </button>
          <button
            type="button"
            onClick={calculate}
            className="inline-flex min-h-12 items-center rounded-md bg-teal-700 px-6 py-3 text-base font-semibold text-white hover:bg-teal-800"
          >
            Calculate order-by dates
          </button>
        </div>

        {showErrors && errors.length > 0 && (
          <ul className="mt-5 space-y-1 rounded-md border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 [overflow-wrap:anywhere] dark:border-rose-900 dark:bg-rose-950 dark:text-rose-200">
            {errors.map((message) => (
              <li key={message}>• {message}</li>
            ))}
          </ul>
        )}
      </div>

      {results && scenario && (
        <section
          ref={resultsRef}
          tabIndex={-1}
          aria-label="Order-by results"
          className="scroll-mt-4 rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900"
        >
          <ul className="space-y-3 md:hidden">
            {results.map((row) => (
              <li key={row.id} className="rounded-md border border-slate-200 p-3 dark:border-slate-700">
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">SKU</p>
                <p className="font-bold [overflow-wrap:anywhere]">{row.sku}</p>
                <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <dt className="text-slate-600 dark:text-slate-300">Order by</dt>
                    <dd className="font-bold">{row.orderByLabel}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-600 dark:text-slate-300">Status</dt>
                    <dd><OrderStatus daysLeft={row.daysLeft} /></dd>
                  </div>
                  <div className="col-span-2 flex gap-2">
                    <dt className="text-slate-600 dark:text-slate-300">Days left</dt>
                    <dd className="tabular-nums">{row.daysLeft}</dd>
                  </div>
                </dl>
                <p className="mt-3 text-xs text-slate-600 dark:text-slate-300">
                  Lead {row.lead}d · Transit {row.transit}d · Buffer {row.buffer}d
                </p>
              </li>
            ))}
          </ul>
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
              <thead>
                <tr className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <th className="border-b border-slate-200 py-2 pr-4 font-semibold dark:border-slate-700">SKU</th>
                  <th className="border-b border-slate-200 py-2 pr-4 font-semibold dark:border-slate-700">Lead</th>
                  <th className="border-b border-slate-200 py-2 pr-4 font-semibold dark:border-slate-700">Transit</th>
                  <th className="border-b border-slate-200 py-2 pr-4 font-semibold dark:border-slate-700">Buffer</th>
                  <th className="border-b border-slate-200 py-2 pr-4 font-semibold dark:border-slate-700">Order by</th>
                  <th className="border-b border-slate-200 py-2 pr-4 font-semibold dark:border-slate-700">Days left</th>
                  <th className="border-b border-slate-200 py-2 font-semibold dark:border-slate-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {results.map((row) => (
                  <tr key={row.id} className="text-slate-800 dark:text-slate-100">
                    <td className="border-b border-slate-100 py-2 pr-4 font-semibold [overflow-wrap:anywhere] dark:border-slate-800">{row.sku}</td>
                    <td className="border-b border-slate-100 py-2 pr-4 dark:border-slate-800">{row.lead}</td>
                    <td className="border-b border-slate-100 py-2 pr-4 dark:border-slate-800">{row.transit}</td>
                    <td className="border-b border-slate-100 py-2 pr-4 dark:border-slate-800">{row.buffer}</td>
                    <td className="border-b border-slate-100 py-2 pr-4 font-bold dark:border-slate-800">{row.orderByLabel}</td>
                    <td className="border-b border-slate-100 py-2 pr-4 tabular-nums dark:border-slate-800">{row.daysLeft}</td>
                    <td className="border-b border-slate-100 py-2 dark:border-slate-800">
                      <OrderStatus daysLeft={row.daysLeft} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 rounded-md border-l-4 border-teal-700 bg-slate-50 p-5 dark:bg-slate-950">
            {scenario === "all_past" && (
              <>
                <p className="text-lg font-bold">
                  Every SKU in this list is already past its order-by date for {targetDate}.
                </p>
                <p className="mt-2 text-slate-600 dark:text-slate-300">
                  Reordering normally is no longer an option for any row. What is left is a
                  triage decision: which SKUs earn expedited freight, which accept a partial
                  shortfall, and whether the target date itself can move. This page cannot
                  price that trade-off — it needs your margin per SKU and a forwarder quote.
                </p>
                <p className="mt-2 text-slate-600 dark:text-slate-300">
                  If your inventory, sales velocity and open purchase orders live in Shopify,
                  the app can score which rows are actually at risk instead of you retyping them.
                </p>
              </>
            )}
            {scenario === "some_past" && (
              <>
                <p className="text-lg font-bold">
                  {results.length - openRows} of {results.length} SKUs are past their order-by date;
                  {" "}{openRows} still fit the plan.
                </p>
                <p className="mt-2 text-slate-600 dark:text-slate-300">
                  Treat the two groups differently. The past rows need a decision this week — move
                  the target date, expedite, or accept the gap. The open rows only need a purchase
                  order placed before their dates above; the tightest ones are marked P1.
                </p>
                <p className="mt-2 text-slate-600 dark:text-slate-300">
                  Rows in this tool are typed by you. To check the same question against real
                  stock and recent orders rather than estimates, the Shopify app is the next step.
                </p>
              </>
            )}
            {scenario === "all_open" && (
              <>
                <p className="text-lg font-bold">
                  All {results.length} SKUs still have runway — the earliest deadline is {results[0].orderByLabel}.
                </p>
                <p className="mt-2 text-slate-600 dark:text-slate-300">
                  Place the purchase orders in the order shown, earliest first. Re-run this the
                  day a supplier changes a quoted lead time; that is the input most likely to be
                  wrong, and the one that quietly kills the plan.
                </p>
                <p className="mt-2 text-slate-600 dark:text-slate-300">
                  Planning this per SKU is exactly the work the Shopify app does from your own
                  sales history, so you do not have to keep a spreadsheet in sync by hand.
                </p>
              </>
            )}
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={downloadCsv}
                className="inline-flex min-h-11 items-center rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-slate-400 dark:border-slate-600 dark:text-slate-200"
              >
                Download CSV (free, no signup)
              </button>
            </div>
            <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-700">
              <h2 className="text-lg font-bold">Stop calculating reorder deadlines SKU by SKU</h2>
              <p className="mt-2 text-slate-600 dark:text-slate-300">
                Connect your Shopify store to monitor inventory risks across your full catalogue.
              </p>
              <ToolCtas source="tool_reorder_deadline_calculator" />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
