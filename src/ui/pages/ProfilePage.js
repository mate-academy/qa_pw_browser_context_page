import { test } from '@playwright/test';
import { FollowUserButton } from '../components/FollowUserButton';

export class ProfilePage {
  constructor(page) {
    this.page = page;
    this.followUserButton = new FollowUserButton(page);
  }

  async open(username) {
    await test.step(`Open '${username}' profile page`, async () => {
      await this.page.goto(`/profile/${username}`);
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
}
