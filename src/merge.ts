export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const res: number[] = [];

  let i = collection_1.length - 1;
  let j = 0;
  let k = 0;

  const l2 = collection_2.length;
  const l3 = collection_3.length;

  while (i >= 0 || j < l2 || k < l3) {
    let currentMin = Number.POSITIVE_INFINITY;

    if (i >= 0) currentMin = Math.min(currentMin, collection_1[i]);
    if (j < l2) currentMin = Math.min(currentMin, collection_2[j]);
    if (k < l3) currentMin = Math.min(currentMin, collection_3[k]);

    if (i >= 0 && collection_1[i] === currentMin) {
      res.push(collection_1[i]);
      i--;
    }
    if (j < l2 && collection_2[j] === currentMin) {
      res.push(collection_2[j]);
      j++;
    }
    if (k < l3 && collection_3[k] === currentMin) {
      res.push(collection_3[k]);
      k++;
    }
  }

  return res;
}

export default merge;
