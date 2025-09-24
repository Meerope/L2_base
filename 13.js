function hexStringToRGB(hexString) {
  const [r, g, b] = hexString.match(/[^#]{2}/g).map((v) => parseInt(v, 16));
  return { r, g, b };
}
