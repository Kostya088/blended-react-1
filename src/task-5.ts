interface User {
  name: string;
  age: number;
}

interface CreatedUser extends User {
  readonly isAdmin: false;
}

function createUser({ name, age }: User): CreatedUser {
  return {
    name,
    age,
    isAdmin: false,
  };
}

createUser({ name: "Alice", age: 30 });
