// src/api/photosApi.js

/**
 * Функція для отримання списку фотографій
 * @param {number} page - Номер сторінки
 * @param {number} limit - Кількість елементів на сторінку
 */
export const fetchPhotos = async (page = 1, limit = 4) => {
  try {
    // Використовуємо fetch для запиту до API
    const response = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=${limit}`);
    
    // Перевірка на успішність запиту
    if (!response.ok) {
      throw new Error("Не вдалося завантажити дані з сервера");
    }
    
    // Перетворюємо відповідь у JSON-формат
    return await response.json();
  } catch (error) {
    console.error("Помилка API:", error);
    return []; // Повертаємо порожній масив, щоб додаток не "впав"
  }
};