import { Button, TextInput, View, StyleSheet, Modal } from "react-native";
import { useState } from "react";

function GoalInput({ addGoalHandler, modalIsVisible, cancelHandler }) {
  const [enteredGoalText, setEnteredGoalText] = useState("");
  function goalInputHandler(enteredText) {
    setEnteredGoalText(enteredText);
  }
  function addGoalHandlerInput() {
    addGoalHandler(enteredGoalText);
    setEnteredGoalText("");
  }
  function cancelHandlerInput() {
    cancelHandler();
  }
  return (
    <Modal visible={modalIsVisible} animationType="slide">
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Your Course Goal"
          style={styles.textInput}
          value={enteredGoalText}
          onChangeText={goalInputHandler}
        />
        <View style={styles.buttonContainer}>
          <Button
            title="Add Goal"
            onPress={addGoalHandlerInput}
            color="#6b8ed8ff"
          />
          <Button title="Cancel" onPress={cancelHandlerInput} color="#f31282" />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    justifyContent: "center",
    alignItems: "center",
    borderBottomWidth: 1,
    marginBottom: 8,
    flex: 1,
    backgroundColor: "#30079eff",
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#dae9daff",
    width: "80%",
    padding: 10,
    borderRadius: 6,
    backgroundColor: "#ffffff",
    color: "#120438ff",
  },
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
  },
});

export default GoalInput;
