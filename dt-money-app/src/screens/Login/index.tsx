import { DismissKeyBoardView } from "@/components/DismissKeyboard";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { PublicStackParamsList } from "@/routes/PublicRoutes";
import { LoginForm } from "./LoginForm";
import { AuthHeader } from "@/components/AuthHeader";

export const Login = () => {
  const navigation =
    useNavigation<StackNavigationProp<PublicStackParamsList>>();

  return (
    <DismissKeyBoardView>
      <View className="flex-1 w-[82%] self-center">
        <AuthHeader />
        <LoginForm />
      </View>
    </DismissKeyBoardView>
  );
};
