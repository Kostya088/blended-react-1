enum Role {
  Admin,
  User,
  Guest,
}

type Permissions = "create" | "read" | "update" | "delete";

function getPermissions(role: Role): Permissions[] {
  switch (role) {
    case Role.Admin:
      return ["create", "read", "update", "delete"];
    case Role.User:
      return ["read", "update"];
    case Role.Guest:
      return ["read"];
    default:
      return [];
  }
}

console.log(getPermissions(Role.Admin));
console.log(getPermissions(Role.User));
console.log(getPermissions(Role.Guest));
