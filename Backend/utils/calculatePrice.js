export const calculatePrice = ({
  pricing,
  pickupDate,
  pickupTime,
  dropDate,
  dropTime
}) => {

  // Combine date + time
  const start = new Date(`${pickupDate} ${pickupTime}`);
  const end = new Date(`${dropDate} ${dropTime}`);

  // Validation
  if (end <= start) {
    throw new Error(
      "Drop date/time must be after pickup date/time"
    );
  }

  // Difference in hours
  const diffMs = end - start;

  const hours = Math.ceil(
    diffMs / (1000 * 60 * 60)
  );

  let base = 0;
  let pricingType = "";

  // Hourly pricing
  if (hours < 24) {
    pricingType = "hourly"

    base = pricing.pricePerHour * hours;
  }

  // Daily pricing
  else if (hours < 24 * 7) {
    pricingType = "daily"

    const days = Math.ceil(hours / 24);

    base = pricing.pricePerDay * days;
  }

  // Weekly pricing
  else if (hours < 24 * 30) {
    pricingType = "weekly";

    const weeks = Math.ceil(hours / (24 * 7));

    base = pricing.pricePerWeek * weeks;
  }

  // Monthly pricing
  else {
    pricingType = "monthly";

    const months = Math.ceil(hours / (24 * 30));

    base = pricing.pricePerMonth * months;
  }

  // Surge Pricing
  const surged = base * pricing.surgeMultiplier;

  // Seasonal Discount
  const discount =
    surged * (pricing.seasonalDiscount / 100);

  // Final Price
  const finalPrice = surged - discount;

  return {
    hours,
    base: Number(base.toFixed(2)),
    surged: Number(surged.toFixed(2)),
    discount: Number(discount.toFixed(2)),
    finalPrice: Number(finalPrice.toFixed(2)),
    pricingType
  };
};