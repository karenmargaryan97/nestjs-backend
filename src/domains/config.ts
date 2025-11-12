export const enum Environment {
  Development = 'development',
  Production = 'production',
  Test = 'test',
}

// Add other types of databases as needed
export const enum DbType {
  MySQL = 'mysql',
  Postgres = 'postgres',
  MariaDB = 'mariadb',
}

export interface TypeormConfig {
  type: DbType;
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
}
