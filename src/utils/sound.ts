export class SoundManager {
  private audioContext: AudioContext | null = null;

  constructor() {
    this.initAudioContext();
  }

  private initAudioContext() {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  public playGentleChime() {
    this.initAudioContext();
    if (!this.audioContext) return;

    // 音の高さ（周波数）の定義。メジャーペンタトニックスケールのような心地よい和音
    const frequencies = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6

    frequencies.forEach((freq, index) => {
      const oscillator = this.audioContext!.createOscillator();
      const gainNode = this.audioContext!.createGain();

      oscillator.type = 'sine'; // サイン波は柔らかい音
      oscillator.frequency.value = freq;

      // 音のエンベロープ（時間的な音量変化）を設定して「ポーン」という減衰音を作る
      const now = this.audioContext!.currentTime;
      const startTime = now + index * 0.1; // 少しずらして鳴らす（アルペジオ効果）
      
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(0.1, startTime + 0.1); // アタック：ふわっと立ち上がる
      gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + 3.0); // リリース：ゆっくり消える

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext!.destination);

      oscillator.start(startTime);
      oscillator.stop(startTime + 3.0);
    });
  }

  // ユーザーインタラクションが必要なブラウザのためにコンテキストを再開する
  public async resumeContext() {
    if (this.audioContext?.state === 'suspended') {
      await this.audioContext.resume();
    }
  }
}

export const soundManager = new SoundManager();
