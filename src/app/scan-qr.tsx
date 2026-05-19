import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Alert, Image, Vibration } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import { Camera } from "expo-camera";
import * as ImageManipulator from 'expo-image-manipulator';

// Icons
import Entypo from '@expo/vector-icons/Entypo';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { router, useFocusEffect } from "expo-router";

const ScanQr = () => {
  const [permission, requestPermission] = useCameraPermissions();
  const [flash, setFlash] = useState(false);
  const [scanned, setScanned] = useState(false);
  
  // 🔐 Ask camera permission
  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, []);

  // 📷 QR Scan handler
  const handleBarcodeScanned = ({ data }: any) => {
    if (!scanned) {
      setScanned(true);
    }
  };


  // 🖼️ Pick and Decode QR from Gallery - Improved Version
  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: false,
        quality: 0.5,
        exif: false,                    // We don't need EXIF data
      });

      if (result.canceled || !result.assets || result.assets.length === 0) {
        return;
      }

      const uri: any = result.assets[0].uri;


      // Preprocess image for better QR detection
      const manipulated = await ImageManipulator.manipulateAsync(
        uri,
        [
          { resize: { width: 1200 } },     // Optimal size for QR scanning
        ],
        {
          compress: 0.9,
          format: ImageManipulator.SaveFormat.PNG   // PNG is better for QR codes
        }
      );

      // Decode QR Code
      const scanned: any = await Camera.scanFromURLAsync(manipulated.uri, ["qr"]);

      if (scanned && scanned.length > 0) {
        const qrData = scanned[0].data || scanned[0].rawValue; // Support both formats

        Alert.alert(qrData);
        await Vibration.vibrate([0, 150]);           // Short success vibration
      } else {
        Alert.alert(
          "❌ No QR Code Detected",
          "We couldn't find a QR code in this image.\n\nTry using a clearer or closer photo.",
          [{ text: "OK" }]
        );
        Vibration.vibrate([0, 80, 50, 80]);    // Error pattern
      }

    } catch (error) {
      console.error("Error picking/decoding image:", error);
      Alert.alert("Error", "Failed to process the image. Please try again.");
      Vibration.vibrate([0, 100, 50, 100]);
    }
  };

  if (!permission) return <Text>Requesting permission...</Text>;
  if (!permission.granted) return <Text>No camera access</Text>;

  return (
    <View style={{ flex : 1, position : "absolute", inset : 0 }}>
      {/* 📷 CAMERA SCANNER */}
      <CameraView
        style={{ flex: 1 }}
        facing="back"
        enableTorch={flash}
        autofocus="on"
        zoom={0.3}
        barcodeScannerSettings={{
          barcodeTypes: ["qr"],
        }}
        onBarcodeScanned={handleBarcodeScanned}
      />

      {/* 🟩 SCAN FRAME */}
      {renderScanFrame()}

      {/* 🧭 Controls */}
      <View
        style={{
          position: "absolute",
          bottom: 100,
          width: "100%",
          flexDirection: "row",
          justifyContent: "space-around",
        }}
      >
        {/* Flash */}
        <TouchableOpacity
          onPress={() => setFlash(!flash)}
          style={{
            backgroundColor: "#cccc",
            padding: 15,
            borderRadius: 50,
          }}
        >
          <Entypo name="flash" size={24} color="black" />
        </TouchableOpacity>

        {/* Reset scan */}
        <TouchableOpacity
          onPress={() => setScanned(false)}
          style={{
            backgroundColor: "#cccc",
            padding: 12,
            borderRadius: 50,
            display: "none"
          }}
        >
          <Text style={{ color: "white" }}>Scan Again</Text>
        </TouchableOpacity>

        {/* Upload image */}
        <TouchableOpacity
          onPress={pickImage}
          style={{
            backgroundColor: "#cccc",
            padding: 15,
            borderRadius: 50,
          }}
        >
          <MaterialIcons name="file-upload" size={24} color="black" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const renderScanFrame: any = () => {
  return (
    <>
      {/* 🟩 SCAN FRAME */}
      <View
        style={{
          position: "absolute",
          top: "30%",
          width: 250, // ✅ number, not string
          height: 250,
          alignSelf: "center", // ✅ centers horizontally
        }}
      >
        {/* Top Left */}
        <View style={[styles.corner as any, styles.topLeft]} />

        {/* Top Right */}
        <View style={[styles.corner as any, styles.topRight]} />

        {/* Bottom Left */}
        <View style={[styles.corner as any, styles.bottomLeft]} />

        {/* Bottom Right */}
        <View style={[styles.corner as any, styles.bottomRight]} />
      </View>
    </>
  )
}

const styles: any = {
  corner: {
    position: "absolute",
    width: 40,
    height: 40,
    borderColor: "#37268C",
  },

  topLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 4,
    borderLeftWidth: 4,
  },

  topRight: {
    top: 0,
    right: 0,
    borderTopWidth: 4,
    borderRightWidth: 4,
  },

  bottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
  },

  bottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 4,
    borderRightWidth: 4,
  },
};

export default ScanQr;

