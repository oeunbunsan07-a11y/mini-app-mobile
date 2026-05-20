import React, { useEffect, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  View,
} from 'react-native';

import { todoService } from '@/apis/services/todo-service';
import TodoCard from "@/components/customs/todo/todo-card";
import { useLoading } from '@/contexts/loading-context';

type Todo = {
  _id: string;
  userId: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

type TodoListingProps = {
  todos: Todo[];
};

export default function TodoListing() {

  const [ todos, setTodos ] = useState();
  const { setIsLoading } = useLoading();

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try{
      setIsLoading(true);
      const res = await todoService.getAll();
      setTodos(res.data);
    }catch(error){
      console.log(error);
    }finally{
      setIsLoading(false);
    }
  }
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 16,
  },
});
