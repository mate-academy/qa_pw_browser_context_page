import { test } from '../../_fixtures/fixtures';
import { HomePage } from '../../../src/ui/pages/HomePage';
import { createArticle } from '../../../src/ui/actions/articles/createArticle';
import { signUpUser } from '../../../src/ui/actions/auth/signUpUser';
import { SettingsPage } from '../../../src/ui/pages/SettingsPage';
import { ViewArticlePage } from '../../../src/ui/pages/article/ViewArticlePage';

test.beforeEach(async ({ page1, user1 }) => {
  await signUpUser(page1, user1);
});

test(`View an article in the 'Global Feed' tab when not logged in`, async ({
  page2,
  page1,
  user1,
  articleWithoutTags,
}) => {
  const homePageLoggedOut = new HomePage(page2);
  const homePageLoggedIn = new HomePage(page1);
  const viewArticlePage = new ViewArticlePage(page1);
  const settingsPage = new SettingsPage(page1);

  await createArticle(page1, articleWithoutTags);
  await viewArticlePage.clickHomeButton();
  await homePageLoggedIn.waitForPageLoad();
  await homePageLoggedIn.clickOnTheGlobalFeedTab();
  await homePageLoggedIn.waitForPageLoad();
  await homePageLoggedIn.reload();
  await homePageLoggedIn.clickOnTheGlobalFeedTab();
  await homePageLoggedIn.clickSettingsButton();

  await settingsPage.clickLogoutButton();

  await homePageLoggedOut.open();
  await homePageLoggedOut.reload();
  await homePageLoggedOut.assertArticleTitleIsVisible(articleWithoutTags.title);
  await homePageLoggedOut.assertArticleAuthorNameIsVisible(user1.username);
});
