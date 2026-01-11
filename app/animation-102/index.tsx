import ThemedView from "@/presentation/shared/ThemedView";
import { useRef } from "react";
import { Animated, PanResponder } from "react-native";

const Animation102Screen = () => {
  const pan = useRef(new Animated.ValueXY()).current;
  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: () => true,
    onPanResponderMove: Animated.event([
      null,
      {
        dx: pan.x,
        dy: pan.y,
      },
    ]),
    onPanResponderRelease: () => {
      Animated.spring(pan, {
        toValue: { x: 0, y: 0 },
        useNativeDriver: false,
      }).start();
    },
  });

  return (
    <ThemedView margin className=" justify-center items-center flex-1">
      <Animated.View
        className={` bg-light-primary dark:bg-dark-primary rounded-2xl`}
        {...panResponder.panHandlers}
        style={[
          pan.getLayout(),
          {
            height: 80,
            width: 80,
          },
        ]}
      />
    </ThemedView>
  );
};
export default Animation102Screen;
