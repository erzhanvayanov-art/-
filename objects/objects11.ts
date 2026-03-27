const calculator = {
    previousValue: 0,
    add(value: number) {
        return this.previousValue += value;
    }
};

export function add(value: number) {
    return calculator.add(value); // Вызываем метод напрямую на объекте
}