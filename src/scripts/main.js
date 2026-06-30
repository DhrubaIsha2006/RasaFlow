import { RasaVisualizer } from './rasa-visualizer.js';

/**
 * Application entry point for the static GitHub Pages build.
 */
async function boot() {
  const visualizer = new RasaVisualizer();
  await visualizer.init();

  window.addEventListener('resize', () => {
    // Reserved for responsive reflow hooks; current CSS handles layout.
  });
}

boot().catch((error) => {
  console.error('Rasa visualizer failed to initialize.', error);
});
