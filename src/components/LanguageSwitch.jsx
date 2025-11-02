import { useTranslation } from 'react-i18next';


export default function LanguageSwitch() {

    const { i18n } = useTranslation();
    const toggle = () => i18n.changeLanguage(i18n.language.startsWith('ar') ? 'en' : 'ar');
    
    return (
        <button onClick={toggle} className="text-sm underline">
            {i18n.language.startsWith('ar') ? 'EN' : 'AR'}
        </button>
    );
}