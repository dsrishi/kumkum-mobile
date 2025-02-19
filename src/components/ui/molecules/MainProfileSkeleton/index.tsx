import React from "react";
import { View, Dimensions } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
  cancelAnimation,
} from "react-native-reanimated";
import { Colors } from "../../../../../globalStyles";

const { width, height } = Dimensions.get("window");

const ShimmerEffect = ({ style }: { style: any }) => {
  const opacity = useSharedValue(0.3);

  React.useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(0.7, { duration: 750 }),
        withTiming(0.3, { duration: 750 })
      ),
      -1,
      true
    );

    return () => {
      cancelAnimation(opacity);
    };
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return <Animated.View style={[style, animatedStyle]} />;
};

const MainProfileSkeleton = () => {
  return (
    <View style={{ flex: 1, padding: 16 }}>
      {/* Profile Image Section */}
      <View style={{ alignItems: "center", marginBottom: 24 }}>
        <View
          style={{
            width: 100,
            height: 100,
            borderRadius: 50,
            overflow: "hidden",
          }}
        >
          <ShimmerEffect
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: Colors.primary200,
              borderRadius: 50,
            }}
          />
        </View>

        {/* Profile Name */}
        <View
          style={{
            marginTop: 12,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ShimmerEffect
            style={{
              width: 150,
              height: 24,
              backgroundColor: Colors.primary200,
              borderRadius: 4,
              marginBottom: 8,
            }}
          />
        </View>

        {/* Profile Options */}
        <View
          style={{
            flexDirection: "row",
            marginTop: 16,
            width: "80%",
            justifyContent: "space-between",
          }}
        >
          {[...Array(3)].map((_, index) => (
            <ShimmerEffect
              key={index}
              style={{
                width: 80,
                height: 32,
                backgroundColor: Colors.primary200,
                borderRadius: 16,
              }}
            />
          ))}
        </View>
      </View>

      <View style={{ alignItems: "center", marginTop: 24 }}>
        {[...Array(4)].map((_, index) => (
          <View
            key={index}
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <ShimmerEffect
              style={{
                width: 24,
                height: 24,
                backgroundColor: Colors.primary200,
                borderRadius: 12,
                marginRight: 12,
              }}
            />
            <ShimmerEffect
              style={{
                width: width - 80,
                height: 16,
                backgroundColor: Colors.primary200,
                borderRadius: 4,
              }}
            />
          </View>
        ))}
      </View>
      {/* Task Section */}
      <View style={{ marginTop: 24 }}>
        <ShimmerEffect
          style={{
            width: "100%",
            height: 100,
            backgroundColor: Colors.primary200,
            borderRadius: 8,
            marginBottom: 16,
          }}
        />
        {[...Array(2)].map((_, index) => (
          <ShimmerEffect
            key={index}
            style={{
              width: "100%",
              height: 60,
              backgroundColor: Colors.primary200,
              borderRadius: 8,
              marginBottom: 12,
            }}
          />
        ))}
      </View>
    </View>
  );
};

export default MainProfileSkeleton;
