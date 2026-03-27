export class Task {
    title: string;
    done: boolean;

    constructor(title: string);
    constructor(title: string, done: boolean);
    constructor(title: string, done?: boolean) {
        this.title = title;
        // Если передан второй аргумент (done), используем его, иначе false
        this.done = done !== undefined ? done : false;
    }
}