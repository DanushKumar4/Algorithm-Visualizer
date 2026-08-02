export const selectionSort = {
  name: "Selection Sort",
  category: "Sorting",
  timeComplexity: {
    best: "O(n²)",
    average: "O(n²)",
    worst: "O(n²)"
  },
  spaceComplexity: "O(1)",
  stable: false,
  inPlace: true,
  advantages: [
    "Simple and easy to implement",
    "Performs well on small lists",
    "Minimizes the number of write operations (O(n) swaps max)"
  ],
  disadvantages: [
    "Very inefficient for large lists O(n²)",
    "Time complexity is always O(n²), even if the array is already sorted"
  ],
  commonUseCases: [
    "When memory writes are expensive",
    "Teaching sorting basics"
  ],
  code: {
    javascript: [
      "function selectionSort(arr) {",
      "  let n = arr.length;",
      "  for (let i = 0; i < n - 1; i++) {",
      "    let minIdx = i;",
      "    for (let j = i + 1; j < n; j++) {",
      "      if (arr[j] < arr[minIdx]) {",
      "        minIdx = j;",
      "      }",
      "    }",
      "    if (minIdx !== i) {",
      "      let temp = arr[i];",
      "      arr[i] = arr[minIdx];",
      "      arr[minIdx] = temp;",
      "    }",
      "  }",
      "}"
    ],
    python: [
      "def selection_sort(arr):",
      "    n = len(arr)",
      "    for i in range(n - 1):",
      "        min_idx = i",
      "        for j in range(i + 1, n):",
      "            if arr[j] < arr[min_idx]:",
      "                min_idx = j",
      "        if min_idx != i:",
      "            arr[i], arr[min_idx] = arr[min_idx], arr[i]"
    ],
    cpp: [
      "void selectionSort(int arr[], int n) {",
      "    for (int i = 0; i < n - 1; i++) {",
      "        int minIdx = i;",
      "        for (int j = i + 1; j < n; j++) {",
      "            if (arr[j] < arr[minIdx]) {",
      "                minIdx = j;",
      "            }",
      "        }",
      "        if (minIdx != i) {",
      "            swap(arr[i], arr[minIdx]);",
      "        }",
      "    }",
      "}"
    ],
    java: [
      "public void selectionSort(int[] arr) {",
      "    int n = arr.length;",
      "    for (int i = 0; i < n - 1; i++) {",
      "        int minIdx = i;",
      "        for (int j = i + 1; j < n; j++) {",
      "            if (arr[j] < arr[minIdx]) {",
      "                minIdx = j;",
      "            }",
      "        }",
      "        if (minIdx != i) {",
      "            int temp = arr[i];",
      "            arr[i] = arr[minIdx];",
      "            arr[minIdx] = temp;",
      "        }",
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
      description: "Initialize Selection Sort. We will search for the smallest unsorted element and swap it to its spot.",
      stats: { comparisons, swaps, passNumber: 0, iteration: 0, recursionDepth: 0 },
      variables: { i: "undefined", minIdx: "undefined", j: "undefined", n }
    });

    const sortedIndices = [];

    for (let i = 0; i < n - 1; i++) {
      let minIdx = i;
      steps.push({
        array: arr.map(item => ({ ...item })),
        highlightedLine: 2,
        comparing: [i],
        swapping: [],
        sorted: [...sortedIndices],
        description: `Start scan at i = ${i}. Set minIdx to ${i} (value: ${arr[i].value}).`,
        stats: { comparisons, swaps, passNumber: i + 1, iteration: i, recursionDepth: 0 },
        variables: { i, minIdx, j: "undefined", n }
      });

      for (let j = i + 1; j < n; j++) {
        steps.push({
          array: arr.map(item => ({ ...item })),
          highlightedLine: 4,
          comparing: [j, minIdx],
          swapping: [],
          sorted: [...sortedIndices],
          description: `Compare elements at index ${j} (${arr[j].value}) and minIdx ${minIdx} (${arr[minIdx].value}).`,
          stats: { comparisons: ++comparisons, swaps, passNumber: i + 1, iteration: i, recursionDepth: 0 },
          variables: { i, minIdx, j, n }
        });

        if (arr[j].value < arr[minIdx].value) {
          minIdx = j;
          steps.push({
            array: arr.map(item => ({ ...item })),
            highlightedLine: 5,
            comparing: [],
            swapping: [],
            sorted: [...sortedIndices],
            description: `Found smaller element! Update minIdx to index ${j} (value: ${arr[j].value}).`,
            stats: { comparisons, swaps, passNumber: i + 1, iteration: i, recursionDepth: 0 },
            variables: { i, minIdx, j, n }
          });
        }
      }

      if (minIdx !== i) {
        steps.push({
          array: arr.map(item => ({ ...item })),
          highlightedLine: 9,
          comparing: [],
          swapping: [i, minIdx],
          sorted: [...sortedIndices],
          description: `We will swap index ${i} (${arr[i].value}) and minIdx ${minIdx} (${arr[minIdx].value}).`,
          stats: { comparisons, swaps, passNumber: i + 1, iteration: i, recursionDepth: 0 },
          variables: { i, minIdx, temp: arr[i].value, n }
        });

        const temp = arr[i];
        arr[i] = arr[minIdx];
        arr[minIdx] = temp;
        swaps++;

        steps.push({
          array: arr.map(item => ({ ...item })),
          highlightedLine: 11,
          comparing: [],
          swapping: [i, minIdx],
          sorted: [...sortedIndices, i],
          description: `Swapped. The smallest element is now fixed at index ${i}.`,
          stats: { comparisons, swaps, passNumber: i + 1, iteration: i, recursionDepth: 0 },
          variables: { i, minIdx, temp: temp.value, n }
        });
      } else {
        steps.push({
          array: arr.map(item => ({ ...item })),
          highlightedLine: 9,
          comparing: [],
          swapping: [],
          sorted: [...sortedIndices, i],
          description: `Minimum element is already at index ${i}. No swap needed.`,
          stats: { comparisons, swaps, passNumber: i + 1, iteration: i, recursionDepth: 0 },
          variables: { i, minIdx, n }
        });
      }

      sortedIndices.push(i);
    }

    sortedIndices.push(n - 1);
    steps.push({
      array: arr.map(item => ({ ...item })),
      highlightedLine: 15,
      comparing: [],
      swapping: [],
      sorted: [...sortedIndices],
      description: "Selection Sort complete! The entire array is sorted.",
      stats: { comparisons, swaps, passNumber: n - 1, iteration: n - 1, recursionDepth: 0 },
      variables: { i: n - 2, minIdx: n - 2, j: "undefined", n }
    });

    return steps;
  }
};
