function whatCentury(year) {
  year = Math.floor((year - 1) / 100) + 1;
  num = year % 10;

  if (year == 11 || year == 12 || year == 13) {
    return `${year}th`;
  }

  switch (num) {
    case 1:
      return `${year}st`;
    case 2:
      return `${year}nd`;
    case 3:
      return `${year}rd`;
    default:
      return `${year}th`;
  }
}
