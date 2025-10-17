function sumNumbersInString(str) {
  let sum = 0, num = 0;

  for (let char of str) {
    if (char >= '0' && char <= '9') {
      num = num * 10 + (char - '0');
    } else {
      sum += num;
      num = 0;
    }
  }

  return sum + num;
}
console.log(sumNumbersInString("dhara456gohil789it123"));
console.log(sumNumbersInString("foo8bar8cat2tc2"));
