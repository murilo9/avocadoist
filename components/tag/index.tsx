import { CloseIcon } from "@/icons/close";
import { Pressable, Text, View } from "react-native";

type TagProps = {
  label: string;
  color: string;
};

export function Tag({ label, color }: TagProps) {
  return (
    <View
      style={{
        backgroundColor: color,
        paddingHorizontal: 12,
        borderRadius: 32,
        height: 32,
        justifyContent: "center",
        alignItems: "center",
        display: "flex",
        flexDirection: "row",
        gap: 8,
      }}
    >
      <Text style={{ color: "#FFFFFF", fontWeight: 600 }}>{label}</Text>
      <Pressable>
        <CloseIcon color="#FFFFFF" size={18} />
      </Pressable>
    </View>
  );
}
