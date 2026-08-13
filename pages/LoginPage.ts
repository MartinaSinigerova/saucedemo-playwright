import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/');
  }

  async login(name: string, pass: string) {
    await this.page.fill('[id="user-name"]', name);
    await this.page.fill('[id="password"]', pass);
    await this.page.click('[id="login-button"]');
  }
  async getErrorMessage() {
    return this.page.locator('[data-test="error"]');
  }
}