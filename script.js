const WHATSAPP_NUMBER = "923168920170"; // Pakistan country code + number, without leading zero
const products = [
 {id:1,name:"Velvet Cappuccino",category:"Coffee",price:850,tag:"Signature",desc:"Double espresso, silky steamed milk",img:"https://images.unsplash.com/photo-1534778101976-628jlwm0?auto=format&fit=crop&w=900&q=85"},
 {id:2,name:"Pistachio Croissant",category:"Bakery",price:950,tag:"Bestseller",desc:"Buttery layers, pistachio cream",img:"https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85"},
 {id:3,name:"Berry Cloud Cake",category:"Desserts",price:1250,tag:"New",desc:"Soft vanilla sponge, fresh berries",img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85"},
 {id:4,name:"Iced Spanish Latte",category:"Coffee",price:980,tag:"Favourite",desc:"Espresso, creamy milk, gentle sweetness",img:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85"},
 {id:5,name:"Almond Pain au Chocolat",category:"Bakery",price:890,tag:"Fresh baked",desc:"Flaky pastry, dark chocolate, almonds",img:"https://images.unsplash.com/photo-1623334044303-241021148842?auto=format&fit=crop&w=900&q=85"},
 {id:6,name:"San Sebastian Cheesecake",category:"Desserts",price:1150,tag:"Chef's pick",desc:"Burnt top, creamy centre",img:"https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=85"},
 {id:7,name:"Avocado Toast",category:"Brunch",price:1450,tag:"Brunch",desc:"Sourdough, avocado, herbs, chilli",img:"https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=85"},
 {id:8,name:"Classic Butter Croissant",category:"Bakery",price:650,tag:"Daily bake",desc:"Golden, crisp and delicately layered",img:"https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85"},
 {id:9,name:"Chocolate Éclair",category:"Desserts",price:780,tag:"Handcrafted",desc:"Choux pastry, vanilla cream, ganache",img:"https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=900&q=85"}
];
let cart = JSON.parse(localStorage.getItem("verdantCart") || "[]");
let activeCategory = "All";
const $ = s => document.querySelector(s);
const money = n => "Rs. " + Number(n).toLocaleString("en-PK");
function saveCart(){localStorage.setItem("verdantCart",JSON.stringify(cart));renderCart();}
function renderProducts(){
 const query = ($("#menuSearch").value || "").trim().toLowerCase();
 const shown = products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(`${p.name} ${p.category} ${p.desc}`).toLowerCase().includes(query));
 $("#productGrid").innerHTML = shown.length ? shown.map(p=>`
  <article class="product-card">
   <div class="product-image"><img loading="lazy" src="${p.img}" alt="${p.name}"><span class="product-tag">${p.tag}</span><button class="add-btn" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div>
   <div class="product-info"><div><h3>${p.name}</h3><p>${p.desc}</p></div><span class="product-price">${money(p.price)}</span></div>
  </article>`).join("") : `<p class="empty-cart">No menu items found. Try another search.</p>`;
 document.querySelectorAll("[data-add]").forEach(btn=>btn.addEventListener("click",()=>addToCart(Number(btn.dataset.add))));
}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();toast("Added to your bag — lovely choice.");}
function renderCart(){
 const count=cart.reduce((s,x)=>s+x.qty,0),total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
 $("#cartCount").textContent=count;$("#drawerCount").textContent=`(${count})`;$("#cartSubtotal").textContent=money(total);
 $("#cartItems").innerHTML=cart.length?cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-row"><img src="${p.img}" alt="${p.name}"><div><h4>${p.name}</h4><p>${money(p.price)} each</p><div class="qty-controls"><button data-qty="${p.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-change="1" aria-label="Increase quantity">+</button></div></div><span class="line-price">${money(p.price*x.qty)}</span></div>`}).join(""):`<div class="empty-cart">Your bag is waiting for something lovely.</div>`;
 document.querySelectorAll("[data-qty]").forEach(b=>b.addEventListener("click",()=>{const id=Number(b.dataset.qty),item=cart.find(x=>x.id===id);item.qty+=Number(b.dataset.change);if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();}));
}
function openCart(){$("#cartDrawer").classList.add("open");$("#overlay").classList.add("show");document.body.style.overflow="hidden";}
function closeCart(){$("#cartDrawer").classList.remove("open");$("#overlay").classList.remove("show");document.body.style.overflow="";}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2400);}
function modalOpen(id){$("#"+id).classList.add("open");}
function modalClose(id){$("#"+id).classList.remove("open");}
$("#categoryTabs").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".category-tab").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
$("#menuSearch").addEventListener("input",renderProducts);
$("#cartOpen").addEventListener("click",openCart);$("#cartClose").addEventListener("click",closeCart);$("#overlay").addEventListener("click",closeCart);
$("#checkoutBtn").addEventListener("click",()=>{if(!cart.length){toast("Your bag is empty.");return;}closeCart();modalOpen("checkoutModal");});
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>modalClose(b.dataset.close)));
document.querySelectorAll(".modal-backdrop").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)modalClose(m.id);}));
$("#checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();if(!cart.length){toast("Your bag is empty.");modalClose("checkoutModal");return;}
 const f=new FormData(e.currentTarget),lines=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `• ${p.name} x ${x.qty} — ${money(p.price*x.qty)}`;});
 const total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
 const msg=`Hello Verdant! I'd like to place an order.%0A%0A*ORDER DETAILS*%0A${encodeURIComponent(lines.join("\n"))}%0A%0A*Subtotal:* ${encodeURIComponent(money(total))}%0A*Payment:* Cash on Delivery%0A%0A*CUSTOMER DETAILS*%0AName: ${encodeURIComponent(f.get("customer"))}%0APhone: ${encodeURIComponent(f.get("phone"))}%0AAddress: ${encodeURIComponent(f.get("address"))}%0ANotes: ${encodeURIComponent(f.get("notes")||"None")}`;
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`,"_blank","noopener");
 cart=[];saveCart();e.currentTarget.reset();modalClose("checkoutModal");toast("WhatsApp opened with your order details.");
});
$("#accountBtn").addEventListener("click",()=>modalOpen("accountModal"));
$("#accountForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.currentTarget);localStorage.setItem("verdantCustomer",JSON.stringify({name:f.get("name"),phone:f.get("phone")}));modalClose("accountModal");toast(`Welcome, ${f.get("name")}!`);});
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>$("#mainNav").classList.remove("open")));
$("#year").textContent=new Date().getFullYear();
renderProducts();renderCart();
if(window.gsap){
 gsap.registerPlugin(ScrollTrigger);
 gsap.from(".hero-copy > *",{y:24,opacity:0,duration:.9,stagger:.12,ease:"power3.out"});
 gsap.from(".hero-image-wrap",{y:35,opacity:0,rotateY:-12,duration:1.2,ease:"power3.out",delay:.2});
 gsap.utils.toArray(".product-card").forEach((card,i)=>gsap.from(card,{scrollTrigger:{trigger:card,start:"top 88%"},y:35,opacity:0,duration:.7,delay:(i%3)*.08,ease:"power2.out"}));
 gsap.utils.toArray(".story-grid,.values,.contact-section,.feature-copy").forEach(el=>gsap.from(el,{scrollTrigger:{trigger:el,start:"top 82%"},y:35,opacity:0,duration:.8,ease:"power2.out"}));
 const heroImg=document.querySelector(".hero-image-wrap");heroImg.addEventListener("mousemove",e=>{const r=heroImg.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;gsap.to(heroImg,{rotateY:x*8,rotateX:-y*6,duration:.4});});heroImg.addEventListener("mouseleave",()=>gsap.to(heroImg,{rotateY:-5,rotateX:2,duration:.6}));
}
