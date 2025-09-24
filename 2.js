function ipv4Parser(ip, mask) {
  const ipParts = ip.split(".").map(Number);
  const maskParts = mask.split(".").map(Number);

  const block = ipParts.map((octet, i) => octet & maskParts[i]);
  const host = ipParts.map((octet, i) => octet & ~maskParts[i]);

  return [block.join("."), host.join(".")];
}
