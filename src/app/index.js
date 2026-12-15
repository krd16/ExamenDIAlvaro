import { useState } from 'react';
import { View, Text, TextInput} from 'react-native';
import CustomButton from '../components/CustomButton';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

export default function Index(){
  const [category, setCategory] = useState("")

    return (
      <SafeAreaProvider>
        <SafeAreaView style={{
            flex: 1
        }}>
          <View style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            padding: 20
          }}>
            <Text>Introduce una categoría</Text>
            <TextInput value={category} onChangeText={setCategory} style={{width: "50%"}}/>
            <CustomButton title={"Buscar productos"} onPress={() => {
              router.push({
                pathname: "/products",
                params: {category: category.toLowerCase()}
              })
            }}/>
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
  );
}