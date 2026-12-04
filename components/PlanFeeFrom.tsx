"use client";

import { useEffect, useState } from "react";
import { PLAN_FEE_INR, getPlanFeeLabel } from "@/lib/pricing";

type PlanFeeFromProps = {
  /** Text after the fee, e.g. " · you book the rest" */
  suffix?: string;
  className?: string;
  as?: "h3" | "span" | "p";
};

/**
 * Renders "Plan fee from ₹4,999" or "Plan fee from $65" based on viewer timezone/locale.
 * Defaults to INR for SSR, then hydrates to the locale-aware amount.
 */
export function PlanFeeFrom({
  suffix = "",
  className,
  as: Tag = "h3",
}: PlanFeeFromProps) {
  const [fee, setFee] = useState(PLAN_FEE_INR);

  useEffect(() => {
    setFee(getPlanFeeLabel());
  }, []);

  return (
    <Tag className={className}>
      Plan fee from {fee}
      {suffix}
    </Tag>
  );
}
