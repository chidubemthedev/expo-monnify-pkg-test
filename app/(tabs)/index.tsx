import Monnify from "@adsesugh/monnify-react-native";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);
  const router = useRouter();

  const paymentParameters = {
    amount: 100,
    currency: "NGN",
    reference: String(new Date().getTime()),
    customerFullName: "Chidubem Agulue",
    customerEmail: "chukwudubem7@gmail.com",
    customerMobileNumber: "07089936232",
    apiKey: "MK_TEST_JRQAZRFD2W",
    contractCode: "7059707855",
    paymentDescription: "Payment for goods",
    mode: "TEST",
  };

  const onSuccess = (response: any) => {
    console.log("Payment Successful:", response);
    // Handle success scenario
    router.push("/success");
  };

  const onError = (response: any) => {
    console.log("Payment Failed:", response);
    // Handle error scenario
  };

  const onDismiss = () => {
    setModalVisible(!modalVisible);
  };

  return (
    <View style={styles.container}>
      <Monnify
        paymentParams={paymentParameters}
        onSuccess={onSuccess}
        onError={onError}
        onDismiss={onDismiss}
        visible={modalVisible}
      />
      <Pressable
        style={[styles.button, styles.buttonOpen]}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.textStyle}>Show Modal</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: "#F194FF",
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
});
