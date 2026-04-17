

const nameinp = document.getElementById("nameInp")
const priceinp = document.getElementById("priceInp")
const imageinp = document.getElementById("imageInp")
const addbookbtn = document.getElementById("addBook")
addbookbtn.addEventListener("click", function() {
    let name = nameinp.value;
    let price = priceinp.value; 
    let image = imageinp.value;

    let newProduct = {
        name: name,
        price: price,
        image: image
    };

    let products = JSON.parse(localStorage.getItem("products")) || [];

    products.push(newProduct);

    localStorage.setItem("products", JSON.stringify(products));

    alert("Book was added to the main page");
    window.location.href = "./index.html";
});