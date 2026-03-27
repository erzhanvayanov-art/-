export interface Flyable {
  fly(): void;
}

export class Bird implements Flyable {
  fly(): void {
    console.log("I'm flying!");
  }
}