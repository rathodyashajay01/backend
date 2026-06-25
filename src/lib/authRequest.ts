export async function authRequest(path: string, body: any) {
  const res = await fetch(`http://localhost:3001/auth/${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  return res.json();
}
