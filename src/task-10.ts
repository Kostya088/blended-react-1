const users = ["alice", "bob", "charlie"];

interface User {
  id: number;
  name: string;
}

function toUserObjects(users: string[]): User[] {
  const objectArray = users.map((user, index) => {
    return { id: index + 1, name: user };
  });
  return objectArray;
}

console.log(toUserObjects(users));
// Повертає:
// [{ id: 1, name: "alice" },
// { id: 2, name: "bob" },
// { id: 3, name: "charlie" }]
