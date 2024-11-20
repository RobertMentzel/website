let points;
let points_text = "Points" + points;
let liv;

function nytRandom(max) {
  return Math.floor(Math.random() * max) + 1;
}

const katBrunContainer1 = document.querySelector("#kat_brun_container1");
const katBrunContainer2 = document.querySelector("#kat_brun_container2");
const pengesedlerContainer1 = document.querySelector("#pengesedler_container1");

const pengesedlerContainer2 = document.querySelector("#pengesedler_container2");

window.addEventListener("load", sidenVises);

function sidenVises() {
  console.log("siden vises");
  document.querySelector("#mayweather").pause();
  document.querySelector("#sad").pause();
  document.querySelector("#sad2").pause();
  document.querySelector("#wilder").pause();

  //skjul andre skærme
  //vis startskærm
  //gør startknap klikbar

  document.querySelector("#start").classList.remove("hide");
  document.querySelector("#game_over2").classList.add("hide");
  document.querySelector("#game_over").classList.add("hide");
  document.querySelector("#level_complete").classList.add("hide");
  document.querySelector("#startbutton_container").addEventListener("click", startSpillet);
}

function startSpillet() {
  console.log("start spillet");
  document.querySelector("#mayweather").pause();
  document.querySelector("#sad").pause();
  document.querySelector("#sad2").pause();
  document.querySelector("#wilder").pause();
  document.querySelector("#start").classList.add("hide");

  document.querySelector("#game_over2").classList.add("hide");
  document.querySelector("#game_over").classList.add("hide");
  document.querySelector("#level_complete").classList.add("hide");

  document.querySelector("#time_sprite").classList.add("shrink");
  points = 0;
  console.log(points);
  document.querySelector("#point").textContent = points;
  liv = 3;
  console.log(liv);
  document.querySelector("#liv").textContent = liv;

  //start timer -animation
  katBrunContainer1.classList.add("pos" + nytRandom(6));
  pengesedlerContainer1.classList.add("pos" + nytRandom(6));

  katBrunContainer1.classList.add("delay" + nytRandom(4));
  pengesedlerContainer1.classList.add("delay" + nytRandom(4));

  katBrunContainer1.classList.add("fald1");
  pengesedlerContainer1.classList.add("fald2");
  katBrunContainer1.addEventListener("mousedown", clickCat);
  pengesedlerContainer1.addEventListener("mousedown", clickMoney);
  pengesedlerContainer1.addEventListener("animationiteration", moneyFaldReset);
  katBrunContainer1.addEventListener("mousedown", clickCat);
  katBrunContainer1.addEventListener("animationiteration", catFaldReset);

  katBrunContainer2.classList.add("pos" + nytRandom(6));
  pengesedlerContainer2.classList.add("pos" + nytRandom(6));

  katBrunContainer2.classList.add("delay" + nytRandom(4));
  pengesedlerContainer2.classList.add("delay" + nytRandom(4));

  katBrunContainer1.firstElementChild.classList.add("kat" + nytRandom(6));
  katBrunContainer2.firstElementChild.classList.add("kat" + nytRandom(6));

  katBrunContainer2.classList.add("fald1");
  pengesedlerContainer2.classList.add("fald2");
  katBrunContainer2.addEventListener("mousedown", clickCat);
  pengesedlerContainer2.addEventListener("mousedown", clickMoney);
  pengesedlerContainer2.addEventListener("animationiteration", moneyFaldReset);
  katBrunContainer2.addEventListener("mousedown", clickCat);
  katBrunContainer2.addEventListener("animationiteration", catFaldReset);
  //Når animationen er færdig kaldes stopSpillet()
  if (liv <= 0) {
    gameOver1();
  }

  document.querySelector("#time_sprite").addEventListener("animationend", stopSpillet);

  //lyt efter timeranimation er færdig
}

function clickMoney() {
  console.log("money er klikket");
  document.querySelector("#kaching").volume = 1;
  document.querySelector("#kaching").currentTime = 0;
  document.querySelector("#kaching").play();

  this.removeEventListener("mousedown", clickMoney);
  points++;
  console.log(points);
  document.querySelector("#point").textContent = points;
  //afspil "kaching" lyd
  this.classList.add("frys");
  this.firstElementChild.classList.add("forsvind1");
  this.addEventListener("animationend", moneyClickReset);

  //lyt efter spinning/rotate-fade animation er færdig
}

function moneyClickReset() {
  console.log("falde animation kører igen");
  this.classList = "";
  this.firstElementChild.classList = "";
  this.offsetLeft;

  this.classList.add("pos" + nytRandom(6));

  this.classList.add("delay" + nytRandom(6));

  this.classList.add("fald2");

  this.addEventListener("mousedown", clickMoney);
}

function moneyFaldReset() {
  console.log("money er faldet 1 gang");
  if (points > 0) {
    points--;
  }
  console.log(points);
  document.querySelector("#point").textContent = points;
  this.classList = "";
  this.firstElementChild.classList = "";
  this.offsetLeft;

  this.classList.add("pos" + nytRandom(6));
  this.classList.add("fald2");
  this.classList.add("delay" + nytRandom(4));
  //afspil "TILL THIS DAY!" lyd
  //vis element igen
  //ny random position
  //genstart faldeanimation
}

function clickCat() {
  console.log("cat er klikket 1 gang");
  document.querySelector("#hvæs").volume = 1;
  document.querySelector("#hvæs").currentTime = 0;
  document.querySelector("#hvæs").play();
  this.removeEventListener("mousedown", clickCat);
  liv--;
  console.log(liv);
  document.querySelector("#liv").textContent = liv;

  // Tjek om liv stadig er 0 eller højere, før du skjuler et element
  document.querySelector("#liv_pic" + liv).classList.add("hide");

  //afspil katte-hvæse lyd
  this.classList.add("frys");
  this.firstElementChild.classList.add("forsvind2");
  this.addEventListener("animationend", catClickReset);
}
function catClickReset() {
  console.log("Cat resetter position og kører igen");
  this.classList = "";
  this.firstElementChild.classList = "";

  this.offsetLeft;

  this.classList.add("pos" + nytRandom(6));

  this.classList.add("delay" + nytRandom(4));

  this.firstElementChild.classList.add("kat" + nytRandom(6));

  this.classList.add("fald2");
  this.addEventListener("mousedown", clickCat);
  //cat skal have ny random position
  //genstart faldeanimationen
  if (liv <= 0) {
    gameOver1();
  }
}

function catFaldReset() {
  console.log("Cat er faldet 1 gang");
  this.classList = "";
  this.firstElementChild.classList = "";

  this.offsetLeft;
  //vis element igen

  this.classList.add("pos" + nytRandom(6));
  this.classList.add("fald2");
  this.classList.add("delay" + nytRandom(4));
  this.firstElementChild.classList.add("kat" + nytRandom(6));
  //genstart faldeanimationen
}

function stopSpillet() {
  console.log("stopSpillet");
  if (points <= 9) {
    console.log("you're trash kid");
    gameOver2();
  } else if (points >= 10) {
    console.log("YOU WON!");
    levelComplete();
  }

  document.querySelector("#time_sprite").classList = "";
  document.querySelector("#liv_pic1").classList = "";
  document.querySelector("#liv_pic2").classList = "";
  document.querySelector("#liv_pic0").classList = "";

  pengesedlerContainer1.classList = "";
  pengesedlerContainer1.firstElementChild.classList = "";

  katBrunContainer1.classList = "";
  katBrunContainer1.firstElementChild.classList = "";

  pengesedlerContainer2.classList = "";
  pengesedlerContainer2.firstElementChild.classList = "";

  katBrunContainer2.classList = "";
  katBrunContainer2.firstElementChild.classList = "";

  //fjern alle animationer
  //fjern alle eventlisteners
  //tjek om jeg har mindre end 10 point
  //tjek om jeg har klikket på kat 3 gange
  //tjek om jeg har mere end 10 point
}

function gameOver1() {
  console.log("You got cancelled for punching cats");
  document.querySelector("#game_over_point").textContent = points;
  document.querySelector("#wilder").volume = 1;
  document.querySelector("#wilder").currentTime = 0;
  document.querySelector("#wilder").play();
  document.querySelector("#game_over").classList.remove("hide");
  document.querySelector("#retry_container").addEventListener("click", startSpillet);
  document.querySelector("#back_to_menu_container").addEventListener("click", sidenVises);

  document.querySelector("#time_sprite").classList = "";
  document.querySelector("#liv_pic1").classList = "";
  document.querySelector("#liv_pic2").classList = "";
  document.querySelector("#liv_pic0").classList = "";

  pengesedlerContainer1.classList = "";
  pengesedlerContainer1.firstElementChild.classList = "";

  katBrunContainer1.classList = "";
  katBrunContainer1.firstElementChild.classList = "";

  pengesedlerContainer2.classList = "";
  pengesedlerContainer2.firstElementChild.classList = "";

  katBrunContainer2.classList = "";
  katBrunContainer2.firstElementChild.classList = "";
  //afspil "CANCEL THIS MENACE" lyd
  //vis gameover1 skærm
  //gør "Try again" og "main menu" knap klikbar
}

function gameOver2() {
  console.log("DO BETTER");
  document.querySelector("#game_over_point3").textContent = points;
  document.querySelector("#sad2").volume = 1;
  document.querySelector("#sad2").currentTime = 0;
  document.querySelector("#sad2").play();
  document.querySelector("#game_over2").classList.remove("hide");
  document.querySelector("#retry_container2").addEventListener("click", startSpillet);
  document.querySelector("#back_to_menu_container3").addEventListener("click", sidenVises);
  document.querySelector("#time_sprite").classList = "";
  document.querySelector("#liv_pic1").classList = "";
  document.querySelector("#liv_pic2").classList = "";
  document.querySelector("#liv_pic0").classList = "";

  pengesedlerContainer1.classList = "";
  pengesedlerContainer1.firstElementChild.classList = "";

  katBrunContainer1.classList = "";
  katBrunContainer1.firstElementChild.classList = "";

  pengesedlerContainer2.classList = "";
  pengesedlerContainer2.firstElementChild.classList = "";

  katBrunContainer2.classList = "";
  katBrunContainer2.firstElementChild.classList = "";
  //afspil "DO BETTER" lyd
  //vis gameover2 skærm
  //gør "Try again" og "main menu" knap klikbar
}

function levelComplete() {
  console.log("du har vundet");
  document.querySelector("#game_over_point2").textContent = points;
  document.querySelector("#mayweather").volume = 1;
  document.querySelector("#mayweather").currentTime = 0;
  document.querySelector("#mayweather").play();
  document.querySelector("#level_complete").classList.remove("hide");
  document.querySelector("#play_again_container").addEventListener("click", startSpillet);
  document.querySelector("#back_to_menu_container2").addEventListener("click", sidenVises);

  //afspil "Money Mayweather" lyd
  //vis winning screen
  //gør "Play again" og "Main menu" knap klikbar
}
