import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
    en: {
        translation: {
            appTitle: "Social Support Application",
            next: "Next",
            back: "Back",
            submit: "Submit",
            saveDraft: "Save draft",
            review: "Review",
            step: "Step",
            of: "of",
            // Step labels
            step1: "Personal Information",
            step2: "Family & Financial Info",
            step3: "Situation Descriptions",
            // Fields (Step 1)
            name: "Name",
            nationalId: "National ID",
            dob: "Date of Birth",
            gender: "Gender",
            address: "Address",
            city: "City",
            state: "State",
            country: "Country",
            phone: "Phone",
            email: "Email",
            // Fields (Step 2)
            maritalStatus: "Marital Status",
            dependents: "Dependents",
            employmentStatus: "Employment Status",
            monthlyIncome: "Monthly Income",
            housingStatus: "Housing Status",
            // Step 3 textareas
            currentFinancial: "Current Financial Situation",
            employmentCircumstances: "Employment Circumstances",
            reasonApplying: "Reason for Applying",
            helpMeWrite: "Help Me Write",
            // Modal
            suggestion: "Suggestion",
            accept: "Accept",
            edit: "Edit",
            discard: "Discard",
            // Validation
            required: "This field is required",
            invalidEmail: "Invalid email",
            nonNegative: "Must be non‑negative",
            // Misc
            draftSaved: "Draft saved locally.",
            submitted: "Application submitted (mock).",
            aiError: "Could not fetch AI suggestion. Please try again.",
        }
    },
    ar: {
        translation: {
            appTitle: "\u062A\u0637\u0628\u064A\u0642 \u0627\u0644\u062F\u0639\u0645 \u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639\u064A",
            next: "\u0627\u0644\u062A\u0627\u0644\u064A",
            back: "\u0627\u0644\u0633\u0627\u0628\u0642",
            submit: "\u0625\u0631\u0633\u0627\u0644",
            saveDraft: "\u062D\u0641\u0638 \u0627\u0644\u0645\u0633\u0648\u062F\u0629",
            review: "\u0645\u0631\u0627\u062C\u0639\u0629",
            step: "\u0627\u0644\u062E\u0637\u0648\u0629",
            of: "\u0645\u0646",
            step1: "\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0634\u062E\u0635\u064A\u0629",
            step2: "\u0627\u0644\u0623\u0633\u0631\u0629 \u0648\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0645\u0627\u0644\u064A",
            step3: "\u0648\u0635\u0641 \u0627\u0644\u0648\u0636\u0639",
            name: "\u0627\u0644\u0627\u0633\u0645",
            nationalId: "\u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0648\u0637\u0646\u064A",
            dob: "\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0645\u064A\u0644\u0627\u062F",
            gender: "\u0627\u0644\u062C\u0646\u0633",
            address: "\u0627\u0644\u0639\u0646\u0648\u0627\u0646",
            city: "\u0627\u0644\u0645\u062F\u064A\u0646\u0629",
            state: "\u0627\u0644\u0648\u0644\u0627\u064A\u0629",
            country: "\u0627\u0644\u0628\u0644\u062F",
            phone: "\u0627\u0644\u0647\u0627\u062A\u0641",
            email: "\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A",
            maritalStatus: "\u0627\u0644\u062D\u0627\u0644\u0629 \u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639\u064A\u0629",
            dependents: "\u0627\u0644\u0625\u0639\u0627\u0644\u0629",
            employmentStatus: "\u0648\u0636\u0639 \u0627\u0644\u0639\u0645\u0644",
            monthlyIncome: "\u0627\u0644\u062F\u062E\u0644 \u0627\u0644\u0634\u0647\u0631\u064A",
            housingStatus: "\u0648\u0636\u0639 \u0627\u0644\u0633\u0643\u0646",
            currentFinancial: "\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0645\u0627\u0644\u064A \u0627\u0644\u062D\u0627\u0644\u064A",
            employmentCircumstances: "\u0638\u0631\u0648\u0641 \u0627\u0644\u0639\u0645\u0644",
            reasonApplying: "\u0633\u0628\u0628 \u0627\u0644\u062A\u0642\u062F\u064A\u0645",
            helpMeWrite: "\u0633\u0627\u0639\u062F\u0646\u064A \u0641\u064A \u0627\u0644\u0643\u062A\u0627\u0628\u0629",
            suggestion: "\u0627\u0642\u062A\u0631\u0627\u062D",
            accept: "\u0642\u0628\u0648\u0644",
            edit: "\u062A\u062D\u0631\u064A\u0631",
            discard: "\u0631\u0641\u0636",
            required: "\u062D\u0642\u0644 \u0645\u0637\u0644\u0648\u0628",
            invalidEmail: "\u0628\u0631\u064A\u062F \u063A\u064A\u0631 \u0635\u0627\u0644\u062D",
            nonNegative: "\u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u0643\u0648\u0646 \u0633\u0627\u0644\u0628\u0627\u064B",
            draftSaved: "\u062A\u0645 \u062D\u0641\u0638 \u0627\u0644\u0645\u0633\u0648\u062F\u0629 \u0645\u062D\u0644\u064A\u0627ً",
            submitted: "\u062A\u0645 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0637\u0644\u0628 (\u0645\u062D\u0627\u0643\u0627\u0629)",
            aiError: "\u062A\u0639\u0630\u0631 \u0627\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u0627\u0642\u062A\u0631\u0627\u062D \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A",
        }
    }
};



i18n.use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'en',
        interpolation: { escapeValue: false },
    });


export default i18n;