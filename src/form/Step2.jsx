import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step2Schema } from './schemas';
import { useNavigate } from 'react-router-dom';
import { useFormData } from './FormContext';
import { FieldError } from './StepUtils';
import { useTranslation } from 'react-i18next';
import { saveDraft } from './localStorage';


export default function Step2() {
const { t } = useTranslation();
const navigate = useNavigate();
const { data, setData } = useFormData();
const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(step2Schema),
    defaultValues: data,
});
const onSubmit = (values) => { setData({ ...data, ...values }); navigate('/step-3'); };


return (
    <form onSubmit={handleSubmit(onSubmit)} aria-labelledby="step2-heading">
        <h2 id="step2-heading" className="text-xl font-semibold mb-4">{t('step2')}</h2>


        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field name="maritalStatus" label={t('maritalStatus')} register={register} error={errors.maritalStatus} />
            <Field name="dependents" type="number" label={t('dependents')} register={register} error={errors.dependents} />
            <Field name="employmentStatus" label={t('employmentStatus')} register={register} error={errors.employmentStatus} />
            <Field name="monthlyIncome" type="number" label={t('monthlyIncome')} register={register} error={errors.monthlyIncome} />
            <Field name="housingStatus" label={t('housingStatus')} register={register} error={errors.housingStatus} />
        </div>


        <div className="mt-6 flex gap-2 justify-between">
            <button type="button" onClick={() => navigate(-1)} className="btn-secondary">{t('back')}</button>
            <div className="flex gap-2">
                <SaveDraftButton />
                <button type="submit" className="btn-primary">{t('next')}</button>
            </div>
        </div>
    </form>
);
}

function Field({ name, label, register, error, type = 'text' }) {
    return (
        <div>
            <label className="block text-sm font-medium mb-1" htmlFor={name}>{label}</label>
            <input id={name} type={type} {...register(name)} className="input" />
            <FieldError error={error} />
        </div>
    );
}
    
    

function SaveDraftButton() {
    const { t } = useTranslation();
    const { data } = useFormData();
    return (
        <button type="button" onClick={() => { saveDraft(data); alert(t('draftSaved')); }} className="btn-secondary">{t('saveDraft')}</button>
    );
}