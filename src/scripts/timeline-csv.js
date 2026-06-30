const EXPECTED_TIMELINE_HEADER = Object.freeze(['start', 'end', 'emotion', 'description']);

/**
 * Fetches the external rasa timeline and normalizes it into numeric segments.
 */
export async function loadEmotionTimeline(csvUrl) {
  const response = await fetch(csvUrl);

  if (!response.ok) {
    throw new Error(`Could not load ${csvUrl}: ${response.status} ${response.statusText}`);
  }

  return parseEmotionTimelineCsv(await response.text());
}

/**
 * Parses the required start,end,emotion,description CSV schema.
 */
export function parseEmotionTimelineCsv(csvText) {
  const rows = csvText
    .trim()
    .split(/\r?\n/)
    .filter(Boolean)
    .map(parseCsvLine);

  const [header, ...dataRows] = rows;
  validateHeader(header);

  const segments = dataRows.map(([start, end, emotion, description]) => ({
    start: Number.parseFloat(start),
    end: Number.parseFloat(end),
    emotion: emotion.trim().toUpperCase(),
    description: description.trim()
  }));

  if (segments.length === 0 || segments.some((segment) => !isValidTimelineSegment(segment))) {
    throw new Error('CSV contains no valid emotion timeline segments.');
  }

  return segments;
}

/**
 * Splits one CSV row while preserving commas inside quoted fields.
 */
function parseCsvLine(line) {
  const fields = [];
  let field = '';
  let isQuoted = false;

  for (let index = 0; index < line.length; index++) {
    const char = line[index];
    const nextChar = line[index + 1];

    if (char === '"' && nextChar === '"') {
      field += '"';
      index++;
    } else if (char === '"') {
      isQuoted = !isQuoted;
    } else if (char === ',' && !isQuoted) {
      fields.push(field);
      field = '';
    } else {
      field += char;
    }
  }

  fields.push(field);
  return fields;
}

/**
 * Guards against silently accepting a different research-data schema.
 */
function validateHeader(header) {
  const hasExpectedHeader = header
    && EXPECTED_TIMELINE_HEADER.every((name, index) => header[index] === name);

  if (!hasExpectedHeader) {
    throw new Error(`CSV must use this header: ${EXPECTED_TIMELINE_HEADER.join(',')}`);
  }
}

/**
 * Confirms a timeline row can be used for timestamp-based emotion lookup.
 */
function isValidTimelineSegment(segment) {
  return Number.isFinite(segment.start)
    && Number.isFinite(segment.end)
    && segment.end > segment.start
    && segment.emotion.length > 0
    && segment.description.length > 0;
}
