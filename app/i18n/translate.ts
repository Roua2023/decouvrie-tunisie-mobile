//import {I18n} from 'i18n-js';
import i18n from 'i18n-js';
import i18nInst, {TxKeyPath} from './i18n';

/**
 * Translates text.
 *
 * @param key The i18n key.
 */
export function translate(key: TxKeyPath, options?: i18n.TranslateOptions) {
  return key ? i18nInst.t(key, options) : null;
}
