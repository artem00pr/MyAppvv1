import { Slot } from "expo-router";
import { Dimensions, Image, ImageBackground, View } from "react-native";
import { images } from "../../constants";

export default function AuthLayout() {
  const screenHeight = Dimensions.get("screen").height;

  return (
    <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      {/* Верхний баннер */}
      <View
        style={{
          width: "100%",
          height: screenHeight / 2.25,
          position: "relative",
        }}
      >
        <ImageBackground
          source={images.loginGraphic}
          style={{ width: "100%", height: "100%" }}
          imageStyle={{
            borderBottomLeftRadius: 12,
            borderBottomRightRadius: 12,
          }}
          resizeMode="stretch"
        />
        {/* Логотип поверх баннера */}
        <Image
          source={images.logo}
          style={{
            width: 96,
            height: 96,
            position: "absolute",
            bottom: -32,
            alignSelf: "center",
            zIndex: 10,
          }}
          resizeMode="contain"
        />
      </View>

      {/* Контент формы */}
      <View style={{ flex: 1, marginTop: 40 }}>
        <Slot />
      </View>
    </View>
  );
}
