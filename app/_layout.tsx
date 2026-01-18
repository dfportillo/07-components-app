import "react-native-reanimated";
import "../global.css";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useThemeColor } from "@/hooks/use-theme-color";
import { Stack } from "expo-router";
import { allRoutes } from "@/constants/Routes";
import { ThemeChangerProdiver } from "@/presentation/context/ThemeChangerContext";

export default function RootLayout() {
  const backgroundColor = useThemeColor({}, "background");
  

  return (
    <GestureHandlerRootView
      style={{ backgroundColor: backgroundColor, flex: 1 }}
    >
      <ThemeChangerProdiver>
        <Stack
          screenOptions={{
            headerShadowVisible: false,
            contentStyle: {
              backgroundColor: backgroundColor,
            },
            headerStyle: {
              backgroundColor: backgroundColor,
            },
          }}
        >
          <Stack.Screen
            name="index"
            options={{
              title: "ComponentsApp",
            }}
          />
          {allRoutes.map((route) => (
            <Stack.Screen
              key={route.name}
              name={route.name}
              options={{
                title: route.title,
              }}
            />
          ))}
        </Stack>
      </ThemeChangerProdiver>
    </GestureHandlerRootView>
  );
}
