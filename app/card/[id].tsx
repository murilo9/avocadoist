import { Button } from "@/components/button";
import { Checkbox } from "@/components/checkbox";
import { FormField } from "@/components/form-field";
import { Input } from "@/components/input";
import { RoundIconButton } from "@/components/round-icon-button";
import { Switch } from "@/components/switch";
import { Tag } from "@/components/tag";
import { useCards } from "@/contexts/cards";
import { PlusIcon } from "@/icons/plus";
import { SlidersIcon } from "@/icons/sliders";
import { themes } from "@/utils/themes";
import { useActiveTheme } from "@/utils/use-active-theme";
import { useCardForm } from "@/utils/use-card-form";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Text, View } from "react-native";

export default function CardView() {
  const router = useRouter();
  const themeName = useActiveTheme();
  const theme = themes[themeName];
  const { id } = useLocalSearchParams();
  const { cards, putCard, removeCard } = useCards();
  const card = cards.find((card) => card.id === id);
  const {
    title,
    description,
    set,
    done,
    endDateTime,
    lastDoneAt,
    recurrency,
    startDateTime,
    tags,
  } = useCardForm(card, putCard);
  if (!card) {
    return <Text>Error: this card might have been deleted</Text>;
  }

  const onAddTagClick = () => {
    set("tags")(
      tags
        ? [...tags, { name: "Tag", colorHex: "#FF2222" }]
        : [{ name: "Tag", colorHex: "#FF2222" }]
    );
  };

  return (
    <View
      style={{
        paddingVertical: 16,
        paddingHorizontal: 24,
        display: "flex",
        gap: 24,
        backgroundColor: theme.background,
        height: "100%",
      }}
    >
      <FormField label="Title">
        <Input value={title} onChange={set("title")} />
      </FormField>
      <FormField label="Description">
        <Input value={description} onChange={set("description")} multiline />
      </FormField>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            gap: 8,
            alignItems: "center",
          }}
        >
          <Switch
            checked={done !== null}
            onChange={(checked) => set("done")(checked ? false : null)}
          />
          <Text style={{ lineHeight: 18, fontWeight: 500, color: theme.text }}>
            To-do
          </Text>
        </View>
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            gap: 8,
            alignItems: "center",
            paddingRight: 8,
          }}
        >
          <Checkbox checked={Boolean(done)} onChange={set("done")} />
          <Text style={{ lineHeight: 18, fontWeight: 500, color: theme.text }}>
            Done
          </Text>
        </View>
      </View>
      {tags !== null ? (
        <FormField label="Tags">
          <View
            style={{
              display: "flex",
              flexDirection: "row",
              gap: 8,
              flexWrap: "wrap",
            }}
          >
            {tags.map((tag) => (
              <Tag key={tag.name} label={tag.name} color={tag.colorHex} />
            ))}
          </View>
          <RoundIconButton onClick={onAddTagClick}>
            <PlusIcon color={theme.roundIconButton.icon} size={16} />
          </RoundIconButton>
        </FormField>
      ) : null}
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          gap: 8,
          justifyContent: "flex-end",
        }}
      >
        <Button
          variant="neutral"
          fullWidth
          onClick={() => router.navigate("/")}
        >
          Close
        </Button>
        <Button
          variant="secondary"
          startSlot={
            <SlidersIcon color={theme.button.primary.text} size={16} />
          }
          fullWidth
        >
          Set
        </Button>
      </View>
    </View>
  );
}
