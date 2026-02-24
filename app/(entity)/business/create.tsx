import StepProgressBar from "@/components/StepProgressBar";
import { Picker } from "@react-native-picker/picker";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  KeyboardAvoidingView, Modal, Platform,
  ScrollView,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type FormData = {
  // Step 1
  full_name: string;
  email: string;
  phone: string;
  nid_number: string;
  date_of_birth: string;
  gender: string;
  profile_photo: string;

  // Step 2
  address_line1: string;
  address_line2: string;
  lat: string;
  lng: string;
  city: string;
  state: string;
  country: string;
  postal_code: string;

  // Step 3
  business_name: string;
  business_logo: string;
  cover_photo: string;
  description: string;
  address: string;
  opening_time: string;
  closing_time: string;
  delivery_available: boolean;
  minimum_order_value: string;
  shareable_link: string;

  // Step 4 - Dish
  cuisine_id: string;
  item_name: string;
  item_description: string;
  price: string;
  discount_price: string;
  item_image: string;
  is_combo: boolean;
  is_available: boolean;
};

export default function CreateBusinessPage() {
  const [step, setStep] = useState(0);

  const { control, handleSubmit } = useForm<FormData>({
    defaultValues: {
      gender: "Other",
      delivery_available: true,

      // Step 4 defaults
      cuisine_id: "",
      item_name: "",
      item_description: "",
      price: "",
      discount_price: "",
      item_image: "",
      is_combo: false,
      is_available: true,
    },
  });

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 0) setStep(step - 1);
  };

  const onSubmit = (data: FormData) => {
    console.log("Final Data:", data);
  };

  const [showCuisinePicker, setShowCuisinePicker] = useState(false);

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar style="dark" />

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          className="px-4"
          contentContainerStyle={{ paddingBottom: 80 }}
          keyboardShouldPersistTaps="handled"
        >
          <StepProgressBar />

          <Text className="text-2xl font-bold mt-6 mb-4">
            {step === 0 && "Step 1: Personal Information"}
            {step === 1 && "Step 2: Address"}
            {step === 2 && "Step 3: Kitchen"}
            {step === 3 && "Step 4: Dish"}
          </Text>

          {/* STEP 1 */}
          {step === 0 && (
            <>
              <FormField label="Full Name" name="full_name" control={control} />
              <FormField label="Email" name="email" control={control} />
              <FormField label="Phone" name="phone" control={control} />
              <FormField label="NID Number" name="nid_number" control={control} />
              <FormField label="Date of Birth" name="date_of_birth" control={control} />
              <FormField label="Gender" name="gender" control={control} />
              <FormField label="Profile Photo URL" name="profile_photo" control={control} />
            </>
          )}

          {/* STEP 2 */}
          {step === 1 && (
            <>
              <FormField label="Address Line 1" name="address_line1" control={control} />
              <FormField label="Address Line 2" name="address_line2" control={control} />
              <FormField label="Latitude" name="lat" control={control} />
              <FormField label="Longitude" name="lng" control={control} />
              <FormField label="City" name="city" control={control} />
              <FormField label="State" name="state" control={control} />
              <FormField label="Country" name="country" control={control} />
              <FormField label="Postal Code" name="postal_code" control={control} />
            </>
          )}

          {/* STEP 3 */}
          {step === 2 && (
            <>
              <FormField label="Business Name" name="business_name" control={control} />
              <FormField label="Business Logo URL" name="business_logo" control={control} />
              <FormField label="Cover Photo URL" name="cover_photo" control={control} />
              <FormField label="Description" name="description" control={control} multiline />
              <FormField label="Address" name="address" control={control} />
              <FormField label="Opening Time" name="opening_time" control={control} />
              <FormField label="Closing Time" name="closing_time" control={control} />
              <FormField
                label="Minimum Order Value"
                name="minimum_order_value"
                control={control}
                keyboardType="numeric"
              />
              <FormField label="Shareable Link" name="shareable_link" control={control} />
              <SwitchField label="Delivery Available" name="delivery_available" control={control} />
            </>
          )}

          {/* STEP 4 - DISH */}
          {step === 3 && (
            <>
              <Text className="font-semibold mb-2">Cuisine ID</Text>

<Controller
  control={control}
  name="cuisine_id"
  render={({ field: { onChange, value } }) => (
    <>
      {/* Pressable Input */}
      <TouchableOpacity
        onPress={() => setShowCuisinePicker(true)}
        className="border border-gray-300 rounded-xl px-4 py-3 mb-4"
      >
        <Text className="text-gray-700">
          {value
            ? value === "1"
              ? "Bangladeshi"
              : value === "2"
              ? "Italian"
              : "Chinese"
            : "Select Cuisine"}
        </Text>
      </TouchableOpacity>

      {/* Modal Picker */}
      <Modal visible={showCuisinePicker} transparent animationType="slide">
  <View className="flex-1 justify-end">
    
    {/* Overlay */}
    <TouchableOpacity
      className="flex-1 bg-black/40"
      activeOpacity={1}
      onPress={() => setShowCuisinePicker(false)}
    />

    {/* Bottom Sheet */}
    <View className="bg-white rounded-t-3xl pb-6">
      
      {/* Header */}
      <View className="flex-row justify-between items-center px-4 py-3 border-b border-gray-200">
        <Text className="text-lg font-semibold">Select Cuisine</Text>
        <TouchableOpacity onPress={() => setShowCuisinePicker(false)}>
          <Text className="text-green-600 font-bold">Done</Text>
        </TouchableOpacity>
      </View>

      {/* Picker */}
      <View style={{ backgroundColor: "white" }}>
  <Picker
    selectedValue={value}
    onValueChange={(itemValue) => onChange(itemValue)}
    itemStyle={{ color: "black" }}   // 🔥 VERY IMPORTANT
    style={{ height: 180 }}
  >
    <Picker.Item label="Bangladeshi" value="1" />
    <Picker.Item label="Italian" value="2" />
    <Picker.Item label="Chinese" value="3" />
  </Picker>
</View>

    </View>
  </View>
</Modal>
    </>
  )}
/>

              <FormField label="Item Name" name="item_name" control={control} />
              <FormField label="Description" name="item_description" control={control} multiline />
              <FormField label="Price" name="price" control={control} keyboardType="numeric" />
              <FormField label="Discount Price" name="discount_price" control={control} keyboardType="numeric" />
              <FormField label="Item Image URL" name="item_image" control={control} />

              <SwitchField label="Is Combo" name="is_combo" control={control} />
              <SwitchField label="Is Available" name="is_available" control={control} />
            </>
          )}

          {/* BUTTONS */}
          <View className="flex-row justify-between mt-8">
            {step > 0 && (
              <TouchableOpacity
                onPress={prevStep}
                className="bg-gray-400 px-6 py-3 rounded-xl"
              >
                <Text className="text-white font-bold">Previous</Text>
              </TouchableOpacity>
            )}

            {step < 3 ? (
              <TouchableOpacity
                onPress={nextStep}
                className="bg-green-600 px-6 py-3 rounded-xl"
              >
                <Text className="text-white font-bold">Next</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                onPress={handleSubmit(onSubmit)}
                className="bg-green-600 px-6 py-3 rounded-xl"
              >
                <Text className="text-white font-bold">Submit</Text>
              </TouchableOpacity>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function FormField({ label, name, control, multiline, keyboardType }: any) {
  return (
    <View className="mb-4">
      <Text className="font-semibold mb-2">{label}</Text>
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, value } }) => (
          <TextInput
            value={value}
            onChangeText={onChange}
            placeholder={label}
            placeholderTextColor="#9CA3AF"
            multiline={multiline}
            keyboardType={keyboardType}
            className="border border-gray-300 rounded-xl px-4 py-3 text-gray-900"
          />
        )}
      />
    </View>
  );
}

function SwitchField({ label, name, control }: any) {
  return (
    <View className="flex-row justify-between items-center mb-4">
      <Text className="font-semibold">{label}</Text>
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, value } }) => (
          <Switch value={value} onValueChange={onChange} />
        )}
      />
    </View>
  );
}
