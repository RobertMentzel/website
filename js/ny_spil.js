let points;
let points_text = "Points" + points;
let liv;

katRandomPos = Math.floor(Math.random() * 6) + 1;
pengeRandomPos = Math.floor(Math.random() * 6) + 1;

randomDelay = Math.floor(Math.random() * 4) + 1;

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
  //skjul andre skærme
  points = 0;
  console.log(points);
  document.querySelector("#point").textContent = points;
  liv = 3;
  console.log(liv);
  document.querySelector("#liv").textContent = liv;
  //start timer -animation
  katBrunContainer.classList.add("pos" + katRandomPos);
  pengesedlerContainer.classList.add("pos" + pengeRandomPos);

  katBrunContainer.classList.add("delay" + randomDelay);
  pengesedlerContainer.classList.add("delay" + randomDelay);

  katBrunContainer.classList.add("fald1");
  pengesedlerContainer.classList.add("fald2");
  katBrunContainer.addEventListener("click", clickCat);
  pengesedlerContainer.addEventListener("click", clickMoney);
  pengesedlerContainer.addEventListener("animationiteration", moneyFaldReset);
  katBrunContainer.addEventListener("click", clickCat);
  katBrunContainer.addEventListener("animationiteration", catFaldReset);

  //lyt efter timeranimation er færdig
}

function clickMoney() {
  console.log("money er klikket");
  points++;
  console.log(points);
  document.querySelector("#point").textContent = points;
  //afspil "kaching" lyd
  pengesedlerContainer.classList.add("frys");
  document.querySelector("#pengesedler_sprite").classList.add("forsvind1");
  pengesedlerContainer.addEventListener("animationend", moneyClickReset);

  //lyt efter spinning/rotate-fade animation er færdig
}

function moneyClickReset() {
  console.log("falde animation kører igen");
  pengesedlerContainer.classList = "";
  document.querySelector("#pengesedler_sprite").classList = "";
  pengesedlerContainer.offsetLeft;

  pengeRandomPos = Math.floor(Math.random() * 6) + 1;
  pengesedlerContainer.classList.add("pos" + pengeRandomPos);

  randomDelay = Math.floor(Math.random() * 4) + 1;
  pengesedlerContainer.classList.add("delay" + randomDelay);

  pengesedlerContainer.classList.add("fald2");
}

function moneyFaldReset() {
  console.log("money er faldet 1 gang");
  points--;
  console.log(points);
  document.querySelector("#point").textContent = points;

  pengesedlerContainer.classList = "";
  document.querySelector("#pengesedler_sprite").classList = "";
  pengesedlerContainer.offsetLeft;

  pengeRandomPos = Math.floor(Math.random() * 6) + 1;
  pengesedlerContainer.classList.add("pos" + pengeRandomPos);
  pengesedlerContainer.classList.add("fald2");
  //afspil "TILL THIS DAY!" lyd
  //vis element igen
  //ny random position
  //genstart faldeanimation
}

function clickCat() {
  console.log("cat er klikket 1 gang");
  liv--;
  console.log(liv);
  document.querySelector("#liv").textContent = liv;
  //afspil katte-hvæse lyd
  katBrunContainer.classList.add("frys");
  document.querySelector("#kat_brun_sprite").classList.add("forsvind2");
  document.querySelector("#kat_brun_sprite").addEventListener("animationend", catClickReset);
}
function catClickReset() {
  console.log("Cat resetter position og kører igen");
  katBrunContainer.classList = "";
  document.querySelector("#kat_brun_sprite").classList = "";

  katBrunContainer.offsetLeft;
  katRandomPos = Math.floor(Math.random() * 6) + 1;
  katBrunContainer.classList.add("pos" + katRandomPos);

  randomDelay = Math.floor(Math.random() * 4) + 1;
  katBrunContainer.classList.add("delay" + randomDelay);

  katBrunContainer.classList.add("fald2");
  //cat skal have ny random position
  //genstart faldeanimationen
}

function catFaldReset() {
  console.log("Cat er faldet 1 gang");
  katBrunContainer.classList = "";
  document.querySelector("#kat_brun_sprite").classList = "";

  katBrunContainer.offsetLeft;
  //vis element igen
  katRandomPos = Math.floor(Math.random() * 6) + 1;
  katBrunContainer.classList.add("pos" + katRandomPos);
  katBrunContainer.classList.add("fald2");
  //genstart faldeanimationen
}

function stopSpillet() {
  console.log("Spillets runde er over");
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
