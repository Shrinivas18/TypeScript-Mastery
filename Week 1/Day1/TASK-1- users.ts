// User Profile Model

type GuestUser = {
  type: "guest";
};

type RegisteredUser = {
  type: "registered";
  id: string;
  email: string;
};

type AdminUser = {
  type: "admin";
  id: string;
  email: string;
  permission: string[];
};

type User = GuestUser | RegisteredUser | AdminUser;

function assertNever(x: never): never {
  throw new Error("Unhandled case");
}

function printUser(user: User): void {
  switch (user.type) {
    case "guest":
      console.log(user.type);
      break;
    case "registered":
      console.log(user.type);
      console.log(user.id);
      console.log(user.email);
      break;
    case "admin":
      console.log(user.permission);
      break;
    default:
      assertNever(user);
  }
}

const user: User = {
  type: "registered",
  id: "ABC",
  email: "xyz@gmail.com",
};

console.log(printUser(user));
