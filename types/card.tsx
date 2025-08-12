export type Tag = {
  name: string;
  colorHex: string;
};

export type Card = {
  id: string;
  title: string;
  description: string;
  startDate: Date | null;
  endDate: Date | null;
  done: boolean | null;
  tags: Tag[];
  recurrency: "daily" | "weekly" | "monthly" | null;
  lastDoneAt: Date | null;
};
