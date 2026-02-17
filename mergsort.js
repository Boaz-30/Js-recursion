const mergeSort = (arr) => {
  if (arr.length <= 1) {
    return arr;
  }
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    return merge(left, right);
}

const merge = (left, right) => {
  const merged = [];
  let leftIndex = 0;
  let rightIndex = 0;
}

console.log(mergeSort([38, 27, 43, 3, 9, 82, 10])); // [3, 9, 10, 27, 38, 43, 82]