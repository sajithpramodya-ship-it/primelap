export function formatLKR(amount: number) {
  return new Intl.NumberFormat("en-LK", {
    style: "currency",
    currency: "LKR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function conditionLabel(condition: string) {
  const map: Record<string, string> = {
    PRIME_A_PLUS: "PRIME A+",
    PRIME_A: "PRIME A",
    PRIME_B: "PRIME B",
    PRIME_C: "PRIME C",
  };
  return map[condition] ?? condition;
}

export function conditionDescription(condition: string) {
  const map: Record<string, string> = {
    PRIME_A_PLUS: "Excellent condition with minimal signs of use.",
    PRIME_A: "Very good condition with minor cosmetic signs.",
    PRIME_B: "Good working condition with visible cosmetic signs.",
    PRIME_C: "Functional condition with more visible wear.",
  };
  return map[condition] ?? "";
}

export function orderStatusLabel(status: string) {
  return status.replace(/_/g, " ");
}
