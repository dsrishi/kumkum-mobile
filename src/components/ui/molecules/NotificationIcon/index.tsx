import { Colors } from "../../../../../globalStyles";
import { FC } from "react";
import IconO from "react-native-vector-icons/Octicons";
import IconSL from "react-native-vector-icons/SimpleLineIcons";
import { TouchableOpacity } from "react-native";
import styles from "./styles";
import { ScreenNames } from "../../../../navigationTypes";

interface Props {
  newNotifications?: boolean;
  navigate: () => void;
}

const NotificationIcon: FC<Props> = ({
  newNotifications = false,
  navigate,
}) => {
  const { notificationIconWrapper } = styles();
  return (
    <TouchableOpacity
      style={notificationIconWrapper}
      onPress={() => navigate()}
    >
      <IconSL name="bell" size={20} color="white" />
      {newNotifications ? (
        <IconO
          name="dot-fill"
          size={20}
          color={Colors.secondary000}
          style={{ position: "absolute", top: -5, right: -3 }}
        />
      ) : null}
    </TouchableOpacity>
  );
};

export default NotificationIcon;
