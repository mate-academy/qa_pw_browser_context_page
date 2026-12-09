import { expect, test } from '@playwright/test';

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export class FollowUserButton {
  constructor(page) {
    this.page = page;
  }

  followButton(username) {
    return this.page
      .getByRole('button', {
        name: new RegExp(`Follow ${escapeRegExp(username)}$`),
      })
      .first();
  }

  unfollowButton(username) {
    return this.page
      .getByRole('button', {
        name: new RegExp(`Unfollow ${escapeRegExp(username)}$`),
      })
      .first();
  }

  async waitForFollowResponse(username, method) {
    return this.page.waitForResponse(
      response =>
        response.url().includes(`/profiles/${username}/follow`) &&
        response.request().method() === method,
    );
  }

  async clickFollowButton(username) {
    await test.step(`Click the 'Follow ${username}' button`, async () => {
      const responsePromise = this.waitForFollowResponse(username, 'POST');

      await this.followButton(username).click();
      await responsePromise;
    });
  }

  async clickUnfollowButton(username) {
    await test.step(`Click the 'Unfollow ${username}' button`, async () => {
      const responsePromise = this.waitForFollowResponse(username, 'DELETE');

      await this.unfollowButton(username).click();
      await responsePromise;
    });
  }

  async assertFollowButtonIsVisible(username) {
    await test.step(`Assert 'Follow ${username}' is visible`, async () => {
      await expect(this.followButton(username)).toBeVisible();
    });
  }

  async assertUnfollowButtonIsVisible(username) {
    await test.step(`Assert 'Unfollow ${username}' is visible`, async () => {
      await expect(this.unfollowButton(username)).toBeVisible();
    });
  }
}
