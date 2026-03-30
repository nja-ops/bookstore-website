const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask() {
  if (inputBox.value === '') {
    alert("Moras nesto da napises");
  } else {
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;

    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);

    listContainer.appendChild(li);

    inputBox.value = "";
    saveData();
    updateJar();
  }
}

listContainer.addEventListener("click", function(e) {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
    saveData();
  } else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
    saveData();
  }
  updateJar();  // apdejtovanje kada se god lista promeni
}, false);

function saveData() {
  localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
  const data = localStorage.getItem("data");
  if (data) {
    listContainer.innerHTML = data;
  }
  updateJar();  // apdejtovanje nakon ucitavanja pod
}

function updateJar() {
  const totalBooks = document.querySelectorAll("#list-container li").length;
  const maxBooks = 10; 
  const fillPercent = Math.min((totalBooks / maxBooks) * 100, 100);

  const jarFill = document.getElementById("jar-fill");
  const jarLabel = document.getElementById("jar-label");

  if (jarFill && jarLabel) {
    jarFill.style.height = fillPercent + "%";
    jarLabel.innerText = `broj knjiga: ${totalBooks} `;
  }
}

// Load saved tasks and update jar on page load
window.onload = () => {
  showTask();
};
