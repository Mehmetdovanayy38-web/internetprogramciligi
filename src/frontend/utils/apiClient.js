export async function getJson(url, options = {}) {
  const response = await fetch(url, {
    cache: "no-store",
    ...options,
  });

  let payload = null;

  try {
    payload = await response.json();
  } catch {
    throw new Error("Sunucudan geçerli bir yanıt alınamadı.");
  }

  if (!response.ok || !payload.success) {
    throw new Error(payload?.message || "İstek başarısız oldu.");
  }

  return payload.data;
}

export async function postJson(url, body, options = {}) {
  return getJson(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    body: JSON.stringify(body),
    ...options,
  });
}
