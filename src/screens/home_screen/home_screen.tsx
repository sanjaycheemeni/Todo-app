import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Modal,
  TextInput,
} from 'react-native';
import { styles } from './home_screen.styles.ts';
import ItemCard from './widgets/item_card.tsx';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../stores/index.ts';
import {
  addTodo,
  deleteTodo,
  updateTodo,
} from '../../stores/slices/todo_slices.ts';
import { Todo } from '../../types/todo.types.ts';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function HomeScreen() {
  const todos = useSelector((state: RootState) => state.todo.todos);
  const dispatch = useDispatch();

  const [modalVisible, setModalVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [errorMsg, setErrorMessage] = useState('');

  const handleAdd = () => {
    if (description == '' || title == '') {
      setErrorMessage('All fields should be filled');
      return;
    }

    dispatch(
      addTodo({
        id: Date.now().toString(),
        title: title,
        description: description,
        status: false,
      }),
    );
    setModalVisible(false);
  };

  const handleDelete = (id: string) => {
    dispatch(deleteTodo(id));
  };

  const handleDone = (todo: Todo) => {
    dispatch(
      updateTodo({
        id: todo.id,
        title: todo.title,
        status: true,
        description: todo.description,
      }),
    );
  };

  return (
    <View style={styles.background}>
      <Text style={styles.title}>ToDo App</Text>
      <Text style={styles.description}>
        Add to to-do list by clicking below button.
      </Text>
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.overlay}
          onPress={() => setModalVisible(false)}
        />
        <View style={styles.sheet}>
          <View style={styles.modal_title}>
            <Text style={styles.sheetTitle}>Add Task</Text>
            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => setModalVisible(false)}
            >
              <Ionicons name="close-outline" style={styles.btn_close} />
            </TouchableOpacity>
          </View>

          <TextInput
            style={styles.input}
            placeholder="Title"
            value={title}
            onChangeText={setTitle}
          />

          <TextInput
            style={[styles.input, styles.inputMulti]}
            placeholder="Description"
            value={description}
            onChangeText={setDescription}
            multiline={true}
          />
          <Text style={styles.error_message}>{errorMsg}</Text>

          <TouchableOpacity
            style={[
              styles.addBtn,
              (errorMsg != '' || title == '' || description == '') && {
                backgroundColor: '#cfcfcf',
              },
            ]}
            onPress={handleAdd}
          >
            <Text style={styles.addBtnLabel}>Save</Text>
          </TouchableOpacity>
        </View>
      </Modal>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => {
          setTitle('');
          setDescription('');
          setModalVisible(true);
          setErrorMessage('');
        }}
        activeOpacity={0.8}
      >
        <Text style={styles.label}>Add New Task</Text>
      </TouchableOpacity>

      <FlatList
        data={todos}
        keyExtractor={item => item.id}
        ListEmptyComponent={
          <View style={{ flex: 1 }}>
            <Text style={{ textAlign: 'center', color: '#aaa' }}>
              No tasks yet.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <ItemCard
            title={item.title}
            description={item.description}
            status={item.status}
            onDelete={() => handleDelete(item.id)}
            onDone={() => handleDone(item)}
          />
        )}
      />
    </View>
  );
}
