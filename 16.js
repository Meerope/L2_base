Array.prototype.sum = function () {
  return this.reduce((sum, it) => sum + it, 0);
};

Array.prototype.square = function () {
  return this.map((it) => it ** 2);
};

Array.prototype.cube = function () {
  return this.map((it) => it ** 3);
};

Array.prototype.average = function () {
  return this.reduce((sum, it) => sum + it, 0) / this.length;
};

Array.prototype.even = function () {
  return this.filter((it) => it % 2 == 0);
};

Array.prototype.odd = function () {
  return this.filter((it) => it % 2 != 0);
};
