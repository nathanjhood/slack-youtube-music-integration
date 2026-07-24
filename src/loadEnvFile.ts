import { type PathLike } from 'fs';
import { Logger } from './Logger';

/**
 * Loads the environment configuration from a .env file into process.env. If the file is not found, error will be thrown.
 *
 * To load a specific .env file by specifying its path, use the following code:
 *
 * ```ts
 * loadEnvFile('./development.env')
 * ```
 *
 * @param path The path to the .env file
 * @param proc
 * @returns {Promise<void>}
 */
export async function loadEnvFile(path?: PathLike | undefined): Promise<void> {
  Logger.debug('loadEnvFile()', JSON.parse(JSON.stringify({ path })));
  return new Promise((resolve, reject) => {
    try {
      process.loadEnvFile(path);
    } catch (e) {
      Logger.error(e);
      reject(e);
    }
    resolve();
  });
}
