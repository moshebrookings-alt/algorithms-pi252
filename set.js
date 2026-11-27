const setA = new Set([1, 2, 3, 4]);
const setB = new Set([3, 4, 5, 6]);

// Объединение
const unionSet = setA.union(setB);
console.log("Объединение:", [...unionSet]);

// Пересечение
const intersectionSet = setA.intersection(setB);
console.log("Пересечение:", [...intersectionSet]);

// Разность
const differenceSet = setA.difference(setB);
console.log("Разность:", [...differenceSet]);

console.log("Есть ли число 3 в A?", setA.has(3));
setA.add(10);
setA.delete(1);
console.log("A после изменений:", [...setA]);