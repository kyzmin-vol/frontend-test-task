import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { step3Schema } from "./schemas";
import { useNavigate } from "react-router-dom";
import { useFormData } from "./FormContext";
import { useTranslation } from "react-i18next";
import AiSuggestField from "../components/AiSuggestField";
import { useEffect, useRef, useMemo } from "react";

export default function Step3() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { data, setData } = useFormData();

  const { register, handleSubmit, setValue, getValues, control, formState: { errors } } = useForm({
    resolver: zodResolver(step3Schema),
    defaultValues: {
      currentFinancial: data.currentFinancial || "",
      employmentCircumstances: data.employmentCircumstances || "",
      reasonApplying: data.reasonApplying || "",
    },
  });


const applicantContext = [
  data?.name && `Name: ${data.name}`,
  data?.dob && `Date of Birth: ${data.dob}`,
  data?.gender && `Gender: ${data.gender}`,
  (data?.address || data?.city || data?.state || data?.country) &&
    `Residence: ${[data.address, data.city, data.state, data.country].filter(Boolean).join(", ")}`,
  data?.maritalStatus && `Marital Status: ${data.maritalStatus}`,
  (data?.dependents ?? "") !== "" && `Dependents: ${data.dependents}`,
  data?.employmentStatus && `Employment Status: ${data.employmentStatus}`,
  (data?.monthlyIncome ?? "") !== "" && `Monthly Income: ${data.monthlyIncome}`,
  data?.housingStatus && `Housing Status: ${data.housingStatus}`,
].filter(Boolean).join("\n");


  
  const values = useWatch({ control });
  const timer = useRef();
  useEffect(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setData({ ...data, ...values });
    }, 400);
    return () => clearTimeout(timer.current);
  }, [values, setData]);

  const onSubmit = (vals) => {
    setData({ ...data, ...vals });
    navigate("/review");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-labelledby="step3-heading">
      <h2 id="step3-heading" className="text-xl font-semibold mb-4">{t("step3")}</h2>

      <AiSuggestField
        topicKey="currentFinancial"
        name="currentFinancial"
        label={t("currentFinancial")}
        register={register}
        error={errors.currentFinancial}
        getValue={getValues}
        setValue={setValue}
        context={applicantContext}
        uiLanguage={i18n.language}
        adviceMode
      />

      <AiSuggestField
        topicKey="employmentCircumstances"
        name="employmentCircumstances"
        label={t("employmentCircumstances")}
        register={register}
        error={errors.employmentCircumstances}
        getValue={getValues}
        setValue={setValue}
        context={applicantContext}
        uiLanguage={i18n.language}
        adviceMode
      />

      <AiSuggestField
        topicKey="reasonApplying"
        name="reasonApplying"
        label={t("reasonApplying")}
        register={register}
        error={errors.reasonApplying}
        getValue={getValues}
        setValue={setValue}
        context={applicantContext}
        uiLanguage={i18n.language}
        adviceMode
      />

      <div className="mt-6 flex gap-2 justify-between">
        <button type="button" onClick={() => navigate(-1)} className="btn-secondary">{t("back")}</button>
        <button type="submit" className="btn-primary">{t("review")}</button>
      </div>
    </form>
  );
}
