import {
  APP_STATUS,
  ASSET_PATHS,
  EMOTION_COLORS,
  SELECTORS,
  UI_COPY,
  VISUALIZER_CONFIG
} from './constants.js';
import { getRequiredElement, renderEmotionMessage } from './dom.js';
import { loadEmotionTimeline } from './timeline-csv.js';

/**
 * Coordinates audio playback, rasa timeline lookup, and the animated bar view.
 * The class deliberately owns interaction state, while CSV parsing and DOM
 * lookup details live in separate modules.
 */
export class RasaVisualizer {
  constructor() {
    this.status = APP_STATUS.loading;
    this.isPlaying = false;
    this.isVisualizerOn = true;
    this.currentTime = 0;
    this.totalDuration = VISUALIZER_CONFIG.defaultTotalDuration;
    this.emotionTimeline = [];
    this.bars = [];

    this.elements = this.getElements();
  }

  /**
   * Initializes static bars, event listeners, audio metadata, and timeline data.
   */
  async init() {
    this.createFrequencyBars();
    this.setupAudio();
    this.setupEvents();

    try {
      this.emotionTimeline = await loadEmotionTimeline(ASSET_PATHS.timelineCsv);
      this.status = APP_STATUS.ready;
      this.updateEmotionDisplay();
    } catch (error) {
      this.status = APP_STATUS.error;
      this.handleDataError(error);
    }
  }

  /**
   * Centralizes all DOM requirements so markup changes fail in one predictable
   * place instead of causing scattered null-reference errors.
   */
  getElements() {
    return {
      audio: getRequiredElement(SELECTORS.audioPlayer),
      playButton: getRequiredElement(SELECTORS.playButton),
      powerSwitch: getRequiredElement(SELECTORS.powerSwitch),
      frequencyBars: getRequiredElement(SELECTORS.frequencyBars),
      timelineProgress: getRequiredElement(SELECTORS.timelineProgress),
      emotionInfo: getRequiredElement(SELECTORS.emotionInfo)
    };
  }

  /**
   * Creates the same number of randomized bars as the original prototype.
   */
  createFrequencyBars() {
    const { frequencyBars } = this.elements;
    frequencyBars.innerHTML = '';

    for (let index = 0; index < VISUALIZER_CONFIG.barCount; index++) {
      const bar = document.createElement('div');
      bar.className = 'bar';
      bar.dataset.base = (20 + Math.random() * 30).toFixed(1);
      frequencyBars.appendChild(bar);
    }

    this.bars = Array.from(frequencyBars.children);
    this.resetBars();
  }

  /**
   * Wires audio metadata, playback progress, completion, and load failure paths.
   */
  setupAudio() {
    const { audio } = this.elements;

    audio.addEventListener('loadedmetadata', () => {
      this.syncAudioDuration();
    });

    audio.addEventListener('timeupdate', () => {
      if (!this.isPlaying) return;

      this.currentTime = audio.currentTime;
      this.updateProgress();
      this.updateEmotionDisplay();

      if (this.isVisualizerOn) {
        this.updateVisualization();
      }
    });

    audio.addEventListener('ended', () => {
      this.isPlaying = false;
      this.elements.playButton.innerHTML = UI_COPY.playIcon;
      this.currentTime = this.totalDuration;
      this.updateProgress();
      this.updateEmotionDisplay();
    });

    audio.addEventListener('error', () => {
      this.handleAudioError(new Error(`Unable to load ${ASSET_PATHS.audio}`));
    });

    setTimeout(() => {
      this.syncAudioDuration();
    }, VISUALIZER_CONFIG.audioDurationFallbackDelayMs);
  }

  /**
   * Uses the browser's real media duration when metadata is available.
   */
  syncAudioDuration() {
    const { duration } = this.elements.audio;

    if (duration && Number.isFinite(duration)) {
      this.totalDuration = duration;
    }
  }

  /**
   * Connects pointer and keyboard controls to the playback model.
   */
  setupEvents() {
    const { playButton, powerSwitch } = this.elements;

    playButton.addEventListener('click', (event) => {
      event.stopPropagation();
      this.togglePlay();
    });

    powerSwitch.addEventListener('click', (event) => {
      event.stopPropagation();
      this.toggleVisualizer();
    });

    powerSwitch.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        this.toggleVisualizer();
      }
    });
  }

  /**
   * Starts or pauses the audio while keeping the play button glyph in sync.
   */
  async togglePlay() {
    const { audio, playButton } = this.elements;

    if (!this.isPlaying) {
      try {
        await audio.play();
        this.isPlaying = true;
        playButton.innerHTML = UI_COPY.pauseIcon;
      } catch (error) {
        this.isPlaying = false;
        playButton.innerHTML = UI_COPY.playIcon;
        this.handlePlaybackError(error);
      }
    } else {
      audio.pause();
      this.isPlaying = false;
      playButton.innerHTML = UI_COPY.playIcon;
    }
  }

  /**
   * Toggles bar animation while preserving the original quiet reset state.
   */
  toggleVisualizer() {
    const { powerSwitch } = this.elements;

    this.isVisualizerOn = !this.isVisualizerOn;
    powerSwitch.classList.toggle('on', this.isVisualizerOn);

    if (!this.isVisualizerOn) {
      this.resetBars();
    } else {
      this.updateVisualization();
    }
  }

  /**
   * Returns all bars to the muted baseline used by the original switch state.
   */
  resetBars() {
    this.bars.forEach((bar) => {
      bar.style.height = '8px';
      bar.style.background = 'linear-gradient(to top, #6b4c7a, #a27bb5)';
    });
  }

  /**
   * Updates the timeline fill based on current playback time.
   */
  updateProgress() {
    const percent = Math.min(100, (this.currentTime / this.totalDuration) * 100);
    this.elements.timelineProgress.style.width = `${percent}%`;
  }

  /**
   * Finds the active rasa segment for the current audio timestamp.
   */
  getCurrentEmotion() {
    const currentSegment = this.emotionTimeline.find((segment) => (
      this.currentTime >= segment.start && this.currentTime < segment.end
    ));

    return currentSegment || this.emotionTimeline[this.emotionTimeline.length - 1] || null;
  }

  /**
   * Refreshes the visible emotion label, description, and label color.
   */
  updateEmotionDisplay() {
    const emotion = this.getCurrentEmotion();
    if (!emotion) return;

    renderEmotionMessage({
      emotionInfo: this.elements.emotionInfo,
      title: emotion.emotion,
      description: emotion.description,
      color: EMOTION_COLORS[emotion.emotion] || '#fff'
    });
  }

  /**
   * Animates the bars with the same randomized height behavior as before,
   * tinted by the active emotion color.
   */
  updateVisualization() {
    const emotion = this.getCurrentEmotion();
    if (!emotion) return;

    const color = EMOTION_COLORS[emotion.emotion] || '#a855f7';

    this.bars.forEach((bar, index) => {
      const height = this.getRandomBarHeight(index);
      bar.style.height = `${height}%`;
      bar.style.background = `linear-gradient(to top, ${color}, #fff)`;
    });
  }

  /**
   * Encapsulates the prototype's original random-height biasing formula.
   */
  getRandomBarHeight(index) {
    let height = 15 + Math.random() * 75;

    if (index % 3 === 0) height *= 0.7;
    if (index % 7 === 0) height *= 1.3;

    return Math.min(100, Math.max(8, height));
  }

  /**
   * Shows a graceful data-load failure in the existing emotion card.
   */
  handleDataError(error) {
    console.error(error);
    renderEmotionMessage({
      emotionInfo: this.elements.emotionInfo,
      title: UI_COPY.dataErrorTitle,
      description: UI_COPY.dataErrorDescription
    });
  }

  /**
   * Shows a graceful audio-load failure without introducing new UI chrome.
   */
  handleAudioError(error) {
    console.error(error);
    this.isPlaying = false;
    this.elements.playButton.innerHTML = UI_COPY.playIcon;
    renderEmotionMessage({
      emotionInfo: this.elements.emotionInfo,
      title: UI_COPY.audioErrorTitle,
      description: UI_COPY.audioErrorDescription
    });
  }

  /**
   * Logs blocked playback attempts, such as browser autoplay protection.
   */
  handlePlaybackError(error) {
    console.error('Audio playback failed.', error);
  }
}
