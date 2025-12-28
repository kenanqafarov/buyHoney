// HomePage.jsx
import React from 'react';
import Header from '../components/Header'; // Header komponentini import et
import '../styles/PageStyles/homepage.css';

const HomePage = () => {
  const honeys = [
    { id: 1, price: "45", type: "Dağ Balı", weight: "1 kg", origin: "Təbii çiçək", city: "Şəki", img: "https://www.shutterstock.com/image-photo/natural-organic-honey-glass-jar-600nw-2473679669.jpg" },
    { id: 2, price: "60", type: "Yabanı Bal", weight: "1 kg", origin: "Meşə çiçəkləri", city: "Qax", img: "https://thepaharilife.com/cdn/shop/products/wildforesthoney_530x@2x.jpg?v=1672661365" },
    { id: 3, price: "35", type: "Çiçək Balı", weight: "500 q", origin: "Çöl çiçəkləri", city: "Bakı", img: "https://www.shutterstock.com/image-photo/image-shows-bee-on-flower-600nw-2488384057.jpg" },
    { id: 4, price: "80", type: "Premium Petek Balı", weight: "1 kg", origin: "Yüksək dağ", city: "Lerik", img: "https://www.shutterstock.com/shutterstock/photos/2664188281/display_1500/stock-photo-yak-n-ekim-tabakta-petek-bal-close-up-photo-of-turkish-honey-on-a-plate-2664188281.jpg" },
    { id: 5, price: "55", type: "Akasiya Balı", weight: "1 kg", origin: "Akasiya ağacları", city: "Gəncə", img: "https://www.shutterstock.com/shutterstock/photos/1755858692/display_1500/stock-photo-white-acacia-honey-jar-flowers-green-leaf-on-wooden-background-spring-acacia-white-flowers-1755858692.jpg" },
    { id: 6, price: "70", type: "Manuka Stil Bal", weight: "500 q", origin: "Xüsusi bitkilər", city: "Bakı", img: "https://retaildesignblog.net/wp-content/uploads/2025/09/Health-Mel-Manuka-Honey-by-Onfire-Design-02-780x520.jpg" },
  ];

  return (
    <div>
      <Header /> {/* Header komponenti */}

      {/* Hero Section */}
      <section className="hero">
        <h1>Təbii və Saf Bal</h1>
        <p>Azərbaycanın ən keyfiyyətli, orqanik ballarını birbaşa arıçıdan alın. Təzə, təbii və dadlı!</p>
        <button className="hero-btn">Bütün məhsullara bax</button>
      </section>

      {/* Filter Section */}
      <section className="filter-section">
        <div className="filter-box">
          <select><option>Bal növü</option><option>Çiçək</option><option>Dağ</option><option>Petek</option></select>
          <select><option>Şəhər</option><option>Bakı</option><option>Gəncə</option><option>Şəki</option></select>
          <input type="number" placeholder="Qiymət, min." />
          <input type="number" placeholder="Qiymət, maks." />
          <select><option>Çəki</option><option>500 q</option><option>1 kg</option></select>
          <button className="show-ads-btn">Axtar</button>
        </div>
      </section>

      {/* Premium Products */}
      <main className="content">
        <h2>PREMİUM BALLAR</h2>
        <div className="ads-grid">
          {honeys.map(honey => (
            <div key={honey.id} className="ad-card">
              <img src={honey.img} alt={honey.type} />
              <div className="ad-info">
                <div className="price">{honey.price} ₼</div>
                <div className="type">{honey.type}</div>
                <div className="details">{honey.weight} • {honey.origin}</div>
                <div className="city-date">{honey.city} • Bu gün</div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default HomePage;