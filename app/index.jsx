import { useRouter } from "expo-router";
import Colors from "../constant/Colors";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../config/firebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import { useContext } from "react";
import { UserDetailsContext } from "../context/UserDetailsContext";
// import { UserDetailsContext } from "@/context/UserDetailsContext";

export default function Index() {
  const router = useRouter();
  const { userdetails, setuserdetails } = useContext(UserDetailsContext);

  onAuthStateChanged(auth, async (user) => {
    if (user) {
      console.log(user);
      const result = await getDoc(doc(db, "users", user?.email));
      setuserdetails(result.data());
      router.replace("/(tabs)/home");
    }
  });
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Colors.WHITE,
      }}
    >
      <Image
        source={require("../assets/images/landing.png")}
        style={{
          width: "100%",
          height: 300,
          marginTop: 70,
        }}
      />

      <View
        style={{
          padding: 25,
          backgroundColor: Colors.PRIMARY,
          height: "100%",
          borderTopLeftRadius: 35,
          borderTopRightRadius: 35,
        }}
      >
        <Text
          style={{
            color: Colors.WHITE,
            fontSize: 30,
            textAlign: "center",
            fontFamily: "outfit-bold",
          }}
        >
          Welcome to my app
        </Text>

        <Text
          style={{
            fontSize: 20,
            marginTop: 20,
            color: Colors.WHITE,
            textAlign: "center",
            fontFamily: "outfit",
          }}
        >
          Transform your ideas into engaging educational content, effortlessly
          with AI!
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/auth/signUp")}
        >
          <Text style={[styles.buttonText, { color: Colors.PRIMARY }]}>
            Get Started
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push("/auth/signIn")}
          style={[
            styles.button,
            {
              backgroundColor: Colors.PRIMARY,
              borderWidth: 2,
              borderColor: Colors.WHITE,
            },
          ]}
        >
          <Text style={styles.buttonText}>Already have an Account?</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 15,
    backgroundColor: Colors.WHITE,
    marginTop: 20,
    borderRadius: 10,
  },
  buttonText: {
    color: Colors.WHITE,
    textAlign: "center",
    fontWeight: "bold",
    fontFamily: "outfit",
  },
});
