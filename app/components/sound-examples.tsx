"use client";

import { useState } from "react";

const sounds = [
  { id: "koel", label: "Koel", name: "Asian koel", detail: "Four calls, each with a similar stack of harmonics." },
  { id: "warbler", label: "Warbler", name: "Blyth’s reed warbler", detail: "Short notes at different pitches, then four narrow vertical bands." },
  { id: "dog", label: "Dog", name: "Dog bark", detail: "A single burst of sound across many frequencies." },
  { id: "rain", label: "Rain", name: "Rain", detail: "Steady sound across a broad range of frequencies." },
];

export function SoundExamples({ directory }: { directory: string }) {
  const [selected, select] = useState(sounds[0]);
  return (
    <figure className="sounds">
      <div className="sound-plot">
        {sounds.map(sound => (
          <img key={sound.id} hidden={selected !== sound} width="1369" height="831"
            src={directory + sound.id + ".png"} alt={sound.name + " mel spectrogram. " + sound.detail} />
        ))}
      </div>
      <div className="sound-options" role="group" aria-label="Choose a spectrogram">
        {sounds.map(sound => (
          <button key={sound.id} type="button" aria-pressed={sound === selected}
            onClick={() => select(sound)}>{sound.label}</button>
        ))}
      </div>
      <figcaption aria-live="polite" aria-atomic="true">
        <strong>{selected.name}.</strong> {selected.detail}
      </figcaption>
    </figure>
  );
}
