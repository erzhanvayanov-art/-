export type User = {
  name: string;
  age: number;
  role: string[];
  equal: (other: User) => boolean;
};

export const user: User = {
  name: "John",
  age: 30,
  role: ["admin", "user"],
  equal(other: User): boolean {
    // Проверяем простые поля
    if (this.name !== other.name) return false;
    if (this.age !== other.age) return false;

    // Проверяем массивы role
    if (this.role.length !== other.role.length) return false;

    // Сравниваем каждый элемент массива
    for (let i = 0; i < this.role.length; i++) {
      if (this.role[i] !== other.role[i]) return false;
    }

    return true;
  },
};