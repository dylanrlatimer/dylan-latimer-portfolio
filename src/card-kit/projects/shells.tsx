'use client';

import type { ReactNode } from 'react';
import type { Card3DConfig, Card3DProps, CardMiniConfig, CardMiniProps } from '../core/contract';
import { Shell3D } from '../core/shell/Shell3D';
import { ShellFlat } from '../core/shell/ShellFlat';

export type ProjectShell3DProps = Card3DProps &
  Card3DConfig & {
    children: ReactNode;
    className?: string;
  };

export type ProjectShellFlatProps = CardMiniProps &
  CardMiniConfig & {
    children: ReactNode;
    className?: string;
  };

export function EquivoxShell3D(props: ProjectShell3DProps) {
  return <Shell3D theme='equivox' {...props} />;
}

export function DemoShell3D(props: ProjectShell3DProps) {
  return <Shell3D theme='demo' {...props} />;
}

export function AkubaShell3D(props: ProjectShell3DProps) {
  return <Shell3D theme='akuba' {...props} />;
}

export function EquivoxShellFlat(props: ProjectShellFlatProps) {
  return <ShellFlat theme='equivox' {...props} />;
}

export function DemoShellFlat(props: ProjectShellFlatProps) {
  return <ShellFlat theme='demo' {...props} />;
}

export function AkubaShellFlat(props: ProjectShellFlatProps) {
  return <ShellFlat theme='akuba' {...props} />;
}
