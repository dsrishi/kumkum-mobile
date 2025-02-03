import React, { FC } from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Props {
  date: string;
}

const DateSeparator: FC<Props> = ({ date }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.dateText}>{date}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 16,
  },
  dateText: {
    color: '#ffffff80',
    fontSize: 14,
    backgroundColor: '#00000040',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
});

export default DateSeparator;
