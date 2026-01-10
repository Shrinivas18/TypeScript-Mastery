type LoadingData = {
  type: "loading";
};

type SuccessData<T> = {
  type: "success";
  data: T;
};

type ErrorData = {
  type: "error";
  error: string;
};

type Result<T> = LoadingData | SuccessData<T> | ErrorData;

function assertNever(x: never): never {
  throw new Error("Unhandled Case");
}

function handleResult<T>(result: Result<T>): T | string {
  switch (result.type) {
    case "loading":
    case "error":
      return result.type;
    case "success":
      return result.data;
    default:
      assertNever(result);
  }
}

const result = {
  type: "success",
  data: { name: "Ram", age: 25 },
} satisfies Result<{ name: string; age: number }>;

console.log(handleResult(result));
