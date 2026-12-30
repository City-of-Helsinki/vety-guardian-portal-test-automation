import { expect } from '@playwright/test';

// The frontend's request to Tunnistus that renews the access token with the refresh token.
// Other requests to the same address (login, API tokens) have a different grant_type.
export function isTokenRefresh(request) {
  return (
    request.url().endsWith('/openid-connect/token') &&
    new URLSearchParams(request.postData() ?? '').get('grant_type') === 'refresh_token'
  );
}

// Changes when the frontend thinks the access token expires: seconds from now, negative = already
// expired. The token itself doesn't change. The frontend reads the time when the page is loaded,
// so reload the page after this.
export async function setAccessTokenExpiry(page, seconds) {
  await page.evaluate((secondsFromNow) => {
    // Saved by the frontend's login library (oidc-client-ts)
    const key = Object.keys(sessionStorage).find((name) => name.startsWith('oidc.user:'));
    if (!key) throw new Error('No logged-in user in sessionStorage');
    const user = JSON.parse(sessionStorage.getItem(key));
    user.expires_at = Math.floor(Date.now() / 1000) + secondsFromNow;
    sessionStorage.setItem(key, JSON.stringify(user));
  }, seconds);
}

// Collects the page's token renewals from now on. The tokens are never printed, only their count.
export function collectTokenRefreshes(page) {
  const requests = [];
  page.on('request', (request) => {
    if (isTokenRefresh(request)) requests.push(request);
  });

  return {
    // There were exactly `count` renewals, each with a different refresh token, and all succeeded
    async expectAllSucceeded(count) {
      const refreshTokens = requests.map((request) => new URLSearchParams(request.postData()).get('refresh_token'));
      expect(new Set(refreshTokens).size, 'Each refresh token should be used only once').toBe(refreshTokens.length);
      expect(requests.length, 'Number of token renewals').toBe(count);
      for (const request of requests) {
        const response = await request.response();
        expect(response?.status(), 'Tunnistus should accept the token renewal').toBe(200);
      }
    },
  };
}
