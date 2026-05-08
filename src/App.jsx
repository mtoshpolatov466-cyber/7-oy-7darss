// function ProductCard({ name, price, image, inStock }) {
//   return (
//     <div
//       style={{
//         border: "1px solid #ccc",
//         borderRadius: "10px",
//         padding: "10px",
//         width: "200px",
//         textAlign: "center",
//       }}
//     >
//       <img
//         src={image}
//         alt={name}
//         style={{ width: "100%", height: "150px", objectFit: "cover" }}
//       />

//       <h3>Nomi: {name}</h3>
//       <p>Narxi: {price} so'm</p>

//       <p>{inStock ? "Mavjud " : "Tugagan "}</p>
//     </div>
//   );
// }

// export default ProductCard;
// 1-topshiriq bajarildi
// function ProductCard({ name, price, image, inStock }) {
//   return (
//     <div style={{ border: "1px solid gray", padding: "10px", width: "200px" }}>
//       <img
//         src={image}
//         alt={name}
//         style={{ width: "100%", height: "150px", objectFit: "cover" }}
//       />

//       <h3>Nomi: {name}</h3>
//       <p>Narxi: {price} so'm</p>
//       <p>{inStock ? "Mavjud" : "Mavjud emas"}</p>
//     </div>
//   );
// }

// function App() {
//   return (
//     <div style={{ display: "flex", gap: "20px" }}>
//       <ProductCard
//         name="iPhone 15"
//         price={12500000}
//         image="https://yandex.uz/images/search?text=telefon+suratlari&img_url=https%3A%2F%2Fwww.turktelekom.com.tr%2Ftt-blog%2FPublishingImages%2FBanner%2F1170x436-3-ad%25C4%25B1mda-ev-telefonu-ba%25C5%259Fvurusu.webp&pos=4&rpt=simage&stype=image&lr=10336&parent-reqid=1778251337874526-7877208930971891804-balancer-l7leveler-kubr-yp-vla-113-BAL&source=serp"
//         inStock={true}
//       />

//       <ProductCard
//         name="Samsung Galaxy S24"
//         price={9800000}
//         image="https://yandex.uz/images/search?pos=9&from=tabbar&img_url=https%3A%2F%2Fmobile-center.ru%2Fcenter%2Fiblock%2F172%2Fmci37bhhqsqo3vy97fmbg7v08makmdva%2Fsmartfon_samsung_galaxy_s23_ultra_12_gb_1_tb_zelyenyy_detail.png&text=telefon+suratlari&rpt=simage&lr=10336"
//         inStock={false}
//       />

//       <ProductCard
//         name="Xiaomi 14"
//         price={7600000}
//         image="https://yandex.uz/images/search?pos=6&from=tabbar&img_url=https%3A%2F%2Fmaxxstore.ru%2Fimages%2Fgoods%2Fimg1677374396218.jpg&text=telefon+suratlari&rpt=simage&lr=10336"
//         inStock={true}
//       />
//     </div>
//   );
// }

// export default App;
// 2-topshiriq bajarildi
// function ProductCard({ name, price, image, inStock }) {
//   return (
//     <div style={{ border: "1px solid #ddd", padding: "15px", width: "200px" }}>
//       <img src={image} alt={name} width="100%" />

//       <h3>{name}</h3>

//       <p>{price.toLocaleString()} so'm</p>

//       {/* Shartli render */}
//       <p style={{ color: inStock ? "green" : "red", fontWeight: "bold" }}>
//         {inStock ? "✅ Mavjud" : "❌ Tugagan"}
//       </p>
//     </div>
//   );
// }

// export default ProductCard;bn 
// 3-topshiriq-bajarildi
