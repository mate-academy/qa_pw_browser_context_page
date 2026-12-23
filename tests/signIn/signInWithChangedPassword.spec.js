import { test } from '../_fixtures/fixtures';
import { HomePage } from '../../src/ui/pages/HomePage';
import { UserProfilePage } from '../../src/ui/pages/user/UserProfilePage';
import { SettingsPage } from '../../src/ui/pages/SettingsPage';
import { faker } from '@faker-js/faker';
import { signInUser } from '../../src/ui/actions/auth/signInUser';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';

test.beforeEach(async ({ page1, user1 }) => {
  await signUpUser(page1, user1);
});

test('Sign in with the password changed in profile', async ({
  page2,
  user1,
  page1,
}) => {
  const homePage = new HomePage(page1);
  const userProfilePage = new UserProfilePage(page1);
  const homePageAfterChangingPassword = new HomePage(page2);
  const settingsPage = new SettingsPage(page1);
  const newPassword = faker.lorem.word();

  await homePage.open();
  await homePage.clickSettingsButton();

  await settingsPage.fillNewPasswordField(newPassword);
  await settingsPage.clickUpdateSettingsButton();

  await userProfilePage.assertMyPostsTabIsVisible();

  await signInUser(page2, { ...user1, password: newPassword });

  await homePageAfterChangingPassword.assertYourFeedTabIsVisible();
});
