function getValue<T extends object, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = {
  id: "1",
  age: 30,
  isAdmin: true,
};

const age = getValue(user, "age"); // number
const admin = getValue(user, "isAdmin"); // boolean

// getValue(user, "email"); // compile-time error
