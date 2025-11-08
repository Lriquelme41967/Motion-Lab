// src/stores/citaModalStore.ts
import { atom } from 'nanostores';

export const isCitaModalOpen = atom(false);

export function openCitaModal() {
  isCitaModalOpen.set(true);
}

export function closeCitaModal() {
  isCitaModalOpen.set(false);
}