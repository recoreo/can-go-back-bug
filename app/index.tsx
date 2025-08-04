import { useRouter } from "expo-router";
import { Button, View } from "react-native";

export default function Index() {
  const router = useRouter();

  const onPress = () => {
    router.navigate("/screen1");
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Button onPress={onPress} title={"Go to screen 1"} />
    </View>
  );
}
