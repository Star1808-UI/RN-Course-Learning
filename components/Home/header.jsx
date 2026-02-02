import { View, Text, TouchableOpacity } from "react-native";
import React, { useContext } from "react";
import { UserDetailsContext } from "../../context/UserDetailsContext";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function Header() {
  const { userDetail, setUserDetail } = useContext(UserDetailsContext);
  return (
    <View
      style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <View>
        <Text style={{ fontFamily: "outfit-bold", fontSize: 25 }}>
          Hello, {userDetail?.name || "Guest"}
        </Text>
        <Text style={{ fontSize: 17, fontFamily: "outfit-bold" }}>
          Let's Get Started
        </Text>
      </View>
      <TouchableOpacity>
        <Ionicons name="settings-outline" size={32} color="black" />
      </TouchableOpacity>
    </View>
  );
}
