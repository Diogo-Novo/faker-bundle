import * as Name from "./domains/name.js";
import * as Address from "./domains/address.js";
import * as Phone from "./domains/phone.js";
import * as Internet from "./domains/internet.js";
import * as Company from "./domains/company.js";
import * as Finance from "./domains/finance.js";
import * as Lorem from "./domains/lorem.js";
import * as Custom from "./domains/custom.js";
import * as Generic from "./domains/generic.js"; 


import {
  listLocales,
  setLocale,
  setLocaleStack,
  getCurrentLocale,
  getAllLocales
} from "./locale/manager.js";

const OSFaker = {
  name: Name,
  address: Address,
  phone: Phone,
  internet: Internet,
  company: Company,
  finance: Finance,
  lorem: Lorem,
  custom: Custom,
  generic: Generic,

  // Locale controls
  listLocales,
  setLocale,
  setLocaleStack,
  getCurrentLocale,
  getAllLocales
};

window.OSFaker = OSFaker;
