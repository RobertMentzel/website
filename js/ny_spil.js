let points;
let points_text = "Points" + points;
let liv;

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
  document.querySelector("#kat_brun_container").classList.add("pos1");
  document.querySelector("#pengesedler_container").classList.add("pos4");
  document.querySelector("#kat_brun_container").classList.add("fald1");
  document.querySelector("#pengesedler_container").classList.add("fald2");
  document.querySelector("#kat_brun_container").addEventListener("click", clickCat);
  document.querySelector("#pengesedler_container").addEventListener("click", clickMoney);
  document.querySelector("#pengesedler_container").addEventListener("animationiteration", moneyFaldReset);
  document.querySelector("#kat_brun_container").addEventListener("click", clickCat);
  document.querySelector("#kat_brun_container").addEventListener("animationiteration", catFaldReset);

  //lyt efter timeranimation er færdig
}

function clickMoney() {
  console.log("money er klikket");
  points++;
  console.log(points);
  document.querySelector("#point").textContent = points;
  //skriv point ud
  //afspil "kaching" lyd
  document.querySelector("#pengesedler_container").classList.add("frys");
  document.querySelector("#pengesedler_sprite").classList.add("forsvind1");
  document.querySelector("#pengesedler_container").addEventListener("animationend", moneyClickReset);

  //lyt efter spinning/rotate-fade animation er færdig
}

function moneyClickReset() {
  console.log("falde animation kører igen");
  document.querySelector("#pengesedler_container").classList = "";
  document.querySelector("#pengesedler_sprite").classList = "";
  //vis element igen
  document.querySelector("#pengesedler_container").classList.add("pos3");

  document.querySelector("#pengesedler_container").offsetLeft;
  document.querySelector("#pengesedler_container").classList.add("fald2");
  //genstart faldeanimationen
}

function moneyFaldReset() {
  console.log("money er faldet 1 gang");
  points--;
  console.log(points);
  document.querySelector("#point").textContent = points;
  //skriv point ud
  //afspil "TILL THIS DAY!" lyd
  //vis element igen
  //ny random position
  //genstart faldeanimation

  //tjek om der er liv tilbage
}

function clickCat() {
  console.log("cat er klikket 1 gang");
  liv--;
  console.log(liv);
  document.querySelector("#liv").textContent = liv;
  //afspil katte-hvæse lyd
  document.querySelector("#kat_brun_container").classList.add("frys");
  document.querySelector("#kat_brun_sprite").classList.add("forsvind2");
  document.querySelector("#kat_brun_sprite").addEventListener("animationend", catClickReset);
}
function catClickReset() {
  console.log("Cat resetter position og kører igen");
  document.querySelector("#kat_brun_container").classList = "";
  document.querySelector("#kat_brun_sprite").classList = "";
  //vis element igen

  document.querySelector("#kat_brun_container").classList.add("pos2");
  document.querySelector("#kat_brun_container").offsetLeft;
  document.querySelector("#kat_brun_container").classList.add("fald2");
  //cat skal have ny random position
  //genstart faldeanimationen
}

function catFaldReset() {
  console.log("Cat er faldet 1 gang");
  //vis element igen
  //cat skal have ny random position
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
