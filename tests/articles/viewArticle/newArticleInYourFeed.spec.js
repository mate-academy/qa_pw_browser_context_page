import { test } from '../../_fixtures/fixtures';
import { ViewArticlePage } from '../../../src/ui/pages/article/ViewArticlePage';
import { createArticle } from '../../../src/ui/actions/articles/createArticle';
import { signUpUser } from '../../../src/ui/actions/auth/signUpUser';
import { HomePage } from '../../../src/ui/pages/HomePage';
import { generateNewArticleData } from '../../../src/common/testData/generateNewArticleData';

test.beforeEach(async ({ page1, page2, user1, user2, articleWithoutTags }) => {
  await signUpUser(page1, user1);
  await signUpUser(page2, user2);

  await createArticle(page1, articleWithoutTags);
});

test('View new articles in Your Feed after following their author', async ({
  page1,
  page2,
  articleWithoutTags,
  logger,
}) => {
  const viewArticlePage = new ViewArticlePage(page2);
  const newArticle = generateNewArticleData(logger);
  const homePage = new HomePage(page2);

  await viewArticlePage.open(articleWithoutTags.url);
  await viewArticlePage.clickFollowButton();
  await viewArticlePage.assertUnfollowButtonIsVisible();
  await createArticle(page1, newArticle);

  await homePage.open();
  await homePage.clickYourFeedTab();
  await homePage.assertArticleIsVisible(newArticle.title);
});
