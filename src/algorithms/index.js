import { bubbleSort } from "./bubbleSort";
import { selectionSort } from "./selectionSort";
import { insertionSort } from "./insertionSort";
import { mergeSort } from "./mergeSort";
import { quickSort } from "./quickSort";
import { heapSort } from "./heapSort";
import { countingSort } from "./countingSort";
import { radixSort } from "./radixSort";

export const algorithmsRegistry = {
  bubbleSort,
  selectionSort,
  insertionSort,
  mergeSort,
  quickSort,
  heapSort,
  countingSort,
  radixSort
};

export const sortingAlgorithmsList = Object.keys(algorithmsRegistry);
