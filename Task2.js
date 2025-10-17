function sumOfStringNumbers(str) {
  let sum = 0;
  str.split(',').forEach(item => sum += parseFloat(item.trim()) || 0);
  return sum;
}

const input = "1.5, 2.3, 3.1, 4, 5.5, 6, 7, 8, 9, 10.9";
const input2 = "1,2,3,4,5,6,8,9,7,5,2,4,6,4,4,7";
console.log(sumOfStringNumbers(input));
console.log(sumOfStringNumbers(input2));