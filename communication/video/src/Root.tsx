import { Composition } from 'remotion';
import { Annonce, dureeTotale } from './Annonce';

export const FPS = 30;

/** Deux compositions : la même bande-annonce en français et en anglais. */
export function Root() {
  return (
    <>
      <Composition id="AnnonceFR" component={Annonce} durationInFrames={dureeTotale} fps={FPS} width={1920} height={1080} defaultProps={{ lang: 'fr' as const }} />
      <Composition id="AnnonceEN" component={Annonce} durationInFrames={dureeTotale} fps={FPS} width={1920} height={1080} defaultProps={{ lang: 'en' as const }} />
    </>
  );
}
