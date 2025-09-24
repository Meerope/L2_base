function expandedForm(n) {
  const arr = Array.from(String(n), Number);
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      result.push(arr[i] * 10 ** (arr.length - i - 1));
    }
  }
  return result.join(" + ");
}
