function cache(fn) {
  const results = new Map();

  return function (...args) {
    let key = JSON.stringify(args);

    if (results.has(key)) return results.get(key);

    const result = fn.apply(this, args);
    results.set(key, result);
    return result;
  };
}
