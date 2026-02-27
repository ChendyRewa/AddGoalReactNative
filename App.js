import { useState } from "react";
import { StyleSheet, View, ScrollView, Button } from "react-native";
import GoalItem from "./components/GoalItem";
import GoalInput from "./components/GoalInput";
import { StatusBar } from "expo-status-bar";

export default function App() {
  const [courseGoals, setCourseGoals] = useState([]);
  const [modalIsVisible, setModalIsVisible] = useState(false);
  const addGoalHandler = (enteredGoalText) => {
    setCourseGoals((currentCourseGoals) => [
      ...currentCourseGoals,
      enteredGoalText,
    ]);
    setModalIsVisible(false);
  };

  const deleteGoalHandler = (id) => {
    const newCourseGoals = courseGoals.filter((goal, index) => index !== id);
    setCourseGoals(newCourseGoals);
  };

  const cancelHandler = () => {
    setModalIsVisible(false);
  };
  return (
    <View style={styles.appContainer}>
      <StatusBar style="light" />
      <Button
        title="Add New Goal"
        onPress={() => setModalIsVisible(true)}
        color="#8bb3d4ff"
      />
      <GoalInput
        addGoalHandler={addGoalHandler}
        cancelHandler={cancelHandler}
        modalIsVisible={modalIsVisible}
      />
      <View style={styles.goalItemContainer}>
        <ScrollView>
          {courseGoals.map((goal, index) => (
            <GoalItem
              key={goal}
              goal={goal}
              id={index}
              onDeleteGoalHandler={deleteGoalHandler}
            />
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    paddingTop: 50,
    paddingHorizontal: 16,
    flex: 1,
    backgroundColor: "#30079eff",
    color: "#ffffff",
  },

  goalItemContainer: {
    flex: 4,
  },
});
