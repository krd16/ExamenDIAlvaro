import { fireEvent, render } from "@testing-library/react-native";
import CustomButton from "../src/components/CustomButton";

test('Custom button reacts to being pressed', () => {

  const mockOnPress = jest.fn();
  const { getByTestId } = render(<CustomButton title="Add" color = "#007bff" onPress={mockOnPress} />);
 
  //simula el evento onPress del botón
  fireEvent.press(getByTestId('custom-button'));
  expect(mockOnPress).toHaveBeenCalledTimes(1);
});
