import { CalendarIcon } from "@/icons/calendar";
import { ReceiptIcon } from "@/icons/receipt";
import { RepeatIcon } from "@/icons/repeat";
import { Card } from "@/types/card";
import { daysOfWeek } from "@/utils/days-of-week";
import { themes } from "@/utils/themes";
import { useActiveTheme } from "@/utils/use-active-theme";
import { format } from "date-fns";
import { Pressable, View } from "react-native";
import { Checkbox } from "../checkbox";
import { Typography } from "../typography";

type CardProps = {
  card: Card;
  onClick: () => void;
};

const renderCardRecurrency = (card: Card) => {
  switch (card.recurrency.type) {
    case "daily":
      return "Everyday";
    case "weekly":
      return card.recurrency.weeklyUncheckDays
        .map((_, index) => daysOfWeek[index].substring(0, 3))
        .join(", ");
    case "monthly":
      return format(new Date(1970, 1, card.recurrency.monthlyDueDay), "do");
    case "yearly":
  }
};

export function AvocadoCard({ card, onClick }: CardProps) {
  const themeName = useActiveTheme();
  const variant = card.done ? "primary" : "neutral";
  const theme = themes[themeName].card[variant];
  const cardHasStartDateOrTime =
    card.startDateTime?.hasDate || card.startDateTime?.hasDate;
  const cardHasEndDateOrTime =
    card.endDateTime?.hasDate || card.endDateTime?.hasTime;
  const cardHasDateOrTime = cardHasStartDateOrTime || cardHasEndDateOrTime;

  return (
    <Pressable
      onPress={onClick}
      style={{
        backgroundColor: theme.background,
        padding: 20,
        borderColor: theme.border,
        borderWidth: 1,
        borderRadius: 12,
        borderStyle: "solid",
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 8,
        }}
      >
        <View style={{ flex: 1 }}>
          <Typography
            style={{
              fontFamily: card.description ? "Inter_700Bold" : undefined,
              color: card.done ? theme.text.default : theme.text.title,
            }}
          >
            {card.title}
          </Typography>
        </View>
        <Checkbox checked={Boolean(card.done)} />
      </View>
      {card.description ? (
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
          }}
        >
          <ReceiptIcon size={18} color={theme.text.default} />
          <View style={{ flex: 1, overflow: "hidden" }}>
            <Typography style={{ color: theme.text.default }}>
              {card.description}
            </Typography>
          </View>
        </View>
      ) : null}
      {cardHasDateOrTime ? (
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
          }}
        >
          <CalendarIcon size={18} color={theme.text.default} />
          <Typography style={{ color: theme.text.default }}>
            {card.startDateTime?.hasDate
              ? format(card.startDateTime.timestamp, "MMM dd")
              : null}
            {card.startDateTime?.hasDate && card.startDateTime.hasTime
              ? " - "
              : null}
            {card.startDateTime?.hasTime
              ? format(card.startDateTime.timestamp, "HH:mm")
              : null}
            {cardHasStartDateOrTime && cardHasEndDateOrTime ? " to " : null}
            {card.endDateTime?.hasDate
              ? format(card.endDateTime.timestamp, "MMM dd")
              : null}
            {card.endDateTime?.hasDate && card.endDateTime.hasTime
              ? " - "
              : null}
            {card.endDateTime?.hasTime
              ? format(card.endDateTime.timestamp, "HH:mm")
              : null}
          </Typography>
        </View>
      ) : null}
      {card.recurrency.type !== null ? (
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
          }}
        >
          <RepeatIcon color={theme.text.default} size={18} />
          <Typography style={{ color: theme.text.default }}>
            {renderCardRecurrency(card)}
          </Typography>
        </View>
      ) : null}
    </Pressable>
  );
}
