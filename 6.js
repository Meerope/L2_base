function toWeirdCase(string) {
  const s = string
    .toLowerCase()
    .split(" ")
    .map((word) => word.split(""));

  for (let i = 0; i < s.length; i++) {
    for (let k = 0; k < s[i].length; k++) {
      if (k % 2 === 0) s[i][k] = s[i][k].toUpperCase();
    }
  }
  return s.map((word) => word.join("")).join(" ");
}
