export type User = {
  name: string;
  age: number;
  copy: (name?: string, age?: number) => User
};

export const user: User = {
  name: "John",
  age: 30,
  copy(name?: string, age?: number): User {
    return {
      name: name !== undefined ? name : this.name,
      age: age !== undefined ? age : this.age,
      copy: this.copy
    };
  },
};