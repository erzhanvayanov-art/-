export const user = {
    name: 'Алексей',
    greeting() {
        const externalFn = () => {
            console.log(`Привет, меня зовут ${this.name}`);
        };
        externalFn();
    }
};