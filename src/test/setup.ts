import '@testing-library/jest-dom/vitest';

// jsdom does not implement scrollIntoView; the dashboard shell calls it on nav clicks.
if (!Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = () => {};
}
