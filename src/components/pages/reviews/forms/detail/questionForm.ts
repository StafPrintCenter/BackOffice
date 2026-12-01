import {
  CHOICE_QUESTION_TYPES,
  type AdminReviewQuestionPayload,
  type QuestionFormValues,
} from "@/data/reviewsForms";

export const emptyQuestionForm: QuestionFormValues = {
  type: "short_text",
  title: "",
  description: "",
  is_required: false,
  maxLength: "",
  min: "",
  max: "",
  maxSizeKb: "",
  options: [],
};

function slugifyOptionValue(label: string): string {
  return label
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

export function updateQuestionOption(
  options: QuestionFormValues["options"],
  index: number,
  patch: Partial<QuestionFormValues["options"][number]>,
): QuestionFormValues["options"] {
  return options.map((option, optionIndex) => {
    if (optionIndex !== index) return option;
    const next = { ...option, ...patch };
    if (
      patch.label !== undefined &&
      (option.value === "" || option.value === slugifyOptionValue(option.label))
    ) {
      next.value = slugifyOptionValue(next.label);
    }
    return next;
  });
}

export function buildReviewQuestionPayload(
  form: QuestionFormValues,
  order: number,
): { errors: Record<string, string>; payload?: AdminReviewQuestionPayload } {
  const errors: Record<string, string> = {};
  if (form.title.trim().length < 2) errors.title = "Le titre est requis.";
  const isChoiceType = CHOICE_QUESTION_TYPES.includes(form.type);
  const options = form.options
    .map((option) => ({
      label: option.label.trim(),
      value: option.value.trim() || slugifyOptionValue(option.label),
    }))
    .filter((option) => option.label.length > 0);

  if (isChoiceType && options.length < 2) errors.options = "Ajoutez au moins deux options.";
  if (
    form.type === "number" &&
    form.min !== "" &&
    form.max !== "" &&
    Number(form.min) > Number(form.max)
  ) {
    errors.max = "Le maximum doit être supérieur au minimum.";
  }
  if (Object.keys(errors).length > 0) return { errors };

  let validationRules: string | undefined;
  if ((form.type === "short_text" || form.type === "long_text") && form.maxLength !== "") {
    validationRules = JSON.stringify({ max_length: Number(form.maxLength) });
  } else if (form.type === "number") {
    const rules: Record<string, number> = {};
    if (form.min !== "") rules.min = Number(form.min);
    if (form.max !== "") rules.max = Number(form.max);
    if (Object.keys(rules).length > 0) validationRules = JSON.stringify(rules);
  }

  const settings =
    form.type === "file" && form.maxSizeKb !== ""
      ? JSON.stringify({ max_size_kb: Number(form.maxSizeKb) })
      : undefined;

  return {
    errors,
    payload: {
      type: form.type,
      title: form.title.trim(),
      description: form.description.trim() || undefined,
      order,
      is_required: form.is_required,
      validation_rules: validationRules,
      options: isChoiceType ? JSON.stringify(options) : undefined,
      settings,
    },
  };
}
