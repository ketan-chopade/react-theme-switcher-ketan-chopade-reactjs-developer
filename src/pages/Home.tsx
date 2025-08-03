import React, { useEffect, useState } from 'react';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
}

const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(setProducts)
      .catch(err => console.error('Fetch failed:', err));
  }, []);

  return (
    <main>
      <h2>Welcome</h2>
      <p>Here are some products from FakeStore API:</p>
      <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
        {products.slice(0, 6).map(prod => (
          <div key={prod.id} style={{
            border: '1px solid #ccc',
            borderRadius: '8px',
            padding: '1rem',
            background: '#fff'
          }}>
            <img src={prod.image} alt={prod.title} style={{ width: '100%', height: '150px', objectFit: 'contain' }} />
            <h3>{prod.title}</h3>
            <p>${prod.price}</p>
            <button>Buy</button>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Home;
