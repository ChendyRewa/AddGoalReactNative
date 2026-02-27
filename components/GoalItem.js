import { StyleSheet, Text, Pressable } from "react-native";
function GoalItem({ goal, onDeleteGoalHandler, id }) {
  return (
    <Pressable
      onPress={onDeleteGoalHandler.bind(this, id)}
      style={({ pressed }) => pressed && styles.goalItemPressed}
    >
      <Text style={styles.goalItem} key={goal}>
        {goal}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  goalItem: {
    padding: 10,
    margin: 8,
    borderRadius: 50,
    backgroundColor: "#5e0acc",
    color: "#ffffff",
  },
  goalItemPressed: {
    opacity: 0.5,
  },
});

export default GoalItem;
