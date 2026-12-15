import { fireEvent, render } from "@testing-library/react-native";
import ProductCard from "../src/components/ProductCard";

test('Product card reacts to being pressed', () => {

  const mockOnPress = jest.fn();
  const { getByTestId } = render(<ProductCard nombre={"nombre"} imagen={"img"} precio={"10"} onPress={mockOnPress}/>);
 
  //simula el evento onPress del botón
  fireEvent.press(getByTestId('product-card'));
  expect(mockOnPress).toHaveBeenCalledTimes(1);
});
