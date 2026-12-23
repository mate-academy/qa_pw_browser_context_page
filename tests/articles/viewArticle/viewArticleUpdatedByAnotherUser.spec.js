import { test } from '../../_fixtures/fixtures';
import { ViewArticlePage } from '../../../src/ui/pages/article/ViewArticlePage';
import { createArticle } from '../../../src/ui/actions/articles/createArticle';
import { faker } from '@faker-js/faker';
import { signUpUser } from '../../../src/ui/actions/auth/signUpUser';
import { EditArticlePage } from '../../../src/ui/pages/article/EditArticlePage';

test.beforeEach(async ({ page1, page2, user1, user2, articleWithoutTags }) => {
  await signUpUser(page1, user1);
  await signUpUser(page2, user2);

  await createArticle(page1, articleWithoutTags);
});

test('View an article updated by another user', async ({
  page1,
  page2,
  user1,
  articleWithoutTags,
}) => {
  const viewArticlePageReader = new ViewArticlePage(page2);
  const viewArticlePageAuthor = new ViewArticlePage(page1);
  const editArticlePage = new EditArticlePage(page1);
  const updatedTitle = faker.lorem.word();
  const updatedText = faker.lorem.sentences(5);

  await viewArticlePageReader.open(articleWithoutTags.url);

  await viewArticlePageReader.assertArticleTitleIsVisible(
    articleWithoutTags.title,
  );
  await viewArticlePageReader.assertArticleTextIsVisible(
    articleWithoutTags.text,
  );
  await viewArticlePageReader.assertArticleAuthorNameIsVisible(user1.username);

  await viewArticlePageAuthor.clickEditArticleButton();
  await editArticlePage.updateArticleTitle(updatedTitle);
  await editArticlePage.updateArticleText(updatedText);
  await editArticlePage.clickUpdateArticleButton();

  await viewArticlePageReader.reload();
  await viewArticlePageReader.assertArticleTitleIsVisible(updatedTitle);
  await viewArticlePageReader.assertArticleTextIsVisible(updatedText);
  await viewArticlePageReader.assertArticleAuthorNameIsVisible(user1.username);
});
