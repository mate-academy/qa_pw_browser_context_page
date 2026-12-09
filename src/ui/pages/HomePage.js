import { expect, test } from '@playwright/test';
import { NO_ARTICLES_MESSAGE } from '../constants/feedMessages';

export class HomePage {
  constructor(page) {
    this.page = page;
    this.yourFeedTab = page.getByText('Your Feed', { exact: true });
    this.globalFeedTab = page.getByText('Global Feed', { exact: true });
    this.newArticleLink = page.getByRole('link', { name: 'New Article' });
    this.articlePreviews = page.locator('.article-preview');
    this.noArticlesMessage = page.getByText(NO_ARTICLES_MESSAGE);
  }

  articlePreviewTitle(title) {
    return this.articlePreviews.getByRole('heading', { name: title });
  }

  async open() {
    await test.step(`Open 'Home' page`, async () => {
      await this.page.goto('/');
    });
  }

  async clickNewArticleLink() {
    await test.step(`Click the 'New Article' link`, async () => {
      await this.newArticleLink.click();
    });
  }

  async clickYourFeedTab() {
    await test.step(`Click the 'Your Feed' tab`, async () => {
      await this.yourFeedTab.click();
      await expect(this.yourFeedTab).toHaveClass(/active/);
    });
  }

  async clickGlobalFeedTab() {
    await test.step(`Click the 'Global Feed' tab`, async () => {
      await this.globalFeedTab.click();
      await expect(this.globalFeedTab).toHaveClass(/active/);
    });
  }

  async clickArticlePreviewTitle(title) {
    await test.step(`Click the '${title}' article preview`, async () => {
      await this.articlePreviewTitle(title).click();
      await this.page.waitForURL(/\/article\//);
    });
  }

  async assertYourFeedTabIsVisible() {
    await test.step(`Assert the 'Your Feed' tab is visible`, async () => {
      await expect(this.yourFeedTab).toBeVisible();
    });
  }

  async assertArticleIsVisibleInFeed(title) {
    await test.step(`Assert '${title}' is in the feed`, async () => {
      await expect(this.articlePreviewTitle(title)).toBeVisible();
    });
  }

  async assertArticleIsVisibleInFeedAfterReload(title) {
    await test.step(`Reload until '${title}' is in the feed`, async () => {
      // Home page is cached by the server (ISR, s-maxage=10)
      await expect(async () => {
        await this.page.reload();
        await expect(this.articlePreviewTitle(title)).toBeVisible({
          timeout: 2000,
        });
      }).toPass({ timeout: 30000 });
    });
  }

  async assertArticleIsNotVisibleInFeed(title) {
    await test.step(`Assert '${title}' is not in the feed`, async () => {
      await expect(this.articlePreviewTitle(title)).toBeHidden();
    });
  }

  async assertFeedHasArticlesCount(count) {
    await test.step(`Assert the feed has ${count} article(s)`, async () => {
      await expect(this.articlePreviews).toHaveCount(count);
    });
  }

  async assertNoArticlesMessageIsVisible() {
    await test.step(`Assert '${NO_ARTICLES_MESSAGE}' is visible`, async () => {
      await expect(this.noArticlesMessage).toBeVisible();
    });
  }
}
