export class Product {
  name: string;
  price: number;

  constructor(name: string, price: number) {
    this.name = name;
    // Проверяем, что цена неотрицательная, иначе устанавливаем 0
    this.price = price >= 0 ? price : 0;
  }
}