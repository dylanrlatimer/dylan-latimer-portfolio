import type { CardKitTranslator } from '@/card-kit/i18n/useCardKitCard';

export const ANIMATION = {
  charMs: 21,
  charsPerTick: 1,
  stepTransitionMs: 416,
  uploadFillMs: 512,
  imageTileMs: 192,
} as const;

type TextField = { id: string; kind: 'text' | 'textarea' | 'select'; label: string; value: string };
type RadioField = { id: string; kind: 'radio'; label: string; value: string; options?: readonly string[] };
type UploadField = { id: string; kind: 'upload'; label: string; optional?: boolean };
type ImagesField = { id: string; kind: 'images'; label: string; count: number };

export type FormField = TextField | RadioField | UploadField | ImagesField;

export type FormStep = {
  id: number;
  label: string;
  fields: FormField[];
};

const STEP_IDS = [1, 2, 3] as const;
const STEP_ONE_FIELD_IDS = ['fullName', 'businessName', 'phoneNumber', 'email', 'city', 'province', 'preferredLanguage'] as const;
const STEP_TWO_FIELD_IDS = ['productsOrServices', 'category', 'businessType', 'operatingDuration'] as const;
const STEP_THREE_FIELD_IDS = ['profilePhoto', 'sampleImages', 'socialUrl'] as const;

export function getFormMeta(t: CardKitTranslator) {
  return t.raw('mockData.FORM_META') as { title: string; tagline: string };
}

export function getSteps(t: CardKitTranslator): FormStep[] {
  const steps = t.raw('mockData.STEPS.items') as Array<{
    label: string;
    fields: Array<{
      label: string;
      value?: string;
      optional?: boolean;
      options?: string[];
    }>;
  }>;

  return steps.map((step, stepIndex) => {
    const stepId = STEP_IDS[stepIndex];
    const fieldIds =
      stepIndex === 0 ? STEP_ONE_FIELD_IDS : stepIndex === 1 ? STEP_TWO_FIELD_IDS : STEP_THREE_FIELD_IDS;

    const fields: FormField[] = step.fields.map((field, fieldIndex) => {
      const id = fieldIds[fieldIndex];

      if (stepIndex === 2 && fieldIndex === 0) {
        return { id, kind: 'upload', label: field.label, optional: field.optional };
      }

      if (stepIndex === 2 && fieldIndex === 1) {
        return { id, kind: 'images', label: field.label, count: 3 };
      }

      if (field.options) {
        return {
          id,
          kind: 'radio',
          label: field.label,
          value: field.value ?? '',
          options: field.options,
        };
      }

      if (stepIndex === 1 && fieldIndex === 0) {
        return { id, kind: 'textarea', label: field.label, value: field.value ?? '' };
      }

      if (fieldIndex === 5 && stepIndex === 0) {
        return { id, kind: 'select', label: field.label, value: field.value ?? '' };
      }

      if (stepIndex === 1 && fieldIndex === 1) {
        return { id, kind: 'select', label: field.label, value: field.value ?? '' };
      }

      if (stepIndex === 1 && fieldIndex === 2) {
        return { id, kind: 'radio', label: field.label, value: field.value ?? '' };
      }

      return {
        id,
        kind: 'text',
        label: field.label,
        value: field.value ?? '',
        ...(field.optional ? {} : {}),
      };
    });

    return { id: stepId, label: step.label, fields };
  });
}

export const SAMPLE_IMAGE_GRADIENTS = [
  'linear-gradient(160deg, #f5eadf 0%, #d7bda8 45%, #ab653e 100%)',
  'linear-gradient(160deg, #fef3c7 0%, #eab308 50%, #ca8a04 100%)',
  'linear-gradient(160deg, #fce7f3 0%, #f472b6 45%, #9d174d 100%)',
] as const;

export const PROFILE_GRADIENT = 'linear-gradient(145deg, #ffd166 0%, #f4a261 100%)';
