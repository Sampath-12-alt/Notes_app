import React from "react";
import { StyleSheet, View } from "react-native";
import { Card, Text, IconButton } from "react-native-paper";

interface NoteItemProps {
  title: string;
  content: string;
  onDelete: () => void;
}

const NoteItem: React.FC<NoteItemProps> = ({ title, content, onDelete }) => {
  return (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.header}>
          <Text variant="titleMedium" style={styles.title}>{title}</Text>
          <IconButton
            icon="delete"
            size={20}
            onPress={onDelete}
            iconColor="red"
          />
        </View>
        <Text variant="bodyMedium" numberOfLines={3}>{content}</Text>
      </Card.Content>
    </Card>
  );
};

export default NoteItem;

const styles = StyleSheet.create({
  card: {
    marginVertical: 8,
    marginHorizontal: 16,
    backgroundColor: "#ffffff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    flex: 1,
    fontWeight: "bold",
  },
});
