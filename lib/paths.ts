/** GitHub's test address lives in a subfolder (/visit-site). This adds it when needed. */
export const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
export const asset = (path: string) => `${base}${path}`;
