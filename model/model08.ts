export abstract class Logger {
  abstract log(message: string): void;

  error(message: string): void {
    this.log(`ERROR: ${message}`);
  }
}