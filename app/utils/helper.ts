import { isArray } from 'lodash';
import { Platform } from 'react-native';
import { PERMISSIONS, request, PermissionStatus, requestMultiple } from 'react-native-permissions';

export const checkPermission = async (androidPermission: keyof typeof PERMISSIONS.ANDROID,  callback: () => void) => {
    try {
      const permission = Platform.select({
        android: PERMISSIONS.ANDROID[androidPermission],
      });
  
      if (!permission) {
        console.error('Invalid permission type');
        return;
      }
  
      const result: PermissionStatus = await request(permission);
      if (result === 'granted') {
        // Autorisation accordée, exécutez la callback
        callback();
      } else {
        console.log(`Permission ${permission} not granted`);
      }
    } catch (error) {
      console.error('Error checking permission:', error);
    }
  };

// Fonction pour vérifier plusieurs autorisations
export const checkPermissionMultiple = async (androidPermissions: string[], iosPermission: string, callback: () => void) => {
  try {
    const permissions = Platform.select<string[] | string>({
      android: androidPermissions,
      ios: iosPermission,
    });

    const perms = isArray(permissions) ? permissions.filter((item) => item !== "") : permissions

    const results = await requestMultiple(perms as any);
    const granted = Object.values(results).every(result => result === 'granted');
    console.log('rrr;',results)
    
    if (granted) {
      // Toutes les autorisations sont accordées, exécutez la callback
      callback();
    } else {
      console.log('Some permissions were not granted');
    }
  } catch (error) {
    console.error('Error checking multiple permissions:', error);
  }
};
