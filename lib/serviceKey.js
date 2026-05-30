export function parseServiceKey(rawValue, envName) {
  if (!rawValue) {
    return null;
  }

  const trimmed = rawValue.trim();
  const jsonText = trimmed.startsWith("{")
    ? trimmed
    : Buffer.from(trimmed, "base64").toString("utf8");

  try {
    return JSON.parse(jsonText.replace(/\\n/g, "\n"));
  } catch (error) {
    throw new Error(`${envName} is not valid service account JSON.`);
  }
}

export function requireServiceKey(rawValue, envName) {
  const credentials = parseServiceKey(rawValue, envName);

  if (!credentials?.client_email || !credentials?.private_key) {
    throw new Error(`${envName} must include client_email and private_key.`);
  }

  return credentials;
}
