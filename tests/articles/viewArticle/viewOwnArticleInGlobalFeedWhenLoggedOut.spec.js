import { test } from '../../_fixtures/fixtures';
import { HomePage } from '../../../src/ui/pages/HomePage';
import { createArticle } from '../../../src/ui/actions/articles/createArticle';
import { signUpUser } from '../../../src/ui/actions/auth/signUpUser';

let homePage;

// Waiting for the server cache (ISR) to refresh takes extra time
test.describe.configure({ timeout: 60000 });

test.beforeEach(async ({ page1, page2, user, articleWithoutTags }) => {
  await signUpUser(page1, user);
  await createArticle(page1, articleWithoutTags);

  homePage = new HomePage(page2);
});

test(`See own article in 'Global Feed' when not logged in`, async ({
  articleWithoutTags,
}) => {
  await homePage.open();
  await homePage.assertArticleIsVisibleInFeedAfterReload(
    articleWithoutTags.title,
  );
});
