function longest(arr, n) {
  return arr
    .map((s, i) => ({ s, i }))
    .sort((a, b) => {
      const byLen = b.s.length - a.s.length;
      return byLen !== 0 ? byLen : a.i - b.i;
    })[n - 1].s;
}
