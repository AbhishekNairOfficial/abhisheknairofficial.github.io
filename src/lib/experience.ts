const HIGHLIGHT_LABEL_MAX = 80;
const SENTENCE_LABEL = /^(?:leads|responsible|built|improved|used|delivered|developed)\b/i;
const LABEL_SEPARATOR = ': ';

function capitalizeDetail(detail: string): string {
  const first = detail.charAt(0);
  if (first === '' || first !== first.toLowerCase()) {
    return detail;
  }

  return first.toUpperCase() + detail.slice(1);
}

export function parseExperienceHighlight(text: string): {
  label: string | null;
  detail: string;
} {
  const index = text.indexOf(LABEL_SEPARATOR);
  if (index <= 0 || index > HIGHLIGHT_LABEL_MAX) {
    return { label: null, detail: text };
  }

  const label = text.slice(0, index);
  const detail = text.slice(index + LABEL_SEPARATOR.length);
  if (detail.length === 0 || SENTENCE_LABEL.test(label)) {
    return { label: null, detail: text };
  }

  return { label, detail: capitalizeDetail(detail) };
}
