import { ReactNode } from "react";
import { StyleProp, Text, TextStyle } from "react-native";

type TypographyProps = {
  children?: ReactNode;
  style?: StyleProp<TextStyle>;
};

export function Typography({ children, style }: TypographyProps) {
  return (
    <Text style={[{ fontFamily: "Inter_400Regular" }, style]}>{children}</Text>
  );
}
