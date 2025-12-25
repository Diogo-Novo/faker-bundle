import {
  Faker,
  allFakers,
  allLocales,
  base,
  en
} from "@faker-js/faker";

let _currentFaker = allFakers["en"];   // default
let _currentLocale = "en";             // default code

export function getFaker() {
  return _currentFaker;
}

export function getCurrentLocale() {
  return _currentLocale;
}

export function listLocales() {
  return Object.keys(allFakers);
}

/**
 * Set locale using the prebuilt faker instance (recommended)
 */
export function setLocale(localeCode) {
  if (!allFakers[localeCode]) {
    throw new Error(`Unsupported locale: ${localeCode}`);
  }

  _currentFaker = allFakers[localeCode];
  _currentLocale = localeCode;

  return _currentLocale;
}

export function getAllLocales() {
  for (let key of Object.keys(allFakers)) {
    try {
      console.log(
        `In locale ${key}, a sample name is ${allFakers[key].location.zipCode()}`
      );
    } catch (e) {
      console.log(`In locale ${key}, an error occurred: ${e}`);
    }
  }
}

/**
 * Build a custom locale chain
 */
export function setLocaleStack(localeCodes = []) {
  const localeDefs = [];

  for (const code of localeCodes) {
    if (code === "base") {
      localeDefs.push(base);
    } else if (allLocales[code]) {
      localeDefs.push(allLocales[code]);
    } else {
      throw new Error(`Locale not found: ${code}`);
    }
  }

  // Add English fallback as a safety net
  localeDefs.push(en);

  const custom = new Faker({ locale: localeDefs });

  _currentFaker = custom;
  _currentLocale = `custom:${localeCodes.join(",")}`;

  return _currentLocale;
}
