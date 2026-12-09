import { test } from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { changeUserPassword } from '../../src/ui/actions/auth/changeUserPassword';
import { SignInPage } from '../../src/ui/pages/auth/SignInPage';
import { HomePage } from '../../src/ui/pages/HomePage';

let signInPage;
let homePage;

test.beforeEach(async ({ page1, page2, user, newPassword }) => {
  await signUpUser(page1, user);
  await changeUserPassword(page1, user, newPassword);

  signInPage = new SignInPage(page2);
  homePage = new HomePage(page2);
});

test('Sign in with password changed in profile', async ({
  user,
  newPassword,
}) => {
  await signInPage.open();
  await signInPage.fillEmailField(user.email);
  await signInPage.fillPasswordField(newPassword);
  await signInPage.clickSignInButton();

  await homePage.assertYourFeedTabIsVisible();
});
