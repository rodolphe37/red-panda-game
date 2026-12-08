import { useEffect } from 'react';
import { setAudioSettings, sfx, useAudioSettings } from '../game/audio';
import { hud } from '../game/store';
import { Card } from './Card';
import { FullscreenCheck, InstallButton, InstallIosHint } from './Install';
import { Sprite } from './Sprite';

/** Réglages du joueur : volume de la musique et des effets, plein écran, installation, crédits des sons. */
export function SettingsPanel({ onTuning }: { onTuning: () => void }) {
  const a = useAudioSettings();
  const close = () => hud.set({ settings: false });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.code === 'Escape') { e.stopImmediatePropagation(); hud.set({ settings: false }); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, []);

  const pct = (v: number) => Math.round(v * 100);
  return (
    <div className="overlay settings" role="dialog" aria-modal="true" aria-label="Réglages">
      <Card title="Réglages">
        <label className="vol">
          <Sprite sheet="ui_set" frames={2} frame={1} className="ico" />
          <span>Musique</span>
          <input type="range" min={0} max={100} step={5} value={pct(a.music)} disabled={a.muted}
            onChange={e => setAudioSettings({ music: Number(e.target.value) / 100 })} />
          <b>{pct(a.music)}</b>
        </label>
        <label className="vol">
          <Sprite sheet="ui_set" frames={2} frame={1} className="ico" />
          <span>Effets</span>
          <input type="range" min={0} max={100} step={5} value={pct(a.sfx)} disabled={a.muted}
            onChange={e => { setAudioSettings({ sfx: Number(e.target.value) / 100 }); sfx('firefly'); }} />
          <b>{pct(a.sfx)}</b>
        </label>
        <div className="checks">
          <label className="check">
            <input type="checkbox" checked={a.muted} onChange={e => setAudioSettings({ muted: e.target.checked })} />
            Couper tous les sons
          </label>
          <FullscreenCheck />
        </div>
        <InstallIosHint />

        <details className="credits">
          <summary>Crédits</summary>
          <p><b>Musique</b></p>
          <p>Contains music ©2025 Retro Indie Josh (https://retroindiejosh.itch.io)<br />Licensed under Creative Commons Attribution 4.0 International</p>
          <p>Menu Music Loops by SamWritesMusic</p>
          <p>Guardian themes rendered with the TimGM6mb soundfont by Tim Brechbill</p>
          <p><b>Effets sonores</b></p>
          <p>Triple Treat by Sable Bloom · Crisp Puzzle · Raw Signal · Free Puzzle Sounds · UI Pack by Kenney (CC0)</p>
        </details>

        <div className="row">
          <InstallButton />
          <button onClick={() => { close(); onTuning(); }}>Physique (T)</button>
          <button className="primary" autoFocus data-sfx="back" onClick={close}>Fermer</button>
        </div>
      </Card>
    </div>
  );
}
