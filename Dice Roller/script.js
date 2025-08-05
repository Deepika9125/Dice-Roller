function rollDice() {
  const diceFaces = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
  const num = Math.floor(Math.random() * 6);
  document.getElementById('dice').innerText = diceFaces[num];
  document.getElementById('number').innerText = `You rolled a ${num + 1}`;
}
