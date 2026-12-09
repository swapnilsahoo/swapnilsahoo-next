import type { InteractivePack } from "./interactiveTypes";
import { session01Pack } from "./session-01";
import { session02Pack } from "./session-02";
import { session03Pack } from "./session-03";
import { session04Pack } from "./session-04";
import { session05Pack } from "./session-05";
import { session06Pack } from "./session-06";
import { session07Pack } from "./session-07";
import { session08Pack } from "./session-08";
import { session09Pack } from "./session-09";
import { session10Pack } from "./session-10";
import { session11Pack } from "./session-11";
import { session12Pack } from "./session-12";
import { session13Pack } from "./session-13";
import { session14Pack } from "./session-14";
import { session15Pack } from "./session-15";
import { session16Pack } from "./session-16";
import { session17Pack } from "./session-17";
import { session18Pack } from "./session-18";
import { session19Pack } from "./session-19";
import { session20Pack } from "./session-20";

// First-principles prompts, simulations and practice quizzes, one module per session.
export const interactivePacks: Record<string, InteractivePack> = {
  "01": session01Pack,
  "02": session02Pack,
  "03": session03Pack,
  "04": session04Pack,
  "05": session05Pack,
  "06": session06Pack,
  "07": session07Pack,
  "08": session08Pack,
  "09": session09Pack,
  "10": session10Pack,
  "11": session11Pack,
  "12": session12Pack,
  "13": session13Pack,
  "14": session14Pack,
  "15": session15Pack,
  "16": session16Pack,
  "17": session17Pack,
  "18": session18Pack,
  "19": session19Pack,
  "20": session20Pack,
};
