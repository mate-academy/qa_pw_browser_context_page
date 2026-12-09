import { test } from '@playwright/test';
import { SettingsPage } from '../../pages/SettingsPage';

export async function changeUserPassword(page, user, newPassword) {
  await test.step(`Change user password in profile settings`, async () => {
    const settingsPage = new SettingsPage(page);

    await settingsPage.open();
    await settingsPage.assertEmailFieldHasValue(user.email);
    await settingsPage.fillNewPasswordField(newPassword);
    await settingsPage.clickUpdateSettingsButton();
    await settingsPage.assertProfilePageIsOpened(user.username);
  });
}
