'use client';

import { type RefObject, useEffect, useRef, useState } from 'react';

export const BUILDER_ANIMATION = {
  charMs: 21,
  charsPerTick: 1,
  toggleMs: 400,
  coverFillMs: 512,
  coverSettleMs: 500,
  scrollLeadPauseMs: 150,
  bottomPauseMs: 900,
  scrollUpMs: 650,
  scrollCatchUpMs: 450,
  fadeMs: 180,
  scrollPxPerSec: 90,
} as const;

export type AdminFormBuilderAnimationOptions = {
  /** Pause at top before scroll begins — lets early fields type without moving (markets). */
  scrollLeadPauseMs?: number;
  /** Beat before cover image appears (categories). */
  coverFillMs?: number;
  /** Pause after cover appears before scroll begins (categories). */
  coverSettleMs?: number;
};

export type TextFormField = {
  id: string;
  kind: 'text' | 'textarea';
  label: string;
  value: string;
  placeholder?: string;
  required?: boolean;
  optional?: boolean;
};

export type ToggleFormField = {
  id: string;
  kind: 'toggle';
  title: string;
  hintOn: string;
  hintOff: string;
  value: boolean;
};

export type CoverFormField = {
  id: string;
  kind: 'cover';
  gradient: string;
};

export type FormField = TextFormField | ToggleFormField | CoverFormField;

type AnimationState = {
  completedValues: Record<string, string | boolean>;
  typedValue: string;
  activeFieldId: string | null;
  coverFilled: boolean;
  toggleValues: Record<string, boolean>;
  formVisible: boolean;
};

function sleep(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

async function animateLinearScroll(container: HTMLElement, from: number, to: number, durationMs: number, isCancelled: () => boolean) {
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

async function runPacedScrollWhile(container: HTMLElement, isActive: () => boolean, isCancelled: () => boolean) {
  let lastTime = performance.now();
  let scrollOffset = container.scrollTop;
  const speedPxPerMs = BUILDER_ANIMATION.scrollPxPerSec / 1000;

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

async function animateTextField(field: TextFormField, onTick: (value: string) => void, isCancelled: () => boolean) {
  const step = BUILDER_ANIMATION.charsPerTick;

  for (let i = 0; i <= field.value.length; i += step) {
    if (isCancelled()) return;
    onTick(field.value.slice(0, Math.min(i, field.value.length)));
    await sleep(BUILDER_ANIMATION.charMs);
  }
}

export function useAdminFormBuilderAnimation(
  scrollRef: RefObject<HTMLDivElement | null>,
  formFields: readonly FormField[],
  options: AdminFormBuilderAnimationOptions = {},
) {
  const [state, setState] = useState<AnimationState>({
    completedValues: {},
    typedValue: '',
    activeFieldId: null,
    coverFilled: false,
    toggleValues: {},
    formVisible: true,
  });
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
        formFields.filter((field): field is TextFormField => field.kind === 'text' || field.kind === 'textarea').map((field) => [field.id, field.value]),
      );
      const toggleValues = Object.fromEntries(
        formFields.filter((field): field is ToggleFormField => field.kind === 'toggle').map((field) => [field.id, field.value]),
      );

      setState({
        completedValues,
        typedValue: '',
        activeFieldId: null,
        coverFilled: formFields.some((field) => field.kind === 'cover'),
        toggleValues,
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
        coverFilled: false,
        toggleValues: {},
        formVisible: !hidden,
      });
    }

    async function runFillSequence(container: HTMLElement) {
      const hasCover = formFields.some((field) => field.kind === 'cover');
      const scrollLeadPauseMs = options.scrollLeadPauseMs ?? BUILDER_ANIMATION.scrollLeadPauseMs;
      const coverFillMs = options.coverFillMs ?? BUILDER_ANIMATION.coverFillMs;
      const coverSettleMs = options.coverSettleMs ?? BUILDER_ANIMATION.coverSettleMs;

      let scrolling = false;
      let scrollPromise: Promise<void> | null = null;
      let leadScrollTimer: ReturnType<typeof setTimeout> | null = null;

      const startScrolling = () => {
        if (scrollPromise) return;
        scrolling = true;
        scrollPromise = runPacedScrollWhile(container, () => scrolling, isCancelled);
      };

      if (!hasCover && scrollLeadPauseMs > 0) {
        leadScrollTimer = setTimeout(() => {
          startScrolling();
        }, scrollLeadPauseMs);
      }

      for (const field of formFields) {
        if (isCancelled()) return;

        setState((prev) => ({
          ...prev,
          activeFieldId: field.id,
          typedValue: '',
        }));

        if (field.kind === 'text' || field.kind === 'textarea') {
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
        } else if (field.kind === 'cover') {
          await sleep(coverFillMs);
          if (isCancelled()) return;
          setState((prev) => ({
            ...prev,
            coverFilled: true,
            completedValues: { ...prev.completedValues, [field.id]: true },
          }));
          await sleep(coverSettleMs);
          if (isCancelled()) return;
          startScrolling();
        } else if (field.kind === 'toggle') {
          await sleep(BUILDER_ANIMATION.toggleMs);
          if (isCancelled()) return;
          setState((prev) => ({
            ...prev,
            toggleValues: { ...prev.toggleValues, [field.id]: field.value },
            completedValues: { ...prev.completedValues, [field.id]: field.value },
          }));
        }
      }

      if (leadScrollTimer) {
        clearTimeout(leadScrollTimer);
        leadScrollTimer = null;
      }

      startScrolling();

      setState((prev) => ({ ...prev, activeFieldId: null }));
      scrolling = false;
      await scrollPromise;
      if (isCancelled()) return;

      const maxScroll = Math.max(0, container.scrollHeight - container.clientHeight);
      const remaining = maxScroll - container.scrollTop;
      if (remaining > 12) {
        await animateLinearScroll(container, container.scrollTop, maxScroll, BUILDER_ANIMATION.scrollCatchUpMs, isCancelled);
      }
    }

    async function runLoop() {
      await resetForm();

      while (!isCancelled()) {
        const container = scrollRef.current;
        if (!container) return;

        await runFillSequence(container);
        if (isCancelled()) return;

        await sleep(BUILDER_ANIMATION.bottomPauseMs);
        if (isCancelled()) return;

        await animateLinearScroll(container, container.scrollTop, 0, BUILDER_ANIMATION.scrollUpMs, isCancelled);
        if (isCancelled()) return;

        setState((prev) => ({ ...prev, formVisible: false }));
        await sleep(BUILDER_ANIMATION.fadeMs);
        if (isCancelled()) return;

        await resetForm(true);
        await sleep(40);
        if (isCancelled()) return;

        setState((prev) => ({ ...prev, formVisible: true }));
        await sleep(BUILDER_ANIMATION.fadeMs);
        if (isCancelled()) return;
      }
    }

    void runLoop();

    return () => {
      runIdRef.current += 1;
    };
  }, [formFieldsSignature, options.coverFillMs, options.coverSettleMs, options.scrollLeadPauseMs, prefersReducedMotion]);

  return state;
}
