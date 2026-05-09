// Centralized environment reader.
// All server-side modules consume runtime config from this file to keep DRY.
const required = ["DATABASE_URL"];

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  databaseUrl: process.env.DATABASE_URL,
  apiBasePath: process.env.API_BASE_PATH || "/api",
};

export default env;

