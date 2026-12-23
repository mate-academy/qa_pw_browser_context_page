import { expect, test } from '@playwright/test';

export class HomePage {
  constructor(page) {
    this.page = page;
    this.yourFeedTab = page.getByText('Your Feed');
    this.globalFeedTab = page.getByText('Global Feed');
    this.newArticleLink = page.getByRole('link', { name: 'New Article' });
    this.settingsButton = page.getByRole('link', {
      name: 'Settings',
    });
    this.signInButton = page.getByRole('link', { name: 'Sign In' });
  }

  globalFeedArticleTitle(title) {
    return this.page.getByText(`Article title: ${title}`);
  }

  yourFeedArticleTitle(title) {
    return this.page.locator('h1', { hasText: title });
  }

  yourFeedAuthorName(username) {
    return this.page.getByRole('link', { name: `${username}` }).first();
  }

  async clickNewArticleLink() {
    await test.step(`Click the 'New Article' link`, async () => {
      await this.newArticleLink.click();
    });
  }

  async assertYourFeedTabIsVisible() {
    await test.step(`Assert the 'Your Feed' tab is visible`, async () => {
      await expect(this.yourFeedTab).toBeVisible();
    });
  }

  async assertGlobalFeedTabIsVisible() {
    await test.step(`Assert the 'Global Feed' tab is visible`, async () => {
      await expect(this.globalFeedTab).toBeVisible();
    });
  }

  async assertYourFeedTabIsActive() {
    await test.step(`Assert the 'Your Feed' tab is active`, async () => {
      await expect(this.yourFeedTab).toHaveClass(/active/);
    });
  }

  async clickOnTheGlobalFeedTab() {
    await test.step(`Click on the 'Global Feed' tab`, async () => {
      await this.globalFeedTab.click();
    });
  }

  async open() {
    await test.step(`Open the 'Home Page' tab`, async () => {
      await this.page.goto('/');
    });
  }

  async assertArticleTitleIsVisible(title) {
    await test.step(`Assert the article has correct title`, async () => {
      await expect(this.globalFeedArticleTitle(title)).toBeVisible();
    });
  }

  async assertArticleAuthorNameIsVisible(username) {
    // eslint-disable-next-line max-len
    await test.step(`Assert the article has correct author username`, async () => {
      await expect(this.yourFeedAuthorName(username)).toBeVisible();
    });
  }

  async assertUnfollowedAuthorNameIsNotVisible(username) {
    // eslint-disable-next-line max-len
    await test.step(`Assert the unfollowed author username is not visible in the 'Your Feed' tab`, async () => {
      await expect(this.yourFeedAuthorName(username)).toBeHidden();
    });
  }

  async assertUnfollowedAuthorArticleTitleIsNotVisible(title) {
    // eslint-disable-next-line max-len
    await test.step(`Assert the unfollowed article title is not visible in the 'Your Feed' tab`, async () => {
      await expect(this.yourFeedArticleTitle(title)).toBeHidden();
    });
  }

  async clickSettingsButton() {
    await test.step(`Click the 'Settings' button`, async () => {
      await this.settingsButton.click();
    });
  }

  async reload() {
    await test.step(`Reload the 'Home Page' page`, async () => {
      await this.page.reload();
    });
  }

  async clickSignInButton() {
    await test.step(`Click the 'Sign In' button`, async () => {
      await this.signInButton.click();
    });
  }

  async waitForPageLoad() {
    await test.step('Wait for the page to load', async () => {
      await this.page.waitForLoadState('load');
    });
  }
}
