window.addEventListener("load", sidenVises);

function sidenVises() {
  console.log("sidenVises");
  document.querySelector("#kat_brun_container").classList.add("fald");
  document.querySelector("#kat_brun_container").addEventListener("click", clickKatHandler);
}

function clickKatHandler() {
  console.log("nu skal katten fade");
  document.querySelector("#kat_brun_container").classList.add("frys");
  document.querySelector("#kat_brun_container").removeEventListener("click");
  document.querySelector("#kat_brun_sprite").classList.add("forsvind");
  document.querySelector("#kat_brun_sprite").addEventListener("animationend");
}
