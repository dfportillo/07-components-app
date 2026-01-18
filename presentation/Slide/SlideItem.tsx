import { Image, useWindowDimensions } from "react-native";
import React from "react";
import { Slide } from "@/app/slides";
import ThemedView from "../shared/ThemedView";
import ThemedText from "../shared/ThemedText";

interface SlideItemProps {
  item: Slide;
}

const SlideItem = ({ item }: SlideItemProps) => {
  const { width } = useWindowDimensions();

  return (
    <ThemedView
      className=" flex-1 rounded p-10 justify-center bg-red-500"
      style={{ width }}
    >
      <Image
        source={item.img}
        style={{
          width: width * 0.7,
          height: width * 0.7,
          resizeMode: "center",
          alignSelf: "center",
        }}
      />
      <ThemedText
        type="h1"
        className="text-light-primary dark:text-dark-primary"
      >
        {item.title}
      </ThemedText>

      <ThemedText className="mt-5">{item.desc}</ThemedText>
    </ThemedView>
  );
};

export default SlideItem;
