import { themes } from "@/utils/themes";
import { useActiveTheme } from "@/utils/use-active-theme";
import { ReactNode } from "react";
import { Pressable, View } from "react-native";

type RoundIconButtonProps = {
  children: ReactNode;
  onClick?: () => void;
};

export function RoundIconButton({ children, onClick }: RoundIconButtonProps) {
  const themeName = useActiveTheme();
  const theme = themes[themeName].roundIconButton;

  return (
    <Pressable onPress={onClick}>
      <View
        style={{
          backgroundColor: theme.background,
          borderRadius: 100,
          height: 32,
          width: 32,
          justifyContent: "center",
          alignItems: "center",
          display: "flex",
        }}
      >
        {children}
      </View>
    </Pressable>
  );
}
