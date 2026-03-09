const treeListcontainer = document.getElementById('treeListcontainer');
const treeContainerInfo = document.getElementById('treeContainerInfo');
const treeDetailsModal = document.getElementById('tree-details-modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');
const modalPrice = document.getElementById('modal-price');
const modalCategory = document.getElementById('modal-category');
const cartContainer = document.getElementById('cart-container');
const totalCount=document.getElementById('total-count');
let cart = [];

const showLoading = () => {

    treeContainerInfo.innerHTML = `
    <div id="loadingSpinner" class="flex justify-center items-center col-span-full">

            <span class="loading loading-bars loading-xl"></span>
        </div>
   `
}
const loadTreeList = () => {

    const url = "https://openapi.programming-hero.com/api/categories";
    fetch(url)
        .then(res => res.json())
        .then(data => displayTreeList(data.categories))
}
const loadTreeInfo = () => {


    const url = "https://openapi.programming-hero.com/api/plants"
    showLoading();
    fetch(url)
        .then(res => res.json())
        .then(data => displayAllPlant(data.plants))
}
const displayAllPlant = (data) => {
    treeContainerInfo.innerHTML = "";
    data.forEach(item => {

        const newTreePlant = document.createElement('div');
        newTreePlant.innerHTML = `
            <div class="card bg-base-100  shadow-sm">
  <figure>
    <img class="h-48 w-full cursor-pointer"
    onclick="showTreeModal(${item.id})" 
      src=${item.image}
      alt="Shoes" />
  </figure>
  <div  class="card-body space-y-2">
    <h2 onclick="showTreeModal(${item.id})" class="card-title cursor-pointer hover:text-green-600">${item.name}</h2>
    <p class="line-clamp-2">${item.description}</p>
    <div class="badge badge-success">${item.category}</div>
    <div class="flex flex-row justify-between items-center gap-3">
        <p class="text-2xl font-extrabold">৳<span class="text-2xl font-bold">${item.price}</span> </p>
      <button onclick="addToCart(${item.id},'${item.name}',${item.price})" class="btn btn-primary">Add Cart</button>
    </div>
  </div>
</div>
        `
        treeContainerInfo.append(newTreePlant);
    })
    
}
loadTreeInfo();
const displayTreeList = (data) => {
    data.forEach(element => {
        const newButton = document.createElement('div');
        newButton.innerHTML = `<div onclick="toggle(${element.id}, this)" class="btn btn-dash btn-success w-full category-btn">${element.category_name}</div>`
        treeListcontainer.append(newButton);
    });
}
const toggle = (category_id, btn) => {

    const buttons = document.querySelectorAll('.category-btn');

    buttons.forEach(item => {
        item.classList.remove("btn-primary");
        item.classList.add("btn-success");
    });

    btn.classList.add("btn-primary");
    btn.classList.remove("btn-success");

    const url = `https://openapi.programming-hero.com/api/category/${category_id}`;
    showLoading();
    fetch(url)
        .then(res => res.json())
        .then(data => {

            const treeContainerInfo = document.getElementById("treeContainerInfo");

            treeContainerInfo.innerHTML = "";

            displayAllPlant(data.plants);

        });
}

async function showTreeModal(id) {
    const res = await fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
    const data = await res.json();
    const plantDetails = data.plants;
    modalImg.src = plantDetails.image;
    modalTitle.textContent = plantDetails.name;
    modalDescription.textContent = plantDetails.description;
    modalPrice.textContent = plantDetails.price;
    modalCategory.textContent = plantDetails.category;
    treeDetailsModal.showModal();

}

function addToCart(id, name, price) {
    const exitsItem=cart.find(item=>item.id===id);
    if(exitsItem){
        exitsItem.quantity+=1;
    }
    else{

        cart.push({
            id,
            name,
            price,
            quantity: 1
        })
    }
    updateCart();
}

function updateCart() {
    cartContainer.innerHTML = "";
    let total=0;
    cart.forEach(item => {
        total+=item.price*item.quantity;
        const itemCart = document.createElement('div');
        itemCart.innerHTML = `
        <div class="space-y-3 bg-green-200 rounded-xl p-4 m-3"
        <div class="flex justify-between items-center gap-4 ">
                  <div class="flex justify-between items-center gap-10">
                    <div class="space-y-2">
                        <h1 id="treeName">${item.name}</h1>
                        <p><span id="multiplyTree">$${item.price} x ${item.quantity}</span></p>
                    </div>
                    
        
                    <div class="cursor-pointer" onclick="removeCart(${item.id})" id="cancel">X</div>
                    </div>

                   
                    <p class="font-semibold text-right ">$${item.price * item.quantity}</p>
                </div>
                 </div>
                 
        `
        cartContainer.append(itemCart);

    })
    totalCount.innerText=total;
}

function removeCart(id){
    const filterId=cart.filter(item=>item.id!=id)
    cart=filterId;
    updateCart();
}


loadTreeList();
