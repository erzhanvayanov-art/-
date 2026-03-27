export class Vehicle {
  move(): void {
    console.log("Vehicle is moving");
  }
}

export class Car extends Vehicle {
  move(): void {
    console.log("Car is moving");
  }
}