  const container = document.getElementById("circleContainer");
  const message = document.getElementById("message");
  const chanceCount = document.getElementById("chanceCount");
  const targetDisplay = document.getElementById("targetNumber");

let numbers = [];
for (let i = 1; i <= 10; i++) {
  numbers.push(i);
}
numbers.sort(() => 0.5 - Math.random()); 

  let target = Math.floor(Math.random() * 10) + 1; 
  targetDisplay.textContent = target;

  let chances = 5;
  let guessed = false;

  numbers.forEach((num, index) => {
    const div = document.createElement("div");
    div.className = "circle";
    div.textContent = ""; 
    div.dataset.number = num;
    container.appendChild(div);

    div.addEventListener("click", () => {
      if (guessed || chances <= 0 || div.classList.contains("red") || div.classList.contains("green")) return;

      if (parseInt(div.dataset.number) === target) {
        div.classList.add("green");
        div.textContent = num;
        message.textContent = "You Win!";
        guessed = true;
      } else {
        div.classList.add("red");
        div.textContent = num;
        chances--;
        chanceCount.textContent = chances;
        if (chances === 0) {
          message.textContent = `You Lose! The correct circle had number ${target}`;
          document.querySelectorAll('.circle').forEach(c => {
            if (parseInt(c.dataset.number) === target) {
              c.classList.add("green");
              c.textContent = target;
            }
          });
        }
      }
    });
  });