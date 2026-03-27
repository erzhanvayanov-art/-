interface Swimmable {
  swim(): void;
}

interface Diveable {
  dive(): void;
}

export class Duck implements Swimmable, Diveable {
  swim(): void {
    console.log("Duck is swimming");
  }

  dive(): void {
    console.log("Duck is diving");
  }
}