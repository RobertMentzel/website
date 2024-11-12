window.addEventListener("load", sidenVises);

function sidenVises() {
  console.log("sidenVises");
  document.querySelector("#kat_brun_container").classList.add("fald");
  document.querySelector("#pengesedler_container").classList.add("fald");
  document.querySelector("#kat_brun_container").addEventListener("click", clickCat);
  document.querySelector("#pengesedler_container").addEventListener("click", clickMoney);
}

function clickCat() {
  console.log("nu skal katten fade");
  document.querySelector("#kat_brun_container").classList.add("frys");
  document.querySelector("#kat_brun_sprite").classList.add("forsvind");
  document.querySelector("#kat_brun_sprite").addEventListener("animationend", clickCatReset);
}

function clickMoney() {
  console.log("nu skal pengene fade");
  document.querySelector("#pengesedler_container").classList.add("frys");
  document.querySelector("#pengesedler_sprite").classList.add("forsvind");
  document.querySelector("#pengesedler_sprite").addEventListener("animationend", clickMoneyReset);
}

function clickCatReset() {
  console.log("nu er katten trykket 1 gang");
  document.querySelector("#red_container").classList.remove("flyv");
  document.querySelector("#red_container").classList.add("frys");
}

function clickMoneyReset() {
  console.log("nu er katten trykket 1 gang");
  document.querySelector("#red_container").classList.remove("flyv");
  document.querySelector("#red_container").classList.add("frys");
}
