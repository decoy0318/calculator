import {Pressable, Text, View} from 'react-native';

import {LinearGradient} from 'expo-linear-gradient';

import {SafeAreaView} from 'react-native-safe-area-context';

import {useCalculator} from '../hooks/useCalculator';
import {styles} from './Calculator.styles';

type ButtonProps = {
  text: string;
  onPress: () => void;
  type?: 'number' | 'operator' | 'function' | 'equals';
  flex?: number;
};

const Button: React.FC<ButtonProps> = ({
  text,
  onPress,
  type = 'number',
  flex = 1,
}) => {
  const buttonStyle = [
    styles.button,
    type === 'number' && styles.numberButton,
    type === 'operator' && styles.operatorButton,
    type === 'function' && styles.functionButton,
    type === 'equals' && styles.equalsButton,
    flex === 2 && styles.zeroButton,
  ];

  return (
    <Pressable
      style={({pressed}) => [
        ...buttonStyle,
        {flex},
        pressed && styles.buttonPressed,
      ]}
      onPress={onPress}
    >
      <Text style={styles.buttonText}>{text}</Text>
    </Pressable>
  );
};

export const Calculator: React.FC = () => {
  const {
    display,
    handleNumberPress,
    handleOperatorPress,
    handleEquals,
    handleClear,
    handleToggleSign,
    handlePercent,
    handleDecimal,
  } = useCalculator();

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#0f0c29', '#302b63', '#24243e']}
        style={styles.gradientBackground}
      >
        <View style={styles.displayContainer}>
          <Text
            style={styles.displayText}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            {display}
          </Text>
        </View>

        <View style={styles.buttonsContainer}>
          <View style={styles.buttonRow}>
            <Button text="AC" onPress={handleClear} type="function" />
            <Button text="±" onPress={handleToggleSign} type="function" />
            <Button text="%" onPress={handlePercent} type="function" />
            <Button
              text="÷"
              onPress={() => handleOperatorPress('÷')}
              type="operator"
            />
          </View>

          <View style={styles.buttonRow}>
            <Button text="7" onPress={() => handleNumberPress('7')} />
            <Button text="8" onPress={() => handleNumberPress('8')} />
            <Button text="9" onPress={() => handleNumberPress('9')} />
            <Button
              text="×"
              onPress={() => handleOperatorPress('×')}
              type="operator"
            />
          </View>

          <View style={styles.buttonRow}>
            <Button text="4" onPress={() => handleNumberPress('4')} />
            <Button text="5" onPress={() => handleNumberPress('5')} />
            <Button text="6" onPress={() => handleNumberPress('6')} />
            <Button
              text="-"
              onPress={() => handleOperatorPress('-')}
              type="operator"
            />
          </View>

          <View style={styles.buttonRow}>
            <Button text="1" onPress={() => handleNumberPress('1')} />
            <Button text="2" onPress={() => handleNumberPress('2')} />
            <Button text="3" onPress={() => handleNumberPress('3')} />
            <Button
              text="+"
              onPress={() => handleOperatorPress('+')}
              type="operator"
            />
          </View>

          <View style={styles.buttonRow}>
            <Button text="0" onPress={() => handleNumberPress('0')} flex={2} />
            <Button text="." onPress={handleDecimal} />
            <Button text="=" onPress={handleEquals} type="equals" />
          </View>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};
