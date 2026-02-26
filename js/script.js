const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "img/male1.png"
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "img/female1.png"
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "img/male2.png"
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "img/female2.png"
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "img/male3.png"
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "img/female3.png"
  }
];

// 1) Collegare il container delle card a una variabile.
// 2)Ciclare l'array di oggetti teamMembers e creare una card per ognuno dei membri
//   2.1) Creare un for da i = 0 a i < teamMembers.length
//   2.2) All interno del ciclo chiamare una funzione per creare le card
//   2.2.1) Creare con document.createElement i singoli elementi delle card e popolarli con nome ruolo
//          email e immagine

const cardContainer = document.getElementById("card-container");

function CreateCard(name, role, email, img){

  console.log("FUNCTION");
  
  const card = document.createElement("div");
  card.classList.add("col-md-6", "col-lg-4");
  console.log(card);
  
  const cardRow = document.createElement("div");
  cardRow.classList.add("row", "g-0", "bg-black", "text-white");
  console.log(cardRow);
  
  const cardImgContainer = document.createElement("div");
  cardImgContainer.classList.add("col-4");

  const cardImg = document.createElement("img");
  cardImg.setAttribute("style", "width: 100px; height: 100px;");
  cardImg.src = img;

  const cardBody = document.createElement("div");
  cardBody.classList.add("col-8", "d-flex", "flex-column", "justify-content-between", "ps-3", "py-3");

  const cardName = document.createElement("p");
  cardName.classList.add("m-0", "fw-bold", "text-uppercase");
  cardName.innerText = name;

  const cardRole = document.createElement("p");
  cardRole.classList.add("m-0", "small", "text-secondary", "text-capitalize");
  cardRole.innerText = role;

  const cardEmail = document.createElement("p");
  cardEmail.classList.add("m-0", "small", "text-info");
  cardEmail.innerText = email;

  cardBody.appendChild(cardName);
  cardBody.appendChild(cardRole);
  cardBody.appendChild(cardEmail);

  cardImgContainer.appendChild(cardImg);

  cardRow.appendChild(cardImgContainer)
  cardRow.appendChild(cardBody);

  card.appendChild(cardRow);

  cardContainer.appendChild(card)


}

for(let i = 0; i < teamMembers.length; i++){

  const {name, role, email, img} = teamMembers[i];

  CreateCard(name, role,email, img)

}

const form = document.getElementById("addMemberForm");
const formName = document.getElementById("memberName");
const formSurname = document.getElementById("memberSurname");
const formRole = document.getElementById("memberRole");
const formEmail = document.getElementById("memberEmail");
const formImg = document.getElementById("memberImage");
form.addEventListener("submit", e=>{

  e.preventDefault();
  const fullName = formName.value;

  CreateCard(fullName.trim(), formRole.value.trim(), formEmail.value.trim(), formImg.value.trim());
  form.reset();

})