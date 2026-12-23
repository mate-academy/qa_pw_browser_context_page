import { test } from '../../_fixtures/fixtures';
import { ViewArticlePage } from '../../../src/ui/pages/article/ViewArticlePage';
import { createArticle } from '../../../src/ui/actions/articles/createArticle';
import { signUpUser } from '../../../src/ui/actions/auth/signUpUser';
import { HomePage } from '../../../src/ui/pages/HomePage';

test.beforeEach(async ({ page1, page2, user1, user2, articleWithoutTags }) => {
  await signUpUser(page1, user1);
  await signUpUser(page2, user2);

  await createArticle(page1, articleWithoutTags);
});

// eslint-disable-next-line max-len
test(`Do not view an article created by another user in the 'Your Feed' tab after unfollowing this user`, async ({
  page2,
  user1,
  articleWithoutTags,
}) => {
  const viewArticlePage = new ViewArticlePage(page2);
  const homePage = new HomePage(page2);

  await viewArticlePage.open(articleWithoutTags.url);

  await viewArticlePage.clickFollowUserButton(user1.username);

  await homePage.open();
  await homePage.assertYourFeedTabIsActive();
  await homePage.assertArticleAuthorNameIsVisible(user1.username);
  await homePage.assertArticleTitleIsVisible(articleWithoutTags.title);

  await viewArticlePage.open(articleWithoutTags.url);
  await viewArticlePage.clickUnfollowUserButton(user1.username);

  await homePage.open();
  await homePage.assertYourFeedTabIsActive();
  await homePage.assertUnfollowedAuthorArticleTitleIsNotVisible(
    articleWithoutTags.title,
  );
  await homePage.assertUnfollowedAuthorNameIsNotVisible(user1.username);
});
