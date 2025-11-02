import { z } from 'zod';


export const step1Schema = z.object({
    name: z.string().min(1),
    nationalId: z.string().min(1),
    dob: z
        .string()
        .refine((value) => {
            const date = new Date(value);
            const year = date.getFullYear();
            const currentYear = new Date().getFullYear();
            return (
            !isNaN(date.getTime()) &&
            year >= 1900 &&
            year <= currentYear
            );
    }, "Please enter a valid date of birth between 1900 and the current year."),
    gender: z.string().min(1),
    address: z.string().min(1),
    city: z.string().min(1),
    state: z.string().min(1),
    country: z.string().min(1),
    phone: z.string().min(1),
    email: z.string().email(),
});


export const step2Schema = z.object({
    maritalStatus: z.string().min(1),
    dependents: z.coerce.number().min(0),
    employmentStatus: z.string().min(1),
    monthlyIncome: z.coerce.number().min(0),
    housingStatus: z.string().min(1),
});


export const step3Schema = z.object({
    currentFinancial: z.string().min(1),
    employmentCircumstances: z.string().min(1),
    reasonApplying: z.string().min(1),
});


export const fullSchema = step1Schema.merge(step2Schema).merge(step3Schema);