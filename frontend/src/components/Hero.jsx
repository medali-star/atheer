
import { useTranslation } from 'react-i18next';
import './Hero.css';
import perfumeImage from '../assets/perfume.jpeg';

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section id="hero" className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <h1>{t('hero.title')}</h1>
          <p>{t('hero.subtitle')}</p>
          <div className="hero-actions">
            <a href="#collections" className="btn btn-primary">
              {t('hero.discover')}
            </a>
          </div>
        </div>
        <div className="hero-image">
          <img src={perfumeImage} alt="Atheer Perfume" />
          <div className="hero-glow"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
