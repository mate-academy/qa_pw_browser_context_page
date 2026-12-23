import { test, expect } from '@playwright/test';

export class EditArticlePage {
  constructor(page) {
    this.page = page;
    this.articleTitleHeader = page.getByPlaceholder('Article Title');
    this.articleText = page.getByPlaceholder(
      'Write your article (in markdown)',
    );
    this.updateArticleButton = page.getByRole('button', {
      name: 'Update Article',
    });
  }

  async assertArticleTitle(title) {
    await test.step(`Assert the article has correct title'`, async () => {
      await expect(this.articleTitleHeader).toContainText(title);
    });
  }

  async assertArticleText(text) {
    await test.step(`Assert the article has correct text'`, async () => {
      await expect(this.page.getByText(text)).toBeVisible();
    });
  }

  async updateArticleTitle(updatedTitle) {
    await test.step(`Update the article title`, async () => {
      await this.articleTitleHeader.fill(updatedTitle);
    });
  }

  async updateArticleText(updatedText) {
    await test.step(`Update the article text`, async () => {
      await this.articleText.fill(updatedText);
    });
  }

  async clickUpdateArticleButton() {
    await test.step(`Click on the 'Update Article' button`, async () => {
      await this.updateArticleButton.click();
    });
  }
}
