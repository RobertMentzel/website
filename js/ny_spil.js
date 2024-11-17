let points;
let points_text = "Points" + points;
let liv;

function nytRandom(max) {
  return Math.floor(Math.random() * max) + 1;
}

const katBrunContainer = document.querySelector("#kat_brun_container");
const pengesedlerContainer = document.querySelector("#pengesedler_container");

window.addEventListener("load", sidenVises);

function sidenVises() {
  console.log("siden vises");
  //skjul andre skærme
  //vis startskærm
  //gør startknap klikbar
  startSpillet();
}

function startSpillet() {
  console.log("start spillet");
  document.querySelector("#time_sprite").classList.add("shrink");
  points = 0;
  console.log(points);
  document.querySelector("#point").textContent = points;
  liv = 3;
  console.log(liv);
  document.querySelector("#liv").textContent = liv;
  //start timer -animation
  katBrunContainer.classList.add("pos" + nytRandom(6));
  pengesedlerContainer.classList.add("pos" + nytRandom(6));

  katBrunContainer.classList.add("delay" + nytRandom(4));
  pengesedlerContainer.classList.add("delay" + nytRandom(4));

  katBrunContainer.classList.add("fald1");
  pengesedlerContainer.classList.add("fald2");
  katBrunContainer.addEventListener("mousedown", clickCat);
  pengesedlerContainer.addEventListener("mousedown", clickMoney);
  pengesedlerContainer.addEventListener("animationiteration", moneyFaldReset);
  katBrunContainer.addEventListener("mousedown", clickCat);
  katBrunContainer.addEventListener("animationiteration", catFaldReset);
  //Når animationen er færdig kaldes stopSpillet()
  document.querySelector("#time_sprite").addEventListener("animationend", stopSpillet);

  //lyt efter timeranimation er færdig
}

function clickMoney() {
  console.log("money er klikket");
  pengesedlerContainer.removeEventListener("mousedown", clickMoney);
  points++;
  console.log(points);
  document.querySelector("#point").textContent = points;
  //afspil "kaching" lyd
  pengesedlerContainer.classList.add("frys");
  pengesedlerContainer.firstElementChild.classList.add("forsvind1");
  pengesedlerContainer.addEventListener("animationend", moneyClickReset);

  //lyt efter spinning/rotate-fade animation er færdig
}

function moneyClickReset() {
  console.log("falde animation kører igen");
  pengesedlerContainer.classList = "";
  pengesedlerContainer.firstElementChild.classList = "";
  pengesedlerContainer.offsetLeft;

  pengesedlerContainer.classList.add("pos" + nytRandom(6));

  pengesedlerContainer.classList.add("delay" + nytRandom(6));

  pengesedlerContainer.classList.add("fald2");

  pengesedlerContainer.addEventListener("mousedown", clickMoney);
}

function moneyFaldReset() {
  console.log("money er faldet 1 gang");
  points--;
  console.log(points);
  document.querySelector("#point").textContent = points;
  pengesedlerContainer.classList = "";
  pengesedlerContainer.firstElementChild.classList = "";
  pengesedlerContainer.offsetLeft;

  pengesedlerContainer.classList.add("pos" + nytRandom(6));
  pengesedlerContainer.classList.add("fald2");
  //afspil "TILL THIS DAY!" lyd
  //vis element igen
  //ny random position
  //genstart faldeanimation
}

function clickCat() {
  console.log("cat er klikket 1 gang");
  katBrunContainer.removeEventListener("mousedown", clickCat);
  liv--;
  console.log(liv);
  document.querySelector("#liv").textContent = liv;

  // Tjek om liv stadig er 0 eller højere, før du skjuler et element
  document.querySelector("#liv_pic" + liv).classList.add("hide");

  //afspil katte-hvæse lyd
  katBrunContainer.classList.add("frys");
  katBrunContainer.firstElementChild.classList.add("forsvind2");
  katBrunContainer.addEventListener("animationend", catClickReset);
}
function catClickReset() {
  console.log("Cat resetter position og kører igen");
  katBrunContainer.classList = "";
  katBrunContainer.firstElementChild.classList = "";

  katBrunContainer.offsetLeft;

  katBrunContainer.classList.add("pos" + nytRandom(6));

  katBrunContainer.classList.add("delay" + nytRandom(4));

  katBrunContainer.classList.add("fald2");
  katBrunContainer.addEventListener("mousedown", clickCat);
  //cat skal have ny random position
  //genstart faldeanimationen
  if (liv <= 0) {
    stopSpillet();
  }
}

function catFaldReset() {
  console.log("Cat er faldet 1 gang");
  katBrunContainer.classList = "";
  katBrunContainer.firstElementChild.classList = "";

  katBrunContainer.offsetLeft;
  //vis element igen

  katBrunContainer.classList.add("pos" + nytRandom(6));
  katBrunContainer.classList.add("fald2");
  //genstart faldeanimationen
}

function stopSpillet() {
  console.log("stopSpillet");

  if (points <= 0) {
    console.log("you're trash kid");
  } else if (points >= 3) {
    console.log("YOU WON!");
  } else {
    console.log("TRY HARDER");
  }

  pengesedlerContainer.classList = "";
  pengesedlerContainer.firstElementChild.classList = "";

  katBrunContainer.classList = "";
  katBrunContainer.firstElementChild.classList = "";

  //fjern alle animationer
  //fjern alle eventlisteners
  //tjek om jeg har mindre end 10 point
  //tjek om jeg har klikket på kat 3 gange
  //tjek om jeg har mere end 10 point
}
function gameOver1() {
  //afspil "DO BETTER" lyd
  //vis gameover1 skærm
  //gør "Try again" og "main menu" knap klikbar
}

function gameOver2() {
  //afspil "CANCEL THIS MENACE" lyd
  //vis gameover2 skærm
  //gør "Try again" og "main menu" knap klikbar
}

function levelComplete() {
  //afspil "Money Mayweather" lyd
  //vis winning screen
  //gør "Play again" og "Main menu" knap klikbar
}
