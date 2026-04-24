// src/components/Gallery.jsx
import React, { useState, useEffect } from 'react';
import { fetchPhotos } from '../api/photosApi'; // Імпортуємо нашу функцію запиту

const Gallery = () => {
  // 1. Створюємо стани для даних, завантаження та поточної сторінки
  const [photos, setPhotos] = useState([]);      // Масив фотографій
  const [loading, setLoading] = useState(false);  // Статус "завантажується..."
  const [page, setPage] = useState(1);            // Номер сторінки (починаємо з 1)

  // 2. useEffect викликається при зміні значення page
  useEffect(() => {
    const loadGallery = async () => {
      setLoading(true); // Вмикаємо індикатор завантаження
      const data = await fetchPhotos(page, 4); // Викликаємо API (4 фото на сторінку)
      setPhotos(data); // Зберігаємо отримані фото в стан
      setLoading(false); // Вимикаємо індикатор завантаження
    };

    loadGallery();
  }, [page]); // Масив залежностей: useEffect спрацює кожного разу, коли зміниться page

  // 3. Функції для перемикання сторінок
  const handleNext = () => setPage((prev) => prev + 1);
  const handlePrev = () => {
    if (page > 1) {
      setPage((prev) => prev - 1);
    }
  };

  return (
    <div style={styles.container}>
      <h1>Галерея (Сторінка {page})</h1>

      {/* Показуємо напис, якщо дані ще вантажаться */}
      {loading && <h2>Завантаження...</h2>}

      {/* Вивід списку зображень */}
      {!loading && (
        <div style={styles.grid}>
          {photos.map((photo) => (
            <div key={photo.id} style={styles.card}>
              <img 
                src={photo.download_url} 
                alt={photo.author} 
                style={styles.image} 
              />
              <p style={styles.author}><strong>Автор:</strong> {photo.author}</p>
            </div>
          ))}
        </div>
      )}

      {/* Кнопки навігації */}
      <div style={styles.pagination}>
        <button 
          onClick={handlePrev} 
          disabled={page === 1 || loading}
          style={styles.button}
        >
          Попередні
        </button>
        
        <span style={styles.pageIndicator}>{page}</span>

        <button 
          onClick={handleNext} 
          disabled={loading}
          style={styles.button}
        >
          Наступні
        </button>
      </div>
    </div>
  );
};

// Об'єкт зі стилями (базове оформлення)
const styles = {
  container: { padding: '20px', textAlign: 'center', fontFamily: 'sans-serif' },
  grid: { 
    display: 'flex', 
    flexWrap: 'wrap', 
    justifyContent: 'center', 
    gap: '20px',
    marginTop: '20px' 
  },
  card: { 
    border: '1px solid #ddd', 
    borderRadius: '10px', 
    padding: '10px', 
    width: '250px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
  },
  image: { width: '100%', height: '200px', objectFit: 'cover', borderRadius: '5px' },
  author: { marginTop: '10px', fontSize: '14px' },
  pagination: { marginTop: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px' },
  button: { padding: '10px 20px', cursor: 'pointer', fontSize: '16px' },
  pageIndicator: { fontSize: '18px', fontWeight: 'bold' }
};

export default Gallery;