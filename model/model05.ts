export class Product {
  price: number;

  constructor(price: number) {
    this.price = price;
  }
}

export class DiscountedProduct extends Product {
  discountPercentage: number;

  constructor(price: number, discountPercentage: number) {
    super(price); // Вызываем конструктор родительского класса
    this.discountPercentage = discountPercentage;
  }
}