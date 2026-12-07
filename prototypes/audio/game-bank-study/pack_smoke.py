"""Design the two map-scale smoke cues; keep combat.ogg byte-for-byte unchanged."""
import argparse
import json
from pathlib import Path
import subprocess
import tempfile

import numpy as np
from render import RATE, audition_level, band, edges, mode, pan, read_source, time, write


def contact(path, t, lo, hi):
    # Borrow only the first contact from the previous, locally unpacked weapon studies.
    raw = read_source(path).mean(axis=1)
    onset = np.flatnonzero(abs(raw) > np.max(abs(raw)) * .045)[0]
    grain = raw[onset:onset + round(.075 * RATE)]
    grain = band(grain, lo, hi)
    grain /= np.max(abs(grain))
    return np.pad(grain, (0, len(t) - len(grain))) * np.exp(-t / .025)


def voice(sources, shell):
    t = time(.78 if shell else .52)
    noise = np.random.default_rng(811 if shell else 302).normal(size=len(t))
    if shell:
        tap = contact(sources / "SFX_Impact_120-130_Ground_1.wav", t, 160, 1600)
        body = mode(t, 106 + 97*np.exp(-t/.026), .004, .062)
        dry = .44*tap + .54*body
        # A single low contact opens into a soft, slightly delayed release of air.
        air = np.maximum(0, t - .033)
        dry += .58 * band(noise, 420, 2350) * -np.expm1(-air/.043) * np.exp(-air/.165)
    else:
        tap = contact(sources / "SFX_SH_Mortar_82mm_Generic_Close1.wav", t, 380, 2100)
        puff = .32*tap + .44*mode(t, 220 + 160*np.exp(-t/.014), .003, .027)
        puff += .62*band(noise, 720, 2900) * -np.expm1(-t/.012) * np.exp(-t/.073)
        # The doublet is baked into one voice; a salvo never doubles the voice budget.
        gap = round(.096 * RATE)
        dry = puff.copy()
        dry[gap:] += .73*puff[:-gap]
    stereo = edges(pan(dry), .002, .045)
    db = -22.5 if shell else -24.5
    return stereo * min(10**(db/20) / audition_level(stereo), .64 / np.max(abs(stereo)))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("sources", type=Path)
    parser.add_argument("out", type=Path)
    args = parser.parse_args()
    shell, vehicle = (voice(args.sources, shell) for shell in (True, False))
    silence = lambda secs: np.zeros((round(secs * RATE), 2))
    seq = [silence(.05), shell, silence(.14), vehicle, silence(.05)]
    clips = {"smokeShell": [.05, len(shell)/RATE], "smokeVehicle": [sum(map(len, seq[:3]))/RATE, len(vehicle)/RATE]}
    args.out.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        wav = Path(tmp) / "smoke.wav"
        # Undo equal-power centre panning: Web Audio applies it once at playback.
        write(wav, np.concatenate(seq).sum(axis=1) / np.sqrt(2))
        subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", str(wav), "-map_metadata", "-1",
                        "-c:a", "libopus", "-b:a", "48k", "-frame_duration", "10", str(args.out/"smoke.ogg")], check=True)
    (args.out/"smoke.json").write_text(json.dumps(clips, separators=(",", ":")) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
