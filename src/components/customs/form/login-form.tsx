import { authService } from '@/apis/services/auth-service'
import { useLoading } from '@/contexts/loading-context'
import { zodResolver } from '@hookform/resolvers/zod'
import { router } from 'expo-router'
import React from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Vibration, View } from 'react-native'
import { Button, TextInput } from 'react-native-paper'
import { z } from 'zod'
import AppText from '../app-text'

const schema = z
  .object({
    email: z.email('អ៊ីមែលមិនត្រឹមត្រូវ'),
    pass: z.string().min(6, 'ពាក្យសម្ងាត់ត្រូវតែមានយ៉ាងហោចណាស់ 6 តួអក្សរ'),
  });

const LoginForm = () => {
  const { setIsLoading } = useLoading();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      email: '',
      pass: '',
    },
  })

  const onSubmit = async (data: any) => {
    const { email, pass } = data;

    const payload = {
      "email" : email,
      "password" : pass
    };

    try{
      setIsLoading(true);
      const res = await authService.login(payload);

      if(res.success){
        // @ts-ignore
        router.replace("/(tabs)")
      }

    }catch(error){
      alert(JSON.stringify(error));
    }finally{
      setIsLoading(false);
    }
  }

  const onErrorSound = () => {
    Vibration.vibrate([0, 80, 50, 80]);    // Error pattern
  }

  return (
    <View style={{ gap: 8 }}>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <TextInput
            label={<AppText>{"អ៊ីមែល"}</AppText>}
            mode="outlined"
            keyboardType="email-address"
            autoCapitalize="none"
            value={value}
            onChangeText={onChange}
            error={!!errors.email}
            style={{
              backgroundColor: '#ffff',
            }}
          />
        )}
      />
      {errors.email && (
        <>
          {onErrorSound()}
          <AppText style={{ color: 'red', fontSize: 14, marginInlineStart: 4 }}>{errors.email.message}</AppText>

        </>
      )}

      <Controller
        control={control}
        name="pass"
        render={({ field: { onChange, value } }) => (
          <TextInput
            label={<AppText>{"ពាក្យសម្ងាត់"}</AppText>}
            mode="outlined"
            secureTextEntry
            value={value}
            onChangeText={onChange}
            error={!!errors.pass}
            style={{
              backgroundColor: '#ffff',
            }}
          />
        )}
      />
      {errors.pass && (
        <>
          {onErrorSound()}
          <AppText style={{ color: 'red', fontSize: 14, marginInlineStart: 4 }}>{errors.pass.message}</AppText>

        </>
      )}

      <Button style={{ marginTop: 8 }} mode="contained" onPress={handleSubmit(onSubmit)}>
        <AppText style={{ color: "white" }}>{"បន្ត"}</AppText>
      </Button>
    </View>
  )
}

export default LoginForm
