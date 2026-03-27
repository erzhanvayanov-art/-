export const product = {
    price: 100,
    withTaxRate(rate: number) {
        return {
            ...this,
            taxAmount: this.price * rate
        };
    }
};