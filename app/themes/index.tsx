import ThemdSwitch from "@/presentation/shared/ThemdSwitch";
import { ThemedCard } from "@/presentation/shared/ThemedCard";
import ThemedView from "@/presentation/shared/ThemedView";
import { useState } from "react";

// ----------- nativeWind-----------------
import { useThemeChangerContext } from "@/presentation/context/ThemeChangerContext";

const ThemesScreen = () => {
  const { currentTheme,
          toggleTheme, 
          setSystemTheme, 
          isSystemTheme } = useThemeChangerContext();
  // hook de nativeWind para cambiar theme
  // const { colorScheme, setColorScheme } = useColorScheme();

  const [darkModeSettings, setDarkModeSettings] = useState({
    darkMode: currentTheme === "dark",
    systemMode: isSystemTheme,
  });

  const setDarkmode = (value: boolean) => {
    // setColorScheme(value ? "dark" : "light");
    toggleTheme();

    setDarkModeSettings({
      darkMode: value,
      systemMode: false,
    });
  };

  const setSystemMode = (value: boolean) => {
    if (value) {
      setDarkModeSettings({
        darkMode: darkModeSettings.darkMode,
        systemMode: value,
      });
      setSystemTheme();
    }
  };

  return (
    <ThemedView margin>
      <ThemedCard className=" mt-5">
        <ThemdSwitch
          text="Dark Mode"
          value={darkModeSettings.darkMode}
          className=" mb-2"
          onValueChange={setDarkmode}
        />

        <ThemdSwitch
          text="System Mode"
          value={darkModeSettings.systemMode}
          className=""
          onValueChange={setSystemMode}
        />
      </ThemedCard>
    </ThemedView>
  );
};
export default ThemesScreen;
