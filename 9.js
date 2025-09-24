function solution(s) {
  if (s.length % 2 != 0) s += "_";
  return s.match(/.{1,2}/g);
}
