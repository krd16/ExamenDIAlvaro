// This component structures data loaded from json, receives the name of the product, the price, the image and the function to execute on press.

import { Image, Pressable, Text, } from "react-native";

export default function ProductCard({nombre, precio, imagen, onPress}) {
    return(
        <Pressable testID="product-card" onPress={onPress} style={{alignItems: "center"}}>
            <Image source={{uri: imagen}} style={{width: 200, height: 200, resizeMode: "contain"}}/>
            <Text>{nombre}</Text>
            <Text>{"Precio: " + precio + " €"}</Text>
        </Pressable>   
    )
}