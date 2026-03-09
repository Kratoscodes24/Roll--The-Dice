import { StyleSheet, Text, View, ImageSourcePropType, Image, Pressable } from 'react-native';
import React, { JSX, PropsWithChildren, useState } from 'react';
import ReactNativeHapticFeedback from "react-native-haptic-feedback";

import dice_1 from './assets/dice_1.png';
import dice_2 from './assets/dice_2.png';
import dice_3 from './assets/dice_3.png';
import dice_4 from './assets/dice_4.png';
import dice_5 from './assets/dice_5.png';
import dice_6 from './assets/dice_6.png';
const options = {
  enableVibrateFallback: true,
  ignoreAndroidSystemSettings: false
};

type DiceProps = PropsWithChildren<{
  imageUrl: ImageSourcePropType;
}>;

const Dice = ({ imageUrl }: DiceProps): JSX.Element => {
  return (
    <View>
      <Image style={styles.diceImage} source={imageUrl} />
    </View>
  );
};

export default function App() {

  const [diceImage, setDiceImage] = useState<ImageSourcePropType>(dice_1);

  const rollDiceonTap = () => {

    ReactNativeHapticFeedback.trigger("impactHeavy", options);

    let randomNumber = Math.floor(Math.random() * 6) + 1;

    switch (randomNumber) {
      case 1:
        setDiceImage(dice_1);
        break;
      case 2:
        setDiceImage(dice_2);
        break;
      case 3:
        setDiceImage(dice_3);
        break;
      case 4:
        setDiceImage(dice_4);
        break;
      case 5:
        setDiceImage(dice_5);
        break;
      case 6:
        setDiceImage(dice_6);
        break;
      default:
        setDiceImage(dice_1);
        break;
    }
  };

  return (
    <View style={styles.container}>
      <Dice imageUrl={diceImage} />

      <Pressable
        onPress={rollDiceonTap}
        style={styles.rollBtn}
      >
        <Text style={styles.buttonTxt}>
          ROLL ME
        </Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "white"
  },

  diceImage: {
    width: 200,
    height: 200,
    marginBottom: 40
  },

  rollBtn: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 30,
    paddingVertical: 10
  },

  buttonTxt: {
    fontSize: 30,
    color: '#df2e83'
  }
});