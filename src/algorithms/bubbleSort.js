export const bubbleSort = {
  name: "Bubble Sort",
  category: "Sorting",
  timeComplexity: {
    best: "O(n)",
    average: "O(n²)",
    worst: "O(n²)"
  },
  spaceComplexity: "O(1)",
  stable: true,
  inPlace: true,
  advantages: [
    "Simple to understand and implement",
    "Detects if array is already sorted in O(n) time (with optimization)",
    "No auxiliary memory required"
  ],
  disadvantages: [
    "Very inefficient for large datasets O(n²)",
    "High number of swaps"
  ],
  commonUseCases: [
    "Academic sorting introduction",
    "Nearly sorted small arrays"
  ],
  code: {
    javascript: [
      "function bubbleSort(arr) {",
      "  let n = arr.length;",
      "  for (let i = 0; i < n - 1; i++) {",
      "    let swapped = false;",
      "    for (let j = 0; j < n - i - 1; j++) {",
      "      if (arr[j] > arr[j + 1]) {",
      "        let temp = arr[j];",
      "        arr[j] = arr[j + 1];",
      "        arr[j + 1] = temp;",
      "        swapped = true;",
      "      }",
      "    }",
      "    if (!swapped) break;",
      "  }",
      "}"
    ],
    python: [
      "def bubble_sort(arr):",
      "    n = len(arr)",
      "    for i in range(n - 1):",
      "        swapped = False",
      "        for j in range(n - i - 1):",
      "            if arr[j] > arr[j + 1]:",
      "                arr[j], arr[j + 1] = arr[j + 1], arr[j]",
      "                swapped = True",
      "        if not swapped:",
      "            break"
    ],
    cpp: [
      "void bubbleSort(int arr[], int n) {",
      "    for (int i = 0; i < n - 1; i++) {",
      "        bool swapped = false;",
      "        for (int j = 0; j < n - i - 1; j++) {",
      "            if (arr[j] > arr[j + 1]) {",
      "                swap(arr[j], arr[j + 1]);",
      "                swapped = true;",
      "            }",
      "        }",
      "        if (!swapped) break;",
      "    }",
      "}"
    ],
    java: [
      "public void bubbleSort(int[] arr) {",
      "    int n = arr.length;",
      "    for (int i = 0; i < n - 1; i++) {",
      "        boolean swapped = false;",
      "        for (int j = 0; j < n - i - 1; j++) {",
      "            if (arr[j] > arr[j + 1]) {",
      "                int temp = arr[j];",
      "                arr[j] = arr[j + 1];",
      "                arr[j + 1] = temp;",
      "                swapped = true;",
      "            }",
      "        }",
      "        if (!swapped) break;",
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

    steps.push({
      array: arr.map(item => ({ ...item })),
      highlightedLine: 0,
      comparing: [],
      swapping: [],
      sorted: [],
      description: "Initialize Bubble Sort. We will scan the array and swap adjacent out-of-order elements.",
      stats: { comparisons, swaps, passNumber: 0, iteration: 0, recursionDepth: 0 },
      variables: { i: "undefined", j: "undefined", n }
    });

    const sortedIndices = [];

    for (let i = 0; i < n - 1; i++) {
      let swapped = false;
      steps.push({
        array: arr.map(item => ({ ...item })),
        highlightedLine: 2,
        comparing: [],
        swapping: [],
        sorted: [...sortedIndices],
        description: `Start Pass ${i + 1}. The largest ${i} elements are already sorted at the end.`,
        stats: { comparisons, swaps, passNumber: i + 1, iteration: i, recursionDepth: 0 },
        variables: { i, j: "undefined", n }
      });

      for (let j = 0; j < n - i - 1; j++) {
        steps.push({
          array: arr.map(item => ({ ...item })),
          highlightedLine: 4,
          comparing: [j, j + 1],
          swapping: [],
          sorted: [...sortedIndices],
          description: `Comparing elements at index ${j} (${arr[j].value}) and index ${j + 1} (${arr[j + 1].value}).`,
          stats: { comparisons: ++comparisons, swaps, passNumber: i + 1, iteration: i, recursionDepth: 0 },
          variables: { i, j, n }
        });

        if (arr[j].value > arr[j + 1].value) {
          const temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
          swaps++;
          swapped = true;

          steps.push({
            array: arr.map(item => ({ ...item })),
            highlightedLine: 7,
            comparing: [],
            swapping: [j, j + 1],
            sorted: [...sortedIndices],
            description: `Since ${temp.value} > ${arr[j].value}, we swap them to place the larger value on the right.`,
            stats: { comparisons, swaps, passNumber: i + 1, iteration: i, recursionDepth: 0 },
            variables: { i, j, temp: temp.value, n }
          });
        } else {
          steps.push({
            array: arr.map(item => ({ ...item })),
            highlightedLine: 4,
            comparing: [j, j + 1],
            swapping: [],
            sorted: [...sortedIndices],
            description: `Since ${arr[j].value} <= ${arr[j + 1].value}, they are in order. No swap needed.`,
            stats: { comparisons, swaps, passNumber: i + 1, iteration: i, recursionDepth: 0 },
            variables: { i, j, n }
          });
        }
      }

      sortedIndices.unshift(n - i - 1);
      
      if (!swapped) {
        steps.push({
          array: arr.map(item => ({ ...item })),
          highlightedLine: 12,
          comparing: [],
          swapping: [],
          sorted: Array.from({ length: n }, (_, k) => k),
          description: `No swaps occurred in Pass ${i + 1}. The array is fully sorted. We can break early!`,
          stats: { comparisons, swaps, passNumber: i + 1, iteration: i, recursionDepth: 0 },
          variables: { i, j: "undefined", n }
        });
        break;
      }
    }

    // Add remaining sorted elements if loop finished
    const allIndices = Array.from({ length: n }, (_, k) => k);
    steps.push({
      array: arr.map(item => ({ ...item })),
      highlightedLine: 14,
      comparing: [],
      swapping: [],
      sorted: allIndices,
      description: "Bubble Sort complete! The entire array is sorted.",
      stats: { comparisons, swaps, passNumber: n - 1, iteration: n - 1, recursionDepth: 0 },
      variables: { i: n - 2, j: "undefined", n }
    });

    return steps;
  }
};
