import { expect, test } from '@playwright/test';

export class UserProfilePage {
  constructor(page) {
    this.page = page;
    this.favouritedPostsTab = page.getByRole('link', {
      name: 'Favorited Posts',
    });
    this.myPostsTab = page.getByRole('link', { name: 'My Posts' });
    this.userProfileButton = page.getByRole('link', {
      name: 'your profile image',
    });
  }

  followedArticleTitle(title) {
    return this.page.locator('h1', { hasText: title });
  }

  async clickFavouritedPostsTab() {
    await test.step(`Click the 'Favourited Posts' tab`, async () => {
      await this.favouritedPostsTab.click();
    });
  }

  async clickMyPostsTab() {
    await test.step(`Click the 'My Posts' tab`, async () => {
      await this.myPostsTab.click();
    });
  }

  async assertFollowedArticleTitleIsVisible(title) {
    await test.step(`Assert the followed article is visible`, async () => {
      await expect(this.followedArticleTitle(title)).toBeVisible();
    });
  }

  async open(username) {
    await test.step(`Open 'User Profile' page`, async () => {
      await this.page.goto(`/profile/${username}`);
    });
  }

  articleCard(title) {
    return this.page.locator('.article-preview', {
      has: this.page.locator('h1', { hasText: title }),
    });
  }

  followButton(title) {
    return this.articleCard(title).locator('button', {
      has: this.page.locator('.ion-heart'),
    });
  }

  async clickTheFollowArticleButton(title) {
    // eslint-disable-next-line max-len
    await test.step(`Click on the 'Follow article' button of the '${title}' Article`, async () => {
      await this.followButton(title).click();
    });
  }

  async reload() {
    await test.step(`Reload the User Profile page`, async () => {
      await this.page.reload();
    });
  }

  async assertUnfollowedArticleTitleIsNotVisible(title) {
    // eslint-disable-next-line max-len
    await test.step(`Assert the unfollowed article is not visible`, async () => {
      await expect(this.followedArticleTitle(title)).toBeHidden();
    });
  }

  async clickUserProfileButton() {
    await test.step(`Click the 'User Profile' button`, async () => {
      await this.userProfileButton.click();
    });
  }

  async assertMyPostsTabIsVisible() {
    await test.step(`Assert the 'My Posts' tab is visible`, async () => {
      await expect(this.myPostsTab).toBeVisible();
    });
  }
}
