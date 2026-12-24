// Add verified HTTPS deployment URLs by project ID when available.
export const deployments = {};

export function liveUrl(id) {
  const value = deployments[id];
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}
