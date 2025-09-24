function findMissing(list) {
  let step = (list[list.length - 1] - list[0]) / list.length;

  for (let i = 0; i < list.length; i++) {
    let res = list[0] + step * i;
    if (res != list[i]) return res;
  }
}
