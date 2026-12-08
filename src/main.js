import {startUsage} from "./core/usage.js";
import "./styles.css";
import { createApp } from "./core/app.js";
import { initInstallGuide } from "./core/install-guide.js";

createApp(document.querySelector("#app"));
initInstallGuide();

void startUsage();
