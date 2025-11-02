import { Pressable, Text, View } from 'react-native';
import User from '../../assets/ts/models/User';
import React, { useContext } from 'react';
import { Drawer } from 'expo-router/drawer';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../../providers/Authentication';
import Role from '../../assets/ts/models/Role';
import DashboardRoutes from '../../assets/ts/other/DashboardRoutes';
import {startCase} from "lodash-es";
import Button from "../../components/ui/Button";

export default () => {
  return (
    <Drawer drawerContent={(props) => <CustomDrawerContent {...props} />}>
      {DashboardRoutes.getAllDashboardRoutes().map((route, key) => (
        <Drawer.Screen
          key={key}
          name={route.NAME}
          options={{
            drawerLabel: startCase(route.NAME),
            drawerItemStyle: {
              borderRadius: 8
            },
            title: startCase(route.NAME),
            drawerIcon: ({ color, size }) => (
              <Ionicons name={route.ICON as any} color={color} size={size} />
            ),
          }}
        />
      ))}
    </Drawer>
  );
};

function CustomDrawerContent(props: any) {
  const { user, signOut } = useContext(AuthContext);
  const fullName = user instanceof User ? user.getFullName() : null;
  const nameLetters = fullName
    ? String(fullName)
        .split(' ')
        .map((name) => String(name).charAt(0).toUpperCase())
        .join('')
    : null;
  const role = user instanceof User ? user.getRole() : null;
  const roleName = role instanceof Role ? role.getName() : null;

  return (
    <DrawerContentScrollView {...props}>
      <View className="gap-2">
        <View className="flex-row items-center justify-between p-1">

          <Button icon="close" onClick={props.navigation.closeDrawer}/>
          <Button icon="power-outline" iconPosition="after" onClick={signOut}>
            <Text className="text-xl">Sign out</Text>
          </Button>
        </View>
        <View className="bg-primary-500/20 mb-4 flex-row items-center gap-8 rounded-2xl p-4">
          <View className="bg-primary-500 h-20 w-20 items-center justify-center rounded-full">
            <Text className="text-2xl text-white">{nameLetters}</Text>
          </View>
          <View>
            <Text className="text-2xl font-bold">{fullName}</Text>
            <Text className="text-xl text-black/20">{roleName}</Text>
          </View>
        </View>
        <DrawerItemList {...props} />
      </View>
    </DrawerContentScrollView>
  );
}
