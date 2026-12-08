// Mise au niveau sonore de la vidéo rendue par Remotion (−16 LUFS, le niveau attendu par les réseaux sociaux).
// L'image n'est pas réencodée. Résultat : ../red-panda-annonce-<langue>.mp4
import { execFileSync } from 'node:child_process';

const lang = process.argv[2] ?? 'fr';
const brut = `out/brut-${lang}.mp4`;
const sortie = `../red-panda-annonce-${lang}.mp4`;
execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', brut, '-c:v', 'copy', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', sortie], { stdio: 'inherit' });
console.log('→', sortie);
