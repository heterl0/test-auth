const TOKEN_COOKIE_NAME = "auth_token";

export const persistTokenCookie = (value: string | null) => {
  if (typeof document === "undefined") {
    return;
  }

  if (value) {
    document.cookie = `${TOKEN_COOKIE_NAME}=${value}; path=/`;
    return;
  }

  document.cookie = `${TOKEN_COOKIE_NAME}=; path=/; max-age=0`;
};
