import '../global.css';
import { Stack } from 'expo-router';
import StoreProvider from '../store/StoreProvider';
import { AuthContext, Authentication } from '../providers/Authentication';
import { useContext } from 'react';

export default () => {
  return (
    <StoreProvider>
      <Authentication>
        <AppStacks />
      </Authentication>
    </StoreProvider>
  );
};

function AppStacks() {
  const { user } = useContext(AuthContext);
  return (
    <Stack>
      <Stack.Protected guard={!user}>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Protected guard={!!user}>
        <Stack.Screen name="(dash)" options={{ headerShown: false }} />
        <Stack.Screen name="project_form_modal" options={{ presentation: 'modal' }} />
        <Stack.Screen name="task_form_modal" options={{ presentation: 'modal' }} />
      </Stack.Protected>
    </Stack>
  );
}
