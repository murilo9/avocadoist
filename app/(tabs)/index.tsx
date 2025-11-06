import { AvocadoCard } from "@/components/avocado-card";
import { useCards } from "@/contexts/cards";
import { themes } from "@/utils/themes";
import { useActiveTheme } from "@/utils/use-active-theme";
import { router } from "expo-router";
import { ScrollView, View } from "react-native";

export default function ListView() {
  const { cards } = useCards();
  const themeName = useActiveTheme();
  const theme = themes[themeName];

  return (
    <ScrollView
      style={{
        flex: 1,

        padding: 16,
        backgroundColor: theme.background,
      }}
    >
      <View style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {cards.map((card) => (
          <AvocadoCard
            key={card.id}
            card={card}
            onClick={() => {
              router.push(`/card/${card.id}`);
            }}
          />
        ))}
      </View>
    </ScrollView>
  );
}
