exports.calculateStrikeRate = (runs, balls) => {
  if (!balls || balls === 0) return 0;
  return ((runs / balls) * 100).toFixed(2);
};

exports.calculateEconomy = (runs, overs) => {
  if (!overs || overs === 0) return 0;
  // Convert 10.2 overs to balls: 10*6 + 2 = 62
  const wholeOvers = Math.floor(overs);
  const balls = (overs - wholeOvers) * 10;
  const totalBalls = (wholeOvers * 6) + balls;
  if (totalBalls === 0) return 0;
  return ((runs / totalBalls) * 6).toFixed(2);
};

exports.formatScore = (runs, wickets) => {
  return `${runs}/${wickets}`;
};
