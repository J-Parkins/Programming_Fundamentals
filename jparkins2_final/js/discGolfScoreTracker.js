//Source is <script src="js\discGolfScoreTracker.js"></script>


// Function to display results
function displayMessage(message){
  document.write("<p>" + message + "</p>");
}

function discGolfScoreTracker () {
  
// Variable declarations
  var userInput;
  var holePar = [];
  var holeScore = [];
  var distanceToHole = 0;
  var strokeCount = 0;
  var continueRound = true;
  var holeCount = 1;
  var puttCount = 0;
  var puttPercentage = 0;
  var coursePar = 0;
  var courseScore = 0;
  var congratsMessage = "";
  var puttsPlural = "";
  var index;
  
// Outer loop steps through the round tracking hole number, par, and score
// Inner loop steps through each hole to gather the score and putts
  while (continueRound) {
    userInput = prompt("Enter the par for hole " + holeCount + ' or enter "finish" to end the round.');
    if (userInput == "finish") {
      continueRound = false;
    } else {
      strokeCount = 0;
      do {
        distanceToHole = prompt("How far from the basket are you in feet?");
        distanceToHole = Number(distanceToHole);
        strokeCount ++;
        if (distanceToHole <= 33 && distanceToHole > 0) {
          puttCount ++;
        }
      } while (distanceToHole > 0);
      userInput = Number(userInput);
      holePar.push(userInput);
      holeScore.push(strokeCount);
      holeCount ++;
    }
  }
  
  /* Decreases the hole count by one to account for the extra increment in the final loop before 
  finish is entered to terminate the round*/
  holeCount -= 1;
  
  /* Calculate putting percentage by dividing the number of holes (one successful putt per hole) 
  by the number of putts in circle one and rounding the result to two decimal places*/
  puttPercentage = ((holeCount / puttCount) * 100).toFixed(2);
  
  
  // For loops to step through par and score arrays and sum them into seperate variables
  for (var index = 0; index < holePar.length; index++) {
    coursePar += holePar[index];
  }
  
  for (var index = 0; index < holePar.length; index++) {
    courseScore += holeScore[index];
  }
  
  // Sets a message depending on whether you were under, even, or over the course par
  if (courseScore < coursePar) {
    congratsMessage = "Congrats on a great game!";
  } else if (courseScore > coursePar) {
    congratsMessage = "This must be a tough course";
  } else {
    congratsMessage = "You made the course par!";
  }
  
  // Ternary operator to change the plurality depending on the number
  holeCount == 1 ? puttsPlural = "putt" : puttsPlural = "putts";
  
  // Final output
  displayMessage("The course par is " + coursePar + "\nYou shot a " + 
  courseScore + " stroke game\n" + congratsMessage + "\n\n");
  for (var index = 0; index < holeScore.length; index++) {
    displayMessage("Hole " + (index+1) + " par " + holePar[index] + ": " + holeScore[index] + " strokes\n");
  }
  displayMessage("\nYou made " + holeCount + " " + puttsPlural + " out of " + puttCount + " for a putting percentage of " + puttPercentage + "%");
}

discGolfScoreTracker();