import { useTranslation } from 'react-i18next';
import { Target, Heart, Award, Phone, MessageCircle } from 'lucide-react';
import './About.css';

const About = () => {
  const { t } = useTranslation();

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-title">
          <h2>{t('about.title')}</h2>
          <p>{t('about.subtitle')}</p>
        </div>

        <div className="about-grid">
          <div className="about-card">
            <div className="card-icon gold">
              <Target size={32} />
            </div>
            <h3>{t('about.mission_title')}</h3>
            <p>{t('about.mission_desc')}</p>
          </div>

          <div className="about-card">
            <div className="card-icon gold">
              <Heart size={32} />
            </div>
            <h3>{t('about.vision_title')}</h3>
            <p>{t('about.vision_desc')}</p>
          </div>

          <div className="about-card">
            <div className="card-icon gold">
              <Award size={32} />
            </div>
            <h3>{t('about.promise_title')}</h3>
            <p>{t('about.promise_desc')}</p>
          </div>
        </div>

        <div className="about-contact">
          <div className="contact-card">
            <div className="contact-icon">
              <Phone size={24} />
            </div>
            <h3>{t('about.contact_title')}</h3>
            <p>{t('about.contact_desc')}</p>
            <a
              href="https://wa.me/22226844199"
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn"
            >
              <MessageCircle size={20} />
              {t('about.contact_btn')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
