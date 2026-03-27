export class Person {
  name: string;

  constructor(name: string) {
    this.name = name;
  }
}

export class Employee extends Person {
  position: string;

  constructor(name: string, position: string) {
    super(name); // Вызываем конструктор родительского класса
    this.position = position;
  }
}