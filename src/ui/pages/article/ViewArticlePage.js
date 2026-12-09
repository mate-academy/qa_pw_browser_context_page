import { test, expect } from '@playwright/test';
import { FollowUserButton } from '../../components/FollowUserButton';

export class ViewArticlePage {
  constructor(page) {
    this.page = page;
    this.articleTitleHeader = page.getByRole('heading');
    this.editArticleLink = page
      .getByRole('link', { name: 'Edit Article' })
      .first();
    this.followUserButton = new FollowUserButton(page);
  }

  authorLinkInArticleHeader(username) {
    return this.page.getByRole('link', { name: username, exact: true }).first();
  }

  url() {
    return this.page.url();
  }

  async open(url) {
    await test.step(`Open 'View Article' page`, async () => {
      await this.page.goto(url);
    });
  }

  async assertPageIsOpened() {
    await test.step(`Assert 'View Article' page is opened`, async () => {
      await expect(this.page).toHaveURL(/\/article\//);
    });
  }

  async reload() {
    await test.step(`Reload 'View Article' page`, async () => {
      await this.page.reload();
    });
  }

  async clickEditArticleLink() {
    await test.step(`Click the 'Edit Article' link`, async () => {
      await this.editArticleLink.click();
    });
  }

  async clickFollowButton(username) {
    await this.followUserButton.clickFollowButton(username);
  }

  async clickUnfollowButton(username) {
    await this.followUserButton.clickUnfollowButton(username);
  }

  async assertFollowButtonIsVisible(username) {
    await this.followUserButton.assertFollowButtonIsVisible(username);
  }

  async assertUnfollowButtonIsVisible(username) {
    await this.followUserButton.assertUnfollowButtonIsVisible(username);
  }

  async assertArticleTitleIsVisible(title) {
    await test.step(`Assert the article has correct title`, async () => {
      await expect(this.articleTitleHeader).toContainText(title);
    });
  }

  async assertArticleTitleIsVisibleAfterReload(title) {
    await test.step(`Reload until the article has correct title`, async () => {
      // Article page is cached by the server (ISR, s-maxage=10)
      await expect(async () => {
        await this.page.reload();
        await expect(this.articleTitleHeader).toContainText(title, {
          timeout: 2000,
        });
      }).toPass({ timeout: 30000 });
    });
  }

  async assertArticleTextIsVisible(text) {
    await test.step(`Assert the article has correct text`, async () => {
      await expect(this.page.getByText(text)).toBeVisible();
    });
  }

  async assertArticleAuthorNameIsVisible(username) {
    await test.step(`Assert the article has correct author`, async () => {
      await expect(this.authorLinkInArticleHeader(username)).toBeVisible();
    });
  }
}
