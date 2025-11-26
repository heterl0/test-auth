const TOKEN_COOKIE_NAME = "auth_token";

export const readTokenFromCookie = () => {
  if (typeof document === "undefined") {
    return null;
  }

  const cookie = document.cookie
    .split("; ")
    .find((segment) => segment.startsWith(`${TOKEN_COOKIE_NAME}=`));

  if (!cookie) {
    return null;
  }

  return cookie.slice(cookie.indexOf("=") + 1) || null;
};
