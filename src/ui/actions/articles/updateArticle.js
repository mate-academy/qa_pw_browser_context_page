import { test } from '@playwright/test';
import { EditArticlePage } from '../../pages/article/EditArticlePage';
import { ViewArticlePage } from '../../pages/article/ViewArticlePage';

export async function updateArticle(page, article, updatedArticle) {
  updatedArticle['url'] = await test.step(`Update an article`, async () => {
    const editArticlePage = new EditArticlePage(page);
    const viewArticlePage = new ViewArticlePage(page);

    await viewArticlePage.open(article.url);
    await viewArticlePage.clickEditArticleLink();
    await editArticlePage.assertTitleFieldHasValue(article.title);
    await editArticlePage.submitEditArticleForm(updatedArticle);
    await viewArticlePage.assertPageIsOpened();
    await viewArticlePage.assertArticleTitleIsVisibleAfterReload(
      updatedArticle.title,
    );

    return viewArticlePage.url();
  });

  return updatedArticle;
}
