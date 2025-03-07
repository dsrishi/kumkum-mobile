import { Text, View } from "react-native";

import { FC } from "react";
import styles from "./styles";
import dayjs from "dayjs";

interface Props {
  isFirstTime: boolean;
  matchedPerson: string;
  matchedDate: Date;
}

const ChatInitialDisappearingMessage: FC<Props> = ({
  isFirstTime,
  matchedPerson,
  matchedDate,
}) => {
  const {
    disappearingMsg,
    disappearingMsgView,
    personalInfoView,
    personalInfoInnerView,
    personalInfoHeadingWrapper,
    personalInfoHeading,
    personalInfoDescription,
  } = styles();

  return (
    <View>
      {isFirstTime ? (
        <View>
          <View style={disappearingMsgView}>
            <Text style={disappearingMsg}>
              Send a message before this match disappears.
            </Text>
            <Text style={disappearingMsg}>
              Matches expire 24 hours after you've been matched.
            </Text>
          </View>
          {/* <View style={personalInfoView}>
            <View style={personalInfoInnerView}>
              <View style={personalInfoHeadingWrapper}>
                <Text>⚠️</Text>
                <Text style={personalInfoHeading}>
                  protect your personal information.
                </Text>
              </View>
              <Text style={personalInfoDescription}>
                Avoid sharing sensitive details like your address or financial
                information with someone you don't know well.
              </Text>
            </View>
          </View> */}
        </View>
      ) : (
        <View style={disappearingMsgView}>
          <Text style={disappearingMsg}>
            You matched with {matchedPerson} on{" "}
            {dayjs(matchedDate).format("DD MMM, YYYY")}.
          </Text>
        </View>
      )}
    </View>
  );
};

export default ChatInitialDisappearingMessage;
