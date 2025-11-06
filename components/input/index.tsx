import { themes } from "@/utils/themes";
import { useActiveTheme } from "@/utils/use-active-theme";
import { TextInput } from "react-native";

type InputProps = {
  value?: string;
  onChange?: (value: string) => void;
  multiline?: boolean;
  rows?: number;
};

export function Input({ value, onChange, multiline, rows = 3 }: InputProps) {
  const themeName = useActiveTheme();
  const theme = themes[themeName];

  return (
    <TextInput
      editable={multiline}
      multiline={multiline}
      numberOfLines={multiline ? undefined : rows}
      value={value}
      onChangeText={onChange}
      style={{
        height: multiline ? 24 + rows * 20 : 40,
        borderColor: theme.input.border,
        borderWidth: 1,
        borderStyle: "solid",
        borderRadius: 6,
        backgroundColor: theme.input.background,
        padding: 10,
      }}
    />
  );
}
