function primeFactors(n) {
  const nums = {};
  let i = 2;

  while (i <= n) {
    if (n % i === 0) {
      nums[i] = (nums[i] || 0) + 1;
      n /= i;
    } else {
      i++;
    }
  }

  return Object.entries(nums)
    .map(([prime, power]) =>
      power === 1 ? `(${prime})` : `(${prime}**${power})`,
    )
    .join("");
}
