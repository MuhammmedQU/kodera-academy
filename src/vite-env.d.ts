/// <reference types="vite/client" />

declare module 'sql.js' {
  export type SqlValue = number | string | Uint8Array | null;

  export interface QueryExecResult {
    columns: string[];
    values: SqlValue[][];
  }

  export interface SqlJsStatement {
    step(): boolean;
    get(): SqlValue[];
    getColumnNames(): string[];
    free(): boolean;
  }

  export interface SqlJsDatabase {
    run(sql: string, params?: SqlValue[] | Record<string, SqlValue>): SqlJsDatabase;
    exec(sql: string, params?: SqlValue[] | Record<string, SqlValue>): QueryExecResult[];
    prepare(sql: string, params?: SqlValue[] | Record<string, SqlValue>): SqlJsStatement;
    getRowsModified(): number;
    close(): void;
  }

  export interface SqlJsStatic {
    Database: new (data?: ArrayLike<number> | Uint8Array | null) => SqlJsDatabase;
  }

  export interface SqlJsConfig {
    locateFile?: (filename: string, prefix: string) => string;
    wasmBinary?: ArrayBuffer;
  }

  export default function initSqlJs(config?: SqlJsConfig): Promise<SqlJsStatic>;
}
