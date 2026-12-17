import { type Page, type Locator } from '@playwright/test';

export class SettingsPage {
  readonly page: Page;
  readonly languageSelect: Locator;
  readonly saveButton: Locator;
  readonly rtlIndicator: Locator;
  readonly dateFormatExample: Locator;
  readonly currencyExample: Locator;
  readonly missingTranslationWarning: Locator;

  constructor(page: Page) {
    this.page = page;
    this.languageSelect = page.getByTestId('language-select');
    this.saveButton = page.getByTestId('save-settings');
    this.rtlIndicator = page.getByTestId('rtl-layout');
    this.dateFormatExample = page.getByTestId('date-format-example');
    this.currencyExample = page.getByTestId('currency-example');
    this.missingTranslationWarning = page.getByTestId('missing-translation');
  }

  async goto() {
    await this.page.goto('/settings/localization');
  }

  async selectLanguage(lang: string) {
    await this.languageSelect.selectOption(lang);
    await this.saveButton.click();
  }
}
