export const heapSort = {
  name: "Heap Sort",
  category: "Sorting",
  timeComplexity: {
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)"
  },
  spaceComplexity: "O(1)",
  stable: false,
  inPlace: true,
  advantages: [
    "Efficient O(n log n) worst-case time complexity",
    "In-place sorting with O(1) auxiliary space",
    "Performance is highly predictable"
  ],
  disadvantages: [
    "Unstable sort",
    "Poor cache locality due to jumpy indexing",
    "Slower than Quick Sort on average"
  ],
  commonUseCases: [
    "Systems requiring strict memory boundaries",
    "Embedded systems with limited memory",
    "Implementing priority queues"
  ],
  code: {
    javascript: [
      "function heapSort(arr) {",
      "  let n = arr.length;",
      "  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {",
      "    heapify(arr, n, i);",
      "  }",
      "  for (let i = n - 1; i > 0; i--) {",
      "    swap(arr, 0, i);",
      "    heapify(arr, i, 0);",
      "  }",
      "}",
      "// Heapify helper restores max heap property",
      "// by swapping parent with largest child recursively."
    ],
    python: [
      "def heap_sort(arr):",
      "    n = len(arr)",
      "    for i in range(n // 2 - 1, -1, -1):",
      "        heapify(arr, n, i)",
      "    for i in range(n - 1, 0, -1):",
      "        arr[0], arr[i] = arr[i], arr[0]",
      "        heapify(arr, i, 0)"
    ],
    cpp: [
      "void heapSort(int arr[], int n) {",
      "    for (int i = n / 2 - 1; i >= 0; i--)",
      "        heapify(arr, n, i);",
      "    for (int i = n - 1; i > 0; i--) {",
      "        swap(arr[0], arr[i]);",
      "        heapify(arr, i, 0);",
      "    }",
      "}"
    ],
    java: [
      "public void heapSort(int[] arr) {",
      "    int n = arr.length;",
      "    for (int i = n / 2 - 1; i >= 0; i--)",
      "        heapify(arr, n, i);",
      "    for (int i = n - 1; i > 0; i--) {",
      "        int temp = arr[0];",
      "        arr[0] = arr[i];",
      "        arr[i] = temp;",
      "        heapify(arr, i, 0);",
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
    const sortedIndices = [];

    steps.push({
      array: arr.map(item => ({ ...item })),
      highlightedLine: 0,
      comparing: [],
      swapping: [],
      sorted: [],
      description: "Initialize Heap Sort. First, we will construct a Max Heap from the array.",
      stats: { comparisons, swaps, passNumber: 0, iteration: 0, recursionDepth: 0 },
      variables: { i: "undefined", n }
    });

    const heapify = (size, rootIdx, depth) => {
      let largest = rootIdx;
      const left = 2 * rootIdx + 1;
      const right = 2 * rootIdx + 2;

      steps.push({
        array: arr.map(item => ({ ...item })),
        highlightedLine: 10,
        comparing: [rootIdx],
        swapping: [],
        sorted: [...sortedIndices],
        description: `Heapifying subtree at index ${rootIdx}. Left child: ${left < size ? left : 'none'}, Right child: ${right < size ? right : 'none'}.`,
        stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
        variables: { size, rootIdx, left, right, largest }
      });

      if (left < size) {
        comparisons++;
        steps.push({
          array: arr.map(item => ({ ...item })),
          highlightedLine: 10,
          comparing: [left, largest],
          swapping: [],
          sorted: [...sortedIndices],
          description: `Compare left child index ${left} (${arr[left].value}) with largest index ${largest} (${arr[largest].value}).`,
          stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
          variables: { size, rootIdx, left, right, largest }
        });
        if (arr[left].value > arr[largest].value) {
          largest = left;
        }
      }

      if (right < size) {
        comparisons++;
        steps.push({
          array: arr.map(item => ({ ...item })),
          highlightedLine: 10,
          comparing: [right, largest],
          swapping: [],
          sorted: [...sortedIndices],
          description: `Compare right child index ${right} (${arr[right].value}) with largest index ${largest} (${arr[largest].value}).`,
          stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
          variables: { size, rootIdx, left, right, largest }
        });
        if (arr[right].value > arr[largest].value) {
          largest = right;
        }
      }

      if (largest !== rootIdx) {
        steps.push({
          array: arr.map(item => ({ ...item })),
          highlightedLine: 11,
          comparing: [],
          swapping: [rootIdx, largest],
          sorted: [...sortedIndices],
          description: `Largest element is at index ${largest} (${arr[largest].value}). Swap with parent index ${rootIdx} (${arr[rootIdx].value}).`,
          stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
          variables: { size, rootIdx, left, right, largest }
        });

        const temp = arr[rootIdx];
        arr[rootIdx] = arr[largest];
        arr[largest] = temp;
        swaps++;

        steps.push({
          array: arr.map(item => ({ ...item })),
          highlightedLine: 11,
          comparing: [],
          swapping: [rootIdx, largest],
          sorted: [...sortedIndices],
          description: `Swap complete. Recursively heapify the affected child tree at index ${largest}.`,
          stats: { comparisons, swaps, passNumber: depth, iteration: 0, recursionDepth: depth },
          variables: { size, rootIdx, left, right, largest }
        });

        heapify(size, largest, depth + 1);
      }
    };

    // Build max heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      steps.push({
        array: arr.map(item => ({ ...item })),
        highlightedLine: 2,
        comparing: [],
        swapping: [],
        sorted: [],
        description: `Build heap phase: Heapify starting from index ${i}.`,
        stats: { comparisons, swaps, passNumber: 0, iteration: i, recursionDepth: 0 },
        variables: { i, n }
      });
      heapify(n, i, 1);
    }

    steps.push({
      array: arr.map(item => ({ ...item })),
      highlightedLine: 5,
      comparing: [],
      swapping: [],
      sorted: [],
      description: "Max Heap built! Now we enter the extraction phase: swap root (largest) with end, and heapify.",
      stats: { comparisons, swaps, passNumber: 0, iteration: 0, recursionDepth: 0 },
      variables: { i: n - 1, n }
    });

    // Heap sort
    for (let i = n - 1; i > 0; i--) {
      steps.push({
        array: arr.map(item => ({ ...item })),
        highlightedLine: 6,
        comparing: [],
        swapping: [0, i],
        sorted: [...sortedIndices],
        description: `Extract maximum element at root (value: ${arr[0].value}) and swap it with index ${i} (value: ${arr[i].value}).`,
        stats: { comparisons, swaps, passNumber: n - i, iteration: i, recursionDepth: 0 },
        variables: { i, n }
      });

      const temp = arr[0];
      arr[0] = arr[i];
      arr[i] = temp;
      swaps++;
      sortedIndices.unshift(i);

      steps.push({
        array: arr.map(item => ({ ...item })),
        highlightedLine: 6,
        comparing: [],
        swapping: [0, i],
        sorted: [...sortedIndices],
        description: `Swapped. Value ${temp.value} is now permanently sorted at index ${i}. Heapify root to fix heap structure.`,
        stats: { comparisons, swaps, passNumber: n - i, iteration: i, recursionDepth: 0 },
        variables: { i, n }
      });

      heapify(i, 0, 1);
    }

    sortedIndices.unshift(0);
    steps.push({
      array: arr.map(item => ({ ...item })),
      highlightedLine: 8,
      comparing: [],
      swapping: [],
      sorted: [...sortedIndices],
      description: "Heap Sort complete! The entire array is sorted.",
      stats: { comparisons, swaps, passNumber: n - 1, iteration: n - 1, recursionDepth: 0 },
      variables: { i: 0, n }
    });

    return steps;
  }
};
