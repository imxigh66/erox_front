import React, { useState, useEffect } from 'react';
import './Banner.css'; // Стили для баннера
 // Замените путь к изображениям
import bannerImage2 from './image/bannerNew2.JPEG';
import bannerImage3 from '../../assets/autumn(1)(1).png';

const Banner = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const images = [ bannerImage2,bannerImage3];

  // Меняем изображение каждые 5 секунд
  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentImage((prevImage) => (prevImage + 1) % images.length);
    }, 5000); // 5000 мс = 5 секунд

    // Очищаем интервал при размонтировании компонента
    return () => clearInterval(intervalId);
  }, [images.length]);

  return (
    <div className="banner-container">
      <img src={images[currentImage]} alt="Banner" className="banner-image" />
    </div>
  );
};

export default Banner;
