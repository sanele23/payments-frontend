"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { quoteSchema, QuoteFormValues } from "../schemas";
import { COUNTRIES, PAYMENT_PURPOSES, SERVICE_FEE_USD } from "../constants";
import type { PaymentQuote } from "../types";
import { Button } from "@/components/ui/Button";

interface QuoteStepProps {
  onNext: (quote: PaymentQuote) => void;
}

function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

function formatLocal(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${amount.toLocaleString()} ${currency}`;
  }
}

export function QuoteStep({ onNext }: QuoteStepProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      amountUsd: "",
      countryCode: COUNTRIES[0].code,
      purposeId: PAYMENT_PURPOSES[0].id,
    },
  });

  const amountUsd = watch("amountUsd");
  const countryCode = watch("countryCode");

  const selectedCountry =
    COUNTRIES.find((c) => c.code === countryCode) ?? COUNTRIES[0];
  const parsedAmount = parseFloat(amountUsd);
  const hasValidAmount = !isNaN(parsedAmount) && parsedAmount > 0;

  const amountLocal = hasValidAmount
    ? parsedAmount * selectedCountry.exchangeRate
    : null;
  const totalUsd = hasValidAmount ? parsedAmount + SERVICE_FEE_USD : null;

  const onSubmit = (values: QuoteFormValues) => {
    const country =
      COUNTRIES.find((c) => c.code === values.countryCode) ?? COUNTRIES[0];
    const purpose =
      PAYMENT_PURPOSES.find((p) => p.id === values.purposeId) ??
      PAYMENT_PURPOSES[0];
    const amount = parseFloat(values.amountUsd);

    onNext({
      amountUsd: amount,
      country,
      purpose,
      amountLocal: amount * country.exchangeRate,
      feeUsd: SERVICE_FEE_USD,
      totalUsd: amount + SERVICE_FEE_USD,
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Amount */}
      <div>
        <label
          htmlFor="amountUsd"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          Amount to send
        </label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-medium text-sm">
            $
          </span>
          <input
            id="amountUsd"
            type="number"
            min="10"
            max="10000"
            step="0.01"
            placeholder="0.00"
            {...register("amountUsd")}
            aria-describedby={errors.amountUsd ? "amountUsd-error" : undefined}
            className={[
              "block w-full rounded-lg border pl-8 pr-14 py-2.5 text-sm text-gray-900",
              "focus:outline-none focus:ring-2 focus:border-transparent transition",
              errors.amountUsd
                ? "border-red-300 focus:ring-red-400"
                : "border-gray-200 focus:ring-blue-500",
            ].join(" ")}
          />
          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-semibold">
            USD
          </span>
        </div>
        {errors.amountUsd && (
          <p id="amountUsd-error" className="mt-1.5 text-xs text-red-600">
            {errors.amountUsd.message}
          </p>
        )}
      </div>

      {/* Purpose */}
      <div>
        <label
          htmlFor="purposeId"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          Payment purpose
        </label>
        <select
          id="purposeId"
          {...register("purposeId")}
          aria-describedby={errors.purposeId ? "purposeId-error" : undefined}
          className={[
            "block w-full rounded-lg border px-3.5 py-2.5 text-sm text-gray-900",
            "focus:outline-none focus:ring-2 focus:border-transparent transition bg-white",
            errors.purposeId
              ? "border-red-300 focus:ring-red-400"
              : "border-gray-200 focus:ring-blue-500",
          ].join(" ")}
        >
          {PAYMENT_PURPOSES.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
        {errors.purposeId && (
          <p id="purposeId-error" className="mt-1.5 text-xs text-red-600">
            {errors.purposeId.message}
          </p>
        )}
      </div>

      {/* Payout Country/Currency */}
      <div>
        <label
          htmlFor="countryCode"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          Payout country/currency
        </label>
        <select
          id="countryCode"
          {...register("countryCode")}
          aria-describedby={
            errors.countryCode ? "countryCode-error" : undefined
          }
          className={[
            "block w-full rounded-lg border px-3.5 py-2.5 text-sm text-gray-900",
            "focus:outline-none focus:ring-2 focus:border-transparent transition bg-white",
            errors.countryCode
              ? "border-red-300 focus:ring-red-400"
              : "border-gray-200 focus:ring-blue-500",
          ].join(" ")}
        >
          {COUNTRIES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.flag} {c.name} ({c.currency})
            </option>
          ))}
        </select>
        <p className="mt-1.5 text-xs text-gray-500">
          This is the country and currency where your payment will be delivered
          to the institution.
        </p>
        {errors.countryCode && (
          <p id="countryCode-error" className="mt-1.5 text-xs text-red-600">
            {errors.countryCode.message}
          </p>
        )}
      </div>

      {/* Live quote preview */}
      {hasValidAmount && amountLocal !== null && totalUsd !== null && (
        <div className="rounded-xl bg-blue-50 border border-blue-100 p-4 space-y-2">
          <p className="text-xs font-semibold text-blue-700 uppercase tracking-wide mb-3">
            Quote preview
          </p>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Recipient gets</span>
            <span className="font-semibold text-gray-900">
              {formatLocal(amountLocal, selectedCountry.currency)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Exchange rate</span>
            <span className="text-gray-900">
              1 USD = {selectedCountry.exchangeRate.toLocaleString()}{" "}
              {selectedCountry.currency}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Service fee</span>
            <span className="text-gray-900">{formatUsd(SERVICE_FEE_USD)}</span>
          </div>
          <div className="border-t border-blue-200 pt-2 flex justify-between text-sm font-semibold">
            <span className="text-gray-900">Total charged</span>
            <span className="text-gray-900">{formatUsd(totalUsd)}</span>
          </div>
        </div>
      )}

      <Button type="submit" size="lg" className="w-full">
        Review payment →
      </Button>
    </form>
  );
}
