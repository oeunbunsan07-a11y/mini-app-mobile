import { useLoading } from '@/contexts/loading-context'
import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Vibration, View } from 'react-native'
import { Button, TextInput } from 'react-native-paper'
import { z } from 'zod'
import AppText from '../app-text'

const schema = z
  .object({
    name: z.string().min(2, 'ឈ្មោះខ្លីពេក'),
    email: z.email('អ៊ីមែលមិនត្រឹមត្រូវ'),
    pass: z.string().min(6, 'ពាក្យសម្ងាត់ត្រូវតែមានយ៉ាងហោចណាស់ 6 តួអក្សរ'),
    confirmPass: z.string(),
  })
  .refine((data) => data.pass === data.confirmPass, {
    message: 'ពាក្យសម្ងាត់មិនត្រូវគ្នាទេ',
    path: ['confirmPass'],
  })

const MainForm = () => {
  const { setIsLoading } = useLoading();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      email: '',
      pass: '',
      confirmPass: '',
    },
  })

  const onSubmit = async (data: any) => {
    try {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 5000))
    } catch (error) {

    } finally {
      setIsLoading(false)
    }
  }

  const onErrorSound = () => {
    Vibration.vibrate([0, 80, 50, 80]);    // Error pattern
  }

  return (
    <View style={{ gap: 8 }}>
      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, value } }) => (
          <TextInput
            label={<AppText>{"ឈ្មោះ"}</AppText>}
            mode="outlined"
            value={value}
            onChangeText={onChange}
            error={!!errors.name}
            style={{
              backgroundColor: '#ffff',
            }}
          />
        )}
      />
      {errors.name && (
        <>
          {onErrorSound()}
          <AppText style={{ color: 'red', fontSize: 14, marginInlineStart: 4 }}>{errors.name.message}</AppText>
        </>
      )}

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

      <Controller
        control={control}
        name="confirmPass"
        render={({ field: { onChange, value } }) => (
          <TextInput
            label={<AppText>{"បញ្ជាក់ពាក្យសម្ងាត់"}</AppText>}
            mode="outlined"
            secureTextEntry
            value={value}
            onChangeText={onChange}
            error={!!errors.confirmPass}
            style={{
              backgroundColor: '#ffff',
            }}
          />
        )}
      />
      {errors.confirmPass && (
        <>
          {onErrorSound()}
          <AppText style={{ color: 'red', fontSize: 14, marginInlineStart: 4 }}>
            {errors.confirmPass.message}
          </AppText>
        </>
      )}

      <Button style={{ marginTop: 8 }} mode="contained" onPress={handleSubmit(onSubmit)}>
        <AppText style={{ color: "white" }}>{"បន្ត"}</AppText>
      </Button>
    </View>
  )
}

export default MainForm
