import React, { useEffect, useState } from 'react';
import { View, Text, Switch } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const NotificationSettingsPage = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  useEffect(() => {
    const fetchNotificationSetting = async () => {
      try {
        const value = await AsyncStorage.getItem('notificationsEnabled');
        if (value !== null) {
          setNotificationsEnabled(JSON.parse(value));
        }
      } catch (error) {
        console.error('Error fetching notification setting:', error);
      }
    };

    fetchNotificationSetting();
  }, []);

  const toggleNotifications = async () => {
    try {
      const newValue = !notificationsEnabled;
      setNotificationsEnabled(newValue);
      await AsyncStorage.setItem('notificationsEnabled', JSON.stringify(newValue));
    } catch (error) {
      console.error('Error toggling notification setting:', error);
    }
  };

  return (
    <View>
     
      <Switch
        value={notificationsEnabled}
        onValueChange={toggleNotifications}
      />
      <Text>{notificationsEnabled ? 'Notifications autorisé' : 'Notifications non autorisé'}</Text>
    </View>
  );
};

export default NotificationSettingsPage;
