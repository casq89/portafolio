import { chooseLanguage, currentLanguage, languages, t, type Language } from '../../i18n';

// Drop-down to change the language of the site.
function LanguageSelect() {
  return (
    <select
      aria-label={t('Language')}
      value={currentLanguage()}
      onChange={(event) => chooseLanguage(event.target.value as Language)}
      className="cursor-pointer rounded-[10px] border-[1.5px] border-edge-strong bg-surface px-2 py-2 font-mono text-sm text-subtle transition-colors hover:border-accent hover:text-fg"
    >
      {languages.map(([value, name]) => (
        <option key={value} value={value} lang={value}>
          {name}
        </option>
      ))}
    </select>
  );
}

export default LanguageSelect;
