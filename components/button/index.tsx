import { themes } from "@/utils/themes";
import { useActiveTheme } from "@/utils/use-active-theme";
import { ReactNode } from "react";
import { Pressable, Text, View } from "react-native";

type ButtonVariant = "primary" | "secondary" | "neutral";

type ButtonProps = {
  onClick?: () => void;
  fullWidth?: boolean;
  children?: string;
  startSlot?: ReactNode;
  endSlot?: ReactNode;
  variant?: ButtonVariant;
};

export function Button({
  onClick = () => {},
  fullWidth = false,
  variant = "primary",
  children,
  startSlot,
  endSlot,
}: ButtonProps) {
  const themeName = useActiveTheme();
  const theme = themes[themeName];

  return (
    <Pressable
      onPress={onClick}
      style={{
        backgroundColor: theme.button[variant].background,
        borderRadius: 9,
        height: 40,
        paddingLeft: 20,
        paddingRight: 20,
        alignSelf: fullWidth ? "auto" : "flex-start",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
      }}
    >
      <View>{startSlot}</View>
      <Text style={{ color: theme.button[variant].text, fontWeight: 500 }}>
        {children}
      </Text>
      <View>{endSlot}</View>
    </Pressable>
  );
}
