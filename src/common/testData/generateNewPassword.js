import { faker } from '@faker-js/faker';

export function generateNewPassword(logger) {
  const password = faker.internet.password();

  logger.debug(`Generated new password: ${password}`);

  return password;
}
