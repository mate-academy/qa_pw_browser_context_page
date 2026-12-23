import { test, expect } from '@playwright/test';

export class ViewArticlePage {
  constructor(page) {
    this.page = page;
    this.articleTitleHeader = page.getByRole('heading');
    this.followArticleButton = page
      .getByRole('button', {
        name: 'Favorite Article',
      })
      .nth(1);
    this.userProfileButton = page.getByRole('link', {
      name: 'your profile image',
    });
    this.homeButton = page.getByRole('link', { name: 'Home' });
    this.settingsButton = page.getByRole('link', {
      name: 'Settings',
    });
  }

  followUserButton(authorName) {
    return this.page
      .getByRole('button', {
        name: `Follow ${authorName}`,
      })
      .nth(1);
  }

  async clickFollowUserButton(authorName) {
    await test.step('Click the [Follow User] button', async () => {
      await this.followUserButton(authorName).click();
    });
  }

  unfollowUserButton(authorName) {
    return this.page
      .getByRole('button', {
        name: `Unfollow ${authorName}`,
      })
      .nth(1);
  }

  async clickUnfollowUserButton(authorName) {
    await test.step('Click the [Unfollow User] button', async () => {
      await this.unfollowUserButton(authorName).click();
    });
  }

  authorLinkInArticleHeader(username) {
    return this.page.getByRole('link', { username }).first();
  }

  url() {
    return this.page.url();
  }

  async open(url) {
    await test.step(`Open 'View Article' page`, async () => {
      await this.page.goto(url);
    });
  }

  async assertArticleTitleIsVisible(title) {
    await test.step(`Assert the article has correct title`, async () => {
      await expect(this.articleTitleHeader).toContainText(title);
    });
  }

  async assertArticleTextIsVisible(text) {
    await test.step(`Assert the article has correct text`, async () => {
      await expect(this.page.getByText(text)).toBeVisible();
    });
  }

  async assertArticleAuthorNameIsVisible(username) {
    // eslint-disable-next-line max-len
    await test.step(`Assert the article has correct author username`, async () => {
      await expect(this.authorLinkInArticleHeader(username)).toBeVisible();
    });
  }

  async clickFollowArticleButton() {
    await test.step('Click the [Follow Article] button', async () => {
      await this.followArticleButton.click();
    });
  }

  async reload() {
    await test.step(`Reload the View Article page`, async () => {
      await this.page.reload();
    });
  }

  async clickEditArticleButton() {
    await test.step(`Click the 'Edit Article' button`, async () => {
      await this.page.getByText('Edit Article').first().click();
    });
  }

  async clickUserProfileButton() {
    await test.step(`Click the 'User Profile' button`, async () => {
      await this.userProfileButton.click();
    });
  }

  async clickHomeButton() {
    await test.step(`Click the 'Home' button`, async () => {
      await this.homeButton.click();
    });
  }

  async clickSettingsButton() {
    await test.step(`Click the 'Settings' button`, async () => {
      await this.settingsButton.click();
    });
  }
}
