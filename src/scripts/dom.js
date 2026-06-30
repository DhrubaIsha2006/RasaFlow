/**
 * Looks up a required DOM element and fails loudly during development if the
 * HTML contract changes.
 */
export function getRequiredElement(selector, root = document) {
  const element = root.querySelector(selector);

  if (!element) {
    throw new Error(`Missing required element: ${selector}`);
  }

  return element;
}

/**
 * Updates the existing emotion card without creating any new UI surface.
 */
export function renderEmotionMessage({ emotionInfo, title, description, color = '#fff' }) {
  const titleElement = getRequiredElement('.current-emotion', emotionInfo);
  const descriptionElement = getRequiredElement('.emotion-description', emotionInfo);

  titleElement.textContent = title;
  titleElement.style.color = color;
  descriptionElement.textContent = description;
}
