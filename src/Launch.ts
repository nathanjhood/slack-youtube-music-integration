import { Logger } from './Logger';
import { loadEnvFile } from './loadEnvFile';
import { setPort } from './port';

export function Launch() {
  Logger.debug('Launch()');
  loadEnvFile('.env');
  const { env } = process;
  setPort(+(env.SERVER_PORT ?? 3000));
}
