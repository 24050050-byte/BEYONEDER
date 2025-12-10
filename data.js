// Dữ liệu mẫu
const BRANDS = ["AirFlex", "RunPro", "StreetOne", "CourtMax"];
const CATEGORIES = ["Nam", "Nữ", "Unisex", "Chạy bộ", "Bóng rổ", "Thời trang"];

const baseImg = "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop";

const PRODUCTS = Array.from({length:24}).map((_, i) => {
  const brand = BRANDS[i % BRANDS.length];
  const category = CATEGORIES[i % CATEGORIES.length];
  const price = 650000 + (i % 6) * 150000;
  const sale = i % 4 === 0 ? price - 80000 : null;
  return {
    id: "p"+(i+1),
    slug: "giay-"+(i+1),
    name: `Giày ${brand} ${i+1}`,
    brand, category,
    price, salePrice: sale,
    stock: 5 + (i % 7) * 3,
    rating: (3.8 + (i % 10) * 0.1).toFixed(1),
    colors: ["Đen","Trắng", i%3===0?"Xanh":"Đỏ"],
    sizes: [38,39,40,41,42,43],
    image: baseImg,
    desc: "Giày êm ái, thoáng khí, phù hợp đi chơi, chạy bộ. Đế bám, hỗ trợ bàn chân."
  };
});