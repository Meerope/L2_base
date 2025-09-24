function wave(s) {
  const result = [];
  for (let i = 0; i < s.length; i++) {
    if (s[i] === " ") continue;
    result.push(s.slice(0, i) + s[i].toUpperCase() + s.slice(i + 1));
  }
  return result;
}
