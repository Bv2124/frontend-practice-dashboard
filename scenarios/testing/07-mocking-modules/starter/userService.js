// The "real" data layer. In production it talks to the network, which is exactly
// what we do NOT want to happen in a unit test.
export async function fetchUser(id) {
  const response = await fetch(`/api/users/${id}`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json(); // { id, name, role }
}
