function bingo(ticket, win) {
  let wins = 0;

  for (let i = 0; i < ticket.length; i++) {
    const [str, code] = ticket[i];
    if (str.split("").some((ch) => ch.charCodeAt(0) === code)) wins++;
  }
  return wins >= win ? "Winner!" : "Loser!";
}
