export const counter = {
	x: 0,
	count(): number {
		this.x += 1;
		return this.x;
	}
};