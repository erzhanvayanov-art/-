export class Logger {
  log(message: string): void {
    if (!message) throw new Error("Message cannot be empty");
    console.log(message);
  }
}

export class SafeLogger extends Logger {
  override log(message: string): void {
    // Ослабляем постусловие: при пустом сообщении не выбрасываем исключение
    if (!message) {
      return; // Просто ничего не делаем
    }
    console.log(message);
  }
}