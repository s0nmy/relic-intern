/**
 * AudioContext を再生できる状態にする。ユーザーのタップの中から呼ぶこと。
 * 操作がないと resume() が終わらないブラウザがあるため、待つ時間に上限を設ける
 */
export async function resumeAudio(context: AudioContext): Promise<boolean> {
  if (context.state !== "running") {
    await Promise.race([
      context.resume().catch(() => undefined),
      new Promise((resolve) => setTimeout(resolve, 1_000)),
    ]);
  }
  return (context.state as AudioContextState) === "running";
}

const NOTE_S = 0.18;

/** 短い音を順番に鳴らす */
export function playNotes(context: AudioContext, notesHz: readonly number[], volume: number) {
  notesHz.forEach((frequency, i) => {
    const startAt = context.currentTime + i * NOTE_S;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, startAt);
    gain.gain.exponentialRampToValueAtTime(0.001, startAt + NOTE_S);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(startAt);
    oscillator.stop(startAt + NOTE_S);
  });
}
