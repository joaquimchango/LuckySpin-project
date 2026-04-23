/* Main function that initalize once DOm is loaded  */
window.onload = function(){
  
  /* First function to initialize slots random symbols and then start the game screen  */
  const startButton = document.getElementById("start-game-btn")
  const spinSlotsButton = document.querySelector("#spin-btn") 
  /* const endGameButton  */
  const playAgain = document.getElementById("play-again-btn")
  
  /* The quantity seletor with the bet amount  */
  const selector =  document.getElementById("bet-amount");
  const increment = document.getElementById("increment")
  const decrement = document.getElementById("decrement")
  const balanceAmt = document.getElementById("balance")
 const buySpins = document.getElementById("buy-spins-btn")
  
game = new Game()
score = new Score(0, 1000, 100)


selector.innerText = `${score.betAmount}`
selector.setAttribute("value", `${score.betAmount}`)
balanceAmt.innerText = `${score.balance}`

startButton.addEventListener("click", ()=>{



game.startGame()

})


spinSlotsButton.addEventListener("click", ()=>{

if (spinSlotsButton.classList.contains("stop")){
spinSlotsButton.disabled = true
 setTimeout(() => {
  spinSlotsButton.disabled = false
 }, 2000);

game.stopSpinning()
spinSlotsButton.classList.remove("stop")
spinSlotsButton.innerText = "SPIN"


console.log("sets:",game.randomSets)

let won = game.checkWonJackpot(game.randomSets)
console.log(won)
if (won === true ){
confetti()

game.score += score.betAmount
game.scoreboard.innerText = `${game.score}`
score.totalGain = game.betAmount

}else if (won === false && score.balance < score.betAmount + 100){
game.gameOver()


}



}else {


game.reinitSlots()
game.setSlots(["images/bar.png","images/casino_royale.png","images/roi_trefle.png","images/sept.png","images/bell.png"])  
score.spendBalance(score.balance, score.betAmount, 100)

game.startSpinning()
spinSlotsButton.classList.add("stop")
spinSlotsButton.innerText = "STOP"}


})


increment.addEventListener("click", ()=>{
if (score.balance > score.betAmount){score.betAmount += 100
selector.innerText = `${score.betAmount}`
selector.setAttribute("value", `${score.betAmount}`) }
})

decrement.addEventListener("click", ()=>{
  
  if (score.betAmount > 10){score.betAmount -= 100
  selector.innerText = `${score.betAmount}`
  selector.setAttribute("value", `${score.betAmount}`) }

})


buySpins.addEventListener("click", ()=>{

score.addBalance()

})


playAgain.addEventListener("click", ()=>{

/* game.resetGame() */

score = new Score(0, 1000, 100)
game = new Game()
game.resetGame()

})




}


