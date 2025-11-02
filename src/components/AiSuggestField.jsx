import { useState, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import AiSuggestModal from "./AiSuggestModal";
import { FieldError, Label } from "../form/StepUtils";

export default function AiSuggestField({
  topicKey,
  name, label,
  register, error, getValue, setValue,
  context, uiLanguage,
}) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const current = (getValue(name) || "").trim();

  useEffect(() => {
    if (open) setText(current);
  }, [open]);

  function adviceInstructions(key) {
    switch (key) {
      case "currentFinancial":
        return [
          "Give practical financial advice for a person with limited or unstable income.",
          "List concrete ways to manage essential expenses such as rent, food, and utilities.",
          "Suggest methods to prioritize payments, reduce unnecessary costs, and track spending.",
          "Mention official programs, social benefits, or local organizations that can provide temporary financial support.",
          "Include short-term and mid-term steps to improve financial stability.",
        ];
      case "employmentCircumstances":
        return [
          "Provide useful actions to improve employment prospects or job stability.",
          "Suggest how to register with employment services, access job centers, or find professional guidance.",
          "Offer practical ideas for developing skills, training, or short-term work opportunities.",
          "Include advice on preparing documents, writing a CV, and organizing a daily job-search plan.",
          "Mention reliable public or local resources that assist people in returning to work.",
        ];
      case "reasonApplying":
        return [
          "List clear and objective reasons when a person may qualify for social assistance.",
          "Describe what kind of support could help in the current circumstances, such as rent, bills, or basic needs.",
          "Provide advice on collecting documents, proofs of income, and submitting applications correctly.",
          "Offer recommendations on communicating with social authorities and following up on submitted cases.",
          "Mention additional community or NGO programs that can complement government aid.",
        ];
      default:
        return ["Provide general, structured, factual guidance relevant to the applicant’s situation."];
    }
  }

  const initialPrompt = useMemo(() => {
    const langLine = uiLanguage ? `Respond in "${uiLanguage}" language.` : null;

    const base = [
      "Act as a professional social welfare advisor.",
      "Produce a concise, factual, impersonal response.",
      "Do not include any names, greetings, questions, or direct address to the reader.",
      "Write in short, informative sentences. No introductions or conclusions.",
      "Focus only on objective recommendations and useful factual details.",
      langLine,
      "Use numbered or bulleted steps only if necessary for clarity. Keep the tone formal and neutral.",
      "Maximum length: 1200 characters.",
    ].filter(Boolean).join("\n");

    const contextBlock = context
      ? `Applicant context:\n${context}`
      : "Applicant context: (not provided)";

    const topicBlock = `Topic: ${label}\nGuidelines:\n- ${adviceInstructions(topicKey).join("\n- ")}`;

    const userClarification = current
      ? `Additional clarification from the applicant:\n${current}`
      : null;

    return [base, contextBlock, topicBlock, userClarification]
      .filter(Boolean)
      .join("\n\n");
  }, [context, current, label, topicKey, uiLanguage]);

  const accept = () => {
    setValue(name, text, { shouldDirty: true, shouldValidate: true });
    setOpen(false);
  };

  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-4">
        <Label htmlFor={name}>{label}</Label>
        <button
          type="button"
          className="btn-secondary text-xs btn-help"
          onClick={() => setOpen(true)}
        >
          {t("helpMeWrite")}
        </button>
      </div>


      <textarea id={name} {...register(name)} className="input h-32" />
      <FieldError error={error} />

      <AiSuggestModal
        key={name}
        fieldLabel={label}
        open={open}
        onClose={() => setOpen(false)}
        onAccept={accept}
        text={text}
        setText={setText}
        initialPrompt={initialPrompt}
        autoFetch
      />
    </div>
  );
}
