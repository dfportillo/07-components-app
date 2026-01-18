import {
    View, ActivityIndicator,
    StyleProp, ImageStyle,
    Image
} from "react-native";
import React, { useState } from "react";

interface FadeInImagesProps {
  uri: string;
  style: StyleProp<ImageStyle>;
}

const FadeInImages = ({uri,style}:FadeInImagesProps) => {

    const [isLoading,setIsloading] = useState(true)
 // proceso fadeIn no funciona tan bien en IOS
  return (
    <View
      style={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
        {isLoading && <ActivityIndicator 
            style={{position:'absolute'}}
            color={'grey'}
            size={30}
        />}
      
      <Image
        source={{uri}}
        style={[style]}
        onLoadEnd={() => {
        }}
      />
    </View>
  );
};

export default FadeInImages;
