import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      "nav": {
        "home": "Home",
        "shop": "Shop",
        "about": "About",
        "best_sellers": "Best Sellers",
        "new_arrivals": "New Arrivals",
        "offers": "Offers",
        "login": "Login",
        "cart": "Cart"
      },
      "hero": {
        "title": "Express your personality with an unforgettable fragrance.",
        "subtitle": "Discover Atheer, the pinnacle of luxury men's perfumery. Crafted for the modern gentleman.",
        "shop_now": "Shop Now",
        "discover": "Discover Collection"
      },
      "products": {
        "best_sellers": "Best Sellers",
        "best_sellers_desc": "Our most iconic and captivating fragrances.",
        "add_to_cart": "Add to Cart",
        "currency": "UM"
      },
      "about": {
        "title": "About Atheer",
        "subtitle": "Discover the essence of luxury in every bottle.",
        "mission_title": "Our Mission",
        "mission_desc": "To craft unforgettable fragrances that define the modern gentleman. Every scent tells a story of sophistication, confidence, and timeless elegance.",
        "vision_title": "Our Vision",
        "vision_desc": "To become the most cherished luxury perfume brand in the Middle East, blending traditional Arabian perfumery with contemporary innovation.",
        "promise_title": "Our Promise",
        "promise_desc": "Only the finest ingredients, ethically sourced and expertly blended. Every bottle is a masterpiece of olfactory art, designed to leave a lasting impression.",
        "contact_title": "Contact Us",
        "contact_desc": "Have a question or need assistance? Reach out to us on WhatsApp and our team will respond promptly.",
        "contact_btn": "+222 26 844 199"
      }
    }
  },
  ar: {
    translation: {
      "nav": {
        "home": "الرئيسية",
        "shop": "تسوق",
        "about": "عن أثير",
        "best_sellers": "الأكثر مبيعاً",
        "new_arrivals": "وصل حديثاً",
        "offers": "العروض",
        "login": "دخول",
        "cart": "السلة"
      },
      "hero": {
        "title": "عبّر عن شخصيتك بعطر يترك أثرًا لا يُنسى.",
        "subtitle": "اكتشف أثير، قمة الفخامة في العطور الرجالية. صُنع للرجل العصري.",
        "shop_now": "تسوق الآن",
        "discover": "استكشف التشكيلة"
      },
      "products": {
        "best_sellers": "الأكثر مبيعاً",
        "best_sellers_desc": "عطورنا الأيقونية والأكثر جاذبية.",
        "add_to_cart": "أضف للسلة",
        "currency": "أ.م"
      },
      "about": {
        "title": "عن أثير",
        "subtitle": "اكتشف جوهر الفخامة في كل زجاجة.",
        "mission_title": "مهمتنا",
        "mission_desc": "صياغة عطور لا تُنسى تُحدد هوية الرجل العصري. كل عطر يحكي قصة من الرقي والثقة والأناقة الخالدة.",
        "vision_title": "رؤيتنا",
        "vision_desc": "أن نصبح العلامة التجارية الأكثر تفضيلاً للعطور الفاخرة في الشرق الأوسط، من خلال مزج العطور العربية التقليدية مع الابتكار المعاصر.",
        "promise_title": "وعدنا",
        "promise_desc": "أفضل المكونات فقط، التي يتم الحصول عليها أخلاقياً ومزجها بخبرة. كل زجاجة هي تحفة فنية عطرية، مصممة لترك انطباع دائم.",
        "contact_title": "اتصل بنا",
        "contact_desc": "هل لديك سؤال أو تحتاج مساعدة؟ تواصل معنا على واتساب وسيرد عليك فريقنا على الفور.",
        "contact_btn": "+222 26 844 199"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'ar', // Default to Arabic based on user prompt
    interpolation: {
      escapeValue: false 
    }
  });

export default i18n;
