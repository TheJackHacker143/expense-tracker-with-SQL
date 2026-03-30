// dom elements

const form = document.getElementById("postform");
const Email = document.getElementById("email");
const Password = document.getElementById("password");
const cardsection = document.getElementById("cardSection");
const forgotpassbtn = document.getElementById("forgotpass");


// signup

document.getElementById("add2").addEventListener("click",function(e){

e.preventDefault()

window.location.href =
"/expense2/signu.html"

})


// api configuration

const API_BASE = "http://localhost:3000";

const ENDPOINT = `${API_BASE}/users/login`;


// forgot password

forgotpassbtn.addEventListener("click",function(){

//alert("Forgot Password Clicked")

window.location.href =
"/expense2/forgetmail.html"

})


// api function

async function createItem(data){

const res = await axios.post(ENDPOINT,data)

return res.data

}


// form submit

let id;

form.addEventListener("submit",async function(e){

e.preventDefault()

cardsection.innerHTML=""

const data = {

email:Email.value,

password:Password.value

}

try{

const saved = await createItem(data)

id=saved.id

console.log("saved",saved)

cardsection.innerHTML=`<span>${saved.message}</span>`

if(saved.success===true){

localStorage.setItem("token",saved.token)

localStorage.setItem("id",id)

window.location.href =
"/expense2/expense.html"

}

}

catch(error){

cardsection.innerHTML=`<span>${error.message}</span>`

}

Email.value=""

Password.value=""

})