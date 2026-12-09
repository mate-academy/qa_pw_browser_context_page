import { test } from '../../_fixtures/fixtures';
import { ViewArticlePage } from '../../../src/ui/pages/article/ViewArticlePage';
import { createArticle } from '../../../src/ui/actions/articles/createArticle';
import { signUpUser } from '../../../src/ui/actions/auth/signUpUser';

let viewArticlePage;

test.beforeEach(async ({ page1, page2, user1, user2, articleWithoutTags }) => {
  await signUpUser(page1, user1);
  await signUpUser(page2, user2);

  await createArticle(page1, articleWithoutTags);

  viewArticlePage = new ViewArticlePage(page2);

  await viewArticlePage.open(articleWithoutTags.url);
  await viewArticlePage.clickFollowButton(user1.username);
  await viewArticlePage.assertUnfollowButtonIsVisible(user1.username);
});

test('Unfollow the author of an article created by another user', async ({
  user1,
}) => {
  await viewArticlePage.clickUnfollowButton(user1.username);
  await viewArticlePage.assertFollowButtonIsVisible(user1.username);

  await viewArticlePage.reload();
  await viewArticlePage.assertFollowButtonIsVisible(user1.username);
});
