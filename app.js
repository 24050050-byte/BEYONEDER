// Utils
const $ = (sel, el=document) => el.querySelector(sel);
const $$ = (sel, el=document) => Array.from(el.querySelectorAll(sel));
const fmt = n => n.toLocaleString("vi-VN")+"₫";

// Cart (localStorage)
const CART_KEY = "gx_cart";
const loadCart = () => JSON.parse(localStorage.getItem(CART_KEY)||"[]");
const saveCart = (items) => { localStorage.setItem(CART_KEY, JSON.stringify(items)); updateCartCount(); };
const addToCart = (p, qty=1, size=null, color=null) => {
  const items = loadCart();
  const id = `${p.id}-${size ?? p.sizes[0]}-${color ?? p.colors[0]}`;
  const exist = items.find(i=>i.id===id);
  if(exist){ exist.qty += qty; } else {
    items.push({ id, productId:p.id, name:p.name, image:p.image, price:p.salePrice||p.price, qty, size:size??p.sizes[0], color:color??p.colors[0] });
  }
  saveCart(items);
  alert("Đã thêm vào giỏ hàng");
};
const removeFromCart = (id) => { saveCart(loadCart().filter(i=>i.id!==id)); };
const setQty = (id, qty) => { const cs=loadCart(); const it=cs.find(i=>i.id===id); if(it){it.qty=Math.max(1,qty); saveCart(cs);} };
const cartSubtotal = () => loadCart().reduce((s,i)=>s+i.price*i.qty,0);

function updateCartCount(){
  const count = loadCart().reduce((s,i)=>s+i.qty,0);
  const badge = $("#cart-count");
  if(badge) badge.textContent = count;
}

// Router
const routes = {
  "": HomePage,
  "#/shop": ShopPage,
  "#/p": ProductPage,
  "#/cart": CartPage,
  "#/checkout": CheckoutPage
};

function render(){
  const hash = location.hash || "";
  const [base, param] = hash.split("/");
  const app = $("#app");
  if(!app) return;

  if(hash.startsWith("#/p/") && param){
    const slug = hash.replace("#/p/","");
    app.innerHTML = ProductPage(slug);
    bindProductPage(slug);
    return;
  }

  const page = routes[hash] || routes[""];
  app.innerHTML = page();
  // bind
  if(page===HomePage){ bindHome(); }
  if(page===ShopPage){ bindShop(); }
  if(page===CartPage){ bindCart(); }
  if(page===CheckoutPage){ bindCheckout(); }
}

window.addEventListener("hashchange", render);
window.addEventListener("load", () => { updateCartCount(); render(); });

// Pages
function HomePage(){
  const featured = PRODUCTS.slice(0,8);
  return `
    <section class="hero section">
      <div>
        <h1 class="hero__title">Bộ sưu tập giày mới — Bước đi tự tin</h1>
        <p class="hero__desc">Miễn phí vận chuyển nội thành HCM, đổi trả 7 ngày. Giá tốt mỗi ngày.</p>
        <a class="btn" href="#/shop">Mua ngay</a>
        <a class="btn btn--ghost" href="#/cart">Xem giỏ hàng</a>
      </div>
      <img src="${featured[0].image}" alt="Giày nổi bật" style="width:100%;border-radius:12px;object-fit:cover;aspect-ratio:4/3;">
    </section>

    <section class="section">
      <h2>Sản phẩm nổi bật</h2>
      <div class="card-grid" id="featured">
        ${featured.map(card).join("")}
      </div>
    </section>
  `;
}
function bindHome(){
  $$("#featured .btn-buy").forEach(btn=>{
    btn.addEventListener("click", e=>{
      const id = e.currentTarget.dataset.id;
      const p = PRODUCTS.find(x=>x.id===id);
      addToCart(p,1);
    });
  });
}

function ShopPage(){
  return `
    <section class="section">
      <h1>Tất cả sản phẩm</h1>
      <div class="filters">
        <input class="input" id="f-q" placeholder="Tìm kiếm..." />
        <select class="select" id="f-cat">
          <option value="">Danh mục (tất cả)</option>
          ${CATEGORIES.map(c=>`<option>${c}</option>`).join("")}
        </select>
        <select class="select" id="f-brand">
          <option value="">Thương hiệu (tất cả)</option>
          ${BRANDS.map(b=>`<option>${b}</option>`).join("")}
        </select>
        <div class="grid-2" style="grid-template-columns:1fr 1fr;gap:8px">
          <input class="input" id="f-min" type="number" placeholder="Giá từ" />
          <input class="input" id="f-max" type="number" placeholder="Giá đến" />
        </div>
      </div>
      <div class="card-grid" id="shop-grid">${PRODUCTS.map(card).join("")}</div>
    </section>
  `;
}
function bindShop(){
  const grid = $("#shop-grid");
  const q = $("#f-q"), cat=$("#f-cat"), brand=$("#f-brand"), min=$("#f-min"), max=$("#f-max");
  function apply(){
    let list = PRODUCTS.slice();
    const s = (q.value||"").toLowerCase();
    if(s) list = list.filter(p => (p.name+" "+p.desc).toLowerCase().includes(s));
    if(cat.value) list = list.filter(p => p.category===cat.value);
    if(brand.value) list = list.filter(p => p.brand===brand.value);
    const lo = parseInt(min.value||"0"), hi = parseInt(max.value||"0");
    if(lo) list = list.filter(p => (p.salePrice||p.price) >= lo);
    if(hi) list = list.filter(p => (p.salePrice||p.price) <= hi);
    grid.innerHTML = list.map(card).join("") || `<div class="empty">Không tìm thấy sản phẩm phù hợp.</div>`;
    bindBuyButtons();
  }
  [q,cat,brand,min,max].forEach(el=>el.addEventListener("input", apply));
  bindBuyButtons();
  function bindBuyButtons(){
    $$("#shop-grid .btn-buy").forEach(btn=>{
      btn.addEventListener("click", e=>{
        const id = e.currentTarget.dataset.id;
        const p = PRODUCTS.find(x=>x.id===id);
        addToCart(p,1);
      });
    });
  }
}

function ProductPage(slug){
  const p = PRODUCTS.find(x=>x.slug===slug);
  if(!p) return `<div class="section empty">Không tìm thấy sản phẩm.</div>`;
  return `
    <section class="section grid-2">
      <img src="${p.image}" alt="${p.name}" style="width:100%;border-radius:12px;aspect-ratio:4/3;object-fit:cover;">
      <div>
        <h1>${p.name}</h1>
        <div class="muted">SKU: ${p.id} • Brand: ${p.brand} • Rating: ★ ${p.rating}/5</div>
        <div class="price" style="margin:10px 0">
          <span>${fmt(p.salePrice||p.price)}</span>
          ${p.salePrice?`<span class="price--old">${fmt(p.price)}</span>`:""}
        </div>
        <div style="margin:10px 0">
          <div class="muted" style="margin-bottom:6px">Size</div>
          ${p.sizes.map(s=>`<button class="btn btn--ghost size" data-v="${s}">${s}</button>`).join(" ")}
        </div>
        <div style="margin:10px 0">
          <div class="muted" style="margin-bottom:6px">Màu</div>
          ${p.colors.map(c=>`<button class="btn btn--ghost color" data-v="${c}">${c}</button>`).join(" ")}
        </div>
        <div class="qty" style="margin:10px 0">
          <button id="q-dec">−</button>
          <input id="q-val" type="number" value="1" min="1" />
          <button id="q-inc">+</button>
        </div>
        <div style="display:flex;gap:10px">
          <button id="btn-add" class="btn">Thêm vào giỏ</button>
          <a class="btn btn--ghost" href="#/cart">Xem giỏ hàng</a>
        </div>
        <hr/>
        <p>${p.desc}</p>
        <ul>
          <li>Đổi trả 7 ngày</li>
          <li>Bảo hành 6 tháng</li>
          <li>Giao nhanh nội thành</li>
        </ul>
      </div>
    </section>
  `;
}
function bindProductPage(slug){
  const p = PRODUCTS.find(x=>x.slug===slug); if(!p) return;
  let size = p.sizes[0], color = p.colors[0];
  $$(".size").forEach(b=>b.addEventListener("click", e=>{ size = +e.currentTarget.dataset.v; }));
  $$(".color").forEach(b=>b.addEventListener("click", e=>{ color = e.currentTarget.dataset.v; }));
  const q = $("#q-val"); $("#q-dec").onclick=()=>q.value=Math.max(1,(+q.value-1)); $("#q-inc").onclick=()=>q.value=(+q.value+1);
  $("#btn-add").onclick=()=> addToCart(p, +q.value, size, color);
}

function CartPage(){
  const items = loadCart();
  const sub = cartSubtotal();
  return `
    <section class="section">
      <h1>Giỏ hàng</h1>
      ${items.length===0 ? `<div class="empty">Giỏ hàng trống. <a href="#/shop">Mua sắm ngay</a></div>` : `
        <div>
          ${items.map(i=>`
            <div class="card" style="display:grid;grid-template-columns:100px 1fr auto;gap:12px;padding:10px;align-items:center">
              <img src="${i.image}" alt="${i.name}" style="width:100px;height:75px;object-fit:cover;border-radius:8px">
              <div>
                <div><strong>${i.name}</strong></div>
                <div class="muted">Size ${i.size} • Màu ${i.color}</div>
                <div class="muted">${fmt(i.price)} × 
                  <span class="qty">
                    <button data-id="${i.id}" class="dec">−</button>
                    <input value="${i.qty}" min="1" type="number" data-id="${i.id}" class="qty-inp">
                    <button data-id="${i.id}" class="inc">+</button>
                  </span>
                </div>
              </div>
              <div style="text-align:right">
                <div><strong>${fmt(i.price*i.qty)}</strong></div>
                <button data-id="${i.id}" class="btn btn--ghost rm">Xóa</button>
              </div>
            </div>
          `).join("")}
          <div class="section" style="display:grid;grid-template-columns:1fr 300px;gap:16px">
            <div></div>
            <div class="card" style="padding:12px">
              <div style="display:flex;justify-content:space-between"><span>Tạm tính</span><strong>${fmt(sub)}</strong></div>
              <div style="margin:10px 0;display:flex;gap:8px">
                <input class="input" id="coupon" placeholder="Nhập mã giảm giá (GIAY10)" />
                <button class="btn" id="apply">Áp dụng</button>
              </div>
              <div id="total-line" style="display:flex;justify-content:space-between">
                <span>Tổng</span><strong id="grand">${fmt(sub)}</strong>
              </div>
              <a href="#/checkout" class="btn" style="width:100%;margin-top:10px">Thanh toán</a>
            </div>
          </div>
        </div>
      `}
    </section>
  `;
}
function bindCart(){
  const items = loadCart();
  $$(".rm").forEach(b=>b.addEventListener("click", e=>{ removeFromCart(e.currentTarget.dataset.id); render(); }));
  $$(".inc").forEach(b=>b.addEventListener("click", e=>{ const id=e.currentTarget.dataset.id; const it=items.find(x=>x.id===id); setQty(id, (it.qty+1)); render();}));
  $$(".dec").forEach(b=>b.addEventListener("click", e=>{ const id=e.currentTarget.dataset.id; const it=items.find(x=>x.id===id); setQty(id, Math.max(1,it.qty-1)); render();}));
  $$(".qty-inp").forEach(inp=>inp.addEventListener("change", e=>{ const id=e.currentTarget.dataset.id; setQty(id, +e.currentTarget.value||1); render(); }));
  $("#apply")?.addEventListener("click", ()=>{
    const code = ($("#coupon")?.value||"").trim().toUpperCase();
    const sub = cartSubtotal();
    const grand = $("#grand");
    if(code==="GIAY10"){ grand.textContent = fmt(Math.round(sub*0.9)); alert("Áp dụng giảm 10% thành công!"); }
    else { grand.textContent = fmt(sub); alert("Mã không hợp lệ."); }
  });
}

function CheckoutPage(){
  const items = loadCart();
  if(items.length===0) return `<section class="section empty">Giỏ hàng trống. <a href="#/shop">Mua ngay</a></section>`;
  const sub = cartSubtotal();
  return `
    <section class="section grid-2">
      <div>
        <h1>Thanh toán</h1>
        <form id="checkout">
          <div class="grid-2">
            <input class="input" placeholder="Họ tên" required>
            <input class="input" placeholder="Số điện thoại" required>
          </div>
          <input class="input" placeholder="Địa chỉ giao hàng" required style="margin-top:8px">
          <div class="grid-2" style="margin-top:8px">
            <input class="input" placeholder="Tỉnh/Thành" required>
            <input class="input" placeholder="Quận/Huyện" required>
          </div>
          <select class="select" style="margin-top:8px">
            <option>Thanh toán khi nhận hàng (COD)</option>
            <option>VNPay (mô phỏng)</option>
            <option>MoMo (mô phỏng)</option>
          </select>
          <button class="btn" style="margin-top:12px">Xác nhận đơn hàng</button>
        </form>
      </div>
      <div>
        <div class="card" style="padding:12px">
          <h3>Đơn hàng</h3>
          ${items.map(i=>`<div style="display:flex;justify-content:space-between"><span>${i.name} × ${i.qty}</span><strong>${fmt(i.price*i.qty)}</strong></div>`).join("")}
          <hr/>
          <div style="display:flex;justify-content:space-between"><span>Tổng</span><strong>${fmt(sub)}</strong></div>
        </div>
      </div>
    </section>
  `;
}
function bindCheckout(){
  $("#checkout")?.addEventListener("submit", (e)=>{
    e.preventDefault();
    localStorage.removeItem(CART_KEY);
    updateCartCount();
    alert("Đặt hàng thành công! Cảm ơn bạn đã mua sắm.");
    location.hash = "";
  });
}

// Components
function card(p){
  return `
    <div class="card">
      <a href="#/p/${p.slug}">
        <img class="card__img" src="${p.image}" alt="${p.name}">
      </a>
      <div class="card__body">
        <div class="muted" style="font-size:12px">${p.brand} • ${p.category}</div>
        <a href="#/p/${p.slug}" style="text-decoration:none;color:inherit"><strong>${p.name}</strong></a>
        <div class="price" style="margin:6px 0">
          <span>${fmt(p.salePrice||p.price)}</span>
          ${p.salePrice?`<span class="price--old">${fmt(p.price)}</span>`:""}
        </div>
        <button class="btn btn-buy" data-id="${p.id}">Thêm vào giỏ</button>
      </div>
    </div>
  `;
}