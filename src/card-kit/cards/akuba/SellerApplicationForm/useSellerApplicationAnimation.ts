'use client';

import { useEffect, useRef, useState } from 'react';
import { ANIMATION, getSteps, type FormField, type FormStep } from './mockData';

function sleep(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

type AnimationState = {
  stepIndex: number;
  fieldIndex: number;
  typedValue: string;
  completedValues: Record<string, string>;
  profileVisible: boolean;
  imageCount: number;
  isTransitioning: boolean;
  activeFieldId: string | null;
};

const INITIAL_STATE: AnimationState = {
  stepIndex: 0,
  fieldIndex: -1,
  typedValue: '',
  completedValues: {},
  profileVisible: false,
  imageCount: 0,
  isTransitioning: false,
  activeFieldId: null,
};

async function animateTextField(
  field: Extract<FormField, { kind: 'text' | 'textarea' | 'select' }>,
  onTick: (value: string) => void,
  isCancelled: () => boolean,
) {
  const step = ANIMATION.charsPerTick;

  for (let i = 0; i <= field.value.length; i += step) {
    if (isCancelled()) return;
    onTick(field.value.slice(0, Math.min(i, field.value.length)));
    await sleep(ANIMATION.charMs);
  }
}

export function useSellerApplicationAnimation(steps: FormStep[]) {
  const [state, setState] = useState<AnimationState>(INITIAL_STATE);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const runIdRef = useRef(0);
  const stepsRef = useRef(steps);
  stepsRef.current = steps;
  // getSteps(t) returns a new array each render; compare content, not reference.
  const stepsSignature = JSON.stringify(steps);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const steps = stepsRef.current;

    if (prefersReducedMotion) {
      const lastStep = steps[steps.length - 1];
      const completedValues = Object.fromEntries(
        lastStep.fields.filter((field): field is Extract<FormField, { value: string }> => 'value' in field).map((field) => [field.id, field.value]),
      );

      setState({
        stepIndex: steps.length - 1,
        fieldIndex: lastStep.fields.length - 1,
        typedValue: '',
        completedValues,
        profileVisible: true,
        imageCount: 3,
        isTransitioning: false,
        activeFieldId: null,
      });
      return;
    }

    const runId = runIdRef.current + 1;
    runIdRef.current = runId;
    const isCancelled = () => runIdRef.current !== runId;

    async function runLoop() {
      while (!isCancelled()) {
        for (let stepIndex = 0; stepIndex < steps.length; stepIndex += 1) {
          if (isCancelled()) return;

          setState({
            stepIndex,
            fieldIndex: -1,
            typedValue: '',
            completedValues: {},
            profileVisible: false,
            imageCount: 0,
            isTransitioning: false,
            activeFieldId: null,
          });

          const step = steps[stepIndex];

          for (let fieldIndex = 0; fieldIndex < step.fields.length; fieldIndex += 1) {
            if (isCancelled()) return;

            const field = step.fields[fieldIndex];

            setState((prev) => ({
              ...prev,
              fieldIndex,
              typedValue: '',
              activeFieldId: field.id,
            }));

            if (field.kind === 'text' || field.kind === 'textarea' || field.kind === 'select') {
              await animateTextField(
                field,
                (value) => {
                  if (isCancelled()) return;
                  setState((prev) => ({ ...prev, typedValue: value }));
                },
                isCancelled,
              );
              if (isCancelled()) return;

              setState((prev) => ({
                ...prev,
                completedValues: { ...prev.completedValues, [field.id]: field.value },
                typedValue: '',
              }));
            } else if (field.kind === 'radio') {
              const radioValue = 'value' in field ? field.value : '';
              setState((prev) => ({
                ...prev,
                completedValues: { ...prev.completedValues, [field.id]: radioValue },
              }));
            } else if (field.kind === 'upload') {
              setState((prev) => ({ ...prev, profileVisible: true }));
              await sleep(ANIMATION.uploadFillMs);
              if (isCancelled()) return;
            } else if (field.kind === 'images') {
              for (let count = 1; count <= field.count; count += 1) {
                if (isCancelled()) return;
                setState((prev) => ({ ...prev, imageCount: count }));
                await sleep(ANIMATION.imageTileMs);
              }
            }
          }

          setState((prev) => ({ ...prev, isTransitioning: true, activeFieldId: null }));
          await sleep(ANIMATION.stepTransitionMs);
          if (isCancelled()) return;
        }
      }
    }

    void runLoop();

    return () => {
      runIdRef.current += 1;
    };
  }, [prefersReducedMotion, stepsSignature]);

  return state;
}
