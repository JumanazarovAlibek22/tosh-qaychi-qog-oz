function play(userChoice) {
    const choices = ['tosh', 'qaychi', 'qogoz'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];
  
    document.getElementById('userChoice').textContent = `Siz tanladingiz: ${userChoice}`;
    document.getElementById('computerChoice').textContent = `Kompyuter tanladi: ${computerChoice}`;
  
    let winner = "";
  
    if (userChoice === computerChoice) {
      winner = "Durrang 😐";
    } else if (
      (userChoice === 'tosh' && computerChoice === 'qaychi') ||
      (userChoice === 'qaychi' && computerChoice === 'qogoz') ||
      (userChoice === 'qogoz' && computerChoice === 'tosh')
    ) {
      winner = "Siz yutdingiz! 🎉";
    } else {
      winner = "Kompyuter yutdi 🤖";
    }
  
    document.getElementById('winner').textContent = winner;
  }
  
  function restartGame() {
    document.getElementById('userChoice').textContent = "";
    document.getElementById('computerChoice').textContent = "";
    document.getElementById('winner').textContent = "";
  }
  