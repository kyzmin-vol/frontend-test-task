import { createBrowserRouter } from 'react-router-dom';
import Layout from '../components/Layout';
import Step1 from '../form/Step1';
import Step2 from '../form/Step2';
import Step3 from '../form/Step3';
import Review from '../form/Review';


export const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            { index: true, element: <Step1 /> },
            { path: 'step-2', element: <Step2 /> },
            { path: 'step-3', element: <Step3 /> },
            { path: 'review', element: <Review /> },
        ],
    },
]);