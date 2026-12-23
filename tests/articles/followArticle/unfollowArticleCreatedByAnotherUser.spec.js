import { test } from '../../_fixtures/fixtures';
import { ViewArticlePage } from '../../../src/ui/pages/article/ViewArticlePage';
import { createArticle } from '../../../src/ui/actions/articles/createArticle';
import { signUpUser } from '../../../src/ui/actions/auth/signUpUser';
import { UserProfilePage } from '../../../src/ui/pages/user/UserProfilePage';

test.beforeEach(async ({ page1, page2, user1, user2, articleWithoutTags }) => {
  await signUpUser(page1, user1);
  await signUpUser(page2, user2);

  await createArticle(page1, articleWithoutTags);
});

test('Unfollow an article created by another user', async ({
  page2,
  articleWithoutTags,
}) => {
  const viewArticlePage = new ViewArticlePage(page2);
  const userProfilePage = new UserProfilePage(page2);

  await viewArticlePage.open(articleWithoutTags.url);

  const articleTitle = articleWithoutTags.title;

  await viewArticlePage.clickFollowArticleButton();
  await viewArticlePage.clickUserProfileButton();

  await userProfilePage.clickFavouritedPostsTab();
  await userProfilePage.assertFollowedArticleTitleIsVisible(articleTitle);
  await userProfilePage.clickTheFollowArticleButton(articleTitle);
  await userProfilePage.clickMyPostsTab();
  await userProfilePage.clickUserProfileButton();
  await userProfilePage.reload();
  await userProfilePage.clickFavouritedPostsTab();
  await userProfilePage.assertUnfollowedArticleTitleIsNotVisible();
});
