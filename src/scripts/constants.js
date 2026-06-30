export const ASSET_PATHS = Object.freeze({
  timelineCsv: 'data/rasa_timeline.csv',
  audio: 'audio/garaj_garaj.mp3'
});

export const VISUALIZER_CONFIG = Object.freeze({
  barCount: 80,
  defaultTotalDuration: 64.1,
  audioDurationFallbackDelayMs: 300
});

export const SELECTORS = Object.freeze({
  audioPlayer: '#audioPlayer',
  playButton: '#playButton',
  powerSwitch: '#powerSwitch',
  frequencyBars: '#frequencyBars',
  timelineProgress: '#timelineProgress',
  emotionInfo: '#emotionInfo',
  currentEmotion: '.current-emotion',
  emotionDescription: '.emotion-description'
});

export const UI_COPY = Object.freeze({
  playIcon: '▶',
  pauseIcon: '⏸',
  dataErrorTitle: 'DATA ERROR',
  dataErrorDescription: 'Unable to load rasa_timeline.csv',
  audioErrorTitle: 'AUDIO ERROR',
  audioErrorDescription: 'Unable to load audio/garaj_garaj.mp3'
});

export const EMOTION_COLORS = Object.freeze({
  SHANTA: '#87CEEB',
  KARUNA: '#4682B4',
  RAUDRA: '#DC143C',
  VEERA: '#FF4500',
  HASYA: '#FFD700',
  BHAYANAK: '#8B008B',
  SHRINGAR: '#FF69B4',
  ADBHUTA: '#00CED1'
});

export const APP_STATUS = Object.freeze({
  loading: 'loading',
  ready: 'ready',
  error: 'error'
});
