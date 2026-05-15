export type CursorMap =
  Record<string, string>;

export type ChangeData = {
  version: number;

  clientId: string;

  text: string;

  range: {
    startLine: number;
    startColumn: number;
    endLine: number;
    endColumn: number;
  };
};