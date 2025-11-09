import { useRef, useState } from "react";
import { Animated, Easing, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const [isFadeOut, setIsFadeOut] = useState(false);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const startFadingIn = () => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  };

  const startFadingOut = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  };

  const toggleAnimaton = () => {
    if (isFadeOut) {
      startFadingIn();
    } else {
      startFadingOut();
    }
    setIsFadeOut(!isFadeOut);
  };

  let spinAnim = useRef(new Animated.Value(0)).current;

  const startSpinning = () => {
    Animated.loop(
      Animated.timing(spinAnim, {
        toValue: 1,
        easing: Easing.linear,
        duration: 3000,
        useNativeDriver: true,
      })
    ).start();
  };

  // Create interpolation
  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <View className="flex-1 items-center justify-center bg-white">
      {/* Animation Practice */}
      <View className="mb-10">
        <Animated.View
          className="w-24 h-24 bg-red-500 items-center justify-center rounded-lg"
          style={{
            opacity: fadeAnim,
          }}
        >
          <Text className="text-center text-white">Hello animation.</Text>
        </Animated.View>

        <TouchableOpacity
          className="mt-5 px-4 py-2 bg-blue-500 rounded-lg"
          onPress={toggleAnimaton}
        >
          <Text className="text-white font-semibold">Toggle Fading</Text>
        </TouchableOpacity>
      </View>

      <Animated.View
        style={{
          transform: [{ rotate: spin }],
          width: 50,
          height: 10,
          borderRadius: 25,
          backgroundColor: "red",
        }}
      ></Animated.View>
      <TouchableOpacity
        onPress={startSpinning}
        className="mt-10 bg-purple-400 px-3 py-2 rounded-lg"
      >
        <Text>Start Spinning</Text>
      </TouchableOpacity>
    </View>
  );
}
