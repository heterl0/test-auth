export const extractRoleFromToken = (jwt: string | null): string | null => {
  if (!jwt) {
    return null;
  }

  const [, payloadSegment] = jwt.split(".");
  if (!payloadSegment) {
    return null;
  }

  try {
    // Base64URL uses - and _ instead of + and / so tokens can travel safely in URLs.
    const normalized = payloadSegment.replace(/-/g, "+").replace(/_/g, "/");
    const padding = "=".repeat((4 - (normalized.length % 4)) % 4);
    const decodedPayload = atob(normalized + padding);
    const parsed = JSON.parse(decodedPayload);
    return typeof parsed.role === "string" ? parsed.role : null;
  } catch {
    return null;
  }
};
