import './i18n';
import RtlWrapper from '../components/RtlWrapper';
import { FormProvider } from '../form/FormContext';


export default function Providers({ children }) {

return (
    <RtlWrapper>
        <FormProvider>{children}</FormProvider>
    </RtlWrapper>
);
}