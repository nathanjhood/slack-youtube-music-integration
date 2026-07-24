declare global {
  namespace NodeJS {
    interface ProcessEnv {
      /**
       * The `NODE_ENV` environment variable.
       */
      NODE_ENV: 'development' | 'production';
      /**
       * The `SERVER_PORT` environment variable.
       */
      SERVER_PORT?: string;
      /**
       * The `SLACK_USER_TOKEN` environment variable.
       */
      SLACK_USER_TOKEN: string;
    }
  }
}

export {};
