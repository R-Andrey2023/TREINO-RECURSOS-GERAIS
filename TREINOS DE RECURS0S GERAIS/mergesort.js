// método de ordenação mergesort

var lista = [5,2,4,1,3,10,8,7,9,0,6,15,13]

function mergeSort(array) {
    // Base case: array with 0 or 1 element is already sorted
    if (array.length <= 1) {
        return array;
    }

    // Find the middle index of the array
    const middleIndex = Math.floor(array.length / 2);

    // Split the array into two halves
    const leftArray = array.slice(0, middleIndex);
    const rightArray = array.slice(middleIndex);

    // Recursively sort both halves
    const sortedLeftArray = mergeSort(leftArray);
    const sortedRightArray = mergeSort(rightArray);

    // Merge the sorted halves
    return merge(sortedLeftArray, sortedRightArray);
}

function merge(leftArray, rightArray) {
    const mergedArray = [];
    let leftIndex = 0;
    let rightIndex = 0;

    // Compare elements from both arrays and merge them in sorted order
    while (leftIndex < leftArray.length && rightIndex < rightArray.length) {
        if (leftArray[leftIndex] < rightArray[rightIndex]) {
            mergedArray.push(leftArray[leftIndex]);
            leftIndex++;
        } else {
            mergedArray.push(rightArray[rightIndex]);
            rightIndex++;
        }
    }

    // If there are remaining elements in the left array, add them to the merged array
    while (leftIndex < leftArray.length) {
        mergedArray.push(leftArray[leftIndex]);
        leftIndex++;
    }

    // If there are remaining elements in the right array, add them to the merged array
    while (rightIndex < rightArray.length) {
        mergedArray.push(rightArray[rightIndex]);
        rightIndex++;
    }

    return mergedArray;
}

var listaOrdenada = mergeSort(lista)
console.log(listaOrdenada)