let menuSection=[
    {
        title:"Starters",
        imageLink:"https://vaya.in/wp-content/uploads/2021/03/10-Party-Starter-Foods-You-Can-Cook-at-Home.jpg",
        decription:"Starters, also called appetizers, are small dishes served before the main course to stimulate appetite and prepare guests for the meal. They are usually light, tasty, and easy to eat, offering a variety of flavors like spicy, crispy, or tangy. Starters help create the first impression of the meal and make dining more enjoyable.",
    },
    {
        title:"Main Course",
        imageLink:"https://images.picxy.com/cache/2020/7/11/70a94b6fe58a0fe3de97fead758d3e54.jpg",
        decription:"The main course is the primary and most filling part of a meal, served after the starters.It usually includes staple foods like rice, roti, vegetables, meat, or curries, providing complete nutrition and satisfaction.",
    },
    {
        title:"Fast Food",
        imageLink:"https://images.pexels.com/photos/17628562/pexels-photo-17628562.jpeg",
        decription:"Fast food is quickly prepared and served food that is convenient, tasty, and ready to eat in a short time.",
    },
    {
        title:"Desserts",
        imageLink:"https://images.pexels.com/photos/11473193/pexels-photo-11473193.jpeg",
        decription:"Desserts are sweet dishes served at the end of a meal to provide a pleasant and satisfying finish.",
    } 
]
let itemSnex=[
    {
        title:"",
        imageLink:"",
        Rs:"",
        decription:"",
        rating:""
    }
]
    
let getMenu = document.getElementById("MenuContainer");
let CartEl = document.getElementById("Cart");
function createMenu(menu){
    let createCont=document.createElement("div");
    let createImg=document.createElement("img");
    createImg.setAttribute("src",menu.imageLink);
    createImg.classList.add("menuImage");
    createCont.appendChild(createImg);
    createCont.classList.add("menuSection" ,"shadow");
    let Heading =document.createElement("h1");
    Heading.textContent=menu.title;
    Heading.classList.add("heading");
    createCont.appendChild(Heading);
    let paragraphEl=document.createElement("p");
    paragraphEl.textContent=menu.decription;
    paragraphEl.classList.add("MenuparagraphEl","shadow");
    createCont.appendChild(paragraphEl);
    let createButton=document.createElement("button");
    createButton.textContent="Explore Menu..";
    createButton.classList.add("MenuButton","shadow");
    createCont.appendChild(createButton);
    getMenu.appendChild(createCont);

}
for(let menu of menuSection ) {
    createMenu(menu);
}

