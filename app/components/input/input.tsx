import { TextInput } from "react-native";

type CampoProps = {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  secureTextEntry?: boolean;
};

export default function Input({ placeholder, value, onChangeText, secureTextEntry }: CampoProps) {
    return (
        <TextInput style={{ height: 40, borderColor: 'gray', borderWidth: 1, marginBottom: 10,           paddingHorizontal: 10 }}
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
            secureTextEntry={secureTextEntry}
        />
    );
}