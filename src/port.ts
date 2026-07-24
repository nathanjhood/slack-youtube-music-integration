import { Logger } from './Logger';

let port: number = 3000;

export function getPort(): typeof port {
  Logger.debug('getPort()', { port });
  return port;
}

export function setPort(p: typeof port) {
  Logger.debug('setPort()', { port: p });
  port = p;
}
