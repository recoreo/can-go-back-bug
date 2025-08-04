import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Screen1() {
  const router = useRouter();

  const onPress = () => {
    let its = 0;

    while (router.canGoBack()) {
      router.back();

      if (its++ >= 100) {
        throw new Error("More than 100 calls to router.back()");
      }
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Screen 1</Text>
      <Button onPress={onPress} title={"Go back"} />
    </View>
  );
}
