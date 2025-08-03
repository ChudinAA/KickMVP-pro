import { createContext, useContext, useState, useEffect, ReactNode, useRef } from 'react';
import { Language, detectLanguage, setLanguage, useTranslation } from '@/lib/i18n';
import { updateMetaForLanguage } from '@/lib/seo';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: ReturnType<typeof useTranslation>;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const [language, setCurrentLanguage] = useState<Language>(() => {
    const detectedLang = detectLanguage();
    // Apply SEO immediately on initial load
    setTimeout(() => updateMetaForLanguage(detectedLang), 0);
    return detectedLang;
  });
  const t = useTranslation(language);
  const scrollPositionRef = useRef<number>(0);
  const isChangingLanguageRef = useRef<boolean>(false);

  const handleSetLanguage = (lang: Language) => {
    // Сохраняем текущую позицию скролла
    scrollPositionRef.current = window.pageYOffset;
    isChangingLanguageRef.current = true;
    
    // Устанавливаем новый язык
    setCurrentLanguage(lang);
    setLanguage(lang);
    
    // Обновляем SEO мета-теги
    updateMetaForLanguage(lang);
    
    // Восстанавливаем позицию скролла после смены языка
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (scrollPositionRef.current > 0) {
          window.scrollTo({
            top: scrollPositionRef.current,
            behavior: 'instant'
          });
        }
        isChangingLanguageRef.current = false;
      });
    });
  };

  useEffect(() => {
    // Set initial language in localStorage and update SEO
    setLanguage(language);
    updateMetaForLanguage(language);
  }, [language]);

  return (
    <LanguageContext.Provider value={{
      language,
      setLanguage: handleSetLanguage,
      t
    }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};