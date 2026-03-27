export const objectWithInnerFunction = {
    value: 10,
    getInnerFunction() {
        return () => {
            return this.value;
        };
    }
};