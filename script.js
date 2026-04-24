const createPlayer = function(name, score) {
  return {
    name: name,
    score: score,
    summary: name + " has " + score + " points"
  }
};


const getWinner = function(player1, player2) {
  if (player1.score >= player2.score){
    return player1.name;
  }
  else{
    return player2.name;
  }
};


const p1 = createPlayer("Ada", 120);
const p2 = createPlayer("Kaz", 95);


console.log(p1.name);       // → "Ada"
console.log(p2.score);      // → 95
console.log(p1.summary);    // → "Ada has 120 points"
console.log(getWinner(p1, p2)); // → "Ada"

//2
for (let i = 0; i < 5; i++) {
  setTimeout(function() {
    console.log(i);
  }, 100);
}

//3
let points = 100;

const levelUp = function() {
  let bonus = 50;
  points = points + bonus;
  console.log(bonus);   // → ???
  // 50
};


levelUp();
console.log(points);    // → ???
//150
//console.log(bonus);     // → ???
//undefined

//3
const assignTitle = function(name) {
  const title = name + " the Great";
  return title;
};

console.log(assignTitle("Ada")); // → should print "Ada the Great"
