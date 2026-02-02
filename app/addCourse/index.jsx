import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  ScrollView,
} from "react-native";
import React, { useContext, useState } from "react";
import Colors from "../../constant/Colors";
import { UserDetailsContext } from "../../context/UserDetailsContext";
import Button from "../../components/Home/Shared/Button";
import {
  GenerateCoursesAIModel,
  GenerateTopicsAIModel,
} from "../../config/AiModel";
import Prompt from "../../constant/Prompt";
import { db } from "../../config/firebaseConfig";
import { useRouter } from "expo-router";
import { doc, setDoc } from "firebase/firestore";

export default function AddCourse() {
  const [loading, setLoading] = useState(false);
  const [topics, setTopics] = useState([]);
  const { userDetail, setUserDetail } = useContext(UserDetailsContext);
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [userInput, setUserInput] = useState();
  const router = useRouter();

  const onGenerateTopic = async () => {
    setLoading(true);
    // get topic idea from AI model
    const PROMPT = userInput + Prompt.IDEA;
    const aiResp = await GenerateTopicsAIModel.sendMessage(PROMPT);
    const topicIdea = JSON.parse(aiResp.response.text());
    console.log(topicIdea);
    setTopics(topicIdea);
    setLoading(false);
  };

  const onTopicSelect = (topic) => {
    const isAlreadtExisting = selectedTopics.find((item) => item == topic);
    if (!isAlreadtExisting) {
      setSelectedTopics((prev) => [...prev, topic]);
    } else {
      const topics = selectedTopics.filter((item) => item !== topic);
      setSelectedTopics(topics);
    }
  };

  const isTopicSelected = (topic) => {
    const selection = selectedTopics.find((item) => item == topic);
    return selection ? true : false;
  };

  // used to generate course using AI model
  const onGenerateCourse = async () => {
    setLoading(true);
    const PROMPT = selectedTopics + Prompt.COURSE;
    try {
      const aiResp = await GenerateCoursesAIModel.sendMessage(PROMPT);
      const resp = JSON.parse(aiResp.response.text());
      const courses = resp.courses;

      // save course to database
      courses?.forEach(async (course) => {
        try {
          await setDoc(doc(db, "Courses", Date.now().toString()), {
            ...course,
            createdOn: new Date(),
            createdBy: userDetail?.email,
          });
          console.log("Course added successfully:", course);
        } catch (e) {
          console.error("Error adding course:", e);
        }
      });
      router.push("/(tabs)/home");
      setLoading(false);
    } catch (e) {
      setLoading(false);
    }
  };
  return (
    <ScrollView
      style={{
        padding: 25,
        backgroundColor: Colors.WHITE,
        flex: 1,
      }}
    >
      <Text
        style={{
          fontSize: 30,
          fontFamily: "outfit-bold",
        }}
      >
        Create New Course
      </Text>
      <Text
        style={{
          fontSize: 30,
          fontFamily: "outfit",
        }}
      >
        What you want to learn today?
      </Text>
      <Text
        style={{
          fontSize: 21,
          fontFamily: "outfit",
          marginTop: 7,
          color: Colors.GRAY,
        }}
      >
        What course you want to create(Ex. Learn React Js, Digital Marketing
        Guide, 10th Science Chapter, etc...)
      </Text>

      <TextInput
        placeholder="(Ex. Learn Python, Learn 12h Maths)"
        numberOfLines={3}
        multiline={true}
        style={styles.TextInput}
        onChangeText={(value) => setUserInput(value)}
      />

      <Button
        text={"Generatre Topic"}
        type="outline"
        onPress={() => onGenerateTopic()}
        loading={loading}
      />

      {selectedTopics?.length > 0 && (
        <Button
          text="Generate Course"
          onPress={() => onGenerateCourse()}
          loading={loading}
        />
      )}

      <View style={{ marginTop: 15, marginBottom: 15 }}>
        <Text style={{ fontFamily: "outfit", fontSize: 20 }}>
          Select all the topics you want to add in the Course
        </Text>

        <View
          style={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 10,
            marginTop: 6,
          }}
        >
          {topics.map((item, index) => (
            <Pressable key={index} onPress={() => onTopicSelect(item)}>
              <Text
                style={{
                  padding: 7,
                  borderWidth: 1.5,
                  borderRadius: 90,
                  paddingHorizontal: 15,
                  backgroundColor: isTopicSelected(item)
                    ? Colors.PRIMARY
                    : null,
                  color: isTopicSelected(item) ? Colors.WHITE : Colors.PRIMARY,
                }}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {selectedTopics?.length > 0 && (
        <Button
          text="Generate Course"
          onPress={() => onGenerateCourse()}
          loading={loading}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  TextInput: {
    height: 100,
    marginTop: 10,
    borderColor: "gray",
    borderWidth: 1,
    padding: 15,
    borderRadius: 15,
    alignItems: "flex-start",
    fontSize: 18,
  },
});
