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
  //nustil point og liv
  //skriv point og liv ud
  //start timer -animation
  //random position og random delay for cat
  //random position og random delay for money
  //start fald animationer på elementerne
  //gør money klikbar
  //lyt efter faldanimation på money er kørt 1 gang
  //gør cat klikbar
  //lyt efter faldanimation på cat er kørt 1 gang
  //lyt efter timeranimation er færdig
  clickMoney();
}

function clickMoney() {
  console.log("money er klikket");
  //få 1 point
  point++;
  //skriv point ud
  //afspil "kaching" lyd
  //start spinning/rotate-fade animation
  //lyt efter spinning/rotate-fade animation er færdig
}

function moneyClickReset() {
  console.log("falde animation kører igen");
  //vis element igen
  //money skal have ny random position
  //genstart faldeanimationen
}

function moneyfaldReset() {
  console.log("money er falde");
  //mist et point
  //skriv point ud
  //afspil "TILL THIS DAY!" lyd
  //vis element igen
  //ny random position
  //genstart faldeanimation

  //tjek om der er liv tilbage
}

function clickCat() {
  console.log("cat er klikket 1 gang");
  //mist et liv
  //skriv liv ud
  //afspil katte-hvæse lyd
  //start shaking-fade animation
  //lyt efter shaking-fade animation er færdig
}

function catClickReset() {
  console.log("");
  //vis element igen
  //cat skal have ny random position
  //genstart faldeanimationen
}

function catFaldReset() {
  console.log("");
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
