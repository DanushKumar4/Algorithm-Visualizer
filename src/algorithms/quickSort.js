export const quickSort = {
  name: "Quick Sort",
  category: "Sorting",
  timeComplexity: {
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n²)"
  },
  spaceComplexity: "O(log n)",
  stable: false,
  inPlace: true,
  advantages: [
    "Extremely fast in practice",
    "Sorts in-place, requiring only log(n) space for call stack",
    "Good cache locality"
  ],
  disadvantages: [
    "Unstable sorting algorithm",
    "Worst-case O(n²) time complexity if pivot choices are highly unbalanced",
    "Sensitive to input distribution"
  ],
  commonUseCases: [
    "General-purpose fast language library sorting routines",
    "System-level applications where memory is constrained"
  ],
  code: {
    javascript: [
      "function quickSort(arr, low, high) {",
      "  if (low < high) {",
      "    let pi = partition(arr, low, high);",
      "    quickSort(arr, low, pi - 1);",
      "    quickSort(arr, pi + 1, high);",
      "  }",
      "}",
      "// Partition Helper selects pivot = arr[high].",
      "// If arr[j] < pivot, swap arr[i] and arr[j].",
      "// Finally, swap pivot with arr[i + 1]."
    ],
    python: [
      "def quick_sort(arr, low, high):",
      "    if low < high:",
      "        pi = partition(arr, low, high)",
      "        quick_sort(arr, low, pi - 1)",
      "        quick_sort(arr, pi + 1, high)"
    ],
    cpp: [
      "void quickSort(int arr[], int low, int high) {",
      "    if (low < high) {",
      "        int pi = partition(arr, low, high);",
      "        quickSort(arr, low, pi - 1);",
      "        quickSort(arr, pi + 1, high);",
      "    }",
      "}"
    ],
    java: [
      "public void quickSort(int[] arr, int low, int high) {",
      "    if (low < high) {",
      "        int pi = partition(arr, low, high);",
      "        quickSort(arr, low, pi - 1);",
      "        quickSort(arr, pi + 1, high);",
      "    }",
      "}"
    ]
  },
  generateSteps: (originalArray) => {
    const arr = originalArray.map(item => ({ ...item }));
    const n = arr.length;
    const steps = [];
    let comparisons = 0;
    let swaps = 0;
    const sortedIndices = new Set();

    steps.push({
      array: arr.map(item => ({ ...item })),
      highlightedLine: 0,
      comparing: [],
      swapping: [],
      sorted: [],
      description: "Initialize Quick Sort. We will partition around selected pivot elements.",
      stats: { comparisons, swaps, passNumber: 0, iteration: 0, recursionDepth: 0 },
      variables: { low: 0, high: n - 1, pivotIdx: "undefined" }
    });

    const runQuickSort = (low, high, depth) => {
      steps.push({
        array: arr.map(item => ({ ...item })),
        highlightedLine: 1,
        comparing: [],
        swapping: [],
        sorted: Array.from(sortedIndices),
        description: `Check bounds: Is low (${low}) < high (${high})?`,
        stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
        variables: { low, high, depth }
      });

      if (low < high) {
        const pi = partition(low, high, depth);
        sortedIndices.add(pi);

        steps.push({
          array: arr.map(item => ({ ...item })),
          highlightedLine: 3,
          comparing: [],
          swapping: [],
          sorted: Array.from(sortedIndices),
          description: `Recursively sort left partition [${low}, ${pi - 1}] (smaller than pivot ${arr[pi].value}).`,
          stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
          variables: { low, high, pi }
        });
        runQuickSort(low, pi - 1, depth + 1);

        steps.push({
          array: arr.map(item => ({ ...item })),
          highlightedLine: 4,
          comparing: [],
          swapping: [],
          sorted: Array.from(sortedIndices),
          description: `Recursively sort right partition [${pi + 1}, ${high}] (larger than pivot ${arr[pi].value}).`,
          stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
          variables: { low, high, pi }
        });
        runQuickSort(pi + 1, high, depth + 1);
      } else if (low === high) {
        sortedIndices.add(low);
      }
    };

    const partition = (low, high, depth) => {
      const pivotVal = arr[high].value;
      let i = low - 1;

      steps.push({
        array: arr.map(item => ({ ...item })),
        highlightedLine: 7,
        comparing: [],
        swapping: [],
        sorted: Array.from(sortedIndices),
        description: `Select pivot element at index ${high} (value: ${pivotVal}). Initialize division boundary i = ${i}.`,
        stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
        variables: { low, high, pivotVal, i, j: "undefined" }
      });

      for (let j = low; j < high; j++) {
        comparisons++;
        steps.push({
          array: arr.map(item => ({ ...item })),
          highlightedLine: 8,
          comparing: [j, high],
          swapping: [],
          sorted: Array.from(sortedIndices),
          description: `Compare arr[j] (${arr[j].value}) at index ${j} with pivot (${pivotVal}).`,
          stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
          variables: { low, high, pivotVal, i, j }
        });

        if (arr[j].value < pivotVal) {
          i++;
          steps.push({
            array: arr.map(item => ({ ...item })),
            highlightedLine: 8,
            comparing: [],
            swapping: [i, j],
            sorted: Array.from(sortedIndices),
            description: `Since ${arr[j].value} < pivot (${pivotVal}), increment i to ${i} and swap arr[i] (${arr[i].value}) and arr[j] (${arr[j].value}).`,
            stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
            variables: { low, high, pivotVal, i, j }
          });

          const temp = arr[i];
          arr[i] = arr[j];
          arr[j] = temp;
          swaps++;

          steps.push({
            array: arr.map(item => ({ ...item })),
            highlightedLine: 8,
            comparing: [],
            swapping: [i, j],
            sorted: Array.from(sortedIndices),
            description: `Swapped arr[i] and arr[j]. Current boundary boundary pointer i = ${i}.`,
            stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
            variables: { low, high, pivotVal, i, j }
          });
        }
      }

      steps.push({
        array: arr.map(item => ({ ...item })),
        highlightedLine: 9,
        comparing: [],
        swapping: [i + 1, high],
        sorted: Array.from(sortedIndices),
        description: `Swap pivot (${pivotVal}) from index ${high} to its correct sorted index ${i + 1}.`,
        stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
        variables: { low, high, pivotVal, i, pi: i + 1 }
      });

      const temp = arr[i + 1];
      arr[i + 1] = arr[high];
      arr[high] = temp;
      swaps++;

      steps.push({
        array: arr.map(item => ({ ...item })),
        highlightedLine: 9,
        comparing: [],
        swapping: [i + 1, high],
        sorted: Array.from(sortedIndices).concat(i + 1),
        description: `Pivot swap completed. Pivot value ${pivotVal} is now correctly placed at index ${i + 1}.`,
        stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
        variables: { low, high, pivotVal, i, pi: i + 1 }
      });

      return i + 1;
    };

    runQuickSort(0, n - 1, 0);

    const allIndices = Array.from({ length: n }, (_, k) => k);
    steps.push({
      array: arr.map(item => ({ ...item })),
      highlightedLine: 6,
      comparing: [],
      swapping: [],
      sorted: allIndices,
      description: "Quick Sort complete! The entire array is sorted.",
      stats: { comparisons, swaps, passNumber: 0, iteration: 0, recursionDepth: 0 },
      variables: { low: 0, high: n - 1, pivotIdx: "undefined" }
    });

    return steps;
  }
};
