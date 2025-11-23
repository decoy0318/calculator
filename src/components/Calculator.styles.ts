import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  gradientBackground: {
    flex: 1,
  },
  displayContainer: {
    flex: 2,
    justifyContent: 'flex-end',
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  displayText: {
    fontSize: 72,
    fontWeight: '200',
    color: '#ffffff',
    textAlign: 'right',
  },
  buttonsContainer: {
    flex: 3,
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  buttonRow: {
    flex: 1,
    flexDirection: 'row',
    marginBottom: 12,
  },
  button: {
    flex: 1,
    marginHorizontal: 6,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  buttonPressed: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    transform: [{scale: 0.95}],
  },
  buttonText: {
    fontSize: 32,
    fontWeight: '400',
    color: '#ffffff',
  },
  numberButton: {
    backgroundColor: 'rgba(80, 80, 120, 0.5)',
  },
  operatorButton: {
    backgroundColor: 'rgba(255, 100, 100, 0.5)',
    borderColor: 'rgba(255, 100, 100, 0.6)',
  },
  functionButton: {
    backgroundColor: 'rgba(100, 100, 255, 0.4)',
    borderColor: 'rgba(100, 100, 255, 0.5)',
  },
  equalsButton: {
    backgroundColor: 'rgba(100, 255, 150, 0.5)',
    borderColor: 'rgba(100, 255, 150, 0.6)',
  },
  zeroButton: {
    flex: 2,
  },
});
