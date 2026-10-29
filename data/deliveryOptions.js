export const deliveryOptions = [{ // Alle Lieferarten
  id: '1', // Kennung
  deliveryDays: 7, // Dauer in Tagen
  priceCents: 0 // Kostenlos
}, {
  id: '2',
  deliveryDays: 3,
  priceCents: 499 // 4,99
}, {
  id: '3',
  deliveryDays: 1,
  priceCents: 999 // 9,99
}];

export function getDeliveryOption(deliveryOptionId) { // Lieferart per ID finden
  let deliveryOption; // Gefundene Lieferart

  deliveryOptions.forEach((option) => { // Alle durchgehen
    if (option.id === deliveryOptionId) { // Passende ID?
      deliveryOption = option; // Merken
    }
  });

  return deliveryOption || deliveryOptions[0]; // Sonst die erste
}
