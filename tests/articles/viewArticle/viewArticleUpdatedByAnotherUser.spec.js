import { test } from '../../_fixtures/fixtures';
import { ViewArticlePage } from '../../../src/ui/pages/article/ViewArticlePage';
import { createArticle } from '../../../src/ui/actions/articles/createArticle';
import { updateArticle } from '../../../src/ui/actions/articles/updateArticle';
import { signUpUser } from '../../../src/ui/actions/auth/signUpUser';

// Waiting for the server cache (ISR) to refresh takes extra time
test.describe.configure({ timeout: 60000 });

test.beforeEach(
  async ({
    page1,
    page2,
    user1,
    user2,
    articleWithoutTags,
    updatedArticle,
  }) => {
    await signUpUser(page1, user1);
    await signUpUser(page2, user2);

    await createArticle(page1, articleWithoutTags);
    await updateArticle(page1, articleWithoutTags, updatedArticle);
  },
);

test('View an article updated by another user', async ({
  page2,
  user1,
  updatedArticle,
}) => {
  const viewArticlePage = new ViewArticlePage(page2);

  await viewArticlePage.open(updatedArticle.url);

  await viewArticlePage.assertArticleTitleIsVisibleAfterReload(
    updatedArticle.title,
  );
  await viewArticlePage.assertArticleTextIsVisible(updatedArticle.text);
  await viewArticlePage.assertArticleAuthorNameIsVisible(user1.username);
});
