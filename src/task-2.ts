type Currency = "USD" | "EUR" | "UAH";

interface CurrencyParams {
  amount: number;
  currency: Currency;
}

function convertCurrency({ amount, currency }: CurrencyParams): void {
  console.log(`Converting ${amount} to ${currency}`);
}

convertCurrency({ amount: 5, currency: "UAH" });
