import { Card, Tag } from "@/types/card";
import { DateTimeDef } from "@/types/datetime";
import { RecurrencyDef } from "@/types/recurrency-def";
import { useState } from "react";

const DEFAULT_VALUES = {
  title: "",
  description: "",
  startDateTime: null,
  endDateTime: null,
  done: null,
  tags: [],
  recurrency: {
    type: null,
    weeklyUncheckDays: [false, false, false, false, false, false, false],
    monthlyDueDay: 1,
    monthlyUncheckDay: 1,
    yearlyDueMonth: 1,
    yearlyUncheckMonth: 1,
    yearlyDueMonthDay: 1,
    yearlyUncheckMonthDay: 1,
  },
  lastDoneAt: null,
};

export const useCardForm = (
  initialValue: Card | undefined,
  putCard: (card: Card) => void
) => {
  const [saveTimeout, setPutTiemout] = useState<number | null>(null);
  const [title, setTitle] = useState(
    initialValue?.title || DEFAULT_VALUES.title
  );
  const [description, setDescription] = useState(
    initialValue?.description || DEFAULT_VALUES.description
  );
  const [startDateTime, setStartDateTime] = useState(
    initialValue?.startDateTime || DEFAULT_VALUES.startDateTime
  );
  const [endDateTime, setEndDateTime] = useState(
    initialValue?.endDateTime || DEFAULT_VALUES.endDateTime
  );
  const [done, setDone] = useState<boolean | null>(
    initialValue?.done || DEFAULT_VALUES.done
  );
  const [tags, setTags] = useState(initialValue?.tags || DEFAULT_VALUES.tags);
  const [recurrency, setRecurrency] = useState(
    initialValue?.recurrency || DEFAULT_VALUES.recurrency
  );
  const [lastDoneAt, setLastDoneAt] = useState(
    initialValue?.lastDoneAt || DEFAULT_VALUES.lastDoneAt
  );

  const saveChanges = () => {
    setPutTiemout(null);
    putCard({
      description,
      done,
      endDateTime,
      lastDoneAt,
      recurrency,
      startDateTime,
      tags,
      title,
      id: initialValue!.id,
    });
  };

  const set = (key: keyof Card) => (value: unknown) => {
    clearTimeout(saveTimeout!);
    const timeout = setTimeout(() => saveChanges(), 400);
    setPutTiemout(timeout);
    switch (key) {
      case "title":
        return setTitle(value as string);
      case "description":
        return setDescription(value as string);
      case "startDateTime":
        return setStartDateTime(value as DateTimeDef);
      case "endDateTime":
        return setEndDateTime(value as DateTimeDef);
      case "done":
        return setDone(value as boolean | null);
      case "tags":
        return setTags(value as Tag[]);
      case "recurrency":
        return setRecurrency(value as RecurrencyDef);
      case "lastDoneAt":
        return setLastDoneAt(value as Date);
    }
  };

  return {
    title,
    description,
    startDateTime,
    endDateTime,
    done,
    tags,
    recurrency,
    lastDoneAt,
    set,
  };
};
