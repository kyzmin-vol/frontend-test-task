import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';


export default function RtlWrapper({ children }) {

    const { i18n } = useTranslation();

    useEffect(() => {
        const dir = i18n.language.startsWith('ar') ? 'rtl' : 'ltr';
        document.documentElement.setAttribute('dir', dir);
    }, [i18n.language]);

    return children;
    
}