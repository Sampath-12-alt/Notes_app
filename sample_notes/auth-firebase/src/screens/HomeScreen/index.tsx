import React, { useContext, useEffect, useState } from "react";
import { View, FlatList, StyleSheet, Platform } from "react-native";
import { Text, FAB, Portal, Modal, TextInput, Button, Appbar, ActivityIndicator } from "react-native-paper";
import { AuthContext } from "@/context/AuthContext";
import axios from "axios";
import NoteItem from "@/components/NoteItem";

interface Note {
  id: string;
  title: string;
  content: string;
  userId: string;
  createdAt: number;
}

const API_URL = Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

const HomeScreen = () => {
  const authCtx = useContext(AuthContext);
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const fetchNotes = async () => {
    if (!authCtx.token) return;
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/notes`, {
        headers: { Authorization: `Bearer ${authCtx.token}` }
      });
      setNotes(res.data);
    } catch (error) {
      console.error("Error fetching notes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, [authCtx.token]);

  const handleAddNote = async () => {
    if (!title.trim() || !content.trim() || !authCtx.token) return;
    try {
      const res = await axios.post(`${API_URL}/notes`, {
        title: title.trim(),
        content: content.trim()
      }, {
        headers: { Authorization: `Bearer ${authCtx.token}` }
      });
      
      setNotes([res.data, ...notes]);
      hideModal();
    } catch (error) {
      console.error("Error adding note:", error);
    }
  };

  const handleDeleteNote = async (id: string) => {
    if (!authCtx.token) return;
    try {
      await axios.delete(`${API_URL}/notes/${id}`, {
        headers: { Authorization: `Bearer ${authCtx.token}` }
      });
      setNotes(notes.filter((note) => note.id !== id));
    } catch (error) {
      console.error("Error deleting note:", error);
    }
  };

  const showModal = () => setIsModalVisible(true);
  const hideModal = () => {
    setIsModalVisible(false);
    setTitle("");
    setContent("");
  };

  const handleLogout = () => {
    authCtx.logout();
  };

  return (
    <View style={styles.container}>
      <Appbar.Header style={{ backgroundColor: '#2b2d42' }}>
        <Appbar.Content title="My Notes" titleStyle={{ color: 'white' }} />
        <Appbar.Action icon="logout" onPress={handleLogout} color="white" />
      </Appbar.Header>

      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" />
        </View>
      ) : notes.length === 0 ? (
        <View style={styles.centerContainer}>
          <Text variant="bodyLarge" style={styles.emptyText}>You don't have any notes yet.</Text>
        </View>
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <NoteItem
              title={item.title}
              content={item.content}
              onDelete={() => handleDeleteNote(item.id)}
            />
          )}
          contentContainerStyle={styles.listContent}
        />
      )}

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={showModal}
      />

      <Portal>
        <Modal visible={isModalVisible} onDismiss={hideModal} contentContainerStyle={styles.modalContent}>
          <Text variant="titleLarge" style={styles.modalTitle}>Add New Note</Text>
          <TextInput
            label="Title"
            value={title}
            onChangeText={setTitle}
            mode="outlined"
            style={styles.input}
          />
          <TextInput
            label="Content"
            value={content}
            onChangeText={setContent}
            mode="outlined"
            multiline
            numberOfLines={4}
            style={styles.input}
          />
          <View style={styles.modalActions}>
            <Button onPress={hideModal} style={styles.actionBtn}>Cancel</Button>
            <Button mode="contained" onPress={handleAddNote} style={styles.actionBtn}>Save Note</Button>
          </View>
        </Modal>
      </Portal>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f8',
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    color: '#8d99ae',
  },
  listContent: {
    paddingBottom: 100,
    paddingTop: 8,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#ef233c',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 24,
    margin: 20,
    borderRadius: 8,
  },
  modalTitle: {
    marginBottom: 16,
    fontWeight: 'bold',
  },
  input: {
    marginBottom: 12,
    backgroundColor: 'white',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
  },
  actionBtn: {
    marginLeft: 8,
  }
});
