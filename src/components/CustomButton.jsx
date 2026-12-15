// This component creates a pressable element displayed as a button with parametrized text, color and action when pressed.

import { Text, Pressable } from "react-native"

export default function CustomButton({title, color = "#007bff", onPress}) {
    return(
        <Pressable testID="custom-button" style={{
            backgroundColor: color,
            padding: 10,
            borderRadius: 10,
            alignItems: "center"
        }}
        onPress={onPress}>
            <Text style={{
                color: "#FFFFFF"
            }}>{title}</Text>
        </Pressable>
    )
}