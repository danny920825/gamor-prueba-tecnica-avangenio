const USERS = [
  {
    id: "u-1",
    name: "Player One",
    email: "player@gamor.gg",
    password: "123456",
  },
];

export async function signIn({ email, password }) {
  await new Promise((resolve) => setTimeout(resolve, 350));

  const normalizedEmail = email?.trim().toLowerCase();
  const user = USERS.find((candidate) => candidate.email === normalizedEmail);

  if (!user || user.password !== password) {
    throw new Error("Credenciales inválidas, intenta nuevamente.");
  }

  const token = `mock-token-${user.id}-${Date.now()}`;

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  };
}
