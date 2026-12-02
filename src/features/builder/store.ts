'use client';
/**
 * The single active builder selection, shared by the homepage builder, the ecosystem explorer,
 * "Add to my project" on solution pages and the contact form. External store + sessionStorage
 * (`dc-builder`, non-sensitive enum IDs only). Storage failures fall back to memory silently.
 */
import { useSyncExternalStore } from 'react';
import { EMPTY_SELECTION, parseSelection, type BuilderSelection } from './selection';

export const BUILDER_STORAGE_KEY = 'dc-builder';

let current: BuilderSelection | null = null; // null = not yet read from storage
const listeners = new Set<() => void>();

function read(): BuilderSelection {
  if (current) return current;
  try {
    const raw = window.sessionStorage.getItem(BUILDER_STORAGE_KEY);
    current = (raw && parseSelection(JSON.parse(raw))) || EMPTY_SELECTION;
  } catch {
    current = EMPTY_SELECTION;
  }
  return current;
}

export function getSelection(): BuilderSelection {
  return typeof window === 'undefined' ? EMPTY_SELECTION : read();
}

export function setSelection(next: BuilderSelection | ((prev: BuilderSelection) => BuilderSelection)) {
  const value = typeof next === 'function' ? next(read()) : next;
  if (value === current) return;
  current = value;
  try {
    if (value.businessType === null && value.capabilities.length === 0) window.sessionStorage.removeItem(BUILDER_STORAGE_KEY);
    else window.sessionStorage.setItem(BUILDER_STORAGE_KEY, JSON.stringify(value));
  } catch {
    /* storage blocked: keep the in-memory selection */
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === BUILDER_STORAGE_KEY) {
      current = null;
      listener();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

const serverSnapshot = () => EMPTY_SELECTION;

/** Reactive selection. Server render and first hydration see the empty selection (spec: initial state empty). */
export function useBuilderSelection(): BuilderSelection {
  return useSyncExternalStore(subscribe, getSelection, serverSnapshot);
}
