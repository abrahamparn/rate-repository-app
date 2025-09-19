// import Text from "./Text";
import { useFormik } from "formik";
import { Text, TextInput, Pressable, View } from "react-native";
import "../../global.css";
const initialValues = {
  mass: "",
  height: "",
};

const getBodyMassIndex = (mass, height) => {
  return Math.round(mass / Math.pow(height, 2));
};

const BodyMassIndexForm = ({ onSubmit }) => {
  const formik = useFormik({
    initialValues,
    onSubmit,
  });

  return (
    <View className="flex-1 items-center justify-center bg-gray-100 p-6">
      <Text className="mb-4 text-2xl font-bold text-blue-600">BMI Calculator</Text>

      <TextInput
        className="w-full rounded-lg border border-gray-300 p-3 mb-3 bg-white"
        placeholder="Weight (kg)"
        value={formik.values.mass}
        onChangeText={formik.handleChange("mass")}
      />

      <TextInput
        className="w-full rounded-lg border border-gray-300 p-3 mb-3 bg-white"
        placeholder="Height (m)"
        onChangeText={formik.handleChange("height")}
      />

      <Pressable onPress={formik.handleSubmit} className="w-full rounded-lg bg-blue-600 p-3">
        <Text className="text-center text-white font-semibold">Calculate</Text>
      </Pressable>
    </View>
  );
};

const BodyMassIndexCalculator = () => {
  const onSubmit = (values) => {
    const mass = parseFloat(values.mass);
    const height = parseFloat(values.height);
    console.log(values);

    if (!isNaN(mass) && !isNaN(height) && height !== 0) {
      console.log(`Your body mass index is: ${getBodyMassIndex(mass, height)}`);
    }
  };

  return <BodyMassIndexForm onSubmit={onSubmit} />;
};

const SignIn = () => {
  return <BodyMassIndexCalculator />;
};

export default SignIn;
