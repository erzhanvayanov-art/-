export class Account {
  withdraw(amount: number): void {
    if (amount <= 0) throw new Error("Amount must be positive");
    console.log(`Withdrawing ${amount}`);
  }
}

export class PremiumAccount extends Account {
  override withdraw(amount: number): void {
    // Сохраняем то же предусловие: amount должен быть положительным
    if (amount <= 0) throw new Error("Amount must be positive");

    // Добавляем дополнительную логику после проверки
    console.log(`Premium withdrawal: ${amount}`);
  }
}