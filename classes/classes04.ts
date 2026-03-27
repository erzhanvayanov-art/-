export class Point {
    coords: number[];

    constructor(x: number, y: number);
    constructor(coords: [number, number]);
    constructor(...args: any[]) {
        if (args.length === 2 && typeof args[0] === 'number' && typeof args[1] === 'number') {
            // Конструктор с двумя числами (x, y)
            this.coords = [args[0], args[1]];
        } else if (args.length === 1 && Array.isArray(args[0]) && args[0].length === 2) {
            // Конструктор с массивом [x, y]
            this.coords = [...args[0]];
        } else {
            // Обработка ошибки
            throw new Error("Некорректные аргументы. Ожидается (x: number, y: number) или ([x: number, y: number])");
        }
    }
}