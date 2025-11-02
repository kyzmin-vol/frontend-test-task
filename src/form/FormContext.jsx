import { createContext, useContext, useMemo, useState, useEffect } from 'react';
import { loadDraft, saveDraft, clearDraft } from './localStorage';


const FormCtx = createContext(null);


export function FormProvider({ children }) {
const [data, setData] = useState(() => loadDraft());


useEffect(() => { saveDraft(data); }, [data]);


const value = useMemo(() => ({ data, setData, clearDraft }), [data]);
    return <FormCtx.Provider value={value}>{children}</FormCtx.Provider>;
}


export const useFormData = () => useContext(FormCtx);