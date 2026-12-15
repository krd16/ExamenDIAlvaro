
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, FlatList } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import ProductCard from "../components/ProductCard";
import CustomButton from "../components/CustomButton";

export default function Products() {
    const { category } = useLocalSearchParams()
    const [items, setItems] = useState("")

    if((category === "electronica" || category === "cuadros")) {
        useEffect(() => {
        const fetchData = async () => {
        try {
            const response = await fetch("https://raw.githubusercontent.com/ccn-sam/react-native-json-demo/refs/heads/main/" + category + ".json");
            const data = await response.json();
            setItems(data);
        } catch (error) {
            console.error(error);
        }
    };
        fetchData();
    },[]);

    return(
        <SafeAreaProvider>
            <SafeAreaView style={{flex: 1}}>
                <View style={{flex: 1}}>
                    <Text>
                        {"Lista de productos - Categoría " + category}
                    </Text>

                    <FlatList
                    data={items}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({item}) => (
                        <ProductCard
                            nombre={item.nombre}
                            imagen={item.imagen}
                            precio={item.precio}
                            onPress={() => {alert("Has seleccionado el producto " + item.nombre)}}
                        />  
                    )}
                    contentContainerStyle={{alignItems: "center", flex: 6}}
                    />

                    <CustomButton title={"Volver"} onPress={() => {router.push("/")}} color="#000000" style={{flex: 1}}/>
                </View>
            </SafeAreaView>
        </SafeAreaProvider>
    )
    } else {
        return(
            <View>
                <Text>Error al cargar los datos de los productos. La categoría debe ser "electronica" o "cuadros"</Text>
                <CustomButton title={"Volver"} onPress={() => {router.push("/")}} color="#000000" style={{flex: 1}}/>
            </View>
        )
    }
}