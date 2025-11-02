import axios from 'axios';
import { useFormData } from './FormContext';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';


export default function Review() {
const { t } = useTranslation();
const { data, clearDraft } = useFormData();
const navigate = useNavigate();


async function submit() {
    const res = await axios.post('/api/submit', data);
    if (res.status === 200) {
        alert(t('submitted'));
        clearDraft();
        navigate('/');
    }
}

return (
    <div>
        <h2 className="text-xl font-semibold mb-4">{t('review')}</h2>
        <pre className="bg-gray-100 p-4 rounded overflow-auto text-sm">{JSON.stringify(data, null, 2)}</pre>
        <div className="mt-6 flex gap-2 justify-between">
            <button className="btn-secondary" onClick={() => navigate(-1)}>{t('back')}</button>
            <button className="btn-primary" onClick={submit}>{t('submit')}</button>
        </div>
    </div>
);
}