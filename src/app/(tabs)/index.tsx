import { todoService } from '@/apis/services/todo-service';
import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

const Index = () => {
  const [ list, setList ] = useState([]);

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      const res = await todoService.getAll();
      setList(res);
    } catch (error) {

    }
  }
  return (
    <View>
      <Text>Home Screen</Text>
      <Text>{JSON.stringify(list)}</Text>
    </View>
  )
}

export default Index
