function sortArray(numbers) {
    const sortedArray = [...numbers];
    sortedArray.sort((a, b) => a - b);
    return sortedArray;
}

console.log("=== Array Sorting Function ===");

const array1 = [5, 2, 8, 1, 9, 3];
console.log("Original array 1:", array1);
console.log("Sorted array 1:", sortArray(array1));
console.log("---");

const array2 = [10, -5, 0, 15, 7, -2];
console.log("Original array 2:", array2);
console.log("Sorted array 2:", sortArray(array2));
console.log("---");

const array3 = [1, 2, 3, 4, 5];
console.log("Original array 3:", array3);
console.log("Sorted array 3:", sortArray(array3));
console.log("---");

const array4 = [42];
console.log("Original array 4:", array4);
console.log("Sorted array 4:", sortArray(array4));
console.log("---");

const array5 = [];
console.log("Original array 5:", array5);
console.log("Sorted array 5:", sortArray(array5));
console.log("---");

const array6 = [-3, -1, -7, -2, -5];
console.log("Original array 6:", array6);
console.log("Sorted array 6:", sortArray(array6));
console.log("---");

const array7 = [5, 2, 5, 1, 2, 3, 1];
console.log("Original array 7:", array7);
console.log("Sorted array 7:", sortArray(array7));