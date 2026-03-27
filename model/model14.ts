export class Database {
  save(data: object): void {
    console.log("Saving object");
  }
}

export class UserDatabase extends Database {
  save(data: any): void {
    console.log("Saving any data");
  }
}