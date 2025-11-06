import { DateTimeDef } from "./datetime";
import { RecurrencyDef } from "./recurrency-def";

export type Tag = {
  name: string;
  colorHex: string;
};

export type Card = {
  id: string;
  title: string;
  description: string;
  startDateTime: DateTimeDef | null;
  endDateTime: DateTimeDef | null;
  done: boolean | null;
  tags: Tag[] | null;
  recurrency: RecurrencyDef;
  lastDoneAt: Date | null;
};
