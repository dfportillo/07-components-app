import { useAnimation } from "@/hooks/useAnimation";
import ThemedButton from "@/presentation/shared/ThemedButton";
import ThemedView from "@/presentation/shared/ThemedView";
import { Animated, Easing } from "react-native";

const Animation101Screen = () => {
  // animaciones Cambio de opacidad de 0a 1
  // Animated en documentacion de React Native Revisar

  const { animatedOpacity, animatedTop, fadeIn, fadeOut, startMovingTop } =
    useAnimation();

  return (
    <ThemedView margin className=" justify-center items-center flex-1">
      <Animated.View
        className=" bg-light-secondary dark:bg-dark-secondary rounded-xl"
        style={{
          width: 150,
          height: 150,
          opacity: animatedOpacity,
          transform: [
            {
              translateY: animatedTop,
            },
          ],
        }}
      />

      <ThemedButton
        className=" my-5"
        onPress={() => {
          fadeIn({});
          startMovingTop({
            duration: 700,
            easing: Easing.bounce,
          });
        }}
      >
        FadeIn
      </ThemedButton>
      <ThemedButton
        className=" my-5"
        onPress={() => {
          fadeOut({});
        }}
      >
        FadeOut
      </ThemedButton>
    </ThemedView>
  );
};
export default Animation101Screen;
