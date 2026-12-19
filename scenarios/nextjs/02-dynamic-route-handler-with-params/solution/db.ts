// Shared in-memory data. Already filled in, you do not need to change it.
export interface User {
  id: number;
  name: string;
}

export interface Post {
  id: number;
  userId: number;
  title: string;
}

export const users: User[] = [
  { id: 1, name: "Asha" },
  { id: 2, name: "Ben" },
];

export const posts: Post[] = [
  { id: 1, userId: 1, title: "Hello route handlers" },
  { id: 2, userId: 1, title: "Dynamic segments explained" },
  { id: 3, userId: 2, title: "Catch-all routes" },
];
