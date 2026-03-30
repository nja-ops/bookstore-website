
let nes; //cuva naslov
function changeBg(tittle, el) {
    const banner = document.querySelector('.banner');
    banner.style.background = `url("../images/knjige/${tittle}.jpg")`; 
    banner.style.backgroundSize = 'cover';
    banner.style.backgroundPosition = 'center';
    console.log(`url("images/knjige/${tittle}.jpg")`); //po naslovu menja sliku
    console.log(el);
nes = el.dataset.naslov;
    const textH = document.querySelector('h4');
    let noviH = `<span class="godina">${el.dataset.godina} </span>  <span class="naslov">${el.dataset.naslov}</span> <span class="autor"><i>${el.dataset.autor}</i></span>`;
    textH.innerHTML = noviH; //menja opis

    const prepricano = document.querySelector('.prepricano');
    prepricano.href = `https://www.lektire.rs/${
      el.dataset.naslov.toLowerCase().replace(/\s+/g, "-").trim()
    }-${
      el.dataset.autor.toLowerCase().replace(/\s+/g, "-").trim()
    }`; //pravi link od autora i naslova
    
    const paragraf = document.querySelector('p');
    paragraf.textContent = el.dataset.opis; //menja paragraf

   console.log(prepricano.href); // Prikazuje pravi link
}
  
    document.getElementById('searchBtn').addEventListener('click', function () {
        
        const lud = document.getElementById('searchInput').value.toLowerCase().trim(); // uzima vrednost koja je upisana i sredjuje je i stavlja u lower case
        const ludji = document.querySelectorAll('.carousel-item');
        let found = false;

        ludji.forEach(item => {
            const naslov = item.getAttribute('data-naslov').toLowerCase();
            const autor = item.getAttribute('data-autor').toLowerCase();

            if (naslov.includes(lud)) { //ako se podudara naslov
                found = true;
                item.click();
            }
        });

        if (!found) {
            alert("Te knjige nema:(");
        }
    })



    document.getElementById("searchInput").addEventListener("keydown", function (e) { //za dugme da radi isto
        if (e.key == "Enter") {
            document.getElementById("searchBtn").click();
        }
    });
let listContainer = '';
    function cuvanje (){  //cuva ga u local storage i koristi ono gde smo sacuvali naslov i loguje ga u koznoli
      listContainer = localStorage.getItem("data") ;
      listContainer +=  `<li>${nes}<span>×</span></li>` // dodaje novu knjigu u postojecu listu u local 
      localStorage.setItem('data', listContainer);
      console.log(localStorage.getItem("data"));

}
const dugmeCuvanje = document.querySelector('.dugmeCuvanje'); //ovim dugmetom se sacuva
dugmeCuvanje.addEventListener('click', cuvanje);
   

 