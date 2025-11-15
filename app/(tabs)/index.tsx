
import { 
  Text, 
  Image, 
  ScrollView, 
  TextInput, 
  Pressable, 
  SafeAreaView
} from 'react-native';


export default function HomeScreen() {
  return (
    <SafeAreaView>
   <ScrollView>
    <Text style={{color: "black", fontSize: 100}}>Hello</Text>
    <Image 
    // source={{ uri: "https://reactnative.dev/docs/assets/p_cat2.png"}}
    source={require("@/assets/images/react-logo.png")}
    style={{ width: 200, height: 200}}
    />
    <Image 
    // source={{ uri: "https://reactnative.dev/docs/assets/p_cat2.png"}}
    source={require("@/assets/images/react-logo.png")}
    style={{ width: 200, height: 200}}
    />
    <TextInput 
    placeholder={"Enter name here"} style={{ borderWidth: 1, borderColor:"black", backgroundColor:"lightblue", padding: 10}}/>

    <Pressable>
      <Text style={{ color: "black", fontSize: 13}}>Click here to Win ₦10M</Text>
    </Pressable>
   </ScrollView>
  </SafeAreaView>
  );
}




