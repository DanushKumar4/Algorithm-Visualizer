export const mergeSort = {
  name: "Merge Sort",
  category: "Sorting",
  timeComplexity: {
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)"
  },
  spaceComplexity: "O(n)",
  stable: true,
  inPlace: false,
  advantages: [
    "Stable sorting algorithm",
    "Guaranteed O(n log n) time complexity",
    "Highly parallelizable"
  ],
  disadvantages: [
    "Requires O(n) auxiliary memory space",
    "Slower than Quick Sort in practice on typical arrays",
    "Does not sort in place"
  ],
  commonUseCases: [
    "External sorting (large data on disks)",
    "Sorting linked lists (doesn't require extra space if pointers are manipulated)",
    "Applications requiring stable sorting"
  ],
  code: {
    javascript: [
      "function mergeSort(arr, l, r) {",
      "  if (l < r) {",
      "    let m = Math.floor((l + r) / 2);",
      "    mergeSort(arr, l, m);",
      "    mergeSort(arr, m + 1, r);",
      "    merge(arr, l, m, r);",
      "  }",
      "}",
      "// Merge Helper splits array L and R,",
      "// compares and copies back to index k."
    ],
    python: [
      "def merge_sort(arr, l, r):",
      "    if l < r:",
      "        m = (l + r) // 2",
      "        merge_sort(arr, l, m)",
      "        merge_sort(arr, m + 1, r)",
      "        merge(arr, l, m, r)"
    ],
    cpp: [
      "void mergeSort(int arr[], int l, int r) {",
      "    if (l < r) {",
      "        int m = l + (r - l) / 2;",
      "        mergeSort(arr, l, m);",
      "        mergeSort(arr, m + 1, r);",
      "        merge(arr, l, m, r);",
      "    }",
      "}"
    ],
    java: [
      "public void mergeSort(int[] arr, int l, int r) {",
      "    if (l < r) {",
      "        int m = l + (r - l) / 2;",
      "        mergeSort(arr, l, m);",
      "        mergeSort(arr, m + 1, r);",
      "        merge(arr, l, m, r);",
      "    }",
      "}"
    ]
  },
  generateSteps: (originalArray) => {
    const arr = originalArray.map(item => ({ ...item }));
    const n = arr.length;
    const steps = [];
    let comparisons = 0;
    let swaps = 0; // Merges/writes to the array

    steps.push({
      array: arr.map(item => ({ ...item })),
      highlightedLine: 0,
      comparing: [],
      swapping: [],
      sorted: [],
      description: "Initialize Merge Sort. We will recursively split the array in halves, sort them, and merge them.",
      stats: { comparisons, swaps, passNumber: 0, iteration: 0, recursionDepth: 0 },
      variables: { l: 0, r: n - 1, m: "undefined" }
    });

    const runMergeSort = (l, r, depth) => {
      steps.push({
        array: arr.map(item => ({ ...item })),
        highlightedLine: 1,
        comparing: [],
        swapping: [],
        sorted: [],
        description: `Check range [${l}, ${r}] (width: ${r - l + 1}).`,
        stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
        variables: { l, r, m: "undefined" }
      });

      if (l >= r) return;

      const m = Math.floor((l + r) / 2);
      steps.push({
        array: arr.map(item => ({ ...item })),
        highlightedLine: 2,
        comparing: [],
        swapping: [],
        sorted: [],
        description: `Split range [${l}, ${r}] at middle index ${m}.`,
        stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
        variables: { l, r, m }
      });

      steps.push({
        array: arr.map(item => ({ ...item })),
        highlightedLine: 3,
        comparing: [],
        swapping: [],
        sorted: [],
        description: `Sort left partition [${l}, ${m}].`,
        stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
        variables: { l, r, m }
      });
      runMergeSort(l, m, depth + 1);

      steps.push({
        array: arr.map(item => ({ ...item })),
        highlightedLine: 4,
        comparing: [],
        swapping: [],
        sorted: [],
        description: `Sort right partition [${m + 1}, ${r}].`,
        stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
        variables: { l, r, m }
      });
      runMergeSort(m + 1, r, depth + 1);

      steps.push({
        array: arr.map(item => ({ ...item })),
        highlightedLine: 5,
        comparing: [],
        swapping: [],
        sorted: [],
        description: `Merge sorted ranges [${l}, ${m}] and [${m + 1}, ${r}].`,
        stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
        variables: { l, r, m }
      });
      merge(l, m, r, depth);
    };

    const merge = (l, m, r, depth) => {
      const leftArr = arr.slice(l, m + 1).map(item => ({ ...item }));
      const rightArr = arr.slice(m + 1, r + 1).map(item => ({ ...item }));

      let i = 0, j = 0, k = l;

      steps.push({
        array: arr.map(item => ({ ...item })),
        highlightedLine: 8,
        comparing: [],
        swapping: [],
        sorted: [],
        description: `Start merge. L length: ${leftArr.length}, R length: ${rightArr.length}.`,
        stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
        variables: { l, r, m, i, j, k }
      });

      while (i < leftArr.length && j < rightArr.length) {
        comparisons++;
        const idxL = l + i;
        const idxR = m + 1 + j;

        steps.push({
          array: arr.map(item => ({ ...item })),
          highlightedLine: 8,
          comparing: [idxL, idxR],
          swapping: [],
          sorted: [],
          description: `Compare L[${i}] (${leftArr[i].value}) and R[${j}] (${rightArr[j].value}).`,
          stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
          variables: { l, r, m, i, j, k, comparingValL: leftArr[i].value, comparingValR: rightArr[j].value }
        });

        if (leftArr[i].value <= rightArr[j].value) {
          arr[k] = { ...leftArr[i], id: `merge-${k}-${Date.now()}-${Math.random()}` };
          swaps++;
          steps.push({
            array: arr.map(item => ({ ...item })),
            highlightedLine: 8,
            comparing: [],
            swapping: [k],
            sorted: [],
            description: `Copy L[${i}] (${leftArr[i].value}) to position ${k}.`,
            stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
            variables: { l, r, m, i, j, k }
          });
          i++;
        } else {
          arr[k] = { ...rightArr[j], id: `merge-${k}-${Date.now()}-${Math.random()}` };
          swaps++;
          steps.push({
            array: arr.map(item => ({ ...item })),
            highlightedLine: 8,
            comparing: [],
            swapping: [k],
            sorted: [],
            description: `Copy R[${j}] (${rightArr[j].value}) to position ${k}.`,
            stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
            variables: { l, r, m, i, j, k }
          });
          j++;
        }
        k++;
      }

      while (i < leftArr.length) {
        arr[k] = { ...leftArr[i], id: `merge-${k}-${Date.now()}-${Math.random()}` };
        swaps++;
        steps.push({
          array: arr.map(item => ({ ...item })),
          highlightedLine: 8,
          comparing: [],
          swapping: [k],
          sorted: [],
          description: `Copy remaining element L[${i}] (${leftArr[i].value}) to position ${k}.`,
          stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
          variables: { l, r, m, i, j, k }
        });
        i++;
        k++;
      }

      while (j < rightArr.length) {
        arr[k] = { ...rightArr[j], id: `merge-${k}-${Date.now()}-${Math.random()}` };
        swaps++;
        steps.push({
          array: arr.map(item => ({ ...item })),
          highlightedLine: 8,
          comparing: [],
          swapping: [k],
          sorted: [],
          description: `Copy remaining element R[${j}] (${rightArr[j].value}) to position ${k}.`,
          stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
          variables: { l, r, m, i, j, k }
        });
        j++;
        k++;
      }
    };

    runMergeSort(0, n - 1, 0);

    const sortedIndices = Array.from({ length: n }, (_, idx) => idx);
    steps.push({
      array: arr.map(item => ({ ...item })),
      highlightedLine: 7,
      comparing: [],
      swapping: [],
      sorted: sortedIndices,
      description: "Merge Sort complete! The entire array is sorted.",
      stats: { comparisons, swaps, passNumber: 0, iteration: 0, recursionDepth: 0 },
      variables: { l: 0, r: n - 1, m: "undefined" }
    });

    return steps;
  }
};
