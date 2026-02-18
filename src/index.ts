import merge from './merge';

const col1 = [9, 7, 5, 2];
const col2 = [0, 3, 6, 10];
const col3 = [1, 4, 8, 11];

const result = merge(col1, col2, col3);
console.log('Merged ascending:', result);
