 let randomNumber = Math.floor(Math.random() * 10) + 1;

    function checkGuess() {
      let userGuess = Number(document.getElementById("guessInput").value);
      let result = document.getElementById("result");

      if (!userGuess || userGuess < 1 || userGuess > 10) {
        result.textContent = "Please enter a number between 1 and 10";
        result.style.color = "red";
        return;
      }

      if (userGuess === randomNumber) {
        result.textContent = "Congrats! You guessed the right number";
        result.style.color = "green";
      } else {
        result.textContent = "Wrong guess. Try again";
        result.style.color = "red";
      }
    }