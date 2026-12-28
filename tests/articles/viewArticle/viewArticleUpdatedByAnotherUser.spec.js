import { test } from '../../_fixtures/fixtures';
import { ViewArticlePage } from '../../../src/ui/pages/article/ViewArticlePage';
import { EditArticlePage } from '../../../src/ui/pages/article/EditArticlePage';
import { createArticle } from '../../../src/ui/actions/articles/createArticle';
import { signUpUser } from '../../../src/ui/actions/auth/signUpUser';
import { generateNewArticleData } from '../../../src/common/testData/generateNewArticleData';

test.beforeEach(async ({ page1, page2, user1, user2, articleWithoutTags }) => {
  await signUpUser(page1, user1);
  await signUpUser(page2, user2);

  await createArticle(page1, articleWithoutTags);
});

test('View an article updated by another user', async ({
  page1,
  page2,
  articleWithoutTags,
  logger,
}) => {
  const authorViewArticlePage = new ViewArticlePage(page1);
  const editArticlePage = new EditArticlePage(page1);
  const readerViewArticlePage = new ViewArticlePage(page2);
  const updatedArticle = generateNewArticleData(logger);

  await authorViewArticlePage.clickEditArticleLink();
  await editArticlePage.fillTitleField(updatedArticle.title);
  await editArticlePage.fillTextField(updatedArticle.text);
  await editArticlePage.clickUpdateArticleButton();

  await readerViewArticlePage.open(articleWithoutTags.url);
  await readerViewArticlePage.assertArticleTitleIsVisible(updatedArticle.title);
  await readerViewArticlePage.assertArticleTextIsVisible(updatedArticle.text);
});
