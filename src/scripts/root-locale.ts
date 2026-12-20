/**
 * Salto de `/` según la preferencia guardada.
 *
 * @author Agu1406
 * @since 20/12/2026
 * @version 1.0.0
 */
import { defaultLocale, localePath } from '../data/site';
import { readLocalePref } from '../lib/locale-pref';

const stored = readLocalePref();
const locale = stored ?? defaultLocale;
location.replace(localePath(locale));
