'use client';

import { type RefObject, useEffect, useRef, useState } from 'react';
import { ANIMATION, type FormField } from './mockData';

function sleep(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

type AnimationState = {
  completedValues: Record<string, string | boolean>;
  typedValue: string;
  activeFieldId: string | null;
  imageCount: number;
  availabilityStatus: 'available' | 'low_stock' | 'temporarily_unavailable' | null;
  visibilityOn: boolean;
  formVisible: boolean;
};

const INITIAL_STATE: AnimationState = {
  completedValues: {},
  typedValue: '',
  activeFieldId: null,
  imageCount: 0,
  availabilityStatus: null,
  visibilityOn: false,
  formVisible: true,
};

async function animateLinearScroll(
  container: HTMLElement,
  from: number,
  to: number,
  durationMs: number,
  isCancelled: () => boolean,
) {
  if (durationMs <= 0 || Math.abs(to - from) < 1) {
    container.scrollTop = to;
    return;
  }

  const start = performance.now();

  await new Promise<void>((resolve) => {
    const tick = (now: number) => {
      if (isCancelled()) {
        resolve();
        return;
      }

      const elapsed = now - start;
      const progress = Math.min(1, elapsed / durationMs);
      container.scrollTop = from + (to - from) * progress;

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        resolve();
      }
    };

    requestAnimationFrame(tick);
  });
}

async function runPacedScrollWhile(
  container: HTMLElement,
  isActive: () => boolean,
  isCancelled: () => boolean,
) {
  let lastTime = performance.now();
  let scrollOffset = container.scrollTop;
  const speedPxPerMs = ANIMATION.scrollPxPerSec / 1000;

  await new Promise<void>((resolve) => {
    const tick = (now: number) => {
      if (isCancelled()) {
        resolve();
        return;
      }

      const delta = now - lastTime;
      lastTime = now;

      const maxScroll = Math.max(0, container.scrollHeight - container.clientHeight);
      scrollOffset = Math.min(scrollOffset + speedPxPerMs * delta, maxScroll);
      container.scrollTop = scrollOffset;

      if (isActive()) {
        requestAnimationFrame(tick);
        return;
      }

      resolve();
    };

    requestAnimationFrame(tick);
  });
}

async function waitForScrollToImages(
  container: HTMLElement,
  imagesSection: HTMLElement,
  isCancelled: () => boolean,
) {
  await sleep(ANIMATION.imagesLeadPauseMs);
  if (isCancelled()) return;

  const targetScroll = Math.max(
    0,
    imagesSection.offsetTop - container.offsetTop - ANIMATION.imagesLeadScrollPaddingPx,
  );

  const start = performance.now();

  while (!isCancelled()) {
    if (container.scrollTop >= targetScroll - 2) {
      break;
    }

    if (performance.now() - start >= ANIMATION.imagesLeadMaxWaitMs) {
      break;
    }

    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => resolve());
    });
  }

  await sleep(ANIMATION.imagesLeadSettleMs);
}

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

export function useProductBuilderAnimation(
  scrollRef: RefObject<HTMLDivElement | null>,
  imagesSectionRef: RefObject<HTMLElement | null>,
  formFields: readonly FormField[],
) {
  const [state, setState] = useState<AnimationState>(INITIAL_STATE);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const runIdRef = useRef(0);
  const formFieldsRef = useRef(formFields);
  formFieldsRef.current = formFields;
  // getFormFields(t) returns a new array each render; compare content, not reference.
  const formFieldsSignature = JSON.stringify(formFields);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const formFields = formFieldsRef.current;

    if (prefersReducedMotion) {
      const completedValues = Object.fromEntries(
        formFields.filter((field): field is Extract<FormField, { value: string | boolean }> => 'value' in field).map((field) => [
          field.id,
          field.value,
        ]),
      );

      setState({
        completedValues,
        typedValue: '',
        activeFieldId: null,
        imageCount: 3,
        availabilityStatus: 'available',
        visibilityOn: true,
        formVisible: true,
      });
      return;
    }

    const runId = runIdRef.current + 1;
    runIdRef.current = runId;
    const isCancelled = () => runIdRef.current !== runId;

    async function resetForm(hidden = false) {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = 0;
      }

      setState({
        completedValues: {},
        typedValue: '',
        activeFieldId: null,
        imageCount: 0,
        availabilityStatus: null,
        visibilityOn: false,
        formVisible: !hidden,
      });
    }

    async function runFillSequence(container: HTMLElement) {
      let scrolling = true;
      const scrollPromise = runPacedScrollWhile(container, () => scrolling, isCancelled);

      for (const field of formFields) {
        if (isCancelled()) return;

        setState((prev) => ({
          ...prev,
          activeFieldId: field.id,
          typedValue: '',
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
        } else if (field.kind === 'availability') {
          await sleep(ANIMATION.cardSelectMs);
          if (isCancelled()) return;
          setState((prev) => ({
            ...prev,
            availabilityStatus: field.value,
            completedValues: { ...prev.completedValues, [field.id]: field.value },
          }));
        } else if (field.kind === 'images') {
          const imagesEl = imagesSectionRef.current;
          if (imagesEl) {
            await waitForScrollToImages(container, imagesEl, isCancelled);
          } else {
            await sleep(ANIMATION.imagesLeadPauseMs);
          }
          if (isCancelled()) return;

          for (let count = 1; count <= field.count; count += 1) {
            if (isCancelled()) return;
            setState((prev) => ({ ...prev, imageCount: count }));
            await sleep(ANIMATION.imageTileMs);
          }
          setState((prev) => ({
            ...prev,
            completedValues: { ...prev.completedValues, [field.id]: true },
          }));
        } else if (field.kind === 'toggle') {
          await sleep(ANIMATION.toggleMs);
          if (isCancelled()) return;
          setState((prev) => ({
            ...prev,
            visibilityOn: field.value,
            completedValues: { ...prev.completedValues, [field.id]: field.value },
          }));
        }
      }

      setState((prev) => ({ ...prev, activeFieldId: null }));
      scrolling = false;
      await scrollPromise;
      if (isCancelled()) return;

      const maxScroll = Math.max(0, container.scrollHeight - container.clientHeight);
      const remaining = maxScroll - container.scrollTop;
      if (remaining > 12) {
        await animateLinearScroll(container, container.scrollTop, maxScroll, ANIMATION.scrollCatchUpMs, isCancelled);
      }
    }

    async function runLoop() {
      await resetForm();

      while (!isCancelled()) {
        const container = scrollRef.current;
        if (!container) return;

        await runFillSequence(container);
        if (isCancelled()) return;

        await sleep(ANIMATION.bottomPauseMs);
        if (isCancelled()) return;

        await animateLinearScroll(container, container.scrollTop, 0, ANIMATION.scrollUpMs, isCancelled);
        if (isCancelled()) return;

        setState((prev) => ({ ...prev, formVisible: false }));
        await sleep(ANIMATION.fadeMs);
        if (isCancelled()) return;

        await resetForm(true);
        await sleep(40);
        if (isCancelled()) return;

        setState((prev) => ({ ...prev, formVisible: true }));
        await sleep(ANIMATION.fadeMs);
        if (isCancelled()) return;
      }
    }

    void runLoop();

    return () => {
      runIdRef.current += 1;
    };
  }, [prefersReducedMotion, formFieldsSignature]);

  return state;
}
