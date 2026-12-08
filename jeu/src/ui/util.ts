/** Adresse d'une image de l'interface (public/assets/shared/ui). */
export const uiUrl = (name: string) => `${import.meta.env.BASE_URL}assets/shared/ui/${name}.webp`;

export function formatTime(s: number) {
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
}
