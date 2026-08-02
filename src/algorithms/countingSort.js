export const countingSort = {
  name: "Counting Sort",
  category: "Sorting",
  timeComplexity: {
    best: "O(n + k)",
    average: "O(n + k)",
    worst: "O(n + k)"
  },
  spaceComplexity: "O(n + k)",
  stable: true,
  inPlace: false,
  advantages: [
    "Linear time complexity O(n + k) when range k is not significantly larger than n",
    "Stable sorting algorithm",
    "Extremely fast when range of keys is small"
  ],
  disadvantages: [
    "Not comparison-based; only works for integers or keys in a known range",
    "Requires substantial auxiliary memory if range of keys is large",
    "Does not sort in place"
  ],
  commonUseCases: [
    "Sorting items within a tight numeric range (e.g., student grades 0-100)",
    "Subroutine for Radix Sort"
  ],
  code: {
    javascript: [
      "function countingSort(arr) {",
      "  let n = arr.length;",
      "  let max = Math.max(...arr);",
      "  let count = new Array(max + 1).fill(0);",
      "  for (let i = 0; i < n; i++) {",
      "    count[arr[i]]++;",
      "  }",
      "  let k = 0;",
      "  for (let i = 0; i <= max; i++) {",
      "    while (count[i] > 0) {",
      "      arr[k] = i;",
      "      count[i]--;",
      "      k++;",
      "    }",
      "  }",
      "}"
    ],
    python: [
      "def counting_sort(arr):",
      "    n = len(arr)",
      "    max_val = max(arr)",
      "    count = [0] * (max_val + 1)",
      "    for x in arr:",
      "        count[x] += 1",
      "    k = 0",
      "    for i in range(max_val + 1):",
      "        while count[i] > 0:",
      "            arr[k] = i",
      "            count[i] -= 1",
      "            k += 1"
    ],
    cpp: [
      "void countingSort(int arr[], int n) {",
      "    int maxVal = arr[0];",
      "    for (int i = 1; i < n; i++)",
      "        if (arr[i] > maxVal) maxVal = arr[i];",
      "    vector<int> count(maxVal + 1, 0);",
      "    for (int i = 0; i < n; i++)",
      "        count[arr[i]]++;",
      "    int k = 0;",
      "    for (int i = 0; i <= maxVal; i++) {",
      "        while (count[i] > 0) {",
      "            arr[k] = i;",
      "            count[i]--;",
      "            k++;",
      "        }",
      "    }",
      "}"
    ],
    java: [
      "public void countingSort(int[] arr) {",
      "    int n = arr.length;",
      "    int maxVal = arr[0];",
      "    for (int i = 1; i < n; i++)",
      "        if (arr[i] > maxVal) maxVal = arr[i];",
      "    int[] count = new int[maxVal + 1];",
      "    for (int i = 0; i < n; i++)",
      "        count[arr[i]]++;",
      "    int k = 0;",
      "    for (int i = 0; i <= maxVal; i++) {",
      "        while (count[i] > 0) {",
      "            arr[k] = i;",
      "            count[i]--;",
      "            k++;",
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
    let swaps = 0; // Writes back to array

    steps.push({
      array: arr.map(item => ({ ...item })),
      highlightedLine: 0,
      comparing: [],
      swapping: [],
      sorted: [],
      description: "Initialize Counting Sort. Find the maximum element to determine range of frequency array.",
      stats: { comparisons, swaps, passNumber: 0, iteration: 0, recursionDepth: 0 },
      variables: { max: "undefined", n }
    });

    const maxVal = Math.max(...arr.map(item => item.value));
    const counts = new Array(maxVal + 1).fill(0);

    steps.push({
      array: arr.map(item => ({ ...item })),
      highlightedLine: 2,
      comparing: [],
      swapping: [],
      sorted: [],
      description: `Maximum value is ${maxVal}. Initialize a counts array of size ${maxVal + 1} with all 0s.`,
      stats: { comparisons, swaps, passNumber: 0, iteration: 0, recursionDepth: 0 },
      variables: { max: maxVal, counts: JSON.stringify(counts), n }
    });

    // Count occurrences
    for (let i = 0; i < n; i++) {
      counts[arr[i].value]++;
      steps.push({
        array: arr.map(item => ({ ...item })),
        highlightedLine: 4,
        comparing: [i],
        swapping: [],
        sorted: [],
        description: `Count element at index ${i} (value: ${arr[i].value}). Increment counts[${arr[i].value}] to ${counts[arr[i].value]}.`,
        stats: { comparisons, swaps, passNumber: 1, iteration: i, recursionDepth: 0 },
        variables: { i, max: maxVal, activeVal: arr[i].value, counts: JSON.stringify(counts) }
      });
    }

    steps.push({
      array: arr.map(item => ({ ...item })),
      highlightedLine: 7,
      comparing: [],
      swapping: [],
      sorted: [],
      description: `Counting finished. Now, reconstruct the array using frequency counts.`,
      stats: { comparisons, swaps, passNumber: 1, iteration: 0, recursionDepth: 0 },
      variables: { max: maxVal, counts: JSON.stringify(counts) }
    });

    let k = 0;
    const sortedIndices = [];

    for (let i = 0; i <= maxVal; i++) {
      if (counts[i] > 0) {
        steps.push({
          array: arr.map(item => ({ ...item })),
          highlightedLine: 9,
          comparing: [],
          swapping: [],
          sorted: [...sortedIndices],
          description: `Value ${i} has count ${counts[i]}. We'll copy it back to the array.`,
          stats: { comparisons, swaps, passNumber: 2, iteration: i, recursionDepth: 0 },
          variables: { i, k, countOfI: counts[i], counts: JSON.stringify(counts) }
        });

        while (counts[i] > 0) {
          arr[k].value = i;
          swaps++;
          sortedIndices.push(k);

          steps.push({
            array: arr.map(item => ({ ...item })),
            highlightedLine: 10,
            comparing: [],
            swapping: [k],
            sorted: [...sortedIndices],
            description: `Copy value ${i} back to array at index ${k}. Decrement count of ${i} to ${counts[i] - 1}.`,
            stats: { comparisons, swaps, passNumber: 2, iteration: i, recursionDepth: 0 },
            variables: { i, k, countOfI: counts[i], counts: JSON.stringify(counts) }
          });

          counts[i]--;
          k++;
        }
      }
    }

    steps.push({
      array: arr.map(item => ({ ...item })),
      highlightedLine: 12,
      comparing: [],
      swapping: [],
      sorted: sortedIndices,
      description: "Counting Sort complete! The entire array is sorted.",
      stats: { comparisons, swaps, passNumber: 2, iteration: maxVal, recursionDepth: 0 },
      variables: { max: maxVal, k }
    });

    return steps;
  }
};
