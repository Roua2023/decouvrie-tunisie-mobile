//import {I18n} from 'i18n-js';
import i18n from 'i18n-js';
import i18nInst, {TxKeyPath} from './i18n';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Translates text.
 *
 * @param key The i18n key.
 */
export function translate(key: TxKeyPath, options?: i18n.TranslateOptions) {
  return key ? i18nInst.t(key, options) : null;
}

export async function getLanguage ()  {
  try {
    const langueStoarge = await AsyncStorage.getItem('languageStoarge');
    // await AsyncStorage.removeItem('languageStoarge');
    console.log('getLanguage : ',langueStoarge)
    if (langueStoarge !== null) {
      return langueStoarge;
    }
    return i18nInst.locale;
  } catch (error) {
    console.error('Error getting user language:', error);
    return i18nInst.locale;
  }
};

export async function defaultLanguage (){
  const language = await getLanguage();
  console.log('return : ', language);
  return language
};

// defaultLanguage();

export async function translateText(text: string) {
  // const options = {
  //   method: 'POST',
  //   url: 'https://deep-translate1.p.rapidapi.com/language/translate/v2',
  //   headers: {
  //     'content-type': 'application/json',
  //     'X-RapidAPI-Key': '25627a5ea7msh9bb874bebb8039cp1b77c8jsn701bcb87d188',
  //     'X-RapidAPI-Host': 'deep-translate1.p.rapidapi.com'
  //   },
  //   data: {
  //     q: text,
  //     source: 'auto',
  //     target: await getLanguage()
  //   }
  // };
  const options = {
    method: 'POST',
    url: 'https://deep-translate1.p.rapidapi.com/language/translate/v2',
    headers: {
      'x-rapidapi-key': '6276bebd5emsh71bba67e0328052p19313ajsn3b201ad71b01',
      'x-rapidapi-host': 'deep-translate1.p.rapidapi.com',
      'Content-Type': 'application/json'
    },
    data: {
      q: text,
      source: 'auto',
      target: await getLanguage()
    }
  };
  //pay
  // const options = {
  //   method: 'POST',
  //   url: 'https://deep-translate1.p.rapidapi.com/language/translate/v2',
  //   headers: {
  //     'x-rapidapi-key': '01415b82femsh1b26d1277935fe6p1330d4jsn901a2b017ca6',
  //     'x-rapidapi-host': 'deep-translate1.p.rapidapi.com',
  //     'Content-Type': 'application/json'
  //   },
  //   data: {
  //     q: text,
  //     source: 'auto',
  //     target: await getLanguage()
  //   }
  // };
  try {
    const response = await axios.request(options);
    console.log('translate',response.data)
    const newVariable = response.data;
    return newVariable.data.translations.translatedText;

  } catch (error) {
    console.error('Error translating text:', error);
    return text; // En cas d'erreur, renvoie simplement le texte d'origine
  }
}
