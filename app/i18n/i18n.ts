import * as RNLocalize from 'react-native-localize';
import {I18n} from 'i18n-js';
import en from './en.json';
import ja from './ja.json';
import fr from './fr.json';
import ar from './ar.json';

const i18nInst = new I18n();

i18nInst.enableFallback = true;
i18nInst.translations = {en, ja, fr, ar};

i18nInst.locale = RNLocalize.getLocales()[0].languageCode || 'en';
console.log(
  'RNLocalize.getLocales()[0].languageCode:',
  RNLocalize.getLocales()[0].languageCode,
);

/**
 * Builds up valid keypaths for translations.
 * Update to your default locale of choice if not English.
 */
type DefaultLocale = typeof en;
export type TxKeyPath = RecursiveKeyOf<DefaultLocale>;

type RecursiveKeyOf<TObj extends Record<string, any>> = {
  [TKey in keyof TObj & string]: TObj[TKey] extends Record<string, any>
    ? `${TKey}`
    : `${TKey}`;
}[keyof TObj & string];

export default i18nInst;
