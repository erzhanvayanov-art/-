export function calculate_discount(price, discount) {
  // Проверяем, что скидка не превышает 100%
  if (discount > 100) {
    return "Ошибка! Процент скидки слишком большой.";
  }

  // Вычисляем итоговую стоимость с учётом скидки
  const finalPrice = price - (price * discount / 100);
  return finalPrice;
}