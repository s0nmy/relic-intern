import { useCallback, useEffect, useRef } from "react";
import { playNotes, resumeAudio } from "@/lib/audio";
import { BUZZER_DURATION_S } from "@/lib/constants";
import { vibrate } from "@/lib/utils";
import { useLatest } from "./useLatest";

const FREQUENCY_HZ = 2_000;
const BEEP_S = 0.3;
const CYCLE_S = 0.5;
/** ブザーや警報と間違えないよう、低めの柔らかい音にする */
const CHIME_HZ = [523, 659, 784];

/** 高齢者側のブザー。断続音を鳴らし、一定時間で自動的に止まる */
export function useBuzzer(onAutoStop: () => void) {
  const contextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  /** start の準備中に stop された場合に、鳴り始めないようにするための番号 */
  const requestRef = useRef(0);
  const onAutoStopRef = useLatest(onAutoStop);

  /** タップの中から呼ぶ。再生できる状態になったら true */
  const unlock = useCallback(async () => {
    contextRef.current ??= new AudioContext();
    return resumeAudio(contextRef.current);
  }, []);

  const stop = useCallback(() => {
    requestRef.current++;
    const oscillator = oscillatorRef.current;
    if (!oscillator) return;
    oscillatorRef.current = null;
    oscillator.onended = null;
    oscillator.stop();
    oscillator.disconnect();
    vibrate(0);
  }, []);

  /** 実際に鳴り始めたら true */
  const start = useCallback(async () => {
    stop();
    const request = requestRef.current;
    const context = contextRef.current;
    if (!context || !(await resumeAudio(context)) || request !== requestRef.current) return false;

    const oscillator = context.createOscillator();
    const gain = context.createGain();
    // 矩形波は倍音を多く含み、小さなスピーカーでも聞き取りやすい
    oscillator.type = "square";
    oscillator.frequency.value = FREQUENCY_HZ;
    gain.gain.value = 0;
    // タブが裏に回っても乱れないよう、終わりまでの断続を先に予約する
    const startAt = context.currentTime;
    for (let t = 0; t < BUZZER_DURATION_S; t += CYCLE_S) {
      gain.gain.setValueAtTime(1, startAt + t);
      gain.gain.setValueAtTime(0, startAt + t + BEEP_S);
    }
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(startAt);
    oscillator.stop(startAt + BUZZER_DURATION_S);
    oscillator.onended = () => {
      stop();
      onAutoStopRef.current();
    };
    oscillatorRef.current = oscillator;
    vibrate(Array.from({ length: 40 }, (_, i) => (i % 2 === 0 ? 300 : 200)));
    return true;
  }, [stop, onAutoStopRef]);

  /** 家族が近づいたことを知らせる、やさしい音と短い振動。ブザーが鳴っている間は出さない */
  const chime = useCallback(() => {
    if (oscillatorRef.current) return;
    vibrate(200);
    if (contextRef.current?.state === "running") playNotes(contextRef.current, CHIME_HZ, 0.3);
  }, []);

  useEffect(
    () => () => {
      stop();
      void contextRef.current?.close();
      contextRef.current = null;
    },
    [stop],
  );

  return { unlock, start, stop, chime };
}
