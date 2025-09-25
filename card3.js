function cartpage(){
    let str=``
    let totalamount=0
    for ( i = 0; i < localStorage.length; i++) {
        let key = localStorage.key(i);
        // console.log(i);
        
        let value = JSON.parse(localStorage.getItem(key))
        console.log(value);

        str+=`<div class="card">
    <img src="${value.image}" alt="">
    <h5 class ="title">${value.title}</h1>
    <p class= "desc">${value.description}</p>
    <div class="price">${value.price}</div>
    <button onclick="removeCard(${value.id})" class="btnn">Remove from card </button>
    </div> `
        totalamount += totalamount+value.price;
    }
    document.getElementById("cartproduct").innerHTML=str
    document.getElementById("amountpage").innerHTML=totalamount
}
cartpage()

function removeCard(id){
    localStorage.removeItem(id)
    cartpage()
}
