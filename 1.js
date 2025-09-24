function hasTwoCubeSums(n) {
  let a = 1;
  let b = Math.floor(Math.cbrt(n));
  let count = 0;
  let result;

  while (a < b) {
    result = a ** 3 + b ** 3;
    if (result == n) {
      count++;
      a++;
      b--;
    }
    if (count > 1) return true;
    if (result > n) b--;
    a++;
  }
  return false;
}
