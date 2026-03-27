export class Shape {
  draw(): void {
    console.log("Drawing shape");
  }
}

export class Circle extends Shape {
  draw(): void {
    super.draw(); // Вызываем метод родительского класса
    console.log("Drawing circle");
  }
}