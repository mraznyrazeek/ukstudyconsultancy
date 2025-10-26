// src/lib/db.ts
import * as sql from "mssql";

const requiredEnv = ["SQL_SERVER", "SQL_DATABASE", "SQL_USER", "SQL_PASSWORD"] as const;
for (const k of requiredEnv) {
  if (!process.env[k]) {
    throw new Error(`[mssql] Missing env: ${k}`);
  }
}

const encrypt = (process.env.SQL_ENCRYPT ?? "true").toLowerCase() === "true";
const trustCert = (process.env.SQL_TRUST_SERVER_CERTIFICATE ?? "false").toLowerCase() === "true";
const port = Number(process.env.SQL_PORT || 1433);

const config: sql.config = {
  server: process.env.SQL_SERVER!,       
  database: process.env.SQL_DATABASE!, 
  user: process.env.SQL_USER!,     
  password: process.env.SQL_PASSWORD!,    
  port,
  connectionTimeout: Number(process.env.SQL_CONNECTION_TIMEOUT ?? 30000),
  requestTimeout: Number(process.env.SQL_REQUEST_TIMEOUT ?? 30000),
  pool: {
    max: Number(process.env.SQL_POOL_MAX ?? 10),
    min: Number(process.env.SQL_POOL_MIN ?? 0),
    idleTimeoutMillis: Number(process.env.SQL_POOL_IDLE_TIMEOUT ?? 30000),
  },
  options: {
    encrypt,                   
    trustServerCertificate: trustCert, 
    appName: process.env.SQL_APP_NAME ?? "ukstudy-next",
    enableArithAbort: true,  
  },
};

let _pool: sql.ConnectionPool | null = null;

export async function getPool(): Promise<sql.ConnectionPool> {
  if (_pool?.connected) return _pool;
  if (_pool?.connecting) return _pool;
  _pool = await new sql.ConnectionPool(config).connect();
  _pool.on("error", (e) => console.error("[mssql] pool error:", e));
  return _pool;
}

export { sql };
