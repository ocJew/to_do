import React, { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, TouchableOpacity, StyleSheet, useColorScheme } from 'react-native';

export default function RoomScreen({ route, rooms, setRooms }) {
  const { roomId } = route.params;
  const room = rooms.find(r => r.id === roomId);
  const [newChecklist, setNewChecklist] = useState('');
  const deviceTheme = useColorScheme();
  const isDarkMode = deviceTheme === 'dark';

  const addChecklist = () => {
    if (newChecklist.trim()) {
      const updatedRooms = rooms.map(r =>
        r.id === roomId
          ? { ...r, checklists: [...r.checklists, { id: Date.now().toString(), name: newChecklist, completed: false }] }
          : r
      );
      setRooms(updatedRooms);
      setNewChecklist('');
    }
  };

  const deleteChecklist = (checklistId) => {
    const updatedRooms = rooms.map(r =>
      r.id === roomId
        ? { ...r, checklists: r.checklists.filter(c => c.id !== checklistId) }
        : r
    );
    setRooms(updatedRooms);
  };

  const toggleChecklist = (checklistId) => {
    const updatedRooms = rooms.map(r =>
      r.id === roomId
        ? {
            ...r,
            checklists: r.checklists.map(c =>
              c.id === checklistId ? { ...c, completed: !c.completed } : c
            ),
          }
        : r
    );
    setRooms(updatedRooms);
  };

  return (
    <View style={[styles.container, { backgroundColor: isDarkMode ? '#000' : '#fff' }]}>
      <FlatList
        data={room.checklists}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.checklistContainer, item.completed && styles.checklistContainerCompleted]}
            onPress={() => toggleChecklist(item.id)}
            onLongPress={() => deleteChecklist(item.id)}
          >
            <Text style={[styles.checklistText, item.completed && styles.checklistTextCompleted]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
      />
      <TextInput
        style={[styles.input, { color: isDarkMode ? '#fff' : '#000', borderColor: isDarkMode ? '#fff' : '#000' }]}
        placeholder="New Checklist"
        placeholderTextColor={isDarkMode ? '#cccccc' : '#666666'}
        value={newChecklist}
        onChangeText={setNewChecklist}
      />
      <Button title="Add Checklist" onPress={addChecklist} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#000',
  },
  input: {
    height: 40,
    borderColor: '#ced4da',
    borderWidth: 1,
    marginBottom: 20,
    paddingHorizontal: 10,
    color: '#ffffff',
  },
  checklistContainer: {
    padding: 20,
    marginVertical: 5,
    backgroundColor: '#000',
    borderRadius: 8,
    elevation: 2,
    alignItems: 'center',
  },
  checklistContainerCompleted: {
    backgroundColor: '#000',
  },
  checklistText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#fff',
  },
  checklistTextCompleted: {
    textDecorationLine: 'line-through',
    color: '#444',
  },
});
