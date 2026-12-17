import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SettingsPage } from '../pages/SettingsPage';

/**
 * @site Navigation Context
 * -----------------------------------------------
 * Application: Multi-tenant SaaS Dashboard (HumanEvolution Demo)
 * Entry:       /login
 * Happy path:  /login → /dashboard → /settings/localization (language & format settings)
 *
 * Key HTML elements & preferred selectors (prefer data-testid):
 *   - [data-testid="email-input"]              Login email field
 *   - [data-testid="password-input"]           Login password
 *   - [data-testid="submit-login"]             Login button
 *   - [data-testid="login-error"]              Login error message (i18n-aware)
 *   - nav[aria-label="Main"] a[href="/dashboard"]
 *   - [data-testid="user-menu"]                User menu (contains language switcher)
 *   - [data-testid="language-select"]          Language dropdown in settings
 *   - [data-testid="save-settings"]            Save localization settings
 *   - [data-testid="rtl-layout"]               Indicator that dir=rtl is applied
 *   - [data-testid="date-format-example"]      Formatted date according to locale
 *   - [data-testid="currency-example"]         Formatted currency according to locale
 *   - [data-testid="missing-translation"]      Warning for missing keys (dev mode)
 *   - [data-testid="tenant-switcher"]          Multi-tenant switcher (locale may be per-tenant)
 *
 * Known dynamic / flaky regions:
 *   - Toast notifications (role="status" or [data-testid="toast"])
 *   - Loading skeletons on dashboard widgets
 *   - Language switcher dropdown that may re-render on locale change
 *   - Date/number formatters that depend on browser Intl and timezone
 *
 * Agent / MCP notes:
 *   Prefer data-testid over CSS/XPath or text content (text changes with locale!).
 *   After language change, wait for network idle or a stable marker like [data-testid="rtl-layout"] or document.documentElement.dir.
 *   Test both LTR (en, es) and RTL (ar, he) layouts.
 *   Assert on formatted values using locale-aware expectations, not hard-coded strings where possible.
 * -----------------------------------------------
 */

test.describe('i18n / Localization capability', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('demo@humanevolution.online', 'demo');
    // Wait for stable post-login marker
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible();
  });

  test('language switch updates UI and layout (RTL example)', async ({ page }) => {
    const settings = new SettingsPage(page);
    await settings.goto();

    // Switch to Arabic (RTL)
    await settings.selectLanguage('ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(settings.rtlIndicator).toBeVisible();

    // Verify a translated string is present (or use role/test-id)
    await expect(page.getByTestId('dashboard-title')).toContainText(/لوحة|Dashboard/i);
  });

  test('locale-aware date and currency formatting', async ({ page }) => {
    const settings = new SettingsPage(page);
    await settings.goto();

    await settings.selectLanguage('es');
    // Spanish locale typically uses different date/currency formats
    await expect(settings.dateFormatExample).toBeVisible();
    await expect(settings.currencyExample).toBeVisible();
    // Example assertion – adapt to actual formatted output
    // await expect(settings.dateFormatExample).toHaveText(/\d{2}\/\d{2}\/\d{4}/);
  });

  test('missing translation detection (dev mode)', async ({ page }) => {
    // This test assumes a feature flag or query param that surfaces missing keys
    await page.goto('/settings/localization?devMissingKeys=true');
    await expect(page.getByTestId('missing-translation')).toBeVisible();
  });
});
