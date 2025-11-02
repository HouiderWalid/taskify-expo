import { Pressable, Text, View } from 'react-native';
import TextField from '../../components/ui/TextField';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Button from '../../components/ui/Button';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { styled } from 'react-native-css';
import { fetchSyncData } from '../../composables/useFetchedData';
import { getSignInApi } from '../../assets/ts/api/AuthenticationApis';
import AuthData from '../../assets/ts/models/AuthData';
import { setToken, setUser } from '../../store/userStore';
import { useDispatch } from 'react-redux';
import FormAlertMessage from '../../components/FormAlertMessage';
import DashboardRoutes from '../../assets/ts/other/DashboardRoutes';

export default () => {
  const router = useRouter();

  const schema = z.object({
    email: z.string().email('Invalid email'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
  });

  type FormData = z.infer<typeof schema>;

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: 'houiderwalid@gmail.com',
      password: '123456789',
    },
  });

  const [loading, setLoading] = useState(false);
  const [alertStatus, setAlertStatus] = useState<'warning' | 'success' | 'error'>('success');
  const [alertMessage, setAlertMessage] = useState('');

  const StyledPressable = styled(Pressable);
  const dispatch = useDispatch();

  function onSubmit(formData: FormData) {
    fetchSyncData(getSignInApi(formData))
      .onStart(() => {
        setLoading(true);
        setAlertMessage('');
      })
      .onSuccess((authData: AuthData) => {
        dispatch(setUser(authData.getUser()));
        dispatch(setToken(authData.getAccessToken()));
        router.push(DashboardRoutes.OVERVIEW.PATH);
      }, AuthData)
      .onFailure((message: any) => {
        setAlertStatus('error');
        setAlertMessage(message);
      })
      .onFinished(() => setLoading(false));
  }

  return (
    <View className="mx-auto min-w-[90%] rounded-xl border border-white/20 bg-white/15 p-6 shadow-lg backdrop-blur-md">
      <Text className="text-center text-3xl font-bold mb-6 text-white">Welcome Back</Text>
      <FormAlertMessage
        as="global"
        type={alertStatus}
        message={alertMessage}
        open={!!alertMessage}
        onCloseAction={() => setAlertMessage('')}
      />
      <TextField
        id="signin-email"
        name="email"
        label="Email"
        theme="blurry"
        control={control}
        placeholder="Type your email"
        errorMessages={[errors.email?.message]}
      />
      <TextField
        id="signin-password"
        name="password"
        label="Password"
        theme="blurry"
        control={control}
        placeholder="Type your password"
        errorMessages={[errors.password?.message]}
      />
      <Button
        className="mt-4"
        variant="filled-reversed"
        type="submit"
        loading={loading}
        onClick={handleSubmit(onSubmit)}>
        <Text className="text-xl">Sign In</Text>
      </Button>
      <View className="mt-4 items-center">
        <Text className="text-xl text-center text-white/80">Dont have an account?</Text>
        <StyledPressable onPress={() => router.push('/signup')}>
          <Text className="text-center text-xl font-bold text-white">Sign up</Text>
        </StyledPressable>
      </View>
    </View>
  );
};
