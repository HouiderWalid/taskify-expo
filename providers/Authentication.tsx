import React, { createContext, useEffect, useState } from 'react';
import User from '../assets/ts/models/User';
import { useDispatch, useSelector } from 'react-redux';
import { getAuthUser, getToken, setToken, setUser } from '../store/userStore';
import { fetchSyncData } from '../composables/useFetchedData';
import { getAuthUserApi } from '../assets/ts/api/AuthenticationApis';
import { useRouter } from 'expo-router';
import GuestRoutes from "../assets/ts/other/GuestRoutes";

export const AuthContext = createContext({
  loading: false,
  user: null as User | null,
  signOut: () => {},
});

export function Authentication({ children }: { children: React.ReactNode }) {

  const token = useSelector(getToken);
  const user = useSelector(getAuthUser);
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token || !user) {
      fetchSyncData(getAuthUserApi())
          .onStart(() => setLoading(true))
          .onSuccess((u: User) => {
            dispatch(setUser(u));
          }, User)
          .onFinished(() => setLoading(false));
    }
  }, [token]);

  const router = useRouter();

  function signOut() {
    dispatch(setUser(null));
    dispatch(setToken(null));
    router.push(GuestRoutes.SIGNIN.PATH);
  }

  return <AuthContext.Provider value={{ loading, user, signOut }}>{children}</AuthContext.Provider>;
}
