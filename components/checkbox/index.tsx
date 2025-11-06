import { SquareIcon } from "@/icons/square";
import { SquareCheckIcon } from "@/icons/square-check";
import { themes } from "@/utils/themes";
import { useActiveTheme } from "@/utils/use-active-theme";
import { Pressable } from "react-native";

type CheckboxProps = {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
};

export function Checkbox({ checked, onChange }: CheckboxProps) {
  const themeName = useActiveTheme();
  const theme = themes[themeName].checkbox;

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
        <SquareCheckIcon color={theme.checked} fill={theme.background} />
      ) : (
        <SquareIcon color={theme.unchecked} fill={theme.background} />
      )}
    </Pressable>
  );
}
