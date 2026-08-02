export const insertionSort = {
  name: "Insertion Sort",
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
    "Simple implementation",
    "Highly efficient for small datasets O(n)",
    "Adaptive: very fast for nearly-sorted data"
  ],
  disadvantages: [
    "Inefficient for large datasets O(n²)",
    "High number of element shifts"
  ],
  commonUseCases: [
    "Sorting small lists",
    "Online sorting (sorting elements as they arrive)",
    "Part of hybrid algorithms like Timsort"
  ],
  code: {
    javascript: [
      "function insertionSort(arr) {",
      "  let n = arr.length;",
      "  for (let i = 1; i < n; i++) {",
      "    let key = arr[i];",
      "    let j = i - 1;",
      "    while (j >= 0 && arr[j] > key) {",
      "      arr[j + 1] = arr[j];",
      "      j = j - 1;",
      "    }",
      "    arr[j + 1] = key;",
      "  }",
      "}"
    ],
    python: [
      "def insertion_sort(arr):",
      "    n = len(arr)",
      "    for i in range(1, n):",
      "        key = arr[i]",
      "        j = i - 1",
      "        while j >= 0 and arr[j] > key:",
      "            arr[j + 1] = arr[j]",
      "            j -= 1",
      "        arr[j + 1] = key"
    ],
    cpp: [
      "void insertionSort(int arr[], int n) {",
      "    for (int i = 1; i < n; i++) {",
      "        int key = arr[i];",
      "        int j = i - 1;",
      "        while (j >= 0 && arr[j] > key) {",
      "            arr[j + 1] = arr[j];",
      "            j = j - 1;",
      "        }",
      "        arr[j + 1] = key;",
      "    }",
      "}"
    ],
    java: [
      "public void insertionSort(int[] arr) {",
      "    int n = arr.length;",
      "    for (int i = 1; i < n; i++) {",
      "        int key = arr[i];",
      "        int j = i - 1;",
      "        while (j >= 0 && arr[j] > key) {",
      "            arr[j + 1] = arr[j];",
      "            j = j - 1;",
      "        }",
      "        arr[j + 1] = key;",
      "    }",
      "}"
    ]
  },
  generateSteps: (originalArray) => {
    const arr = originalArray.map(item => ({ ...item }));
    const n = arr.length;
    const steps = [];
    let comparisons = 0;
    let swaps = 0; // Shifting is counted as swaps/shifts

    steps.push({
      array: arr.map(item => ({ ...item })),
      highlightedLine: 0,
      comparing: [],
      swapping: [],
      sorted: [0],
      description: "Initialize Insertion Sort. The first element is sorted relative to itself. We will insert subsequent keys.",
      stats: { comparisons, swaps, passNumber: 0, iteration: 0, recursionDepth: 0 },
      variables: { i: "undefined", key: "undefined", j: "undefined", n }
    });

    for (let i = 1; i < n; i++) {
      const keyVal = arr[i].value;
      const keyObj = { ...arr[i] };
      let j = i - 1;

      steps.push({
        array: arr.map(item => ({ ...item })),
        highlightedLine: 2,
        comparing: [i],
        swapping: [],
        sorted: Array.from({ length: i }, (_, k) => k),
        description: `Select element at index ${i} (value: ${keyVal}) as key. We'll search backward in the sorted part.`,
        stats: { comparisons, swaps, passNumber: i, iteration: i, recursionDepth: 0 },
        variables: { i, key: keyVal, j: "undefined", n }
      });

      steps.push({
        array: arr.map(item => ({ ...item })),
        highlightedLine: 4,
        comparing: [],
        swapping: [],
        sorted: Array.from({ length: i }, (_, k) => k),
        description: `Set index j = ${j} (value: ${arr[j].value}). Comparing with key.`,
        stats: { comparisons, swaps, passNumber: i, iteration: i, recursionDepth: 0 },
        variables: { i, key: keyVal, j, n }
      });

      while (j >= 0) {
        comparisons++;
        steps.push({
          array: arr.map(item => ({ ...item })),
          highlightedLine: 5,
          comparing: [j],
          swapping: [],
          sorted: Array.from({ length: i }, (_, k) => k).filter(x => x !== j),
          description: `Compare sorted element at index ${j} (${arr[j].value}) with key (${keyVal}).`,
          stats: { comparisons, swaps, passNumber: i, iteration: i, recursionDepth: 0 },
          variables: { i, key: keyVal, j, n }
        });

        if (arr[j].value > keyVal) {
          const tempObj = { ...arr[j] };
          arr[j + 1] = tempObj;
          arr[j] = { ...arr[j], id: `temp-shift-${j}-${Date.now()}-${Math.random()}` };
          swaps++;

          steps.push({
            array: arr.map(item => ({ ...item })),
            highlightedLine: 6,
            comparing: [],
            swapping: [j, j + 1],
            sorted: Array.from({ length: i + 1 }, (_, k) => k).filter(x => x !== j && x !== j + 1),
            description: `Since ${arr[j].value} > ${keyVal}, shift ${arr[j].value} right to index ${j + 1}.`,
            stats: { comparisons, swaps, passNumber: i, iteration: i, recursionDepth: 0 },
            variables: { i, key: keyVal, j, n }
          });
          j--;
        } else {
          break;
        }
      }

      arr[j + 1] = keyObj;
      steps.push({
        array: arr.map(item => ({ ...item })),
        highlightedLine: 9,
        comparing: [],
        swapping: [j + 1],
        sorted: Array.from({ length: i + 1 }, (_, k) => k),
        description: `Insert key (${keyVal}) at index ${j + 1}.`,
        stats: { comparisons, swaps, passNumber: i, iteration: i, recursionDepth: 0 },
        variables: { i, key: keyVal, j, n }
      });
    }

    steps.push({
      array: arr.map(item => ({ ...item })),
      highlightedLine: 11,
      comparing: [],
      swapping: [],
      sorted: Array.from({ length: n }, (_, k) => k),
      description: "Insertion Sort complete! The entire array is sorted.",
      stats: { comparisons, swaps, passNumber: n - 1, iteration: n - 1, recursionDepth: 0 },
      variables: { i: n - 1, key: "undefined", j: "undefined", n }
    });

    return steps;
  }
};
