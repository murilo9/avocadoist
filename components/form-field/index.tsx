import { themes } from "@/utils/themes";
import { useActiveTheme } from "@/utils/use-active-theme";
import { Text, View } from "react-native";

type FormFieldProps = {
  label: string;
  children?: React.ReactNode;
};

export const FormField = ({ label, children }: FormFieldProps) => {
  const themeName = useActiveTheme();
  const theme = themes[themeName];

  return (
    <View style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Text style={{ fontSize: 14, fontWeight: 500, color: theme.text }}>
        {label}
      </Text>
      {children}
    </View>
  );
};
