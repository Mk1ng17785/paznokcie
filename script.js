for(var i=1;i<11;i++){
document.getElementById("wynik").innerHTML += "<img src='" + i + ".jpg' title='" + i + "' class='wzory'>";
}

var sekcjaPierwsza = document.getElementById("pierwsza");
var sekcjaDruga = document.getElementById("druga");
var sekcjaTrzecia = document.getElementById("trzecia");
var przyciskPierwszy = document.getElementById("pierwszy");
var przyciskDrugi = document.getElementById("drugi");
var przyciskTrzeci = document.getElementById("trzeci");


function kolor(){
    sekcjaPierwsza.style.display = "block";
    sekcjaDruga.style.display = "none";
    sekcjaTrzecia.style.display = "none";
    przyciskPierwszy.style.backgroundColor = "Salmon";
    przyciskDrugi.style.backgroundColor = "Crimson";
    przyciskTrzeci.style.backgroundColor = "Crimson";
};
function ksztalt(){
    sekcjaPierwsza.style.display = "none";
    sekcjaDruga.style.display = "block";
    sekcjaTrzecia.style.display = "none";
    przyciskPierwszy.style.backgroundColor = "Crimson";
    przyciskDrugi.style.backgroundColor = "Salmon";
    przyciskTrzeci.style.backgroundColor = "Crimson";
};
function wzor(){
    sekcjaPierwsza.style.display = "none";
    sekcjaDruga.style.display = "none";
    sekcjaTrzecia.style.display = "block";
    przyciskPierwszy.style.backgroundColor = "Crimson";
    przyciskDrugi.style.backgroundColor = "Crimson";
    przyciskTrzeci.style.backgroundColor = "Salmon";
};