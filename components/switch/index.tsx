import { ToggleLeftIcon } from "@/icons/toggle-left";
import { ToggleRightIcon } from "@/icons/toggle-right";
import { themes } from "@/utils/themes";
import { useActiveTheme } from "@/utils/use-active-theme";
import { Pressable } from "react-native";

type SwitchProps = {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
};

export function Switch({ checked, onChange }: SwitchProps) {
  const themeName = useActiveTheme();
  const theme = themes[themeName].switch;

  return (
    <Pressable
      onPress={(event) => {
        event.stopPropagation();
        if (onChange) {
          onChange(!checked);
        }
      }}
    >
      {checked ? (
        <ToggleRightIcon
          color={theme.active}
          fill={theme.background}
          size={28}
        />
      ) : (
        <ToggleLeftIcon color="#555555" size={28} />
      )}
    </Pressable>
  );
}
