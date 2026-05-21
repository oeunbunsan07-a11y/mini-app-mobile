import { todoService } from '@/apis/services/todo-service';
import TodoCard from "@/components/customs/todo/todo-card";
import React, { useEffect, useState } from 'react';
import {
  FlatList,
  Pressable,
  Modal as RNModal,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';
import { Button, TextInput } from 'react-native-paper';
import AppText from '../app-text';

import { useLoading } from '@/contexts/loading-context';
import Entypo from '@expo/vector-icons/Entypo';


const loadTodos = async () => {
  const res = await todoService.getAll()
  return res.data;
};


export default function TodoListing() {
  const [openModal, setOpenModal] = useState(false);
  const [todos, setTodos] = useState();
  const { setIsLoading } = useLoading();

  useEffect(() => {
    loadTodos();
  }, []);

  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: '',
    status: ''
  });

  const loadTodos = async () => {
    try {
      setIsLoading(true);
      const res = await todoService.getAll();
      setTodos(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateTodo = async (payload: any) => {
    try {
      const res = await todoService.createTodo(payload);

      if (res.success) {
        setOpenModal(false);
        setForm({
          title: '',
          description: '',
          priority: '',
          status: ''
        })
        loadTodos();
      };

    } catch (error) {
      console.log(error);
    } finally {

    }
  };

  const onSubmit = async () => {
    const { title, description, priority, status } = form;

    const payload = {
      "title": title,
      "description": description,
      "priority": priority,
      "status": status,
    };

    handleCreateTodo(payload);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={todos}
        keyExtractor={(item) => item._id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 120,
        }}
        renderItem={({ item }) => (
          <TodoCard item={item} />
        )}
      />
      <TouchableOpacity onPress={() => {
        setOpenModal(true);
      }} style={{ backgroundColor: "blue", borderRadius: 100, width: 60, height: 60, position: "absolute", right: 1, bottom: 100, display: "flex", justifyContent: "center", alignItems: "center", cursor: "pointer" }}>
        <Entypo name="plus" size={40} color="white" />
      </TouchableOpacity>

      {/* Render Modal when openModal is true */}
      <RNModal
        visible={openModal}
        transparent
        statusBarTranslucent   // 👈 Android only (important)
        animationType="fade"
        onRequestClose={() => setOpenModal(false)}
      >
        {/* Backdrop */}
        <Pressable style={styles.backdrop} onPress={() => setOpenModal(false)}>
          {/* Prevent closing when tapping modal card */}
          <Pressable style={{
            backgroundColor: "white",
            padding: 16,
            width: "100%",
            maxWidth: 400,
            minHeight: 200,
            borderRadius: 16,
            gap: 10
          }}>
            <AppText style={{ fontSize: 20, marginBottom: 10, textAlign: "center" }}>{"សូមបន្ថែមបញ្ជីភារកិច្ចនៅទីនេះ"}</AppText>
            <TextInput
              label={<AppText>{"ចំណងជើង"}</AppText>}
              mode="outlined"
              value={form.title}
              onChangeText={(text) =>
                setForm((prev) => ({
                  ...prev,
                  title: text,
                }))
              }
              // error={!!errors.name}
              style={{
                backgroundColor: '#ffff',
              }}
            />
            <TextInput
              label={<AppText>{"ការពិពណ៌នា"}</AppText>}
              mode="outlined"
              value={form.description}
              onChangeText={(text) => setForm((prev) => ({
                ...prev,
                description: text,
              }))}
              // error={!!errors.name}
              style={{
                backgroundColor: '#ffff',
              }}
            />
            <TextInput
              label={<AppText>{"អាទិភាព"}</AppText>}
              mode="outlined"
              value={form.priority}
              onChangeText={(text) => setForm((prev) => ({
                ...prev,
                priority: text,
              }))}
              // error={!!errors.name}
              style={{
                backgroundColor: '#ffff',
              }}
            />
            <TextInput
              label={<AppText>{"ស្ថានភាព"}</AppText>}
              mode="outlined"
              value={form.status}
              onChangeText={(text) => setForm((prev) => ({
                ...prev,
                status: text
              }))}
              // error={!!errors.name}
              style={{
                backgroundColor: '#ffff',
              }}
            />

            <View style={{ display: "flex", flexDirection: "row", gap: 8, marginTop: 10 }}>
              <Button mode='contained' style={{ flexGrow: 1 }} onPress={() => setOpenModal(false)}>
                <AppText style={{ color: "white" }}>បេាះបង់</AppText>
              </Button>
              <Button mode='contained' style={{ flexGrow: 1 }} onPress={onSubmit}>
                <AppText style={{ color: "white" }}>យល់ព្រម</AppText>
              </Button>
            </View>
          </Pressable>
        </Pressable>
      </RNModal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 16,
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
});
