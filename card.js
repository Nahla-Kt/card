async function fetchproduct(){
try {
    let res=await fetch('https://fakestoreapi.com/products')
console.log(res);
let products=await res.json()
console.log(products);
let str=``
products.map((product) =>{
    str+=`<div class="card">
    <img src="${product.image}" alt="" class="image">
    <h1 class ="title">${product.title}</h1>
    <p class= "desc">${product.description}</p>
    <div class="price">${product.price}</div>
    <a href='./card2.html?id=${product.id}'class ="bttn"> Buy now</a>
    </div>
    `
})
document.getElementById("containerdiv").innerHTML=str

} catch (error) {
   console.log(error);
    
}
}
fetchproduct()