import { Card } from "@/types/card";
import { createContext, ReactNode, useContext, useState } from "react";
import { v4 as uuid } from "uuid";

const cardsMock: Card[] = [
  {
    id: "1",
    title: "Morning Exercise",
    description: "30 minutes of cardio and strength training",
    startDateTime: {
      timestamp: new Date().setHours(7, 0, 0, 0),
      hasTime: true,
      hasDate: true,
    },
    endDateTime: {
      timestamp: new Date().setHours(7, 30, 0, 0),
      hasTime: true,
      hasDate: true,
    },
    done: false,
    tags: [
      { name: "Health", colorHex: "#4CAF50" },
      { name: "Morning", colorHex: "#FF9800" },
    ],
    recurrency: {
      type: "daily",
      weeklyUncheckDays: [false, false, false, false, false, false, false],
      monthlyDueDay: 1,
      monthlyUncheckDay: 1,
      yearlyDueMonth: 1,
      yearlyUncheckMonth: 1,
      yearlyDueMonthDay: 1,
      yearlyUncheckMonthDay: 1,
    },
    lastDoneAt: null,
  },
  {
    id: "2",
    title: "Team Standup Meeting",
    description: "Daily sync with development team",
    startDateTime: {
      timestamp: new Date().setHours(9, 0, 0, 0),
      hasTime: true,
      hasDate: true,
    },
    endDateTime: {
      timestamp: new Date().setHours(9, 15, 0, 0),
      hasTime: true,
      hasDate: true,
    },
    done: true,
    tags: [
      { name: "Work", colorHex: "#2196F3" },
      { name: "Meeting", colorHex: "#9C27B0" },
    ],
    recurrency: {
      type: "daily",
      weeklyUncheckDays: [false, false, false, false, false, true, true],
      monthlyDueDay: 1,
      monthlyUncheckDay: 1,
      yearlyDueMonth: 1,
      yearlyUncheckMonth: 1,
      yearlyDueMonthDay: 1,
      yearlyUncheckMonthDay: 1,
    },
    lastDoneAt: new Date(),
  },
  {
    id: "3",
    title: "Grocery Shopping",
    description: "Buy ingredients for dinner and weekly essentials",
    startDateTime: {
      timestamp: new Date().setHours(18, 0, 0, 0),
      hasTime: true,
      hasDate: true,
    },
    endDateTime: null,
    done: false,
    tags: [
      { name: "Personal", colorHex: "#FF5722" },
      { name: "Shopping", colorHex: "#795548" },
    ],
    recurrency: {
      type: "weekly",
      weeklyUncheckDays: [false, false, false, false, false, false, false],
      monthlyDueDay: 1,
      monthlyUncheckDay: 1,
      yearlyDueMonth: 1,
      yearlyUncheckMonth: 1,
      yearlyDueMonthDay: 1,
      yearlyUncheckMonthDay: 1,
    },
    lastDoneAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  },
  {
    id: "4",
    title: "Review Code Changes",
    description: "Review pull requests and provide feedback",
    startDateTime: {
      timestamp: new Date().setHours(14, 0, 0, 0),
      hasTime: true,
      hasDate: true,
    },
    endDateTime: {
      timestamp: new Date().setHours(16, 0, 0, 0),
      hasTime: true,
      hasDate: true,
    },
    done: false,
    tags: [
      { name: "Work", colorHex: "#2196F3" },
      { name: "Development", colorHex: "#607D8B" },
    ],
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
  },
  {
    id: "5",
    title: "Dentist Appointment",
    description: "Regular dental checkup and cleaning",
    startDateTime: {
      timestamp: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).setHours(
        10,
        30,
        0,
        0
      ),
      hasTime: true,
      hasDate: true,
    },
    endDateTime: {
      timestamp: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).setHours(
        11,
        30,
        0,
        0
      ),
      hasTime: true,
      hasDate: true,
    },
    done: false,
    tags: [
      { name: "Health", colorHex: "#4CAF50" },
      { name: "Appointment", colorHex: "#E91E63" },
    ],
    recurrency: {
      type: "monthly",
      weeklyUncheckDays: [false, false, false, false, false, false, false],
      monthlyDueDay: 15,
      monthlyUncheckDay: 15,
      yearlyDueMonth: 1,
      yearlyUncheckMonth: 1,
      yearlyDueMonthDay: 1,
      yearlyUncheckMonthDay: 1,
    },
    lastDoneAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
  },
];

type CardsContextType = {
  cards: Card[];
  putCard: (card: Omit<Card, "id"> & { id?: string }) => void;
  removeCard: (id: string) => void;
};

const CardsContext = createContext<CardsContextType | undefined>(undefined);

export const useCards = () => {
  const context = useContext(CardsContext);
  if (context === undefined) {
    throw new Error("useCards must be used within a CardsProvider");
  }
  return context;
};

type CardsProviderProps = {
  children: ReactNode;
};

export const CardsProvider = ({ children }: CardsProviderProps) => {
  const [cards, setCards] = useState<Card[]>(cardsMock);

  // Creates or updates a card (wether id exists or not)
  const putCard = (cardData: Omit<Card, "id"> & { id?: string }) => {
    const updatedCard = { ...cardData, id: cardData.id ?? uuid() };
    setCards(
      cards.map((card) => (card.id === updatedCard.id ? updatedCard : card))
    );
    // TODO: persist changes in db/storage
  };

  // Removes a card
  const removeCard = (id: string) => {
    setCards(cards.filter((card) => card.id !== id));
    // TODO: persist changes in db/storage
  };

  return (
    <CardsContext.Provider value={{ cards, putCard, removeCard }}>
      {children}
    </CardsContext.Provider>
  );
};
