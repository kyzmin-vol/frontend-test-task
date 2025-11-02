import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step1Schema } from './schemas';
import { useNavigate } from 'react-router-dom';
import { useFormData } from './FormContext';
import { useTranslation } from 'react-i18next';
import { FieldError } from './StepUtils';


export default function Step1() {
const { t } = useTranslation();
const navigate = useNavigate();
const { data, setData } = useFormData();
const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(step1Schema),
    defaultValues: data,
});


const onSubmit = (values) => { setData({ ...data, ...values }); navigate('/step-2'); };


return (
    <form onSubmit={handleSubmit(onSubmit)} aria-labelledby="step1-heading">
        <h2 id="step1-heading" className="text-xl font-semibold mb-4">{t('step1')}</h2>


        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <Label htmlFor="name">{t('name')}</Label>
                <input id="name" {...register('name')} className="input" />
                <FieldError error={errors.name} />
            </div>
            <div>
                <Label htmlFor="nationalId">{t('nationalId')}</Label>
                <input id="nationalId" {...register('nationalId')} className="input" />
                <FieldError error={errors.nationalId} />
            </div>
            <div>
                <Label htmlFor="dob">{t('dob')}</Label>
                <input type="date" id="dob" {...register('dob')} className="input" />
                <FieldError error={errors.dob} />
            </div>
            <div>
                <Label htmlFor="gender">{t('gender')}</Label>
                <select id="gender" {...register('gender')} className="input">
                    <option value="">--</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                </select>
                <FieldError error={errors.gender} />
            </div>
            <div className="md:col-span-2">
                <Label htmlFor="address">{t('address')}</Label>
                <input id="address" {...register('address')} className="input" />
                <FieldError error={errors.address} />
            </div>
            <div>
                <Label htmlFor="city">{t('city')}</Label>
                <input id="city" {...register('city')} className="input" />
                <FieldError error={errors.city} />
            </div>
            <div>
                <Label htmlFor="state">{t('state')}</Label>
                <input id="state" {...register('state')} className="input" />
                <FieldError error={errors.state} />
            </div>
            <div>
                <Label htmlFor="country">{t('country')}</Label>
                <input id="country" {...register('country')} className="input" />
                <FieldError error={errors.country} />
            </div>
            <div>
                <Label htmlFor="phone">{t('phone')}</Label>
                <input id="phone" {...register('phone')} className="input" />
                <FieldError error={errors.phone} />
            </div>
            <div>
                <Label htmlFor="email">{t('email')}</Label>
                <input id="email" type="email" {...register('email')} className="input" />
                <FieldError error={errors.email} />
            </div>
        </div>


        <div className="mt-6 flex gap-2 justify-end">
            <button type="submit" className="btn-primary">{t('next')}</button>
        </div>
    </form>
);
}


function Label({ htmlFor, children }) { 
    return <label htmlFor={htmlFor} className="block text-sm font-medium mb-1">{children}</label>;
}
