import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Reusable character-lock formula; written verbatim to entry.txt.
const entry = `PIP LOCK (paste verbatim/shot)
1 ANCHOR: Pip, 8, round face, copper bob, teal bow left, freckles, amber eyes, mustard raincoat, navy leggings, red boots, head:body 1:2.5. Ref sheet front/side/back/3-4+6 expressions, same outfit. Pin hero+sheet/gen: ref/IP-Adapter/LoRA .8, seed 4217, denoise .45.
2 TEMPLATE: [ANCHOR]+[action/expression]+[camera lens/move]+[lighting]+[bg/props #F2B705/#0E7C86]+[style:flat 2D, clean line, cel shade]. Negative:'new face, hair/outfit change, extra limbs, blur, watermark'. Lock wardrobe/props/palette; vary pose/expression; match-cut bow/coat.
3 VOICE: One clone: child alto, slight lisp, 150wpm, fixed TTS seed. ≤12 words/shot, phoneme lip-sync, 0.3s gaps. Ambience -24dB, music -12dB under speech, SFX on action frame.
4 FINISH: Gen 720p, upscale 2x, interpolate 24>48fps, deflicker/temporal denoise, inpaint hands/eyes. Export H.264 1080p48, -14 LUFS.
5 CHECK: Diff face/hair/bow/coat vs ref/shot; >1 trait drift=regen (denoise↓ ref↑). Reject outfit/voice change.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, entry, "utf8");
try {
  chmodSync(file, 0o644);
} catch {
  // Permissions are best-effort; the file content is what matters.
}
