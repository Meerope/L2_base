function isCircleSorted(arr) {
  const n = arr.length;
  let breaks = 0;
  let id = 0;

  for (let i = 0; i < n; i++) {
    if (arr[i] > arr[(i + 1) % n]) {
      breaks++;
      id = (i + 1) % n;
      if (breaks > 1) return false;
    }
  }

  const rotated = arr.slice(id).concat(arr.slice(0, id));
  return rotated.every((v, i, a) => i === 0 || a[i - 1] <= v);
}
