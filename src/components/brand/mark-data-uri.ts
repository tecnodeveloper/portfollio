/**
 * The Z@in mark as a base64 data URI, for `next/og`.
 *
 * Satori renders a narrow subset of SVG as elements, so the social cards
 * embed the mark as an <img> instead. Kept here, next to the component, so
 * the two drawings move together — the paths below are the same ones in
 * ZainMark.tsx, with the theme tokens resolved to their literal values
 * because an OG card is rendered without a stylesheet.
 */
const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40"><g fill="none" stroke="#e8edf2" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M32.4 13.4A14 14 0 1 0 32.4 26.6"/><path d="M12.8 14.6h13.6L13.6 25.6h13.6"/></g><circle cx="33.6" cy="20" r="2.7" fill="#c9973f"/></svg>`;

export const MARK_DATA_URI = `data:image/svg+xml;base64,${Buffer.from(mark).toString("base64")}`;
