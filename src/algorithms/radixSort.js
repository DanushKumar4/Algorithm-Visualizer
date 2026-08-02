export const radixSort = {
  name: "Radix Sort",
  category: "Sorting",
  timeComplexity: {
    best: "O(d * (n + k))",
    average: "O(d * (n + k))",
    worst: "O(d * (n + k))"
  },
  spaceComplexity: "O(n + k)",
  stable: true,
  inPlace: false,
  advantages: [
    "Linear time complexity O(d * (n + k)) when key size d is small",
    "Stable sorting algorithm",
    "Extremely fast for sorting keys with fixed lengths (like zip codes, strings, integers)"
  ],
  disadvantages: [
    "Not in-place (requires auxiliary array)",
    "Relies heavily on digit distribution and base representation",
    "Worse performance than Quick Sort if keys are highly sparse or d is large"
  ],
  commonUseCases: [
    "Sorting integers or records with large keys but uniform digit lengths",
    "Sorting card catalogs, phone registries"
  ],
  code: {
    javascript: [
      "function radixSort(arr) {",
      "  let n = arr.length;",
      "  let max = Math.max(...arr);",
      "  for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {",
      "    countingSortForRadix(arr, n, exp);",
      "  }",
      "}",
      "// countingSortForRadix sorts digit at exp place:",
      "// digit = Math.floor(value / exp) % 10."
    ],
    python: [
      "def radix_sort(arr):",
      "    n = len(arr)",
      "    max_val = max(arr)",
      "    exp = 1",
      "    while max_val // exp > 0:",
      "        counting_sort_by_digit(arr, n, exp)",
      "        exp *= 10"
    ],
    cpp: [
      "void radixSort(int arr[], int n) {",
      "    int maxVal = arr[0];",
      "    for (int i = 1; i < n; i++)",
      "        if (arr[i] > maxVal) maxVal = arr[i];",
      "    for (int exp = 1; maxVal / exp > 0; exp *= 10)",
      "        countingSortForRadix(arr, n, exp);",
      "}"
    ],
    java: [
      "public void radixSort(int[] arr) {",
      "    int n = arr.length;",
      "    int maxVal = arr[0];",
      "    for (int i = 1; i < n; i++)",
      "        if (arr[i] > maxVal) maxVal = arr[i];",
      "    for (int exp = 1; maxVal / exp > 0; exp *= 10)",
      "        countingSortForRadix(arr, n, exp);",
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
      description: "Initialize Radix Sort. Find the maximum element to determine the number of digits/passes.",
      stats: { comparisons, swaps, passNumber: 0, iteration: 0, recursionDepth: 0 },
      variables: { exp: "undefined", max: "undefined" }
    });

    const maxVal = Math.max(...arr.map(item => item.value));
    steps.push({
      array: arr.map(item => ({ ...item })),
      highlightedLine: 2,
      comparing: [],
      swapping: [],
      sorted: [],
      description: `Maximum value is ${maxVal}. We will perform digit-by-digit sorting starting with units place.`,
      stats: { comparisons, swaps, passNumber: 0, iteration: 0, recursionDepth: 0 },
      variables: { max: maxVal, n }
    });

    const sortForDigit = (exp, pass) => {
      steps.push({
        array: arr.map(item => ({ ...item })),
        highlightedLine: 3,
        comparing: [],
        swapping: [],
        sorted: [],
        description: `Start Pass ${pass}: Sorting elements by the ${exp === 1 ? 'Units' : 'Tens'} place (exp = ${exp}).`,
        stats: { comparisons, swaps, passNumber: pass, iteration: 0, recursionDepth: 0 },
        variables: { exp, max: maxVal }
      });

      const output = new Array(n).fill(null);
      const count = new Array(10).fill(0);

      // Count occurrences of digits at exp place
      for (let i = 0; i < n; i++) {
        const digit = Math.floor(arr[i].value / exp) % 10;
        count[digit]++;
        steps.push({
          array: arr.map(item => ({ ...item })),
          highlightedLine: 7,
          comparing: [i],
          swapping: [],
          sorted: [],
          description: `Analyze element at index ${i} (${arr[i].value}). Digit at ${exp === 1 ? 'Units' : 'Tens'} place is ${digit}. Increment count[${digit}] to ${count[digit]}.`,
          stats: { comparisons, swaps, passNumber: pass, iteration: i, recursionDepth: 0 },
          variables: { exp, i, val: arr[i].value, digit, counts: JSON.stringify(count) }
        });
      }

      // Accumulate counts to reflect correct position in output array
      for (let i = 1; i < 10; i++) {
        count[i] += count[i - 1];
      }
      steps.push({
        array: arr.map(item => ({ ...item })),
        highlightedLine: 7,
        comparing: [],
        swapping: [],
        sorted: [],
        description: `Accumulate counts to determine target indices in output buffer: ${JSON.stringify(count)}.`,
        stats: { comparisons, swaps, passNumber: pass, iteration: 0, recursionDepth: 0 },
        variables: { exp, accumulatedCounts: JSON.stringify(count) }
      });

      // Build output array backward to preserve stability
      for (let i = n - 1; i >= 0; i--) {
        const digit = Math.floor(arr[i].value / exp) % 10;
        const targetIdx = count[digit] - 1;
        output[targetIdx] = { ...arr[i] };
        count[digit]--;

        steps.push({
          array: arr.map(item => ({ ...item })),
          highlightedLine: 7,
          comparing: [i],
          swapping: [],
          sorted: [],
          description: `Place element ${arr[i].value} at output buffer index ${targetIdx} using target counts.`,
          stats: { comparisons, swaps, passNumber: pass, iteration: i, recursionDepth: 0 },
          variables: { exp, i, val: arr[i].value, targetIdx }
        });
      }

      // Copy output buffer back to main array
      for (let i = 0; i < n; i++) {
        arr[i] = { ...output[i] };
        swaps++;
        steps.push({
          array: arr.map(item => ({ ...item })),
          highlightedLine: 7,
          comparing: [],
          swapping: [i],
          sorted: pass === 2 ? Array.from({ length: i + 1 }, (_, k) => k) : [],
          description: `Copy output buffer element ${arr[i].value} back to main array index ${i}.`,
          stats: { comparisons, swaps, passNumber: pass, iteration: i, recursionDepth: 0 },
          variables: { exp, i, val: arr[i].value }
        });
      }
    };

    let passCount = 1;
    for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
      sortForDigit(exp, passCount);
      passCount++;
    }

    const sortedIndices = Array.from({ length: n }, (_, idx) => idx);
    steps.push({
      array: arr.map(item => ({ ...item })),
      highlightedLine: 5,
      comparing: [],
      swapping: [],
      sorted: sortedIndices,
      description: "Radix Sort complete! The entire array is sorted digit-by-digit.",
      stats: { comparisons, swaps, passNumber: passCount - 1, iteration: passCount - 1, recursionDepth: 0 },
      variables: { exp: "undefined", max: maxVal }
    });

    return steps;
  }
};
