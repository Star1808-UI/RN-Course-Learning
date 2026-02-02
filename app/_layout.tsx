import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { UserDetailsContext } from "../context/UserDetailsContext";
import { useState } from "react";

export default function RootLayout() {
  useFonts({
    outfit: require("../assets/fonts/Outfit-Regular.ttf"),
    "outfit-bold": require("../assets/fonts/Outfit-Bold.ttf"),
  });

  const [userDetails, setUserDetails] = useState();
  return (
    <UserDetailsContext.Provider value={{ userDetails, setUserDetails }}>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      ></Stack>
    </UserDetailsContext.Provider>
  );
}
