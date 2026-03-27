export function removeField<T, K extends keyof T>(obj: T, field: K): Omit<T, K> {
    const { [field]: _, ...rest } = obj;
    return rest;
}