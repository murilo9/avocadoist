import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function CardView() {
  const { id } = useLocalSearchParams();

  return (
    <View>
      <Text>Card View</Text>
      <Text>{id}</Text>
    </View>
  );
}
