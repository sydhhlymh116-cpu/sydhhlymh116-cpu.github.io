const PRODUCTS = [
 {id:"zenbook14",brand:"ASUS",name:"Zenbook 14 OLED",price:64900000,category:"professional",badge:"انتخاب ویژه",tone:"tone-lilac",cpu:"Core Ultra 5",ram:"16GB",storage:"512GB SSD",display:"14 اینچ OLED",gpu:"Intel Arc",description:"لپ‌تاپی سبک و خوش‌ساخت با نمایشگر OLED؛ مناسب کارهای روزمره حرفه‌ای، برنامه‌نویسی و تولید محتوا."},
 {id:"ideapad5",brand:"LENOVO",name:"IdeaPad Slim 5",price:48800000,category:"student",badge:"ارزش خرید",tone:"tone-mint",cpu:"Core i5",ram:"16GB",storage:"512GB SSD",display:"15.6 اینچ FHD",gpu:"Intel Iris Xe",description:"گزینه‌ای متعادل برای تحصیل، کارهای اداری و استفاده روزمره؛ ترکیبی از وزن مناسب و عملکرد قابل اتکا."},
 {id:"macbookair",brand:"APPLE",name:"MacBook Air M3",price:89500000,category:"professional",badge:"پریمیوم",tone:"tone-sand",cpu:"Apple M3",ram:"16GB",storage:"512GB SSD",display:"13.6 اینچ Retina",gpu:"8-Core GPU",description:"طراحی باریک، شارژدهی مناسب و عملکرد روان برای کاربرانی که یک تجربه پریمیوم و قابل حمل می‌خواهند."},
 {id:"katana15",brand:"MSI",name:"Katana 15 Gaming",price:92800000,category:"gaming",badge:"قدرت گیمینگ",tone:"tone-blue",cpu:"Core i7",ram:"16GB",storage:"1TB SSD",display:"15.6 اینچ 144Hz",gpu:"RTX 4060",description:"یک انتخاب قدرتمند برای بازی و کارهای گرافیکی؛ نمایشگر سریع و گرافیک مجزا برای تجربه‌ای جدی‌تر."},
 {id:"victus15",brand:"HP",name:"Victus 15",price:76900000,category:"gaming",badge:"محبوب گیمرها",tone:"tone-lilac",cpu:"Ryzen 7",ram:"16GB",storage:"512GB SSD",display:"15.6 اینچ 144Hz",gpu:"RTX 4050",description:"لپ‌تاپ گیمینگ متعادل برای بازی، تدوین سبک و کارهای سنگین‌تر؛ با طراحی ساده و سخت‌افزار توانمند."},
 {id:"aspire5",brand:"ACER",name:"Aspire 5",price:39900000,category:"student",badge:"اقتصادی",tone:"tone-mint",cpu:"Core i5",ram:"8GB",storage:"512GB SSD",display:"15.6 اینچ FHD",gpu:"Intel UHD",description:"گزینه‌ای اقتصادی و کاربردی برای کلاس آنلاین، وب‌گردی، امور اداری و کارهای سبک دانشجویی."},
 {id:"dellxps13",brand:"DELL",name:"XPS 13",price:104000000,category:"professional",badge:"طراحی ممتاز",tone:"tone-sand",cpu:"Core Ultra 7",ram:"16GB",storage:"512GB SSD",display:"13.4 اینچ",gpu:"Intel Arc",description:"بدنه جمع‌وجور و کیفیت ساخت ممتاز برای مدیران، طراحان و افرادی که دستگاهی حرفه‌ای و قابل حمل می‌خواهند."},
 {id:"tufgaming",brand:"ASUS",name:"TUF Gaming A15",price:87500000,category:"gaming",badge:"مقاوم و سریع",tone:"tone-blue",cpu:"Ryzen 7",ram:"16GB",storage:"1TB SSD",display:"15.6 اینچ 144Hz",gpu:"RTX 4060",description:"لپ‌تاپی جان‌سخت با گرافیک قدرتمند برای بازی و تولید محتوا؛ مناسب کسانی که به عملکرد بالا نیاز دارند."}
];
const money = value => new Intl.NumberFormat("fa-IR").format(value) + " تومان";
const readCart = () => { try { return JSON.parse(localStorage.getItem("nova-laptop-cart") || "{}"); } catch (e) { return {}; } };
const saveCart = cart => { localStorage.setItem("nova-laptop-cart", JSON.stringify(cart)); updateCartCount(); };
const getProduct = id => PRODUCTS.find(p => p.id === id);
const categoryLabel = category => ({student:"دانشجویی",professional:"حرفه‌ای",gaming:"گیمینگ"}[category] || "منتخب");
function productCard(p) {
 return '<article class="product-card"><span class="product-badge">' + p.badge + '</span><button class="product-view" data-view="' + p.id + '" aria-label="مشاهده جزئیات">↗</button><a class="product-art ' + p.tone + '" href="product.html?id=' + p.id + '"><img src="assets/laptop.svg" alt="لپ‌تاپ ' + p.name + '" loading="lazy"></a><div class="product-info"><span class="product-brand">' + p.brand + ' · ' + categoryLabel(p.category) + '</span><h3><a href="product.html?id=' + p.id + '">' + p.name + '</a></h3><div class="product-specs"><span>' + p.ram + ' RAM</span><span>' + p.storage + '</span><span>' + p.gpu + '</span></div><div class="product-bottom"><div class="product-price">' + money(p.price) + '<small>قیمت نمونه</small></div><button class="add-btn" data-add-cart="' + p.id + '" aria-label="افزودن به سبد خرید">+</button></div></div></article>';
}
function renderShell() {
 const header = document.getElementById("site-header");
 if (header) {
  const current = location.pathname.split("/").pop() || "index.html";
  header.innerHTML = '<header class="site-header"><div class="container header-inner"><a class="brand" href="index.html"><span class="brand-mark">N</span><span class="brand-name">NOVA<small>LAPTOP STORE</small></span></a><nav class="main-nav" id="main-nav"><a href="index.html" data-page="index.html">خانه</a><a href="products.html" data-page="products.html">محصولات</a><a href="about.html" data-page="about.html">درباره ما</a><a href="contact.html" data-page="contact.html">تماس با ما</a></nav><div class="header-actions"><button class="icon-btn mobile-menu-btn" id="mobile-menu" aria-label="باز کردن منو">☰</button><button class="icon-btn" id="theme-toggle" aria-label="تغییر تم" title="تغییر تم روشن و تاریک">☼</button><a class="icon-btn" href="cart.html" aria-label="سبد خرید">⌑<span class="cart-count" id="cart-count">۰</span></a></div></div></header>';
  const active = header.querySelector('[data-page="' + current + '"]');
  if (active) active.classList.add("active");
 }
 const footer = document.getElementById("site-footer");
 if (footer) footer.innerHTML = '<footer class="site-footer"><div class="container"><div class="footer-grid"><div><a class="brand footer-brand" href="index.html"><span class="brand-mark">N</span><span class="brand-name">NOVA<small>LAPTOP STORE</small></span></a><p class="footer-description">انتخابی هوشمند برای قدم بعدی تو. مشخصات را مقایسه کن و لپ‌تاپ مناسب خودت را پیدا کن.</p></div><div class="footer-column"><h4>دسترسی سریع</h4><a href="index.html">صفحه اصلی</a><a href="products.html">همه محصولات</a><a href="cart.html">سبد خرید</a></div><div class="footer-column"><h4>اطلاعات</h4><a href="about.html">درباره نوا</a><a href="contact.html">تماس با ما</a><a href="products.html?category=gaming">لپ‌تاپ گیمینگ</a></div><div class="footer-column"><h4>یک نکته مهم</h4><p>این وب‌سایت نمونه نمایشی است. قیمت‌ها و اطلاعات محصولات برای نمایش قابلیت‌های فروشگاه درج شده‌اند.</p></div></div><div class="footer-bottom"><span>© 2026 NOVA LAPTOP · تمام حقوق محفوظ است.</span><span class="footer-note">Designed with care · Built for ideas</span></div></div></footer>';
}
function applyTheme(theme) {
 document.documentElement.dataset.theme = theme;
 localStorage.setItem("nova-laptop-theme", theme);
 const btn = document.getElementById("theme-toggle");
 if (btn) { btn.textContent = theme === "dark" ? "☀" : "☾"; btn.title = theme === "dark" ? "فعال کردن تم روشن" : "فعال کردن تم تاریک"; }
}
function updateCartCount() {
 const badge = document.getElementById("cart-count");
 if (!badge) return;
 const count = Object.values(readCart()).reduce((sum, qty) => sum + Number(qty), 0);
 badge.textContent = new Intl.NumberFormat("fa-IR").format(count);
}
function addToCart(id, qty) {
 const p = getProduct(id);
 if (!p) return;
 const cart = readCart();
 cart[id] = (Number(cart[id]) || 0) + (Number(qty) || 1);
 saveCart(cart);
 toast("به سبد خرید اضافه شد");
}
function toast(message) {
 let el = document.getElementById("nova-toast");
 if (!el) { el = document.createElement("div"); el.id = "nova-toast"; el.className = "nova-toast"; document.body.appendChild(el); }
 el.textContent = message; el.classList.add("show");
 clearTimeout(window.novaToastTimer);
 window.novaToastTimer = setTimeout(() => el.classList.remove("show"), 2100);
}
function renderFeatured() {
 const node = document.getElementById("featured-products");
 if (node) node.innerHTML = PRODUCTS.slice(0,4).map(productCard).join("");
}
function renderCatalog() {
 const node = document.getElementById("all-products");
 if (!node) return;
 const search = document.getElementById("product-search");
 const sort = document.getElementById("product-sort");
 const count = document.getElementById("catalog-count");
 const empty = document.getElementById("empty-products");
 let category = new URLSearchParams(location.search).get("category") || "all";
 if (!["all","student","professional","gaming"].includes(category)) category = "all";
 const chips = Array.from(document.querySelectorAll("[data-category]"));
 function draw() {
  let list = PRODUCTS.filter(p => (category === "all" || p.category === category) && (p.name + " " + p.brand + " " + p.cpu).toLowerCase().includes((search.value || "").trim().toLowerCase()));
  if (sort.value === "price-low") list.sort((a,b) => a.price-b.price);
  if (sort.value === "price-high") list.sort((a,b) => b.price-a.price);
  if (sort.value === "name") list.sort((a,b) => a.name.localeCompare(b.name));
  node.innerHTML = list.map(productCard).join("");
  count.textContent = new Intl.NumberFormat("fa-IR").format(list.length) + " محصول";
  empty.classList.toggle("hidden", list.length > 0);
 }
 chips.forEach(chip => { chip.classList.toggle("active", chip.dataset.category === category); chip.addEventListener("click", () => { category = chip.dataset.category; chips.forEach(c => c.classList.toggle("active", c === chip)); draw(); }); });
 search.addEventListener("input", draw); sort.addEventListener("change", draw); draw();
}
function renderDetail() {
 const node = document.getElementById("product-detail");
 if (!node) return;
 const id = new URLSearchParams(location.search).get("id");
 const p = getProduct(id) || PRODUCTS[0];
 document.title = p.name + " | NOVA LAPTOP";
 node.innerHTML = '<div class="detail-art ' + p.tone + '"><img src="assets/laptop.svg" alt="لپ‌تاپ ' + p.name + '"></div><div class="detail-info"><span class="product-brand">' + p.brand + ' · ' + categoryLabel(p.category) + '</span><h1>' + p.name + '</h1><p class="detail-description">' + p.description + '</p><div class="detail-price">' + money(p.price) + ' <small>قیمت نمونه</small></div><div class="spec-table"><div class="spec-row"><span>پردازنده</span><b>' + p.cpu + '</b></div><div class="spec-row"><span>حافظه رم</span><b>' + p.ram + '</b></div><div class="spec-row"><span>حافظه داخلی</span><b>' + p.storage + '</b></div><div class="spec-row"><span>نمایشگر</span><b>' + p.display + '</b></div><div class="spec-row"><span>گرافیک</span><b>' + p.gpu + '</b></div></div><div class="buy-row"><div class="qty-control"><button id="qty-minus" aria-label="کم کردن تعداد">−</button><strong id="detail-qty">۱</strong><button id="qty-plus" aria-label="زیاد کردن تعداد">+</button></div><button class="btn btn-primary" id="detail-add">افزودن به سبد خرید <span>←</span></button></div><p class="section-subtitle">اطلاعات این محصول نمونه است و پیش از خرید واقعی باید بررسی شود.</p></div>';
 let qty = 1;
 const updateQty = () => { document.getElementById("detail-qty").textContent = new Intl.NumberFormat("fa-IR").format(qty); };
 document.getElementById("qty-minus").addEventListener("click", () => { qty = Math.max(1,qty-1); updateQty(); });
 document.getElementById("qty-plus").addEventListener("click", () => { qty = Math.min(10,qty+1); updateQty(); });
 document.getElementById("detail-add").addEventListener("click", () => addToCart(p.id,qty));
 const related = document.getElementById("related-products");
 if (related) related.innerHTML = PRODUCTS.filter(x => x.id !== p.id).slice(0,4).map(productCard).join("");
}
function renderCart() {
 const root = document.getElementById("cart-content");
 if (!root) return;
 const cart = readCart();
 const entries = Object.keys(cart).map(id => ({product:getProduct(id),qty:Number(cart[id])})).filter(x => x.product && x.qty > 0);
 if (!entries.length) { root.innerHTML = '<div class="empty-cart"><div class="empty-icon">⌑</div><h2>سبد خریدت هنوز خالی است</h2><p>از میان محصولات نوا، انتخاب مورد علاقه‌ات را پیدا کن.</p><a class="btn btn-primary" href="products.html">مشاهده محصولات</a></div>'; return; }
 const subtotal = entries.reduce((sum,x) => sum + x.product.price*x.qty,0);
 root.innerHTML = '<div class="cart-layout"><div class="cart-items">' + entries.map(x => '<article class="cart-item"><div class="cart-thumb ' + x.product.tone + '"><img src="assets/laptop.svg" alt=""></div><div><h3><a href="product.html?id=' + x.product.id + '">' + x.product.name + '</a></h3><p>' + x.product.brand + ' · ' + x.product.ram + ' · ' + x.product.storage + '</p><div class="cart-item-actions"><div class="qty-control"><button data-qty="-1" data-id="' + x.product.id + '">−</button><strong>' + new Intl.NumberFormat("fa-IR").format(x.qty) + '</strong><button data-qty="1" data-id="' + x.product.id + '">+</button></div><button class="remove-btn" data-remove="' + x.product.id + '">حذف</button></div></div><div class="cart-item-price">' + money(x.product.price*x.qty) + '</div></article>').join("") + '</div><aside class="summary-card"><h2>خلاصه سفارش</h2><div class="summary-line"><span>تعداد کالا</span><b>' + new Intl.NumberFormat("fa-IR").format(entries.reduce((s,x)=>s+x.qty,0)) + '</b></div><div class="summary-line"><span>جمع محصولات</span><b>' + money(subtotal) + '</b></div><div class="summary-line"><span>هزینه ارسال</span><b>محاسبه در مرحله بعد</b></div><div class="summary-line total"><span>مبلغ کالاها</span><b>' + money(subtotal) + '</b></div><a class="btn btn-primary" href="checkout.html">ادامه و ثبت اطلاعات <span>←</span></a><p class="section-subtitle">قیمت‌ها نمونه و پرداخت در این نسخه غیرفعال است.</p></aside></div>';
 root.querySelectorAll("[data-qty]").forEach(btn => btn.addEventListener("click", () => { const c = readCart(); const id = btn.dataset.id; c[id] = Math.max(0,(Number(c[id])||0)+Number(btn.dataset.qty)); if (!c[id]) delete c[id]; saveCart(c); renderCart(); }));
 root.querySelectorAll("[data-remove]").forEach(btn => btn.addEventListener("click", () => { const c=readCart(); delete c[btn.dataset.remove]; saveCart(c); renderCart(); }));
}
function renderCheckout() {
 const root = document.getElementById("checkout-content");
 if (!root) return;
 const entries = Object.entries(readCart()).map(([id,qty]) => ({product:getProduct(id),qty:Number(qty)})).filter(x => x.product && x.qty>0);
 if (!entries.length) { root.innerHTML = '<div class="empty-cart"><h2>سبد خرید خالی است</h2><p>برای ادامه ابتدا محصولی انتخاب کن.</p><a class="btn btn-primary" href="products.html">رفتن به محصولات</a></div>'; return; }
 const total = entries.reduce((s,x)=>s+x.product.price*x.qty,0);
 root.innerHTML = '<div class="checkout-layout"><form class="checkout-form" id="checkout-form"><h2>اطلاعات تحویل سفارش</h2><div class="form-grid"><label>نام و نام خانوادگی<input name="fullName" required autocomplete="name" placeholder="نام کامل"></label><label>شماره تماس<input name="phone" required inputmode="tel" placeholder="09xxxxxxxxx"></label><label class="form-span">استان و شهر<input name="city" required placeholder="مثلاً بوشهر، برازجان"></label><label class="form-span">نشانی کامل<textarea name="address" rows="3" required placeholder="خیابان، کوچه، پلاک و واحد"></textarea></label><label>کد پستی<input name="postal" inputmode="numeric" placeholder="اختیاری"></label><label>روش پرداخت<select name="payment"><option>پرداخت آنلاین (دمو)</option><option>پرداخت هنگام تحویل (دمو)</option></select></label></div><button class="btn btn-primary" type="submit">ثبت آزمایشی سفارش <span>←</span></button></form><aside class="summary-card checkout-summary"><h2>مرور سفارش</h2>' + entries.map(x=>'<div class="summary-product"><span>'+x.product.name+' × '+new Intl.NumberFormat("fa-IR").format(x.qty)+'</span><b>'+money(x.product.price*x.qty)+'</b></div>').join("") + '<div class="summary-line total"><span>جمع کل کالاها</span><b>'+money(total)+'</b></div><p class="section-subtitle">این مرحله فقط نمایشی است و هیچ پرداخت واقعی انجام نمی‌شود.</p></aside></div>';
 document.getElementById("checkout-form").addEventListener("submit",event => { event.preventDefault(); localStorage.removeItem("nova-laptop-cart"); updateCartCount(); root.innerHTML = '<div class="success-panel"><div class="success-icon">✓</div><span class="eyebrow">ثبت آزمایشی انجام شد</span><h2>ممنون از انتخابت!</h2><p>سفارش نمایشی تو با موفقیت ثبت شد. برای فعال‌سازی سفارش واقعی باید سامانه فروش و پرداخت به سایت متصل شود.</p><a class="btn btn-primary" href="products.html">بازگشت به فروشگاه</a></div>'; });
}
function bindGlobalEvents() {
 const toggle = document.getElementById("theme-toggle");
 if (toggle) toggle.addEventListener("click", () => applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
 const menu = document.getElementById("mobile-menu");
 if (menu) menu.addEventListener("click", () => document.getElementById("main-nav").classList.toggle("open"));
 document.addEventListener("click", event => {
  const add = event.target.closest("[data-add-cart]");
  if (add) addToCart(add.dataset.addCart,1);
  const view = event.target.closest("[data-view]");
  if (view) location.href = "product.html?id=" + view.dataset.view;
 });
 const contact = document.getElementById("contact-form");
 if (contact) contact.addEventListener("submit",event => { event.preventDefault(); document.getElementById("contact-feedback").textContent = "پیام شما در این نسخه نمایشی ثبت یا ارسال نمی‌شود؛ اتصال سرور لازم است."; contact.reset(); });
}
document.addEventListener("DOMContentLoaded", () => {
 renderShell();
 const savedTheme = localStorage.getItem("nova-laptop-theme") || "dark";
 applyTheme(savedTheme);
 updateCartCount();
 bindGlobalEvents();
 renderFeatured();
 renderCatalog();
 renderDetail();
 renderCart();
 renderCheckout();
});