import React, {memo, useCallback} from 'react';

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

const Button = memo<ButtonProps>(
  ({text, onPress, type = 'number', flex = 1}) => {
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
  },
);

type ButtonConfig = {
  text: string;
  type: 'number' | 'operator' | 'function' | 'equals';
  handler:
    | 'number'
    | 'operator'
    | 'equals'
    | 'clear'
    | 'toggleSign'
    | 'percent'
    | 'decimal';
  flex?: number;
};

const BUTTON_LAYOUT: ButtonConfig[][] = [
  [
    {text: 'AC', type: 'function' as const, handler: 'clear'},
    {text: '±', type: 'function' as const, handler: 'toggleSign'},
    {text: '%', type: 'function' as const, handler: 'percent'},
    {text: '÷', type: 'operator' as const, handler: 'operator'},
  ],
  [
    {text: '7', type: 'number' as const, handler: 'number'},
    {text: '8', type: 'number' as const, handler: 'number'},
    {text: '9', type: 'number' as const, handler: 'number'},
    {text: '×', type: 'operator' as const, handler: 'operator'},
  ],
  [
    {text: '4', type: 'number' as const, handler: 'number'},
    {text: '5', type: 'number' as const, handler: 'number'},
    {text: '6', type: 'number' as const, handler: 'number'},
    {text: '-', type: 'operator' as const, handler: 'operator'},
  ],
  [
    {text: '1', type: 'number' as const, handler: 'number'},
    {text: '2', type: 'number' as const, handler: 'number'},
    {text: '3', type: 'number' as const, handler: 'number'},
    {text: '+', type: 'operator' as const, handler: 'operator'},
  ],
  [
    {text: '0', type: 'number' as const, handler: 'number', flex: 2},
    {text: '.', type: 'number' as const, handler: 'decimal'},
    {text: '=', type: 'equals' as const, handler: 'equals'},
  ],
];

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

  const handlers = {
    number: useCallback(
      (text: string) => handleNumberPress(text),
      [handleNumberPress],
    ),
    operator: useCallback(
      (text: string) => handleOperatorPress(text as '+' | '-' | '×' | '÷'),
      [handleOperatorPress],
    ),
    equals: useCallback(() => handleEquals(), [handleEquals]),
    clear: useCallback(() => handleClear(), [handleClear]),
    toggleSign: useCallback(() => handleToggleSign(), [handleToggleSign]),
    percent: useCallback(() => handlePercent(), [handlePercent]),
    decimal: useCallback(() => handleDecimal(), [handleDecimal]),
  };

  const getButtonHandler = useCallback(
    (button: (typeof BUTTON_LAYOUT)[0][0]) => {
      const handlerType = button.handler;

      switch (handlerType) {
        case 'number':
        case 'operator':
          return () => handlers[handlerType](button.text);
        case 'equals':
        case 'clear':
        case 'toggleSign':
        case 'percent':
        case 'decimal':
          return handlers[handlerType];
        default:
          return () => {};
      }
    },
    [handlers],
  );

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
          {BUTTON_LAYOUT.map((row, rowIndex) => (
            <View key={`row-${rowIndex}`} style={styles.buttonRow}>
              {row.map((button, buttonIndex) => (
                <Button
                  key={`${button.text}-${rowIndex}-${buttonIndex}`}
                  text={button.text}
                  onPress={getButtonHandler(button)}
                  type={button.type}
                  flex={button.flex}
                />
              ))}
            </View>
          ))}
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};
