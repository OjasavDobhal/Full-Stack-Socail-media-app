import dotenv from "dotenv";
import sql from "mssql";

dotenv.config();

const config = {
  server: process.env.DB_SERVER,          // e.g., ASUS\SQLEXPRESS
  database: process.env.DB_DATABASE,      // e.g., SocialMediaApp
  options: {
    encrypt: (process.env.DB_ENCRYPT || 'false').toLowerCase() === 'true',
    trustServerCertificate: true
  },
  authentication: {
    type: 'ntlm', // Windows Authentication
    options: {
      domain: process.env.USERDOMAIN || '', // Auto-picked if blank
      userName: process.env.USERNAME || '', // Auto-picked if blank
      password: '' // No password for Windows Authentication
    }
  }
};

let poolPromise = null;

export async function getPool() {
  if (!poolPromise) {
    poolPromise = sql.connect(config);
  }
  return poolPromise;
}

// db.query wrapper compatible with original MySQL-style "?"
// usage: db.query("SELECT * FROM users WHERE id = ?", [id], (err, rows) => { ... })
export const db = {
  query: async (sqlText, params, callback) => {
    try {
      const pool = await getPool();
      if (typeof params === 'function') {
        callback = params;
        params = [];
      }
      params = params || [];

      // Replace "?" with @p0, @p1...
      let idx = 0;
      let transformed = '';
      for (let i = 0; i < sqlText.length; i++) {
        transformed += sqlText[i] === '?' ? `@p${idx++}` : sqlText[i];
      }

      const request = pool.request();
      for (let i = 0; i < params.length; i++) {
        request.input(`p${i}`, params[i]);
      }

      const result = await request.query(transformed);
      if (callback) callback(null, result.recordset);
      return result.recordset;
    } catch (err) {
      if (callback) return callback(err);
      throw err;
    }
  }
};

export { sql };
