import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  View,
  useColorScheme,
  KeyboardAvoidingView,
  Platform,
  StatusBar
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import dayjs from 'dayjs';
import { Colors } from '../constants/Colors';
import TaskItem from '../components/TaskItem';
import ProgressBar from '../components/ProgressBar';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  const today = dayjs().format('YYYY-MM-DD');
  const [tasks, setTasks] = useState([]);
  const [completed, setCompleted] = useState([]);
  const [newTask, setNewTask] = useState('');

  const theme = useColorScheme() ?? 'light';
  const colors = Colors[theme];

  useEffect(() => {
    loadTasks();
    loadProgress();
  }, []);

  const loadTasks = async () => {
    const stored = await AsyncStorage.getItem('tasks');
    if (stored) {
      setTasks(JSON.parse(stored));
    }
  };

  const saveTasks = async (updatedTasks) => {
    setTasks(updatedTasks);
    await AsyncStorage.setItem('tasks', JSON.stringify(updatedTasks));
  };

  const loadProgress = async () => {
    const stored = await AsyncStorage.getItem('progress');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed[today]) {
        setCompleted(parsed[today].completedTasks);
      }
    }
  };

  const saveProgress = async (newCompleted) => {
    const stored = await AsyncStorage.getItem('progress');
    const parsed = stored ? JSON.parse(stored) : {};
    parsed[today] = {
      completedTasks: newCompleted,
      totalTasks: tasks.length,
    };
    await AsyncStorage.setItem('progress', JSON.stringify(parsed));
  };

  const toggleTask = async (taskId) => {
    let newCompleted;
    if (completed.includes(taskId)) {
      newCompleted = completed.filter(id => id !== taskId);
    } else {
      newCompleted = [...completed, taskId];
    }
    setCompleted(newCompleted);
    saveProgress(newCompleted);
  };

  const addTask = () => {
    if (newTask.trim() === '') return;
    const updated = [...tasks, { id: Date.now().toString(), title: newTask }];
    saveTasks(updated);
    setNewTask('');
  };

  const deleteTask = (taskId) => {
    const updated = tasks.filter(t => t.id !== taskId);
    saveTasks(updated);
    setCompleted(prev => prev.filter(id => id !== taskId));
  };

  const progress = tasks.length > 0 ? completed.length / tasks.length : 0;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} />
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.greeting, { color: colors.subtext }]}>Olá!</Text>
            <Text style={[styles.title, { color: colors.text }]}>Minhas Tarefas</Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('Calendar')}
            style={[styles.iconButton, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <Ionicons name="calendar-outline" size={24} color={colors.tint} />
          </TouchableOpacity>
        </View>

        <ProgressBar
          progress={progress}
          label={progress === 1 ? "Tudo pronto! 🎉" : "Progresso de hoje"}
        />

        <FlatList
          data={tasks}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TaskItem
              item={item}
              completed={completed.includes(item.id)}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="clipboard-outline" size={64} color={colors.subtext} style={{ opacity: 0.5 }} />
              <Text style={[styles.emptyText, { color: colors.subtext }]}>Nenhuma tarefa para hoje</Text>
            </View>
          }
        />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
        style={styles.inputWrapper}
      >
        <View style={[styles.inputContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <TextInput
            style={[styles.input, { color: colors.text }]}
            placeholder="Nova tarefa..."
            placeholderTextColor={colors.subtext}
            value={newTask}
            onChangeText={setNewTask}
          />
          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: colors.tint }]}
            onPress={addTask}
          >
            <Ionicons name="add" size={28} color="white" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 20, paddingTop: 20 },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10
  },
  greeting: { fontSize: 16, fontWeight: '500' },
  title: { fontSize: 28, fontWeight: '800' },
  iconButton: {
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  listContent: { paddingBottom: 100 },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
  },
  emptyText: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: '500',
  },
  inputWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 24,
    borderWidth: 1,
    paddingLeft: 20,
    paddingRight: 8,
    paddingVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    height: 48,
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

