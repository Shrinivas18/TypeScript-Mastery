type LoadingData = {
  type: "loading";
};

type SuccessData<T> = {
  type: "success";
  data: T;
};

type ErrorData = {
  type: "error";
  errMessage: string;
};

type Result<T> = LoadingData | SuccessData<T> | ErrorData;

function Exhaustiveness(x: never): never {
  throw new Error("Unhandled Case");
}

function handleResult<T>(result: Result<T>): void {
  switch (result.type) {
    case "loading":
      console.log("Loading...");
      break;
    case "success":
      console.log(result.data);
      break;
    case "error":
      console.log(result.errMessage);
      break;
    default:
      Exhaustiveness(result);
  }
}

const result = {
  type: "success",
  data: { name: "Ram", age: 25 },
} satisfies Result<{ name: string; age: number }>;

console.log(handleResult(result));
