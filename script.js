// عناصر التنقل والأقسام
const btnExplain = document.getElementById("btn-explain");
const btnStore = document.getElementById("btn-store");
const sectionExplain = document.getElementById("section-explain");
const sectionStore = document.getElementById("section-store");
const productDetail = document.getElementById("product-detail");

btnExplain.onclick = () => {
  sectionExplain.classList.add("active");
  sectionStore.classList.remove("active");
  productDetail.classList.remove("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
};

btnStore.onclick = () => {
  sectionExplain.classList.remove("active");
  sectionStore.classList.add("active");
  productDetail.classList.remove("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
};

// بيانات المنتجات
const productData = [
  {
    title: "لوقو حرف",
    price: 9,
    desc: "تصميم لوقو احترافي حسب طلبك.",
    img: "LOGO S.png",
    examples: ["AT-Recovered.png", "rf-Recovered-Recovered.png"]
  },
  {
    title: "بنر",
    price: 10,
    desc: "بنر مميز لتزيين سيرفرك أو قناتك.",
    img: "bnr.png",
    examples: ["bnr1.png", "bnr2.png"]
  },
  {
    title: "خط",
    price: 4,
    desc: "خط سيرفر ديسكورد.",
    img: "خط.png",
    examples: ["font1.png", "font2.png"]
  },
  {
    title: "برمجة سيرفر",
    price: 10,
    desc: "إعداد سيرفر ديسكورد كامل ومخصص.",
    img: "برمجه.png",
    examples: ["code1.png", "code2.png"]
  },
  {
    title: "بكج",
    price: 17,
    desc: "عرض يشمل لوقو + بنر + خط.",
    img: "بكج.png",
    examples: ["pack1.png", "pack2.png"]
  },
  {
    title: "تطوير",
    price: 8,
    desc: "تحسين وتطوير سيرفرك.",
    img: "تطوير.png",
    examples: ["dev1.png", "dev2.png"]
  },
  {
    title: "ثمبنيل",
    price: 7,
    desc: "تصميم صورة مصغرة مميزة لفيديوهاتك.",
    img: "ثمبنيل.png",
    examples: ["tmp1.png", "tmp.png"]
  }
];

// بناء بطاقات المنتجات ديناميكياً
const list = document.getElementById("product-list");

productData.forEach((p, index) => {
  const card = document.createElement("article");
  card.className = "product";
  card.setAttribute("data-index", index);
  card.innerHTML = `
    <img src="${p.img}" alt="${p.title}" loading="lazy">
    <div class="title-row">
      <div class="title">${p.title}</div>
      <span class="badge">$${p.price}</span>
    </div>
  `;
  list.appendChild(card);
});

// مراقبة الظهور للأنيميشن
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("is-visible");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".product").forEach(el => observer.observe(el));

// تفاصيل المنتج
const backToStoreBtn = document.getElementById("back-to-store");
const detailImage = document.getElementById("detail-image");
const detailTitle = document.getElementById("detail-title");
const detailDescription = document.getElementById("detail-description");
const detailBadge = document.getElementById("detail-badge");
const example1 = document.getElementById("example1");
const example2 = document.getElementById("example2");

document.querySelectorAll(".product").forEach(card => {
  card.addEventListener("click", () => {
    const index = parseInt(card.getAttribute("data-index"), 10);
    const data = productData[index];

    sectionStore.classList.remove("active");
    productDetail.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });

    detailImage.src = data.img;
    detailTitle.textContent = `${data.title} — $${data.price}`;
    detailBadge.textContent = `$${data.price}`;
    detailDescription.textContent = data.desc;

    example1.src = data.examples[0] || "";
    example2.src = data.examples[1] || "";
  });
});

backToStoreBtn.onclick = () => {
  productDetail.classList.remove("active");
  sectionStore.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
};
