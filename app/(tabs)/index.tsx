import { Card } from "@/types/card";
import { Link } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

const cardsMock: Card[] = [
  {
    id: "1",
    title: "Morning Exercise Routine",
    description:
      "Complete 30-minute workout including cardio and strength training",
    startDate: new Date("2025-01-01 07:00:00"),
    endDate: new Date("2025-01-01 07:30:00"),
    done: false,
    tags: [
      {
        name: "Fitness",
        colorHex: "#FF6B6B",
      },
      {
        name: "Morning",
        colorHex: "#4ECDC4",
      },
    ],
    recurrency: "daily",
    lastDoneAt: null,
  },
  {
    id: "2",
    title: "Team Standup Meeting",
    description:
      "Daily sync with development team to discuss progress and blockers",
    startDate: new Date("2025-01-01 09:00:00"),
    endDate: new Date("2025-01-01 09:15:00"),
    done: false,
    tags: [
      {
        name: "Work",
        colorHex: "#45B7D1",
      },
      {
        name: "Meeting",
        colorHex: "#96CEB4",
      },
    ],
    recurrency: "daily",
    lastDoneAt: null,
  },
  {
    id: "3",
    title: "Grocery Shopping",
    description:
      "Buy ingredients for weekly meal prep and household essentials",
    startDate: new Date("2025-01-01 18:00:00"),
    endDate: new Date("2025-01-01 19:00:00"),
    done: false,
    tags: [
      {
        name: "Personal",
        colorHex: "#FFEAA7",
      },
      {
        name: "Shopping",
        colorHex: "#DDA0DD",
      },
    ],
    recurrency: "weekly",
    lastDoneAt: null,
  },
  {
    id: "4",
    title: "Code Review",
    description: "Review pull requests for the authentication module",
    startDate: new Date("2025-01-01 14:00:00"),
    endDate: new Date("2025-01-01 15:30:00"),
    done: false,
    tags: [
      {
        name: "Work",
        colorHex: "#45B7D1",
      },
      {
        name: "Development",
        colorHex: "#A8E6CF",
      },
    ],
    recurrency: null,
    lastDoneAt: null,
  },
  {
    id: "5",
    title: "Read 30 Minutes",
    description: "Continue reading 'Atomic Habits' by James Clear",
    startDate: new Date("2025-01-01 21:00:00"),
    endDate: new Date("2025-01-01 21:30:00"),
    done: false,
    tags: [
      {
        name: "Learning",
        colorHex: "#FF8B94",
      },
      {
        name: "Evening",
        colorHex: "#6C5CE7",
      },
    ],
    recurrency: "daily",
    lastDoneAt: null,
  },
];

const styles = StyleSheet.create({
  app: {
    flex: 1,
  },
  card: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
});

export default function ListView() {
  const [cards, setCards] = useState<Card[]>(cardsMock);

  return (
    <View style={styles.app}>
      {cards.map((card) => (
        <View key={card.id} style={styles.card}>
          <Text>{card.title}</Text>
          <Link href={{ pathname: "/card/[id]", params: { id: card.id } }}>
            View
          </Link>
        </View>
      ))}
    </View>
  );
}
