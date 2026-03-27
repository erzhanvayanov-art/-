export type Address = {
  street: string;
  building: number;
}

export type User = {
  name: string;
  age: number;
  address: Address;
  copy: (name?: string, age?: number, address?: Address) => User
};

export const user: User = {
  name: "John",
  age: 30,
  address: { street: "Main Street", building: 123 },
  copy(name?: string, age?: number, address?: Address): User {
    return {
      name: name !== undefined ? name : this.name,
      age: age !== undefined ? age : this.age,
      address: {
        street: address !== undefined ? address.street : this.address.street,
        building: address !== undefined ? address.building : this.address.building
      },
      copy: this.copy
    };
  },
};