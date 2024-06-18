// import * as RNLocalize from 'react-native-localize';
// import {I18n} from 'i18n-js';
// import en from './en.json';
// import ja from './ja.json';
// import fr from './fr.json';
// import ar from './ar.json';
// import es from './es.json';
// import ru from './ru.json';
// import hi from './hi.json';
// import de from './de.json';
// import tr from './tr.json';
// import it from './it.json';
// import zh from './zh-TW.json';

// const i18nInst = new I18n();

// i18nInst.enableFallback = true;
// i18nInst.translations = {en, ja, fr, ar, es, ru, hi, de, tr, it, zh};

// i18nInst.locale = RNLocalize.getLocales()[0].languageCode || 'fr';
// console.log(
//   'RNLocalize.getLocales()[0].languageCode:',
//   RNLocalize.getLocales()[0].languageCode,
// );

// /**
//  * Builds up valid keypaths for translations.
//  * Update to your default locale of choice if not English.
//  */
// type DefaultLocale = typeof en;
// export type TxKeyPath = RecursiveKeyOf<DefaultLocale>;

// type RecursiveKeyOf<TObj extends Record<string, any>> = {
//   [TKey in keyof TObj & string]: TObj[TKey] extends Record<string, any>
//     ? `${TKey}`
//     : `${TKey}`;
// }[keyof TObj & string];

// export default i18nInst;

import * as RNLocalize from 'react-native-localize';
import { I18n } from 'i18n-js';
import en from './en.json';
import ja from './ja.json';
import fr from './fr.json';
import ar from './ar.json';
import es from './es.json';
import ru from './ru.json';
import hi from './hi.json';
import de from './de.json';
import tr from './tr.json';
import it from './it.json';
import zh from './zh-TW.json';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Configuration i18n
const i18nInst = new I18n();
i18nInst.enableFallback = true;
i18nInst.translations = { en, ja, fr, ar, es, ru, hi, de, tr, it, zh };

// Fonction pour initialiser la langue
const initializeLanguage = async () => {
  try {
    const storedLanguage = await AsyncStorage.getItem('languageStorage');
    if (storedLanguage) {
      i18nInst.locale = storedLanguage;
    } else {
      const deviceLanguage = RNLocalize.getLocales()[0].languageCode || 'fr';
      i18nInst.locale = deviceLanguage;
    }
    console.log('Initialized language:', i18nInst.locale);
  } catch (error) {
    console.error('Error initializing language:', error);
    const deviceLanguage = RNLocalize.getLocales()[0].languageCode || 'fr';
    i18nInst.locale = deviceLanguage;
  }
};

initializeLanguage();


// /**
//  * Builds up valid keypaths for translations.
//  * Update to your default locale of choice if not English.
//  */
type DefaultLocale = typeof en;
export type TxKeyPath = RecursiveKeyOf<DefaultLocale>;

type RecursiveKeyOf<TObj extends Record<string, any>> = {
  [TKey in keyof TObj & string]: TObj[TKey] extends Record<string, any>
    ? `${TKey}`
    : `${TKey}`;
}[keyof TObj & string];

export default i18nInst;
