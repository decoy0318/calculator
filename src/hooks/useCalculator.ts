import {useCallback, useReducer} from 'react';

type Operator = '+' | '-' | '×' | '÷';

type CalculatorState = {
  display: string;
  previousValue: number | null;
  operator: Operator | null;
  waitingForNewValue: boolean;
  error: string | null;
};

type CalculatorAction =
  | {type: 'NUMBER_PRESS'; payload: string}
  | {type: 'OPERATOR_PRESS'; payload: Operator}
  | {type: 'EQUALS'}
  | {type: 'CLEAR'}
  | {type: 'TOGGLE_SIGN'}
  | {type: 'PERCENT'}
  | {type: 'DECIMAL'}
  | {type: 'SET_ERROR'; payload: string};

const INITIAL_STATE: CalculatorState = {
  display: '0',
  previousValue: null,
  operator: null,
  waitingForNewValue: false,
  error: null,
};

const DECIMAL_PLACES = 10;
const MAX_DISPLAY_LENGTH = 12;

const calculateResult = (
  firstValue: number,
  secondValue: number,
  operator: Operator,
): number => {
  switch (operator) {
    case '+':
      return firstValue + secondValue;
    case '-':
      return firstValue - secondValue;
    case '×':
      return firstValue * secondValue;
    case '÷':
      if (secondValue === 0) {
        throw new Error('ゼロ除算エラー');
      }
      return firstValue / secondValue;
    default:
      throw new Error('不正な演算子');
  }
};

const formatNumber = (num: number): string => {
  const rounded =
    Math.round(num * Math.pow(10, DECIMAL_PLACES)) /
    Math.pow(10, DECIMAL_PLACES);

  if (Math.abs(rounded) > Number.MAX_SAFE_INTEGER) {
    return rounded.toExponential(6);
  }

  let result = String(rounded);
  if (result.length > MAX_DISPLAY_LENGTH) {
    result = rounded.toExponential(6);
  }

  return result;
};

const calculatorReducer = (
  state: CalculatorState,
  action: CalculatorAction,
): CalculatorState => {
  switch (action.type) {
    case 'NUMBER_PRESS': {
      const num = action.payload;

      if (state.error) {
        return {...INITIAL_STATE, display: num};
      }

      if (state.waitingForNewValue) {
        return {
          ...state,
          display: num,
          waitingForNewValue: false,
          error: null,
        };
      }

      const newDisplay = state.display === '0' ? num : state.display + num;

      if (newDisplay.replace('.', '').length > MAX_DISPLAY_LENGTH) {
        return state;
      }

      return {...state, display: newDisplay};
    }

    case 'OPERATOR_PRESS': {
      if (state.error) {
        return INITIAL_STATE;
      }

      const inputValue = parseFloat(state.display);

      if (isNaN(inputValue)) {
        return {...state, error: '無効な数値'};
      }

      if (state.previousValue === null) {
        return {
          ...state,
          previousValue: inputValue,
          operator: action.payload,
          waitingForNewValue: true,
        };
      }

      if (state.operator && !state.waitingForNewValue) {
        try {
          const newValue = calculateResult(
            state.previousValue,
            inputValue,
            state.operator,
          );

          return {
            ...state,
            display: formatNumber(newValue),
            previousValue: newValue,
            operator: action.payload,
            waitingForNewValue: true,
            error: null,
          };
        } catch (error) {
          return {
            ...state,
            error: error instanceof Error ? error.message : 'エラー',
            waitingForNewValue: true,
          };
        }
      }

      return {
        ...state,
        operator: action.payload,
        waitingForNewValue: true,
      };
    }

    case 'EQUALS': {
      if (state.error) {
        return INITIAL_STATE;
      }

      const inputValue = parseFloat(state.display);

      if (isNaN(inputValue)) {
        return {...state, error: '無効な数値'};
      }

      if (state.previousValue !== null && state.operator) {
        try {
          const newValue = calculateResult(
            state.previousValue,
            inputValue,
            state.operator,
          );

          return {
            ...INITIAL_STATE,
            display: formatNumber(newValue),
            waitingForNewValue: true,
          };
        } catch (error) {
          return {
            ...state,
            error: error instanceof Error ? error.message : 'エラー',
            waitingForNewValue: true,
          };
        }
      }

      return state;
    }

    case 'CLEAR':
      return INITIAL_STATE;

    case 'TOGGLE_SIGN': {
      if (state.error) {
        return INITIAL_STATE;
      }

      const value = parseFloat(state.display);

      if (isNaN(value)) {
        return state;
      }

      return {
        ...state,
        display: formatNumber(value * -1),
      };
    }

    case 'PERCENT': {
      if (state.error) {
        return INITIAL_STATE;
      }

      const value = parseFloat(state.display);

      if (isNaN(value)) {
        return state;
      }

      return {
        ...state,
        display: formatNumber(value / 100),
      };
    }

    case 'DECIMAL': {
      if (state.error) {
        return {...INITIAL_STATE, display: '0.'};
      }

      if (state.waitingForNewValue) {
        return {
          ...state,
          display: '0.',
          waitingForNewValue: false,
          error: null,
        };
      }

      if (!state.display.includes('.')) {
        return {...state, display: state.display + '.'};
      }

      return state;
    }

    case 'SET_ERROR':
      return {...state, error: action.payload};

    default:
      return state;
  }
};

export const useCalculator = () => {
  const [state, dispatch] = useReducer(calculatorReducer, INITIAL_STATE);

  const handleNumberPress = useCallback((num: string) => {
    dispatch({type: 'NUMBER_PRESS', payload: num});
  }, []);

  const handleOperatorPress = useCallback((op: Operator) => {
    dispatch({type: 'OPERATOR_PRESS', payload: op});
  }, []);

  const handleEquals = useCallback(() => {
    dispatch({type: 'EQUALS'});
  }, []);

  const handleClear = useCallback(() => {
    dispatch({type: 'CLEAR'});
  }, []);

  const handleToggleSign = useCallback(() => {
    dispatch({type: 'TOGGLE_SIGN'});
  }, []);

  const handlePercent = useCallback(() => {
    dispatch({type: 'PERCENT'});
  }, []);

  const handleDecimal = useCallback(() => {
    dispatch({type: 'DECIMAL'});
  }, []);

  const displayValue = state.error || state.display;

  return {
    display: displayValue,
    handleNumberPress,
    handleOperatorPress,
    handleEquals,
    handleClear,
    handleToggleSign,
    handlePercent,
    handleDecimal,
  };
};
