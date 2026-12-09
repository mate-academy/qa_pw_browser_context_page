import { test } from '../_fixtures/fixtures';
import { HomePage } from '../../src/ui/pages/HomePage';
import { ProfilePage } from '../../src/ui/pages/ProfilePage';
import { createArticle } from '../../src/ui/actions/articles/createArticle';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';

test.beforeEach(async ({ page1, page2, user1, user2 }) => {
  await signUpUser(page1, user1);
  await signUpUser(page2, user2);

  const profilePage = new ProfilePage(page2);

  await profilePage.open(user1.username);
  await profilePage.clickFollowButton(user1.username);
  await profilePage.assertUnfollowButtonIsVisible(user1.username);
});

test(`Don't see other user's articles in 'Your Feed' after unfollow`, async ({
  page1,
  page2,
  user1,
  articleWithoutTags,
}) => {
  await createArticle(page1, articleWithoutTags);

  const profilePage = new ProfilePage(page2);
  const homePage = new HomePage(page2);

  await profilePage.open(user1.username);
  await profilePage.clickUnfollowButton(user1.username);
  await profilePage.assertFollowButtonIsVisible(user1.username);

  await homePage.open();
  await homePage.clickYourFeedTab();
  await homePage.assertNoArticlesMessageIsVisible();
  await homePage.assertArticleIsNotVisibleInFeed(articleWithoutTags.title);
});
