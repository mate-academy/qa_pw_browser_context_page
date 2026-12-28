import { expect, test } from '@playwright/test';

export class HomePage {
  constructor(page) {
    this.page = page;
    this.yourFeedTab = page.getByText('Your Feed');
    this.newArticleLink = page.getByRole('link', { name: 'New Article' });
    this.globalFeedTab = page.getByText('Global Feed');
    this.noArticlesMessage = page.getByText('No articles are here... yet.');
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

  async clickYourFeedTab() {
    await test.step(`Click the 'Your Feed' tab`, async () => {
      await this.yourFeedTab.click();
    });
  }

  async clickGlobalFeedTab() {
    await test.step(`Click the 'Global Feed' tab`, async () => {
      await this.globalFeedTab.click();
    });
  }

  async open() {
    await test.step(`Open 'Home' page`, async () => {
      await this.page.goto('/');
    });
  }

  async assertArticleIsVisible(title) {
    await test.step(`Assert the '${title}' article is visible`, async () => {
      await expect(
        this.page.getByRole('heading', { name: title }),
      ).toBeVisible();
    });
  }

  async assertArticleIsHidden(title) {
    await test.step(`Assert the '${title}' article is hidden`, async () => {
      await expect(
        this.page.getByRole('heading', { name: title }),
      ).toBeHidden();
    });
  }

  async assertNoArticlesMessageIsVisible() {
    await test.step(`Assert the 'No articles' message is visible`, async () => {
      await expect(this.noArticlesMessage).toBeVisible();
    });
  }
}
