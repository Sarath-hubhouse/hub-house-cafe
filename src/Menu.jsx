import './Menu.css';
import { useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';

function Menu({ onBack }) {

  const [selectedContinental, setSelectedContinental] = useState('Burger');
  const [selectedChinese, setSelectedChinese] = useState('Chicken Fried Rice');
const [popupItem, setPopupItem] = useState(null);
  const continentalItems = [
    { name: 'Burger', category: 'Fast Food', image: '/menu-images/burger.png' },
    { name: 'HHC Special Pizza', category: 'Pizza', image: '/menu-images/pizza.png' },
    { name: 'Momos', category: 'Snacks', image: '/menu-images/momos.png' },
    { name: 'Alfredo Pasta', category: 'Pasta', image: '/menu-images/pasta.png' },
    { name: "Mojito's", category: 'Beverages', image: '/menu-images/mojito.png' },
    { name: 'Fresh Juice', category: 'Beverages', image: '/menu-images/juice.png' },
    { name: 'Maggie', category: 'Snacks', image: '/menu-images/maggie.png' },
    { name: 'Hot Beverages', category: 'Beverages', image: '/menu-images/coffee.png' }
  ];

  const chineseItems = [
    { name: 'Chicken Fried Rice', category: 'Chinese Cuisine', image: '/menu-images/chicken-fried-rice.png' },
    { name: 'Veg Fried Rice', category: 'Chinese Cuisine', image: '/menu-images/veg-fried-rice.png' },
    { name: 'Szechuan Fried Rice', category: 'Chinese Cuisine', image: '/menu-images/szechuan-fried-rice.png' },
    { name: 'Chicken Fried Noodles', category: 'Chinese Cuisine', image: '/menu-images/chicken-fried-noodles.png' },
    { name: 'Veg Fried Noodles', category: 'Chinese Cuisine', image: '/menu-images/veg-fried-noodles.png' },
    { name: 'Szechuan Fried Noodles', category: 'Chinese Cuisine', image: '/menu-images/szechuan-fried-noodles.png' }
  ];

  const continentalItem = continentalItems.find(
    item => item.name === selectedContinental
  );

  const chineseItem = chineseItems.find(
    item => item.name === selectedChinese
  );

  const renderFoodImage = (item) => (
  <div
    className="food-display"
    onClick={() => setPopupItem(item)}
  >
    <img src={item.image} alt={item.name} />
    <p>{item.category}</p>
    <h2>{item.name}</h2>
    <span className="view-food">TAP TO VIEW</span>
  </div>
);

  return (
    <main className="full-menu-page">

      <nav className="menu-navbar">
        <div className="logo">
          HUB<span>HOUSE</span>
          <small>CAFE</small>
        </div>

        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={18} /> BACK TO HOME
        </button>
      </nav>

      <section className="full-menu">

        <div className="full-menu-heading">
          <p>DISCOVER OUR TASTE</p>
          <h1>OUR <span>MENU</span></h1>
          <div className="gold-line"></div>
        </div>

        {/* CONTINENTAL FOODS */}

        <div className="menu-category">

          <h2 className="category-heading">CONTINENTAL FOODS</h2>

          <div className="full-menu-content">

            <div className="food-list">
              {continentalItems.map(item => (
                <button
                  key={item.name}
                  className={selectedContinental === item.name ? 'active-food' : ''}
                 onClick={() => {
  setSelectedContinental(item.name);
  setPopupItem(item);
}}
                >
                  {item.name}
                </button>
              ))}
            </div>

            {renderFoodImage(continentalItem)}

          </div>

        </div>

        {/* CHINESE CUISINE */}

        <div className="menu-category">

          <h2 className="category-heading">CHINESE CUISINE</h2>

          <div className="full-menu-content">

            <div className="food-list">
              {chineseItems.map(item => (
                <button
                  key={item.name}
                  className={selectedChinese === item.name ? 'active-food' : ''}
                  onClick={() => {
  setSelectedChinese(item.name);
  setPopupItem(item);
}}
                >
                  {item.name}
                </button>
              ))}
            </div>

            {renderFoodImage(chineseItem)}

          </div>

        </div>

      </section>
      {popupItem && (
  <div
    className="food-popup-overlay"
    onClick={() => setPopupItem(null)}
  >
    <div
      className="food-popup"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className="popup-close"
        onClick={() => setPopupItem(null)}
      >
        <X size={22} />
      </button>

      <img src={popupItem.image} alt={popupItem.name} />

      <p>{popupItem.category}</p>
      <h2>{popupItem.name}</h2>

      <div className="popup-gold-line"></div>
    </div>
  </div>
)}

    </main>
  );
}

export default Menu;