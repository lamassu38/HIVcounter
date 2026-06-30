let womenEl = document.getElementById("W019")
let savewomenEl = document.getElementById("save-women")
let menEl = document.getElementById("M019")
let savemenEl = document.getElementById("save-men")

let women = 0;
let men = 0;
let saveWomen = 0;
let saveMen = 0;

function addWomen() {
   women += 1
   womenEl.textContent = women
};

function addMen() {
   men += 1
   menEl.textContent = men
};

function save(){
   saveWomen += women
   saveMen += men

   savewomenEl.textContent = "Total women:" + saveWomen
   savemenEl.textContent = "Total men:" + saveMen
   women = 0
   men = 0

   womenEl.textContent = 0
   menEl.textContent = 0
}