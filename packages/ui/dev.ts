import { createRoot } from "@rwcjs/core";
import demo from "./demo";

document.getElementById("app")!.append(createRoot(() => demo()));
