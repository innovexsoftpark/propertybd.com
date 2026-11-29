"use client";

import { useState } from "react";
import { formatBDT } from "@/lib/api";

const FIELD =
  "w-full rounded-lg border border-line bg-surface px-3 py-2.5 text-sm";

/**
 * Monthly instalment for a loan, by the standard reducing-balance formula:
 * EMI = P × r × (1 + r)^n / ((1 + r)^n − 1), where r is the monthly rate.
 */
export function emi(principal: number, annualRate: number, months: number) {
  if (principal <= 0 || months <= 0) return 0;
  const r = annualRate / 12 / 100;
  if (r === 0) return principal / months;
  const f = Math.pow(1 + r, months);
  return (principal * r * f) / (f - 1);
}

export function EmiCalculator() {
  const [price, setPrice] = useState(8_000_000);
  const [down, setDown] = useState(2_400_000);
  const [rate, setRate] = useState(10);
  const [years, setYears] = useState(15);

  const principal = Math.max(price - down, 0);
  const months = years * 12;
  const monthly = emi(principal, rate, months);
  const total = monthly * months;
  const interest = Math.max(total - principal, 0);
  const share = total > 0 ? (principal / total) * 100 : 100;
  const round = (n: number) => Math.round(n);

  return (
    <div className="grid gap-6 rounded-2xl border border-line bg-surface p-5 md:grid-cols-2 md:p-6">
      <div className="grid gap-4">
        <label className="flex flex-col gap-1 text-sm font-medium">
          Property price (৳)
          <input
            type="number"
            min={0}
            step={100000}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value) || 0)}
            className={FIELD}
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium">
          Down payment (৳)
          <input
            type="number"
            min={0}
            step={100000}
            value={down}
            onChange={(e) => setDown(Number(e.target.value) || 0)}
            className={FIELD}
          />
          <span className="text-xs font-normal text-subtle">
            {price > 0 ? `${round((down / price) * 100)}% of the price` : " "}
          </span>
        </label>
        <div className="grid grid-cols-2 gap-4">
          <label className="flex flex-col gap-1 text-sm font-medium">
            Interest rate (% a year)
            <input
              type="number"
              min={0}
              max={30}
              step={0.25}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value) || 0)}
              className={FIELD}
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium">
            Loan term (years)
            <input
              type="number"
              min={1}
              max={30}
              value={years}
              onChange={(e) =>
                setYears(Math.min(Math.max(Number(e.target.value) || 1, 1), 30))
              }
              className={FIELD}
            />
          </label>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-xl bg-brand/10 p-5">
        <div>
          <p className="text-sm text-subtle">Monthly instalment (EMI)</p>
          <p className="text-3xl font-bold text-brand" aria-live="polite">
            ৳ {round(monthly).toLocaleString("en-IN")}
          </p>
          <p className="mt-1 text-xs text-subtle">
            for {months} months on a loan of {formatBDT(principal)}
          </p>
        </div>
        <div
          className="h-2 overflow-hidden rounded-full bg-line"
          role="img"
          aria-label={`Principal is ${round(share)}% of what you repay`}
        >
          <div className="h-full bg-brand" style={{ width: `${share}%` }} />
        </div>
        <dl className="grid grid-cols-3 gap-2 text-sm">
          <div>
            <dt className="text-subtle">Principal</dt>
            <dd className="font-semibold">{formatBDT(principal)}</dd>
          </div>
          <div>
            <dt className="text-subtle">Interest</dt>
            <dd className="font-semibold">{formatBDT(round(interest))}</dd>
          </div>
          <div>
            <dt className="text-subtle">Total repaid</dt>
            <dd className="font-semibold">{formatBDT(round(total))}</dd>
          </div>
        </dl>
        <p className="text-xs text-subtle">
          An estimate only. Your bank sets the real rate, fees and term.
        </p>
      </div>
    </div>
  );
}
