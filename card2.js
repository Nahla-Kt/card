let url=window.location.href
console.log(url);
let urlparam=new URLSearchParams(url.split("?")[1])
console.log(urlparam);

let id=urlparam.get("id")
console.log(id);

let data;

async function details(){
try {
    let res=await fetch(`https://fakestoreapi.com/products/${id}`)
console.log(res);
data=await res.json()
console.log(data);

    let str=`<div class="card">
    <img src="${data .image}" alt="" class="image">
    <span class ="title">${data .title}</span>
    <p class= "desc">${data .description}</p>
    <div class="price">${data .price}</div>
    <button onclick="addToCard()" class="btn">Add to card </button>
    </div>
    `
document.getElementById("prodetails").innerHTML=str

} catch (error) {
   console.log(error);
    
}
}
details()

function addToCard(){
    console.log(data);
    localStorage.setItem(data.id, JSON.stringify(data))
    window.location.href="./card3.html"
}