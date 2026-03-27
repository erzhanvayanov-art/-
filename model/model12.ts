export abstract class MathOperations {
  static pi: number = 3.14159265359;

  static square(x: number): number {
    return x * x;
  }

  abstract calculate(): number;
}

export class CircleArea extends MathOperations {
  radius: number;

  constructor(radius: number) {
    super();
    this.radius = radius;
  }

  calculate(): number {
    return MathOperations.pi * MathOperations.square(this.radius);
  }
}