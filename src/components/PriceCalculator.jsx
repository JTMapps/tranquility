// src/components/PriceCalculator.jsx
export function calcTotal(
  servicePrice = 0,
  snackId,
  drinkId,
  snacks = [],
  drinks = []
) {
  const snackPrice = snacks.find((s) => s.id === Number(snackId))?.price || 0;
  const drinkPrice = drinks.find((d) => d.id === Number(drinkId))?.price || 0;
  return Number(servicePrice || 0) + Number(snackPrice) + Number(drinkPrice);
}

export default function PriceCalculator({
  servicePrice = 0,
  snackId,
  drinkId,
  snacks = [],
  drinks = [],
}) {
  const snack = snacks.find((s) => s.id === Number(snackId));
  const drink = drinks.find((d) => d.id === Number(drinkId));
  const snackPrice = snack?.price || 0;
  const drinkPrice = drink?.price || 0;
  const total = calcTotal(servicePrice, snackId, drinkId, snacks, drinks);

  return (
    <div className="text-sm space-y-1">
      <div className="flex justify-between">
        <span>Service</span>
        <span>R {Number(servicePrice).toFixed(2)}</span>
      </div>
      <div className="flex justify-between">
        <span>Snack {snack ? `(${snack.name})` : ""}</span>
        <span>R {Number(snackPrice).toFixed(2)}</span>
      </div>
      <div className="flex justify-between">
        <span>Drink {drink ? `(${drink.name})` : ""}</span>
        <span>R {Number(drinkPrice).toFixed(2)}</span>
      </div>
      <hr />
      <div className="flex justify-between font-semibold">
        <span>Total</span>
        <span>R {Number(total).toFixed(2)}</span>
      </div>
    </div>
  );
}
