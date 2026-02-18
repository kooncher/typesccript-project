import { describe, it, expect } from 'vitest';
import merge from '../src/merge';

describe('merge', () => {
  it('merges three collections into ascending order (basic)', () => {
    const col1 = [7, 5, 2];
    const col2 = [0, 3, 6];
    const col3 = [1, 4, 8];
    expect(merge(col1, col2, col3)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
  });

  it('handles empty arrays', () => {
    expect(merge([], [], [])).toEqual([]);
    expect(merge([], [1, 2, 3], [])).toEqual([1, 2, 3]);
    expect(merge([3, 2, 1], [], [])).toEqual([1, 2, 3]);
  });

  it('handles duplicates across arrays', () => {
    const col1 = [5, 3, 3, 1];
    const col2 = [1, 3, 4];
    const col3 = [1, 2, 3];
    expect(merge(col1, col2, col3)).toEqual([1, 1, 1, 2, 3, 3, 3, 3, 4, 5]);
  });

  it('handles negative numbers', () => {
    const col1 = [5, 0, -2, -5];
    const col2 = [-10, -3, 1];
    const col3 = [-7, -4, 2, 9];
    expect(merge(col1, col2, col3)).toEqual([
      -10, -7, -5, -4, -3, -2, 0, 1, 2, 5, 9,
    ]);
  });

  it('works when one array dominates size', () => {
    const col1 = [100, 90, 80, 70, 60, 50];
    const col2 = [1];
    const col3 = [2];
    expect(merge(col1, col2, col3)).toEqual([
      1, 2, 50, 60, 70, 80, 90, 100,
    ]);
  });
});
