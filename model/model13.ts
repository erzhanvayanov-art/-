export class Bird {
  fly(): Bird {
    console.log("Flying");
    return this;
  }
}

export class Penguin extends Bird {
  fly(): Bird {
    console.log("Cannot fly");
    return this;
  }
}