import { Text, TextInput, TouchableOpacity } from "react-native";

type ButtonProps = {
  title?: string;
  onPress: () => void;
};

export default function Button({ title, onPress }: ButtonProps) {
  return (
    <TouchableOpacity style={{backgroundColor: "blue"}} onPress={onPress}>

        <Text style={{color: "green"}}>{title}</Text>

    </TouchableOpacity>
  );
}