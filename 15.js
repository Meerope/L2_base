function howManyTimes(time1, time2) {
  let diff = (Date.parse(time2) - Date.parse(time1)) / 1000;
  let time = {
    h: Number(time1.slice(11, 13)),
    m: Number(time1.slice(14, 16)),
    s: Number(time1.slice(17, 19)),
  };

  let count = 0;

  while (diff--) {
    if (time.h > 12) time.h -= 12;

    if (time.m === 0 && time.s < time.h) {
      count++;
    }

    if (time.m === 30 && time.s === 0) {
      count++;
    }

    time.s++;
    if (time.s === 60) {
      time.s = 0;
      time.m++;
    }
    if (time.m === 60) {
      time.m = 0;
      time.h++;
    }
    if (time.h === 24) {
      time.h = 0;
    }
  }
  return count;
}
