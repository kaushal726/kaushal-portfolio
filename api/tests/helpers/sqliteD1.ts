/* A small D1 stand-in on node:sqlite, so the real SQL and the real schema run. batch() is one transaction. */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { DatabaseSync, type SQLInputValue } from "node:sqlite";

type Row = Record<string, unknown>;

class Statement {
  private values: SQLInputValue[] = [];
  private readonly db: DatabaseSync;
  private readonly sql: string;

  constructor(db: DatabaseSync, sql: string) {
    this.db = db;
    this.sql = sql;
  }

  bind(...values: SQLInputValue[]): this {
    this.values = values;
    return this;
  }

  execute(): Row[] {
    return this.db.prepare(this.sql).all(...this.values) as Row[];
  }

  async first(): Promise<Row | null> {
    return this.execute()[0] ?? null;
  }

  async run(): Promise<void> {
    this.execute();
  }

  async all(): Promise<{ results: Row[] }> {
    return { results: this.execute() };
  }
}

export class SqliteD1 {
  readonly raw = new DatabaseSync(":memory:");

  constructor() {
    const folder = join(import.meta.dirname, "../../migrations");
    for (const file of readdirSync(folder).sort()) this.raw.exec(readFileSync(join(folder, file), "utf8"));
  }

  prepare(sql: string): Statement {
    return new Statement(this.raw, sql);
  }

  async batch(statements: Statement[]): Promise<{ results: Row[] }[]> {
    this.raw.exec("BEGIN");
    try {
      const results = statements.map((statement) => ({ results: statement.execute() }));
      this.raw.exec("COMMIT");
      return results;
    } catch (error) {
      this.raw.exec("ROLLBACK");
      throw error;
    }
  }
}
