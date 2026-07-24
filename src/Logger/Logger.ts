class Logger {
  private constructor() {}

  protected static _isDev(): boolean {
    return true;
  }

  public static log(
    ...data: Parameters<typeof console.log>
  ): ReturnType<typeof console.log> {
    if (this._isDev()) return console.log(...data);
  }

  public static info(
    ...data: Parameters<typeof console.info>
  ): ReturnType<typeof console.log> {
    if (this._isDev()) return console.info(...data);
  }

  public static debug(
    ...data: Parameters<typeof console.debug>
  ): ReturnType<typeof console.debug> {
    if (this._isDev()) return console.debug(...data);
  }

  public static warn(
    ...data: Parameters<typeof console.warn>
  ): ReturnType<typeof console.warn> {
    if (this._isDev()) return console.warn(...data);
  }

  public static error(
    ...data: Parameters<typeof console.error>
  ): ReturnType<typeof console.error> {
    if (this._isDev()) return console.error(...data);
  }
}

declare namespace Logger {}

export { Logger };
