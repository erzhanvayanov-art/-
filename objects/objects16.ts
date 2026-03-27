export function addToCollection<T, K extends string>(
    obj: Record<K, T[]>,
    collectionName: K,
    element: T
): Record<K, T[]> {
    return {
        ...obj,
        [collectionName]: [...(obj[collectionName] || []), element]
    };
}