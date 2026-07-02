import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      nav: {
        findJobs: "Find Jobs",
        login: "Log in",
        signup: "Sign up",
        dashboard: "Dashboard",
        profile: "Profile",
        logout: "Log out"
      },
      hero: {
        badge: "New: Verified Skill Badges Available Now",
        title: "Find the perfect <1>talent</1> for your next project.",
        subtitle: "Connect instantly with verified professionals, skilled workers, and daily wage labour across India. Fast, reliable, and secure.",
        searchPlaceholder: "What service are you looking for?",
        locationPlaceholder: "Location (e.g., Mumbai)",
        searchButton: "Search",
        popularSearches: "Popular searches:"
      }
    }
  },
  hi: {
    translation: {
      nav: {
        findJobs: "नौकरियां खोजें",
        login: "लॉग इन करें",
        signup: "साइन अप करें",
        dashboard: "डैशबोर्ड",
        profile: "प्रोफ़ाइल",
        logout: "लॉग आउट"
      },
      hero: {
        badge: "नया: सत्यापित कौशल बैज अब उपलब्ध हैं",
        title: "अपने अगले प्रोजेक्ट के लिए सही <1>प्रतिभा</1> खोजें।",
        subtitle: "पूरे भारत में सत्यापित पेशेवरों, कुशल श्रमिकों और दिहाड़ी मजदूरों से तुरंत जुड़ें। तेज़, विश्वसनीय और सुरक्षित।",
        searchPlaceholder: "आप कौन सी सेवा ढूंढ रहे हैं?",
        locationPlaceholder: "स्थान (उदा., मुंबई)",
        searchButton: "खोजें",
        popularSearches: "लोकप्रिय खोजें:"
      }
    }
  },
  mr: {
    translation: {
      nav: {
        findJobs: "नोकऱ्या शोधा",
        login: "लॉग इन करा",
        signup: "साइन अप करा",
        dashboard: "डॅशबोर्ड",
        profile: "प्रोफाइल",
        logout: "लॉग आउट"
      },
      hero: {
        badge: "नवीन: सत्यापित कौशल्य बॅज आता उपलब्ध आहेत",
        title: "तुमच्या पुढील प्रोजेक्टसाठी योग्य <1>टॅलेंट</1> शोधा.",
        subtitle: "संपूर्ण भारतातील सत्यापित व्यावसायिक, कुशल कामगार आणि रोजंदारीवरील मजुरांशी त्वरित कनेक्ट व्हा. जलद, विश्वासार्ह आणि सुरक्षित.",
        searchPlaceholder: "तुम्ही कोणती सेवा शोधत आहात?",
        locationPlaceholder: "ठिकाण (उदा. मुंबई)",
        searchButton: "शोधा",
        popularSearches: "लोकप्रिय शोध:"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false 
    }
  });

export default i18n;
