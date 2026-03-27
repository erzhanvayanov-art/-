export type User = {
  name: string;
  age: number;
  role: string[];
  copy: (name?: string, age?: number, role?: string[]) => User
};

export const user: User = {
  name: "John",
  age: 30,
  role: ["admin", "user"],
  copy(name?: string, age?: number, role?: string[]): User {
    return {
      name: name !== undefined ? name : this.name,
      age: age !== undefined ? age : this.age,
      role: role !== undefined ? [...role] : [...this.role],
      copy: this.copy
    };
  },
};