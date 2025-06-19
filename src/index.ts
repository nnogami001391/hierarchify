import { greet } from "./app";

const message = greet("Webpack TypeScript App");
console.log(message);

document.getElementById("app")!.textContent = message;