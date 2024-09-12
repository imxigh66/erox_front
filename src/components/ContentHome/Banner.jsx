import React, { useState, useEffect } from 'react';
import './Banner.css'; // Стили для баннера
import bannerImage2 from './image/video_bannner.mp4';
import bannerImage3 from './image/white_banner.png';
import bannerImage4 from './image/green_banner.png';
import bannerImage5 from './image/video_erox.mp4';

const Banner = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const media = [bannerImage2, bannerImage3,bannerImage4,bannerImage5]; // Включает как видео, так и изображения

  // Меняем медиа каждые 5 секунд
  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentImage((prevImage) => (prevImage + 1) % media.length);
    }, 5000); // 5000 мс = 5 секунд

    // Очищаем интервал при размонтировании компонента
    return () => clearInterval(intervalId);
  }, [media.length]);

  return (
    <div className="banner-container">
      {media[currentImage].includes('.mp4') ? (
        <video autoPlay loop muted className="banner-video">
          <source src={media[currentImage]} type="video/mp4" />
          Ваш браузер не поддерживает видео.
        </video>
      ) : (
        <img src={media[currentImage]} alt="Banner" className="banner-image" />
      )}
    </div>
  );
};

export default Banner;
