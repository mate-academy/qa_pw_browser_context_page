import { faker } from '@faker-js/faker';
import { test } from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { SettingsPage } from '../../src/ui/pages/SettingsPage';
import { SignInPage } from '../../src/ui/pages/auth/SignInPage';
import { HomePage } from '../../src/ui/pages/HomePage';

test.beforeEach(async ({ page1, user }) => {
  await signUpUser(page1, user);
});

test('Sign in with the password changed in the profile', async ({
  page1,
  page2,
  user,
}) => {
  const settingsPage = new SettingsPage(page1);
  const signInPage = new SignInPage(page2);
  const homePage = new HomePage(page2);
  const newPassword = faker.internet.password();

  await settingsPage.open();
  await settingsPage.fillNewPasswordField(newPassword);
  await settingsPage.clickUpdateSettingsButton();

  await signInPage.open();
  await signInPage.fillEmailField(user.email);
  await signInPage.fillPasswordField(newPassword);
  await signInPage.clickSignInButton();

  await homePage.assertYourFeedTabIsVisible();
});
