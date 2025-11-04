// Loose equality check (allows type coercion)
function priceCheck(price) {
  if (price == 1.50) {
    return "match";
  }
}

// Strict equality check (no type coercion)
function strictPriceCheck(price) {
  if (price === 1.50) {
    return "match";
  }
}

