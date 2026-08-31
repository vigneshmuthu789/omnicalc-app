export interface LoanResult {
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
}

export interface TipResult {
  tipAmount: number;
  totalAmount: number;
  perPersonBill: number;
  perPersonTip: number;
}

export function calculateLoan(
  principal: number,
  annualRatePercent: number,
  years: number
): LoanResult {
  if (principal <= 0 || years <= 0) {
    return { monthlyPayment: 0, totalPayment: 0, totalInterest: 0 };
  }

  const monthlyRate = annualRatePercent / 100 / 12;
  const numPayments = years * 12;

  if (monthlyRate === 0) {
    const monthly = principal / numPayments;
    return {
      monthlyPayment: monthly,
      totalPayment: principal,
      totalInterest: 0,
    };
  }

  const monthlyPayment =
    (principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments))) /
    (Math.pow(1 + monthlyRate, numPayments) - 1);

  const totalPayment = monthlyPayment * numPayments;
  const totalInterest = totalPayment - principal;

  return {
    monthlyPayment,
    totalPayment,
    totalInterest,
  };
}

export function calculateTip(
  billAmount: number,
  tipPercent: number,
  peopleCount: number
): TipResult {
  const safeBill = Math.max(0, billAmount);
  const safePeople = Math.max(1, Math.floor(peopleCount));
  const tipAmount = safeBill * (tipPercent / 100);
  const totalAmount = safeBill + tipAmount;

  return {
    tipAmount,
    totalAmount,
    perPersonBill: totalAmount / safePeople,
    perPersonTip: tipAmount / safePeople,
  };
}
