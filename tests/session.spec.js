import { test, expect } from '@playwright/test';
import { LanguageSelector } from '../components/LanguageSelector';
import { LoginPage } from '../components/LoginPage';
import { users } from '../test-data/users';
import { collectTokenRefreshes, isTokenRefresh, setAccessTokenExpiry } from '../utils/session';

const selectors = require("../test-data/selectors");

// Staying logged in: the frontend renews the user's short-lived access token (about 5 min)
// from Helsinki Tunnistus with a refresh token. Tunnistus accepts each refresh token only
// once. If the frontend sends the same one twice, Tunnistus answers 400 "Maximum allowed
// refresh token reuse exceeded" and ends the session, so the user is logged out.
//
// These tests use the real Tunnistus. They don't wait for the token to expire: they change
// the expiry time that the frontend has saved in the browser.
test.describe("HKI-Vety Guardian Portal Session", () => {
  // One at a time: the tests log in as the same user
  test.describe.configure({ mode: 'default' });

  test.beforeEach(async ({ page }) => {
    await page.goto(selectors.mainPagePath);
    await new LanguageSelector(page).select('fi');
    // Own login session (not the saved one): other tests logging in with the same session
    // would affect its refresh tokens, and a failure here would end the session for them too
    await new LoginPage(page).loginAs(users.guardianOfChildNotOfPreschoolAge, { useSavedSession: false });
  });

  // Tests: a user who has already identified can log in again in a new tab.
  // Does: opens new tabs and clicks "Kirjaudu sisään" in each. suomi.fi is skipped, because
  // the Tunnistus session is still valid, so the user returns to the portal very quickly.
  // Bug this catches: the user was logged in but stayed on /auth/helsinki/return and the
  // landing page never opened. It depended on timing, so the login is repeated.
  test("Log in again in a new tab opens the landing page", async ({ context }) => {
    for (let i = 1; i <= 4; i++) {
      await test.step(`New tab ${i}`, async () => {
        // A new tab has no tokens (they are in sessionStorage), so it starts logged out
        const tab = await context.newPage();
        const loginPage = new LoginPage(tab);
        await loginPage.open();
        await loginPage.loginButton.click();

        await expect(loginPage.landingChildren, 'Login should open the landing page').toBeVisible({ timeout: 10000 });
        await expect(tab).toHaveURL(/\/landing$/);
        await tab.close();
      });
    }
  });

  // Tests: the user stays logged in when the page is reloaded after the access token has
  // expired (e.g. the user returns to the portal after a break).
  // Does: marks the access token as expired and reloads the page. Done twice, because the
  // second renewal shows that the new refresh token from the first one was saved.
  // Bug this catches: the page sent the same refresh token twice when it loaded, and the
  // user was logged out.
  test("Reload with an expired access token keeps the user logged in", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const refreshes = collectTokenRefreshes(page);

    for (let i = 1; i <= 2; i++) {
      await test.step(`Expire the access token and reload (${i})`, async () => {
        await setAccessTokenExpiry(page, -10);
        const renewed = page.waitForResponse((response) => isTokenRefresh(response.request()));
        await page.reload();
        await renewed;

        await expect(loginPage.landingChildren, 'The user should stay logged in').toBeVisible({ timeout: 10000 });
        await expect(loginPage.loggedInUser).toBeVisible();
      });
    }

    await test.step("Each refresh token was used only once", async () => {
      await refreshes.expectAllSucceeded(2);
    });
  });

  // Tests: the access token is renewed automatically while the user is on the page.
  // Does: sets the access token to expire in 62 s and reloads, so that the frontend reads the
  // new time. The frontend renews the token 60 s before it expires, i.e. within seconds.
  // Bug this catches: the same refresh token was sent twice. The user still looked logged in,
  // but the session had ended in Tunnistus, so the next renewal would have logged them out.
  test("Access token is renewed automatically before it expires", async ({ page }) => {
    const refreshes = collectTokenRefreshes(page);

    await test.step("Wait for the automatic renewal", async () => {
      await setAccessTokenExpiry(page, 62);
      const renewed = page.waitForResponse((response) => isTokenRefresh(response.request()), { timeout: 15000 });
      await page.reload();
      await renewed;
      // A second renewal with the same token would come right after the first one
      await page.waitForTimeout(1000);
    });

    await test.step("The refresh token was used only once", async () => {
      await refreshes.expectAllSucceeded(1);
      await expect(new LoginPage(page).landingChildren).toBeVisible();
    });
  });
});
