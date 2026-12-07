const products = [
{id:1,name:"Golden Bloom Necklace",category:"Necklaces",price:2499,image:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=80"},
{id:2,name:"Pearl Drop Earrings",category:"Earrings",price:1299,image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80"},
{id:3,name:"Classic Charm Bracelet",category:"Bracelets",price:1799,image:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=80"},
{id:4,name:"Everyday Gold Hoops",category:"Earrings",price:999,image:"https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=700&q=80"},
{id:5,name:"Celestial Pendant",category:"Necklaces",price:2199,image:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=80"},
{id:6,name:"Minimal Gold Ring",category:"Rings",price:1499,image:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=80"},
{id:7,name:"Dainty Link Bracelet",category:"Bracelets",price:1599,image:"https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=700&q=80"},
{id:8,name:"Statement Cocktail Ring",category:"Rings",price:1899,image:"https://images.unsplash.com/photo-1603561596112-0a132b757442?auto=format&fit=crop&w=700&q=80"}
];
const money = n => "₹" + n.toLocaleString("en-IN");
function getCart(){try{return JSON.parse(localStorage.getItem("mishiCart")||"[]")}catch(e){return []}}
function saveCart(cart){localStorage.setItem("mishiCart",JSON.stringify(cart));updateCartCount()}
function updateCartCount(){let count=getCart().reduce((s,x)=>s+x.qty,0);document.querySelectorAll("#cartCount").forEach(el=>el.textContent=count)}
function productCard(p){return `<article class="product-card"><img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy"><div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><span class="price">${money(p.price)}</span><button class="add-btn" onclick="addToCart(${p.id})">ADD TO BAG</button></div></article>`}
function addToCart(id){let cart=getCart(),item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart(cart);alert("Added to your Mishi bag!")}
function renderFeatured(){let el=document.getElementById("featuredProducts");if(el)el.innerHTML=products.slice(0,4).map(productCard).join("")}
function renderShop(){let el=document.getElementById("shopProducts");if(!el)return;let category=document.getElementById("categoryFilter").value,sort=document.getElementById("sortFilter").value;let list=products.filter(p=>category==="All"||p.category===category);if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);el.innerHTML=list.length?list.map(productCard).join(""):"<p>No products found in this category.</p>"}
function renderCart(){let el=document.getElementById("cartItems"),summary=document.getElementById("cartSummary");if(!el)return;let cart=getCart();if(!cart.length){el.innerHTML='<div class="empty-cart"><h2>Your bag is waiting for something lovely.</h2><a class="btn" href="shop.html">Continue shopping</a></div>';summary.innerHTML="";return}let total=0;el.innerHTML=cart.map(item=>{let p=products.find(x=>x.id===item.id);if(!p)return "";total+=p.price*item.qty;return `<div class="cart-row"><img src="${p.image}" alt="${p.name}"><div><h3>${p.name}</h3><small>${money(p.price)} × ${item.qty}</small></div><strong>${money(p.price*item.qty)}</strong><button class="remove-btn" onclick="removeFromCart(${p.id})">Remove</button></div>`}).join("");summary.innerHTML=`<h2>Total: ${money(total)}</h2><p><small>Shipping and taxes are calculated at checkout.</small></p><button class="btn" onclick="checkoutNotice()">Proceed to checkout</button>`}
function removeFromCart(id){saveCart(getCart().filter(x=>x.id!==id));renderCart()}
function checkoutNotice(){alert("This is a demo storefront. Connect a payment gateway and order system before accepting real orders.")}
function toggleMenu(){document.getElementById("mainNav").classList.toggle("open")}
function sendContact(e){e.preventDefault();document.getElementById("formMessage").textContent="Thank you! This demo form is not connected to email yet. Add a form service or backend to receive messages.";e.target.reset()}
document.addEventListener("DOMContentLoaded",()=>{updateCartCount();renderFeatured();renderShop();renderCart();let params=new URLSearchParams(location.search),cat=params.get("category");if(cat&&document.getElementById("categoryFilter")){document.getElementById("categoryFilter").value=cat;renderShop()}});
