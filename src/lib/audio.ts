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
