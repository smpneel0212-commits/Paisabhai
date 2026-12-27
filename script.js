/**
 * PAISABHAI - Personalized Master-Driven Ledger Web Application
 * Client-side Single Page Application (100% Offline, Zero Backend)
 * Architecture: Master Tab Single Source of Truth + Daily Ledger + SheetJS Two-Way Sync
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. DATA STORAGE & INITIAL STATE ENGINE
  // =========================================================================

  // =========================================================================
  // AUTHENTICATION CONFIGURATION
  // =========================================================================
  const AUTH_CONFIG = {
    username: 'SHARNU PATIL',
    password: '02161301',
    storageKey: 'paisabhai_auth_session_v1'
  };

  const GOOGLE_SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/1wzCNkOdcK7d6pNDyS_TOtMsrtEwnlzfY/export?format=csv';

  const STORAGE_KEY = 'paisabhai_ledger_store_v5';

  // Neutral, fully editable starter defaults
  const DEFAULT_INITIAL_STATE = {
    schemaVersion: 5,
    settings: {
      currency: '₹',
      appName: 'Paisabhai'
    },
    master: {
      "particulars": [
            {
                  "id": "part_1",
                  "name": "AGRICULTURE",
                  "status": "active",
                  "order": 1
            },
            {
                  "id": "part_2",
                  "name": "GOAT FARM",
                  "status": "active",
                  "order": 2
            },
            {
                  "id": "part_3",
                  "name": "GTCO",
                  "status": "active",
                  "order": 3
            },
            {
                  "id": "part_4",
                  "name": "JATRA",
                  "status": "active",
                  "order": 4
            },
            {
                  "id": "part_5",
                  "name": "LOAN & TAX",
                  "status": "active",
                  "order": 5
            },
            {
                  "id": "part_6",
                  "name": "P&CO",
                  "status": "active",
                  "order": 6
            },
            {
                  "id": "part_7",
                  "name": "PERSONAL",
                  "status": "active",
                  "order": 7
            },
            {
                  "id": "part_8",
                  "name": "SIDDU MALKHED",
                  "status": "active",
                  "order": 8
            }
      ],
      "categories": [
            {
                  "id": "cat_1",
                  "name": "ADVANCE",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_2",
                  "name": "AGRICULTURE",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_3",
                  "name": "AKANKSHA",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_4",
                  "name": "BARDAN",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_5",
                  "name": "DANA & TEMPLE",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_6",
                  "name": "DIESEL",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_7",
                  "name": "DOCTOR",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_8",
                  "name": "DUKAN KHARCH",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_9",
                  "name": "EDUCATION",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_10",
                  "name": "FEED",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_11",
                  "name": "FERTILIZER",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_12",
                  "name": "FOOD & ENT",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_13",
                  "name": "FUEL",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_14",
                  "name": "GIFT",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_15",
                  "name": "GLB HOME",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_16",
                  "name": "GUTGI",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_17",
                  "name": "HAMALI",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_18",
                  "name": "INTEREST",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_19",
                  "name": "JAMA",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_20",
                  "name": "KHAND & DANA",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_21",
                  "name": "KULI",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_22",
                  "name": "LOAN",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_23",
                  "name": "MACHINE",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_24",
                  "name": "MAINTAINANCE",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_25",
                  "name": "MEDICINE",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_26",
                  "name": "NEEL HOME",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_27",
                  "name": "PATTI",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_28",
                  "name": "INSHURANCE",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_29",
                  "name": "PHONE",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_30",
                  "name": "PRODUCT PURCHACE",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_31",
                  "name": "PURCHASE",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_32",
                  "name": "RASHI",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_33",
                  "name": "RENT",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_34",
                  "name": "SALARY",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_35",
                  "name": "SMP",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_36",
                  "name": "TAX",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_37",
                  "name": "TRANSPORT",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_38",
                  "name": "TRAVEL",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_39",
                  "name": "VACATION",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_40",
                  "name": "WORKERS",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_41",
                  "name": "KADTI",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_42",
                  "name": "RETURN",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_43",
                  "name": "BC",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_44",
                  "name": "INVESTMENT",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_45",
                  "name": "MOOG PATTI",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_46",
                  "name": "UDD PATTI",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_47",
                  "name": "TUR PATTI",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_48",
                  "name": "KADLI PATTI",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_49",
                  "name": "DAP",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_50",
                  "name": "VEHICLE",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_51",
                  "name": "PROPERTY",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_52",
                  "name": "JATRA",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_53",
                  "name": "OTHERS",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_54",
                  "name": "ONLINE",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_55",
                  "name": "CUTTING MACHINE",
                  "linkedParticularId": null
            },
            {
                  "id": "cat_56",
                  "name": "SHOPPING",
                  "linkedParticularId": null
            }
      ],
      "people": [
            {
                  "id": "p_1",
                  "name": "AIYAPPA PUJARI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_2",
                  "name": "AKSHAY SHETTY",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_3",
                  "name": "ANIL PUJARI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_4",
                  "name": "APPUSHETTY",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_5",
                  "name": "ARJAPPA KONK",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_6",
                  "name": "AZAM AUTOMOBILE",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_7",
                  "name": "BAI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_8",
                  "name": "BARDAN",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_9",
                  "name": "BASSAPPA LINGAMPALLI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_10",
                  "name": "BASWARAJ BHEEMRAO",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_11",
                  "name": "BASWARAJ CHITAPUR",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_12",
                  "name": "BASWARAJ DEVAR",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_13",
                  "name": "BASWARAJ DHOL",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_14",
                  "name": "BASWARAJ KONK",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_15",
                  "name": "RAJSHEKHER MANKAR",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_16",
                  "name": "BASWARAJ SHARNAIYA",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_17",
                  "name": "BHEEMRAO KONK",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_18",
                  "name": "BHEEMU (HUCH)",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_19",
                  "name": "BHEEMU CHITAPUR",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_20",
                  "name": "BHEEMU DEBBI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_21",
                  "name": "CHANA",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_22",
                  "name": "CHANDAMMA BYADER",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_23",
                  "name": "CHANNU POLICE PATIL",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_24",
                  "name": "CMPATIL",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_25",
                  "name": "DADA SAHEB MARTUR",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_26",
                  "name": "DANDAPPA",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_27",
                  "name": "DEVAPPA & MALLAPPA",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_28",
                  "name": "DEVAPPA K",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_29",
                  "name": "DIESEL",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_30",
                  "name": "DUKAN KHARCH",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_31",
                  "name": "ERANNA PUJARI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_32",
                  "name": "GTCO",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_33",
                  "name": "GUNDAPPA GIRMAL",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_34",
                  "name": "GURU SWAMY",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_35",
                  "name": "HAMALI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_36",
                  "name": "HANMANTH CHITAPUR",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_37",
                  "name": "HANMANTH HUGAR",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_38",
                  "name": "HANMANTH PANCHAL",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_39",
                  "name": "HANMANTH RAO",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_40",
                  "name": "HASHANNA PUJARI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_41",
                  "name": "HVT",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_42",
                  "name": "INTEREST",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_43",
                  "name": "GPAY",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_44",
                  "name": "JAGADEVI POLICE PATIL",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_45",
                  "name": "JAGAPPA CHITAPUR",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_46",
                  "name": "JAGAPPA MARENNA",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_47",
                  "name": "JAGAPPA NAIKODI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_48",
                  "name": "JAGU HAMAL",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_49",
                  "name": "JAGU SHETTY",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_50",
                  "name": "JAGU TENT HOUSE",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_51",
                  "name": "JAGUSWAMY",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_52",
                  "name": "JAMA",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_53",
                  "name": "JHANGIR SAAB",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_54",
                  "name": "ONLINE",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_55",
                  "name": "KALAPPA MADIVAL",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_56",
                  "name": "KARIYAPPA",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_57",
                  "name": "KASHAPPA BYADER",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_58",
                  "name": "KASHAPPA KONK",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_59",
                  "name": "KHAND & DANA",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_60",
                  "name": "KHARIDI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_61",
                  "name": "KHYALAPPA",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_62",
                  "name": "LIGHT BILL",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_63",
                  "name": "MAHADEVAPPA MASTER",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_64",
                  "name": "MALLAPPA BUKANOR",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_65",
                  "name": "MALLAPPA BYADER",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_66",
                  "name": "MALLAPPA DEBBI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_67",
                  "name": "MARTHAND PUJARI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_68",
                  "name": "MAYBOOB SAAB ITGAMPALLI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_69",
                  "name": "MEHBOOB LINGAMPALLI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_70",
                  "name": "MEHBOOBSAAB",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_71",
                  "name": "MONAPPA KAMBAR",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_72",
                  "name": "MOUNESHWAR FERTILIZER",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_73",
                  "name": "MUNIM",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_74",
                  "name": "NAGADI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_75",
                  "name": "NAGAMGOUDTI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_76",
                  "name": "NAGAPPA SALALLI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_77",
                  "name": "NAGU GIRMAL",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_78",
                  "name": "OTHERS",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_79",
                  "name": "P&CO",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_80",
                  "name": "PEERAPPA KATTIMANI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_81",
                  "name": "PEERAPPA KONK",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_82",
                  "name": "RACHAI MATPATI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_83",
                  "name": "RAJU MADIVAL",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_84",
                  "name": "RAMALU HADPAD",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_85",
                  "name": "RAMESH MARUTI KONK",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_86",
                  "name": "RKT",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_87",
                  "name": "RUDRAPPA KATTIMANI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_88",
                  "name": "SANGAPPA KONK",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_89",
                  "name": "SANGAPPA MALAGI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_90",
                  "name": "SHAMRAO BAVA",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_91",
                  "name": "SHANKAPPA MALAGI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_92",
                  "name": "SHANKREPPA JAMADAR",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_93",
                  "name": "SHANKREPPA PUJARI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_94",
                  "name": "SHANTAIYYA SWAMI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_95",
                  "name": "SHANTAMMA DEBBI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_96",
                  "name": "SHARNU POLICE PATIL",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_97",
                  "name": "SHARNU POST",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_98",
                  "name": "SHEKAPPA JAMADAR",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_99",
                  "name": "SHIV MALAGI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_100",
                  "name": "SHIVANAND KESERADGI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_101",
                  "name": "SHIVKUMAR PATIL",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_102",
                  "name": "SHIVLING KONK",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_103",
                  "name": "SHIVRAJ PANCHAYAT",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_104",
                  "name": "SIDDAPPA BELKOTI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_105",
                  "name": "SIDDU GOWDA MARTUR",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_106",
                  "name": "SIDDU MALKHED",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_107",
                  "name": "SMPATIL",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_108",
                  "name": "SRT",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_109",
                  "name": "SURYAKANTH",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_110",
                  "name": "SUTLI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_111",
                  "name": "TIPPANNA  M",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_112",
                  "name": "TIPPANNA DRIVER",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_113",
                  "name": "TRANSPORT",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_114",
                  "name": "TUR",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_115",
                  "name": "UDAY KUMAR",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_116",
                  "name": "V.B.PATIL",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_117",
                  "name": "VEERESH SHETTY",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_118",
                  "name": "VINOD POST",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_119",
                  "name": "VISHWANATH TIPPANNA",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_120",
                  "name": "WARE HOUSE",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_121",
                  "name": "AIYYAPPA PUJARI BENAKNALLI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_122",
                  "name": "CHANDAPPA DRIVER",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_123",
                  "name": "PEERAPPA DEBBI KONK",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_124",
                  "name": "BASWARAJ GIRMAL (GUNT)",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_125",
                  "name": "INSURANCE",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_126",
                  "name": "DEEPAK RAMDASI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_127",
                  "name": "YALLAPPA PUJARI",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_128",
                  "name": "JAGADEVI POST",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_129",
                  "name": "MAHESH KURKUNTA",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_130",
                  "name": "MANJUNATH MADIVAL",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_131",
                  "name": "BMPATIL",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_132",
                  "name": "AKANKSHA",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_133",
                  "name": "AYUSHMAN",
                  "roleTag": null,
                  "phone": null
            },
            {
                  "id": "p_134",
                  "name": "STUTI",
                  "roleTag": null,
                  "phone": null
            }
      ]
},
    transactions: [
      {
            "id": "tx_hist_848",
            "date": "2026-10-29",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 4300,
            "paymentMode": "Cash",
            "notes": "CHAKI",
            "media": null
      },
      {
            "id": "tx_hist_849",
            "date": "2026-10-29",
            "particularId": "part_1",
            "categoryId": "cat_34",
            "personName": "JAGAPPA MARENNA",
            "amount": 9000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_850",
            "date": "2026-10-29",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 1110,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_851",
            "date": "2026-10-29",
            "particularId": "part_1",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "REPAIR TOTA",
            "media": null
      },
      {
            "id": "tx_hist_852",
            "date": "2026-10-29",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "DIESEL",
            "amount": 1500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_853",
            "date": "2026-10-29",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "KARIYAPPA",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_854",
            "date": "2026-10-29",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 420,
            "paymentMode": "Cash",
            "notes": "CHAKI",
            "media": null
      },
      {
            "id": "tx_hist_855",
            "date": "2026-10-29",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "MEHBOOBSAAB",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_856",
            "date": "2026-10-29",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "N/A",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "SHASHIDHAR JAMADAR",
            "media": null
      },
      {
            "id": "tx_hist_857",
            "date": "2026-10-29",
            "particularId": "part_7",
            "categoryId": "cat_5",
            "personName": "N/A",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_842",
            "date": "2026-10-28",
            "particularId": "part_7",
            "categoryId": "cat_29",
            "personName": "AYUSHMAN",
            "amount": 150,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_843",
            "date": "2026-10-28",
            "particularId": "part_7",
            "categoryId": "cat_56",
            "personName": "AYUSHMAN",
            "amount": 1898,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_844",
            "date": "2026-10-28",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "AYUSHMAN",
            "amount": 700,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_845",
            "date": "2026-10-28",
            "particularId": "part_7",
            "categoryId": "cat_14",
            "personName": "STUTI",
            "amount": 359,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_846",
            "date": "2026-10-28",
            "particularId": "part_7",
            "categoryId": "cat_9",
            "personName": "AYUSHMAN",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_847",
            "date": "2026-10-28",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 800,
            "paymentMode": "Cash",
            "notes": "FRUITS",
            "media": null
      },
      {
            "id": "tx_hist_837",
            "date": "2026-10-27",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 150,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_838",
            "date": "2026-10-27",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "N/A",
            "amount": 46940,
            "paymentMode": "Cash",
            "notes": "MALLAMMA SEDAM",
            "media": null
      },
      {
            "id": "tx_hist_839",
            "date": "2026-10-27",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "UDAY KUMAR",
            "amount": 25268,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_840",
            "date": "2026-10-27",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "N/A",
            "amount": 1968,
            "paymentMode": "Cash",
            "notes": "MALLAMMA SEDAM",
            "media": null
      },
      {
            "id": "tx_hist_841",
            "date": "2026-10-27",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "N/A",
            "amount": 40332,
            "paymentMode": "Cash",
            "notes": "MOGLAPPA SEDAM",
            "media": null
      },
      {
            "id": "tx_hist_835",
            "date": "2026-10-24",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "BMPATIL",
            "amount": 8532,
            "paymentMode": "Cash",
            "notes": "MEDICINE",
            "media": null
      },
      {
            "id": "tx_hist_836",
            "date": "2026-10-24",
            "particularId": "part_1",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 750,
            "paymentMode": "Cash",
            "notes": "PUMPTURE",
            "media": null
      },
      {
            "id": "tx_hist_829",
            "date": "2026-10-23",
            "particularId": "part_7",
            "categoryId": "cat_56",
            "personName": "AYUSHMAN",
            "amount": 2195,
            "paymentMode": "Cash",
            "notes": "HEAD PHONE",
            "media": null
      },
      {
            "id": "tx_hist_830",
            "date": "2026-10-23",
            "particularId": "part_7",
            "categoryId": "cat_38",
            "personName": "N/A",
            "amount": 3600,
            "paymentMode": "Cash",
            "notes": "HYDERABAD",
            "media": null
      },
      {
            "id": "tx_hist_831",
            "date": "2026-10-23",
            "particularId": "part_7",
            "categoryId": "cat_56",
            "personName": "SMPATIL",
            "amount": 12700,
            "paymentMode": "Cash",
            "notes": "MIX ,SMP,AYSP.STU",
            "media": null
      },
      {
            "id": "tx_hist_832",
            "date": "2026-10-23",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "HYDERABAD",
            "media": null
      },
      {
            "id": "tx_hist_833",
            "date": "2026-10-23",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 7500,
            "paymentMode": "Cash",
            "notes": "HYDERABAD",
            "media": null
      },
      {
            "id": "tx_hist_834",
            "date": "2026-10-23",
            "particularId": "part_7",
            "categoryId": "cat_56",
            "personName": "AYUSHMAN",
            "amount": 16000,
            "paymentMode": "Cash",
            "notes": "CLOTHS",
            "media": null
      },
      {
            "id": "tx_hist_826",
            "date": "2026-10-22",
            "particularId": "part_1",
            "categoryId": "cat_40",
            "personName": "N/A",
            "amount": 200,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_827",
            "date": "2026-10-22",
            "particularId": "part_1",
            "categoryId": "cat_34",
            "personName": "JAGAPPA MARENNA",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_828",
            "date": "2026-10-22",
            "particularId": "part_7",
            "categoryId": "cat_34",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "MADATTI",
            "media": null
      },
      {
            "id": "tx_hist_823",
            "date": "2026-10-21",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "DEVRMANI",
            "media": null
      },
      {
            "id": "tx_hist_824",
            "date": "2026-10-21",
            "particularId": "part_7",
            "categoryId": "cat_5",
            "personName": "N/A",
            "amount": 2500,
            "paymentMode": "Cash",
            "notes": "DURGA DEVI TEMPLE",
            "media": null
      },
      {
            "id": "tx_hist_825",
            "date": "2026-10-21",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 4500,
            "paymentMode": "Cash",
            "notes": "DASARA",
            "media": null
      },
      {
            "id": "tx_hist_822",
            "date": "2026-10-18",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 1500,
            "paymentMode": "Cash",
            "notes": "DASARA",
            "media": null
      },
      {
            "id": "tx_hist_813",
            "date": "2026-10-17",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "MEHBOOBSAAB",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_814",
            "date": "2026-10-17",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 180,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_815",
            "date": "2026-10-17",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "TIPPANNA  M",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_816",
            "date": "2026-10-17",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "KARIYAPPA",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_817",
            "date": "2026-10-17",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "UDAY KUMAR",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_818",
            "date": "2026-10-17",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "SHANTAMMA DEBBI",
            "amount": 194000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_819",
            "date": "2026-10-17",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "JHANGIR SAAB",
            "amount": 1200,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_820",
            "date": "2026-10-17",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 2400,
            "paymentMode": "Cash",
            "notes": "DASARA",
            "media": null
      },
      {
            "id": "tx_hist_821",
            "date": "2026-10-17",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 900,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_811",
            "date": "2026-10-16",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 100,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_812",
            "date": "2026-10-16",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "SMPATIL",
            "amount": 805,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_804",
            "date": "2026-10-15",
            "particularId": "part_3",
            "categoryId": "cat_48",
            "personName": "GUNDAPPA GIRMAL",
            "amount": 126648,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_805",
            "date": "2026-10-15",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "RUDRAPPA KATTIMANI",
            "amount": 18547,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_806",
            "date": "2026-10-15",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "YALLAPPA PUJARI",
            "amount": 2600,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_807",
            "date": "2026-10-15",
            "particularId": "part_3",
            "categoryId": "cat_27",
            "personName": "SHIV MALAGI",
            "amount": 45149,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_808",
            "date": "2026-10-15",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 240,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_809",
            "date": "2026-10-15",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "N/A",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "MOGLAPPA SEDAM",
            "media": null
      },
      {
            "id": "tx_hist_810",
            "date": "2026-10-15",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "UDAY KUMAR",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_803",
            "date": "2026-10-14",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 4000,
            "paymentMode": "Cash",
            "notes": "KIA PETROL",
            "media": null
      },
      {
            "id": "tx_hist_801",
            "date": "2026-10-13",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 200,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_802",
            "date": "2026-10-13",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 3500,
            "paymentMode": "Cash",
            "notes": "RAICHUR",
            "media": null
      },
      {
            "id": "tx_hist_798",
            "date": "2026-10-12",
            "particularId": "part_1",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "SPRAY MACHINE",
            "media": null
      },
      {
            "id": "tx_hist_799",
            "date": "2026-10-12",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 100,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_800",
            "date": "2026-10-12",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "STUTI",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_793",
            "date": "2026-10-11",
            "particularId": "part_7",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 250,
            "paymentMode": "Cash",
            "notes": "MOTOR REPAIR",
            "media": null
      },
      {
            "id": "tx_hist_794",
            "date": "2026-10-11",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 400,
            "paymentMode": "Cash",
            "notes": "BALE DIND",
            "media": null
      },
      {
            "id": "tx_hist_795",
            "date": "2026-10-11",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "BALE DIND",
            "media": null
      },
      {
            "id": "tx_hist_796",
            "date": "2026-10-11",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "KIA PETROL",
            "media": null
      },
      {
            "id": "tx_hist_797",
            "date": "2026-10-11",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "DASARA",
            "media": null
      },
      {
            "id": "tx_hist_785",
            "date": "2026-10-08",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "BASWARAJ SHARNAIYA",
            "amount": 52215,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_786",
            "date": "2026-10-08",
            "particularId": "part_3",
            "categoryId": "cat_46",
            "personName": "BASWARAJ SHARNAIYA",
            "amount": 305155,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_787",
            "date": "2026-10-08",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "JAGU SHETTY",
            "amount": 76137,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_788",
            "date": "2026-10-08",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 200,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_789",
            "date": "2026-10-08",
            "particularId": "part_3",
            "categoryId": "cat_30",
            "personName": "NAGADI",
            "amount": 6075,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_790",
            "date": "2026-10-08",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 610,
            "paymentMode": "Cash",
            "notes": "KUSUBI OIL",
            "media": null
      },
      {
            "id": "tx_hist_791",
            "date": "2026-10-08",
            "particularId": "part_1",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "SMALL TRACTOR",
            "media": null
      },
      {
            "id": "tx_hist_792",
            "date": "2026-10-08",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 700,
            "paymentMode": "Cash",
            "notes": "ELECTRICAL",
            "media": null
      },
      {
            "id": "tx_hist_781",
            "date": "2026-10-07",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 50,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_782",
            "date": "2026-10-07",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHARNU POST",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_783",
            "date": "2026-10-07",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "BASWARAJ BHEEMRAO",
            "amount": 15000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_784",
            "date": "2026-10-07",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "HOONALLI MALLAPPA",
            "media": null
      },
      {
            "id": "tx_hist_777",
            "date": "2026-10-06",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "NAGU GIRMAL",
            "amount": 22274,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_778",
            "date": "2026-10-06",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "N/A",
            "amount": 15000,
            "paymentMode": "Cash",
            "notes": "ANAND KUMBAR",
            "media": null
      },
      {
            "id": "tx_hist_779",
            "date": "2026-10-06",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "HOWAR SOWING",
            "media": null
      },
      {
            "id": "tx_hist_780",
            "date": "2026-10-06",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "UDAY KUMAR",
            "amount": 15000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_773",
            "date": "2026-10-05",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 350,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_774",
            "date": "2026-10-05",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "BMPATIL",
            "amount": 8000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_775",
            "date": "2026-10-05",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "CHANDAPPA DRIVER",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_776",
            "date": "2026-10-05",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "DIESEL",
            "amount": 1200,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_766",
            "date": "2026-10-04",
            "particularId": "part_7",
            "categoryId": "cat_15",
            "personName": "AKANKSHA",
            "amount": 22500,
            "paymentMode": "Online",
            "notes": "MONTHLY EXPENCE",
            "media": null
      },
      {
            "id": "tx_hist_767",
            "date": "2026-10-04",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "SMPATIL",
            "amount": 700,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_768",
            "date": "2026-10-04",
            "particularId": "part_7",
            "categoryId": "cat_9",
            "personName": "N/A",
            "amount": 1100,
            "paymentMode": "Cash",
            "notes": "PURCHASE",
            "media": null
      },
      {
            "id": "tx_hist_769",
            "date": "2026-10-04",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 4900,
            "paymentMode": "Cash",
            "notes": "DASARA",
            "media": null
      },
      {
            "id": "tx_hist_770",
            "date": "2026-10-04",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "RAJU MADIVAL",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_771",
            "date": "2026-10-04",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "DIESEL",
            "amount": 1000,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_772",
            "date": "2026-10-04",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Online",
            "notes": "KIA PETROL",
            "media": null
      },
      {
            "id": "tx_hist_765",
            "date": "2026-10-03",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 600,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_757",
            "date": "2026-10-02",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 1500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_758",
            "date": "2026-10-02",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "PERSONAL",
            "media": null
      },
      {
            "id": "tx_hist_759",
            "date": "2026-10-02",
            "particularId": "part_1",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 800,
            "paymentMode": "Cash",
            "notes": "FOOD",
            "media": null
      },
      {
            "id": "tx_hist_760",
            "date": "2026-10-02",
            "particularId": "part_1",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "FOOD",
            "media": null
      },
      {
            "id": "tx_hist_761",
            "date": "2026-10-02",
            "particularId": "part_1",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 1500,
            "paymentMode": "Cash",
            "notes": "CODE REPAIR",
            "media": null
      },
      {
            "id": "tx_hist_762",
            "date": "2026-10-02",
            "particularId": "part_1",
            "categoryId": "cat_6",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Online",
            "notes": "RAJU TRACTOR",
            "media": null
      },
      {
            "id": "tx_hist_763",
            "date": "2026-10-02",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_764",
            "date": "2026-10-02",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "GANGAPPA MADIVAL",
            "media": null
      },
      {
            "id": "tx_hist_749",
            "date": "2026-10-01",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "JAGADEVI POLICE PATIL",
            "amount": 20000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_750",
            "date": "2026-10-01",
            "particularId": "part_5",
            "categoryId": "cat_36",
            "personName": "N/A",
            "amount": 58000,
            "paymentMode": "Cash",
            "notes": "INCOME TAX",
            "media": null
      },
      {
            "id": "tx_hist_751",
            "date": "2026-10-01",
            "particularId": "part_1",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "WORKERS",
            "media": null
      },
      {
            "id": "tx_hist_752",
            "date": "2026-10-01",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "DIESEL",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_753",
            "date": "2026-10-01",
            "particularId": "part_1",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 225,
            "paymentMode": "Cash",
            "notes": "WORKERS",
            "media": null
      },
      {
            "id": "tx_hist_754",
            "date": "2026-10-01",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "DIESEL",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_755",
            "date": "2026-10-01",
            "particularId": "part_1",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "WORKERS",
            "media": null
      },
      {
            "id": "tx_hist_756",
            "date": "2026-10-01",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "DIESEL",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_744",
            "date": "2026-09-30",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "NAGU GIRMAL",
            "amount": 800,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_745",
            "date": "2026-09-30",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "NAGU GIRMAL",
            "amount": 20000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_746",
            "date": "2026-09-30",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "RAJU MADIVAL",
            "amount": 4350,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_747",
            "date": "2026-09-30",
            "particularId": "part_3",
            "categoryId": "cat_49",
            "personName": "NAGADI",
            "amount": 5800,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_748",
            "date": "2026-09-30",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "BASWARAJ SHARNAIYA",
            "amount": 60000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_739",
            "date": "2026-09-29",
            "particularId": "part_1",
            "categoryId": "cat_31",
            "personName": "N/A",
            "amount": 270,
            "paymentMode": "Cash",
            "notes": "QUARTER PIN",
            "media": null
      },
      {
            "id": "tx_hist_740",
            "date": "2026-09-29",
            "particularId": "part_1",
            "categoryId": "cat_11",
            "personName": "N/A",
            "amount": 8000,
            "paymentMode": "Cash",
            "notes": "GOUCHO",
            "media": null
      },
      {
            "id": "tx_hist_741",
            "date": "2026-09-29",
            "particularId": "part_3",
            "categoryId": "cat_11",
            "personName": "MOUNESHWAR FERTILIZER",
            "amount": 22570,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_742",
            "date": "2026-09-29",
            "particularId": "part_1",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "REPAIR",
            "media": null
      },
      {
            "id": "tx_hist_743",
            "date": "2026-09-29",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "KIA PETROL",
            "media": null
      },
      {
            "id": "tx_hist_734",
            "date": "2026-09-28",
            "particularId": "part_6",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_735",
            "date": "2026-09-28",
            "particularId": "part_6",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_736",
            "date": "2026-09-28",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "PERSOAL",
            "media": null
      },
      {
            "id": "tx_hist_737",
            "date": "2026-09-28",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 300,
            "paymentMode": "Cash",
            "notes": "TVS",
            "media": null
      },
      {
            "id": "tx_hist_738",
            "date": "2026-09-28",
            "particularId": "part_1",
            "categoryId": "cat_6",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "SOWING CHANA",
            "media": null
      },
      {
            "id": "tx_hist_730",
            "date": "2026-09-26",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "AYUSHMAN",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_731",
            "date": "2026-09-26",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 1500,
            "paymentMode": "Cash",
            "notes": "FRUITS",
            "media": null
      },
      {
            "id": "tx_hist_732",
            "date": "2026-09-26",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "MADATTI",
            "media": null
      },
      {
            "id": "tx_hist_733",
            "date": "2026-09-26",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "NAGAMGOUDTI",
            "amount": 90417,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_717",
            "date": "2026-09-25",
            "particularId": "part_1",
            "categoryId": "cat_34",
            "personName": "MALLAPPA BYADER",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_718",
            "date": "2026-09-25",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 170,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_719",
            "date": "2026-09-25",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "NAGAPPA SALALLI",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_720",
            "date": "2026-09-25",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 2500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_721",
            "date": "2026-09-25",
            "particularId": "part_3",
            "categoryId": "cat_30",
            "personName": "TUR",
            "amount": 3715,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_722",
            "date": "2026-09-25",
            "particularId": "part_1",
            "categoryId": "cat_23",
            "personName": "N/A",
            "amount": 7500,
            "paymentMode": "Cash",
            "notes": "RASHI MACHINE",
            "media": null
      },
      {
            "id": "tx_hist_723",
            "date": "2026-09-25",
            "particularId": "part_3",
            "categoryId": "cat_46",
            "personName": "DEVAPPA K",
            "amount": 37959,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_724",
            "date": "2026-09-25",
            "particularId": "part_3",
            "categoryId": "cat_46",
            "personName": "SHANKAPPA MALAGI",
            "amount": 72627,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_725",
            "date": "2026-09-25",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "VINOD POST",
            "amount": 31959,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_726",
            "date": "2026-09-25",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "SHARNU POST",
            "amount": 41780,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_727",
            "date": "2026-09-25",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "SHARNU POST",
            "amount": 173978,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_728",
            "date": "2026-09-25",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "SMPATIL",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_729",
            "date": "2026-09-25",
            "particularId": "part_7",
            "categoryId": "cat_43",
            "personName": "SMPATIL",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_715",
            "date": "2026-09-24",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "JAGADEVI POST",
            "amount": 700,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_716",
            "date": "2026-09-24",
            "particularId": "part_1",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 340,
            "paymentMode": "Cash",
            "notes": "PESTISIDE FOR SHOP",
            "media": null
      },
      {
            "id": "tx_hist_710",
            "date": "2026-09-23",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 250,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_711",
            "date": "2026-09-23",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "KIA PETROL",
            "media": null
      },
      {
            "id": "tx_hist_712",
            "date": "2026-09-23",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "AYUSHMAN",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_713",
            "date": "2026-09-23",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "BASWARAJ SHARNAIYA",
            "amount": 20000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_714",
            "date": "2026-09-23",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "GUNDAPPA GIRMAL",
            "amount": 282536,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_705",
            "date": "2026-09-21",
            "particularId": "part_7",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 16000,
            "paymentMode": "Cash",
            "notes": "GAZIPUR HOUSW",
            "media": null
      },
      {
            "id": "tx_hist_706",
            "date": "2026-09-21",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 200,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_707",
            "date": "2026-09-21",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "JHANGIR SAAB",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_708",
            "date": "2026-09-21",
            "particularId": "part_6",
            "categoryId": "cat_19",
            "personName": "HANMANTH RAO",
            "amount": 35000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_709",
            "date": "2026-09-21",
            "particularId": "part_7",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 9000,
            "paymentMode": "Cash",
            "notes": "GAZIPUR HOUSW",
            "media": null
      },
      {
            "id": "tx_hist_696",
            "date": "2026-09-20",
            "particularId": "part_1",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 750,
            "paymentMode": "Cash",
            "notes": "TRACTOR PUMTURE",
            "media": null
      },
      {
            "id": "tx_hist_697",
            "date": "2026-09-20",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "CHANDAPPA DRIVER",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_698",
            "date": "2026-09-20",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "KIA PETROL",
            "media": null
      },
      {
            "id": "tx_hist_699",
            "date": "2026-09-20",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "AKANKSHA",
            "amount": 700,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_700",
            "date": "2026-09-20",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 350,
            "paymentMode": "Cash",
            "notes": "BREAKFAST",
            "media": null
      },
      {
            "id": "tx_hist_701",
            "date": "2026-09-20",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "SMPATIL",
            "amount": 7000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_702",
            "date": "2026-09-20",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "BMPATIL",
            "amount": 1300,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_703",
            "date": "2026-09-20",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 1500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_704",
            "date": "2026-09-20",
            "particularId": "part_7",
            "categoryId": "cat_38",
            "personName": "N/A",
            "amount": 25000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_694",
            "date": "2026-09-19",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 960,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_695",
            "date": "2026-09-19",
            "particularId": "part_3",
            "categoryId": "cat_46",
            "personName": "JAGADEVI POLICE PATIL",
            "amount": 29295,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_690",
            "date": "2026-09-17",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "SHAMRAO BAVA",
            "amount": 16170,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_691",
            "date": "2026-09-17",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 600,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_692",
            "date": "2026-09-17",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "N/A",
            "amount": 30729,
            "paymentMode": "Cash",
            "notes": "JAGU POLICE",
            "media": null
      },
      {
            "id": "tx_hist_693",
            "date": "2026-09-17",
            "particularId": "part_3",
            "categoryId": "cat_42",
            "personName": "GUNDAPPA GIRMAL",
            "amount": 60000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_682",
            "date": "2026-09-15",
            "particularId": "part_3",
            "categoryId": "cat_46",
            "personName": "KALAPPA MADIVAL",
            "amount": 32785,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_683",
            "date": "2026-09-15",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "N/A",
            "amount": 38859,
            "paymentMode": "Cash",
            "notes": "JAGU HEDALLI",
            "media": null
      },
      {
            "id": "tx_hist_684",
            "date": "2026-09-15",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 100,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_685",
            "date": "2026-09-15",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "N/A",
            "amount": 1500,
            "paymentMode": "Cash",
            "notes": "TT",
            "media": null
      },
      {
            "id": "tx_hist_686",
            "date": "2026-09-15",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "HOONALLI MALLAPPA",
            "media": null
      },
      {
            "id": "tx_hist_687",
            "date": "2026-09-15",
            "particularId": "part_7",
            "categoryId": "cat_5",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "TEMPLE",
            "media": null
      },
      {
            "id": "tx_hist_688",
            "date": "2026-09-15",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "MARTHAND PUJARI",
            "amount": 150000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_689",
            "date": "2026-09-15",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "MAHADEVAPPA MASTER",
            "amount": 187540,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_680",
            "date": "2026-09-14",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 100,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_681",
            "date": "2026-09-14",
            "particularId": "part_3",
            "categoryId": "cat_30",
            "personName": "NAGADI",
            "amount": 3200,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_677",
            "date": "2026-09-13",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "RUDRAPPA KATTIMANI",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_678",
            "date": "2026-09-13",
            "particularId": "part_7",
            "categoryId": "cat_5",
            "personName": "N/A",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "TEMPLE",
            "media": null
      },
      {
            "id": "tx_hist_679",
            "date": "2026-09-13",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "CHANNU POLICE PATIL",
            "amount": 57271,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_671",
            "date": "2026-09-12",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 200,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_672",
            "date": "2026-09-12",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "SRT",
            "amount": 300,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_673",
            "date": "2026-09-12",
            "particularId": "part_3",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 400,
            "paymentMode": "Cash",
            "notes": "PESTISIDE",
            "media": null
      },
      {
            "id": "tx_hist_674",
            "date": "2026-09-12",
            "particularId": "part_3",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 100,
            "paymentMode": "Cash",
            "notes": "POOJA",
            "media": null
      },
      {
            "id": "tx_hist_675",
            "date": "2026-09-12",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 462,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_676",
            "date": "2026-09-12",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHEKAPPA JAMADAR",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_660",
            "date": "2026-09-11",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "BMPATIL",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_661",
            "date": "2026-09-11",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "CHANDAPPA DRIVER",
            "amount": 7500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_662",
            "date": "2026-09-11",
            "particularId": "part_3",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 100,
            "paymentMode": "Cash",
            "notes": "TEA",
            "media": null
      },
      {
            "id": "tx_hist_663",
            "date": "2026-09-11",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "SRT",
            "amount": 200,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_664",
            "date": "2026-09-11",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 576,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_665",
            "date": "2026-09-11",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "JAGADEVI POLICE PATIL",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_666",
            "date": "2026-09-11",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "MAHESH KURKUNTA",
            "amount": 123878,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_667",
            "date": "2026-09-11",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "N/A",
            "amount": 15305,
            "paymentMode": "Cash",
            "notes": "KALAPPA WIELDING",
            "media": null
      },
      {
            "id": "tx_hist_668",
            "date": "2026-09-11",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "N/A",
            "amount": 22808,
            "paymentMode": "Cash",
            "notes": "NAGU NAIKODI",
            "media": null
      },
      {
            "id": "tx_hist_669",
            "date": "2026-09-11",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "BHEEMU DEBBI",
            "amount": 6799,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_670",
            "date": "2026-09-11",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "BHEEMU DEBBI",
            "amount": 7050,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_657",
            "date": "2026-09-10",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "CHANDAPPA DRIVER",
            "amount": 1500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_658",
            "date": "2026-09-10",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "N/A",
            "amount": 3500,
            "paymentMode": "Cash",
            "notes": "TT",
            "media": null
      },
      {
            "id": "tx_hist_659",
            "date": "2026-09-10",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "N/A",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "HOONALLI MALLAPPA",
            "media": null
      },
      {
            "id": "tx_hist_643",
            "date": "2026-09-09",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 1900,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_644",
            "date": "2026-09-09",
            "particularId": "part_3",
            "categoryId": "cat_37",
            "personName": "N/A",
            "amount": 6200,
            "paymentMode": "Cash",
            "notes": "GLB TO SEDM",
            "media": null
      },
      {
            "id": "tx_hist_645",
            "date": "2026-09-09",
            "particularId": "part_1",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "WORKERS",
            "media": null
      },
      {
            "id": "tx_hist_646",
            "date": "2026-09-09",
            "particularId": "part_7",
            "categoryId": "cat_5",
            "personName": "N/A",
            "amount": 2100,
            "paymentMode": "Cash",
            "notes": "KHAND",
            "media": null
      },
      {
            "id": "tx_hist_647",
            "date": "2026-09-09",
            "particularId": "part_3",
            "categoryId": "cat_46",
            "personName": "ANIL PUJARI",
            "amount": 24402,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_648",
            "date": "2026-09-09",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "ANIL PUJARI",
            "amount": 3300,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_649",
            "date": "2026-09-09",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "ANIL PUJARI",
            "amount": 215760,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_650",
            "date": "2026-09-09",
            "particularId": "part_3",
            "categoryId": "cat_46",
            "personName": "SHARNU POST",
            "amount": 19244,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_651",
            "date": "2026-09-09",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "RAJSHEKHER MANKAR",
            "amount": 128049,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_652",
            "date": "2026-09-09",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "N/A",
            "amount": 30000,
            "paymentMode": "Cash",
            "notes": "NAGU HOONALLI",
            "media": null
      },
      {
            "id": "tx_hist_653",
            "date": "2026-09-09",
            "particularId": "part_1",
            "categoryId": "cat_23",
            "personName": "N/A",
            "amount": 25000,
            "paymentMode": "Cash",
            "notes": "CHANNI MACHINE",
            "media": null
      },
      {
            "id": "tx_hist_654",
            "date": "2026-09-09",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "SHIV MALAGI",
            "amount": 300000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_655",
            "date": "2026-09-09",
            "particularId": "part_3",
            "categoryId": "cat_18",
            "personName": "NAGAMGOUDTI",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_656",
            "date": "2026-09-09",
            "particularId": "part_3",
            "categoryId": "cat_33",
            "personName": "JAGADEVI POLICE PATIL",
            "amount": 200,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_642",
            "date": "2026-09-08",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 1042,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_641",
            "date": "2026-09-06",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 300,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_639",
            "date": "2026-09-05",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 360,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_640",
            "date": "2026-09-05",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "ANIL PUJARI",
            "amount": 50000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_635",
            "date": "2026-09-04",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "KASHAPPA BYADER",
            "amount": 5864,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_636",
            "date": "2026-09-04",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "JAGADEVI POLICE PATIL",
            "amount": 4017,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_637",
            "date": "2026-09-04",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "JAGADEVI POLICE PATIL",
            "amount": 4000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_638",
            "date": "2026-09-04",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "N/A",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "SIKANDER",
            "media": null
      },
      {
            "id": "tx_hist_626",
            "date": "2026-09-03",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 100,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_627",
            "date": "2026-09-03",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "JAGADEVI POLICE PATIL",
            "amount": 6000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_628",
            "date": "2026-09-03",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "TIPPANNA  M",
            "amount": 3591,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_629",
            "date": "2026-09-03",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "DANDAPPA",
            "amount": 49064,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_630",
            "date": "2026-09-03",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "N/A",
            "amount": 70000,
            "paymentMode": "Online",
            "notes": "JAGU POLICE",
            "media": null
      },
      {
            "id": "tx_hist_631",
            "date": "2026-09-03",
            "particularId": "part_3",
            "categoryId": "cat_30",
            "personName": "NAGADI",
            "amount": 1990,
            "paymentMode": "Online",
            "notes": "SIDDU BYADER",
            "media": null
      },
      {
            "id": "tx_hist_632",
            "date": "2026-09-03",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "KASHAPPA BYADER",
            "amount": 16829,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_633",
            "date": "2026-09-03",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "BASWARAJ SHARNAIYA",
            "amount": 100000,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_634",
            "date": "2026-09-03",
            "particularId": "part_3",
            "categoryId": "cat_42",
            "personName": "GUNDAPPA GIRMAL",
            "amount": 100000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_620",
            "date": "2026-09-02",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHANKAPPA MALAGI",
            "amount": 1000,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_621",
            "date": "2026-09-02",
            "particularId": "part_3",
            "categoryId": "cat_11",
            "personName": "MOUNESHWAR FERTILIZER",
            "amount": 50000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_622",
            "date": "2026-09-02",
            "particularId": "part_3",
            "categoryId": "cat_30",
            "personName": "N/A",
            "amount": 1800,
            "paymentMode": "Cash",
            "notes": "KHADER",
            "media": null
      },
      {
            "id": "tx_hist_623",
            "date": "2026-09-02",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "BHEEMU DEBBI",
            "amount": 500,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_624",
            "date": "2026-09-02",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "CHANDAMMA BYADER",
            "amount": 47000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_625",
            "date": "2026-09-02",
            "particularId": "part_3",
            "categoryId": "cat_33",
            "personName": "JHANGIR SAAB",
            "amount": 250,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_607",
            "date": "2026-09-01",
            "particularId": "part_3",
            "categoryId": "cat_30",
            "personName": "N/A",
            "amount": 13931,
            "paymentMode": "Cash",
            "notes": "RAMU PUJARI",
            "media": null
      },
      {
            "id": "tx_hist_608",
            "date": "2026-09-01",
            "particularId": "part_3",
            "categoryId": "cat_5",
            "personName": "N/A",
            "amount": 1520,
            "paymentMode": "Cash",
            "notes": "SHARANABASAWESHER",
            "media": null
      },
      {
            "id": "tx_hist_609",
            "date": "2026-09-01",
            "particularId": "part_3",
            "categoryId": "cat_30",
            "personName": "N/A",
            "amount": 17150,
            "paymentMode": "Cash",
            "notes": "SIDDU BYADER",
            "media": null
      },
      {
            "id": "tx_hist_610",
            "date": "2026-09-01",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "MEHBOOBSAAB",
            "amount": 53242,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_611",
            "date": "2026-09-01",
            "particularId": "part_3",
            "categoryId": "cat_30",
            "personName": "N/A",
            "amount": 6564,
            "paymentMode": "Cash",
            "notes": "CHANNU PUJARI",
            "media": null
      },
      {
            "id": "tx_hist_612",
            "date": "2026-09-01",
            "particularId": "part_3",
            "categoryId": "cat_33",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "RENT",
            "media": null
      },
      {
            "id": "tx_hist_613",
            "date": "2026-09-01",
            "particularId": "part_1",
            "categoryId": "cat_16",
            "personName": "N/A",
            "amount": 63000,
            "paymentMode": "Cash",
            "notes": "UDD",
            "media": null
      },
      {
            "id": "tx_hist_614",
            "date": "2026-09-01",
            "particularId": "part_1",
            "categoryId": "cat_16",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "UDD",
            "media": null
      },
      {
            "id": "tx_hist_615",
            "date": "2026-09-01",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "KIA",
            "media": null
      },
      {
            "id": "tx_hist_616",
            "date": "2026-09-01",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "BAKERY",
            "media": null
      },
      {
            "id": "tx_hist_617",
            "date": "2026-09-01",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "HOONALLI MALLPPA",
            "media": null
      },
      {
            "id": "tx_hist_618",
            "date": "2026-09-01",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "CHANDAPPA DRIVER",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_619",
            "date": "2026-09-01",
            "particularId": "part_1",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "FOOD",
            "media": null
      },
      {
            "id": "tx_hist_601",
            "date": "2026-08-31",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 200,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_602",
            "date": "2026-08-31",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "MEHBOOBSAAB",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_603",
            "date": "2026-08-31",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHANKAPPA MALAGI",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_604",
            "date": "2026-08-31",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "MAHESH KURKUNTA",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_605",
            "date": "2026-08-31",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "NAGU GIRMAL",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_606",
            "date": "2026-08-31",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "N/A",
            "amount": 6000,
            "paymentMode": "Cash",
            "notes": "UDD",
            "media": null
      },
      {
            "id": "tx_hist_573",
            "date": "2026-08-28",
            "particularId": "part_1",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "WORKERS",
            "media": null
      },
      {
            "id": "tx_hist_574",
            "date": "2026-08-28",
            "particularId": "part_7",
            "categoryId": "cat_14",
            "personName": "N/A",
            "amount": 4000,
            "paymentMode": "Cash",
            "notes": "RAKHI",
            "media": null
      },
      {
            "id": "tx_hist_575",
            "date": "2026-08-28",
            "particularId": "part_1",
            "categoryId": "cat_16",
            "personName": "N/A",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "UDD",
            "media": null
      },
      {
            "id": "tx_hist_576",
            "date": "2026-08-28",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 150,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_577",
            "date": "2026-08-28",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "ANIL PUJARI",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_578",
            "date": "2026-08-28",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "DEVAPPA K",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_579",
            "date": "2026-08-28",
            "particularId": "part_3",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 450,
            "paymentMode": "Cash",
            "notes": "SPRAY MACHNE",
            "media": null
      },
      {
            "id": "tx_hist_580",
            "date": "2026-08-28",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "N/A",
            "amount": 15000,
            "paymentMode": "Cash",
            "notes": "NAGU NAIKODI",
            "media": null
      },
      {
            "id": "tx_hist_581",
            "date": "2026-08-28",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "JAGU POLICE",
            "media": null
      },
      {
            "id": "tx_hist_582",
            "date": "2026-08-28",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "BASWARAJ SHARNAIYA",
            "amount": 20000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_583",
            "date": "2026-08-28",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 474,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_584",
            "date": "2026-08-28",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 100,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_585",
            "date": "2026-08-28",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "RANI BAI",
            "media": null
      },
      {
            "id": "tx_hist_586",
            "date": "2026-08-28",
            "particularId": "part_3",
            "categoryId": "cat_5",
            "personName": "N/A",
            "amount": 11000,
            "paymentMode": "Cash",
            "notes": "GANAPATI",
            "media": null
      },
      {
            "id": "tx_hist_587",
            "date": "2026-08-28",
            "particularId": "part_1",
            "categoryId": "cat_31",
            "personName": "N/A",
            "amount": 160,
            "paymentMode": "Cash",
            "notes": "NUT BOLT",
            "media": null
      },
      {
            "id": "tx_hist_588",
            "date": "2026-08-28",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "N/A",
            "amount": 1500,
            "paymentMode": "Cash",
            "notes": "LOKAPPA KONK",
            "media": null
      },
      {
            "id": "tx_hist_589",
            "date": "2026-08-28",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "SHANKREPPA JAMADAR",
            "amount": 24682,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_590",
            "date": "2026-08-28",
            "particularId": "part_3",
            "categoryId": "cat_55",
            "personName": "SMPATIL",
            "amount": 25350,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_591",
            "date": "2026-08-28",
            "particularId": "part_3",
            "categoryId": "cat_55",
            "personName": "YALLAPPA PUJARI",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_592",
            "date": "2026-08-28",
            "particularId": "part_1",
            "categoryId": "cat_55",
            "personName": "YALLAPPA PUJARI",
            "amount": 4500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_593",
            "date": "2026-08-28",
            "particularId": "part_3",
            "categoryId": "cat_55",
            "personName": "N/A",
            "amount": 10800,
            "paymentMode": "Cash",
            "notes": "BEERBAN HOLA",
            "media": null
      },
      {
            "id": "tx_hist_594",
            "date": "2026-08-28",
            "particularId": "part_3",
            "categoryId": "cat_55",
            "personName": "NAGU GIRMAL",
            "amount": 14850,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_595",
            "date": "2026-08-28",
            "particularId": "part_3",
            "categoryId": "cat_55",
            "personName": "RAJU MADIVAL",
            "amount": 13500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_596",
            "date": "2026-08-28",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "UDAY KUMAR",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_597",
            "date": "2026-08-28",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "RAJSHEKHER MANKAR",
            "amount": 20000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_598",
            "date": "2026-08-28",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHARNU POST",
            "amount": 20000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_599",
            "date": "2026-08-28",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "NAGAMGOUDTI",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_600",
            "date": "2026-08-28",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "BASWARAJ DEVAR",
            "amount": 15665,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_566",
            "date": "2026-08-27",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHARNU POST",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_567",
            "date": "2026-08-27",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 200,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_568",
            "date": "2026-08-27",
            "particularId": "part_1",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "WORKERS",
            "media": null
      },
      {
            "id": "tx_hist_569",
            "date": "2026-08-27",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "CHANDAPPA DRIVER",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_570",
            "date": "2026-08-27",
            "particularId": "part_1",
            "categoryId": "cat_16",
            "personName": "N/A",
            "amount": 41000,
            "paymentMode": "Cash",
            "notes": "UDD",
            "media": null
      },
      {
            "id": "tx_hist_571",
            "date": "2026-08-27",
            "particularId": "part_3",
            "categoryId": "cat_30",
            "personName": "N/A",
            "amount": 2700,
            "paymentMode": "Cash",
            "notes": "RATNAMMA",
            "media": null
      },
      {
            "id": "tx_hist_572",
            "date": "2026-08-27",
            "particularId": "part_3",
            "categoryId": "cat_30",
            "personName": "N/A",
            "amount": 10700,
            "paymentMode": "Cash",
            "notes": "UMADEVI",
            "media": null
      },
      {
            "id": "tx_hist_558",
            "date": "2026-08-25",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "N/A",
            "amount": 17078,
            "paymentMode": "Cash",
            "notes": "SRINIVAS ADKI",
            "media": null
      },
      {
            "id": "tx_hist_559",
            "date": "2026-08-25",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHARNU POST",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_560",
            "date": "2026-08-25",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "N/A",
            "amount": 16493,
            "paymentMode": "Cash",
            "notes": "SUBHASH ADKI",
            "media": null
      },
      {
            "id": "tx_hist_561",
            "date": "2026-08-25",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 1100,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_562",
            "date": "2026-08-25",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "NAGU GIRMAL",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_563",
            "date": "2026-08-25",
            "particularId": "part_1",
            "categoryId": "cat_16",
            "personName": "N/A",
            "amount": 16000,
            "paymentMode": "Cash",
            "notes": "UDD",
            "media": null
      },
      {
            "id": "tx_hist_564",
            "date": "2026-08-25",
            "particularId": "part_1",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "WORKERS",
            "media": null
      },
      {
            "id": "tx_hist_565",
            "date": "2026-08-25",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "N/A",
            "amount": 41368,
            "paymentMode": "Cash",
            "notes": "VIKAS ADKI",
            "media": null
      },
      {
            "id": "tx_hist_548",
            "date": "2026-08-24",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "SHANKREPPA PUJARI",
            "amount": 400000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_549",
            "date": "2026-08-24",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "N/A",
            "amount": 17350,
            "paymentMode": "Cash",
            "notes": "SABANNA KONK",
            "media": null
      },
      {
            "id": "tx_hist_550",
            "date": "2026-08-24",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "MEHBOOBSAAB",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_551",
            "date": "2026-08-24",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHANKREPPA JAMADAR",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_552",
            "date": "2026-08-24",
            "particularId": "part_1",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "WORKERS",
            "media": null
      },
      {
            "id": "tx_hist_553",
            "date": "2026-08-24",
            "particularId": "part_3",
            "categoryId": "cat_37",
            "personName": "DIESEL",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_554",
            "date": "2026-08-24",
            "particularId": "part_3",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "KATA MACHINE",
            "media": null
      },
      {
            "id": "tx_hist_555",
            "date": "2026-08-24",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHANKREPPA JAMADAR",
            "amount": 2900,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_556",
            "date": "2026-08-24",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 1494,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_557",
            "date": "2026-08-24",
            "particularId": "part_3",
            "categoryId": "cat_46",
            "personName": "N/A",
            "amount": 1988,
            "paymentMode": "Cash",
            "notes": "RADABAI KUMBAR",
            "media": null
      },
      {
            "id": "tx_hist_544",
            "date": "2026-08-23",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHANKREPPA JAMADAR",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_545",
            "date": "2026-08-23",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "JAGADEVI POLICE PATIL",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_546",
            "date": "2026-08-23",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHANKREPPA JAMADAR",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_547",
            "date": "2026-08-23",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 960,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_541",
            "date": "2026-08-22",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "YALLAPPA PUJARI",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_542",
            "date": "2026-08-22",
            "particularId": "part_1",
            "categoryId": "cat_23",
            "personName": "N/A",
            "amount": 7000,
            "paymentMode": "Cash",
            "notes": "RASHI MACHINE",
            "media": null
      },
      {
            "id": "tx_hist_543",
            "date": "2026-08-22",
            "particularId": "part_1",
            "categoryId": "cat_50",
            "personName": "N/A",
            "amount": 650,
            "paymentMode": "Cash",
            "notes": "HEROHONDA",
            "media": null
      },
      {
            "id": "tx_hist_537",
            "date": "2026-08-21",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "CHANDAPPA DRIVER",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_538",
            "date": "2026-08-21",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "JAGU SHETTY",
            "amount": 5500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_539",
            "date": "2026-08-21",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 150,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_540",
            "date": "2026-08-21",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHEKAPPA JAMADAR",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_533",
            "date": "2026-08-20",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "RAMALU HADPAD",
            "amount": 16198,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_534",
            "date": "2026-08-20",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 870,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_535",
            "date": "2026-08-20",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 250,
            "paymentMode": "Cash",
            "notes": "PETROL",
            "media": null
      },
      {
            "id": "tx_hist_536",
            "date": "2026-08-20",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "KARIYAPPA",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_525",
            "date": "2026-08-19",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "MANJUNATH MADIVAL",
            "amount": 153605,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_526",
            "date": "2026-08-19",
            "particularId": "part_3",
            "categoryId": "cat_48",
            "personName": "NAGAMGOUDTI",
            "amount": 240000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_527",
            "date": "2026-08-19",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "RAJU MADIVAL",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_528",
            "date": "2026-08-19",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "JAGU SHETTY",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_529",
            "date": "2026-08-19",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "MAHESH KURKUNTA",
            "amount": 4000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_530",
            "date": "2026-08-19",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "UDAY KUMAR",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_531",
            "date": "2026-08-19",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 350,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_532",
            "date": "2026-08-19",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHARNU POST",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_521",
            "date": "2026-08-18",
            "particularId": "part_7",
            "categoryId": "cat_50",
            "personName": "N/A",
            "amount": 3500,
            "paymentMode": "Cash",
            "notes": "SERVICE",
            "media": null
      },
      {
            "id": "tx_hist_522",
            "date": "2026-08-18",
            "particularId": "part_1",
            "categoryId": "cat_16",
            "personName": "N/A",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "UDD GUTGI",
            "media": null
      },
      {
            "id": "tx_hist_523",
            "date": "2026-08-18",
            "particularId": "part_7",
            "categoryId": "cat_38",
            "personName": "N/A",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "MALLU NAIKODI",
            "media": null
      },
      {
            "id": "tx_hist_524",
            "date": "2026-08-18",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "BELGAUM",
            "media": null
      },
      {
            "id": "tx_hist_511",
            "date": "2026-08-17",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHAMRAO BAVA",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_512",
            "date": "2026-08-17",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "JAGADEVI POST",
            "amount": 50000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_513",
            "date": "2026-08-17",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "NAGAPPA SALALLI",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_514",
            "date": "2026-08-17",
            "particularId": "part_1",
            "categoryId": "cat_11",
            "personName": "N/A",
            "amount": 3250,
            "paymentMode": "Cash",
            "notes": "CELCRON",
            "media": null
      },
      {
            "id": "tx_hist_515",
            "date": "2026-08-17",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "BHEEMU DEBBI",
            "amount": 1500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_516",
            "date": "2026-08-17",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "JAGU TENT HOUSE",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_517",
            "date": "2026-08-17",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "MAHADEVAPPA MASTER",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_518",
            "date": "2026-08-17",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHEKAPPA JAMADAR",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_519",
            "date": "2026-08-17",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "CHANNU POLICE PATIL",
            "amount": 600,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_520",
            "date": "2026-08-17",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 250,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_497",
            "date": "2026-08-16",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "SHANKREPPA PUJARI",
            "amount": 55950,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_498",
            "date": "2026-08-16",
            "particularId": "part_1",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "FOOD",
            "media": null
      },
      {
            "id": "tx_hist_499",
            "date": "2026-08-16",
            "particularId": "part_1",
            "categoryId": "cat_10",
            "personName": "N/A",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "GOATS",
            "media": null
      },
      {
            "id": "tx_hist_500",
            "date": "2026-08-16",
            "particularId": "part_6",
            "categoryId": "cat_19",
            "personName": "HANMANTH RAO",
            "amount": 7350,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_501",
            "date": "2026-08-16",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "BMPATIL",
            "amount": 5433,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_502",
            "date": "2026-08-16",
            "particularId": "part_7",
            "categoryId": "cat_1",
            "personName": "N/A",
            "amount": 4000,
            "paymentMode": "Cash",
            "notes": "CHETAN LIGADE",
            "media": null
      },
      {
            "id": "tx_hist_503",
            "date": "2026-08-16",
            "particularId": "part_7",
            "categoryId": "cat_14",
            "personName": "CMPATIL",
            "amount": 21000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_504",
            "date": "2026-08-16",
            "particularId": "part_1",
            "categoryId": "cat_6",
            "personName": "DIESEL",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_505",
            "date": "2026-08-16",
            "particularId": "part_1",
            "categoryId": "cat_34",
            "personName": "MALLAPPA BYADER",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_506",
            "date": "2026-08-16",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "HOONALLI MALLAPPA",
            "media": null
      },
      {
            "id": "tx_hist_507",
            "date": "2026-08-16",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "TT",
            "media": null
      },
      {
            "id": "tx_hist_508",
            "date": "2026-08-16",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "JAGADEVI POLICE PATIL",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_509",
            "date": "2026-08-16",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "MEHBOOBSAAB",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_510",
            "date": "2026-08-16",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 200,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_485",
            "date": "2026-08-15",
            "particularId": "part_3",
            "categoryId": "cat_33",
            "personName": "DANDAPPA",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_486",
            "date": "2026-08-15",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 200,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_487",
            "date": "2026-08-15",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "KASHAPPA KONK",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_488",
            "date": "2026-08-15",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "MAHESH KURKUNTA",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_489",
            "date": "2026-08-15",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "RAMALU HADPAD",
            "amount": 200,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_490",
            "date": "2026-08-15",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "SABANNA KONK",
            "media": null
      },
      {
            "id": "tx_hist_491",
            "date": "2026-08-15",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 300,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_492",
            "date": "2026-08-15",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "BHEEMU (HUCH)",
            "amount": 11600,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_493",
            "date": "2026-08-15",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "NAGAPPA SALALLI",
            "amount": 21700,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_494",
            "date": "2026-08-15",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHANKREPPA JAMADAR",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_495",
            "date": "2026-08-15",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 210,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_496",
            "date": "2026-08-15",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHANKREPPA JAMADAR",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_482",
            "date": "2026-08-14",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "KIA PETROL",
            "media": null
      },
      {
            "id": "tx_hist_483",
            "date": "2026-08-14",
            "particularId": "part_1",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 240,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_484",
            "date": "2026-08-14",
            "particularId": "part_1",
            "categoryId": "cat_32",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "CHANNI MACHINE",
            "media": null
      },
      {
            "id": "tx_hist_472",
            "date": "2026-08-13",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "KIA PETROL",
            "media": null
      },
      {
            "id": "tx_hist_473",
            "date": "2026-08-13",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "N/A",
            "amount": 1500,
            "paymentMode": "Cash",
            "notes": "TT",
            "media": null
      },
      {
            "id": "tx_hist_474",
            "date": "2026-08-13",
            "particularId": "part_1",
            "categoryId": "cat_6",
            "personName": "N/A",
            "amount": 4730,
            "paymentMode": "Cash",
            "notes": "ROUTER",
            "media": null
      },
      {
            "id": "tx_hist_475",
            "date": "2026-08-13",
            "particularId": "part_1",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 2100,
            "paymentMode": "Cash",
            "notes": "ROUTER BLADE",
            "media": null
      },
      {
            "id": "tx_hist_476",
            "date": "2026-08-13",
            "particularId": "part_1",
            "categoryId": "cat_40",
            "personName": "N/A",
            "amount": 300,
            "paymentMode": "Cash",
            "notes": "KHUSHI",
            "media": null
      },
      {
            "id": "tx_hist_477",
            "date": "2026-08-13",
            "particularId": "part_1",
            "categoryId": "cat_40",
            "personName": "N/A",
            "amount": 730,
            "paymentMode": "Cash",
            "notes": "FOOD",
            "media": null
      },
      {
            "id": "tx_hist_478",
            "date": "2026-08-13",
            "particularId": "part_7",
            "categoryId": "cat_29",
            "personName": "N/A",
            "amount": 470,
            "paymentMode": "Cash",
            "notes": "JIO FIBER",
            "media": null
      },
      {
            "id": "tx_hist_479",
            "date": "2026-08-13",
            "particularId": "part_7",
            "categoryId": "cat_29",
            "personName": "N/A",
            "amount": 199,
            "paymentMode": "Cash",
            "notes": "SMP AIRTEL",
            "media": null
      },
      {
            "id": "tx_hist_480",
            "date": "2026-08-13",
            "particularId": "part_7",
            "categoryId": "cat_29",
            "personName": "N/A",
            "amount": 300,
            "paymentMode": "Cash",
            "notes": "RECHARGE",
            "media": null
      },
      {
            "id": "tx_hist_481",
            "date": "2026-08-13",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 850,
            "paymentMode": "Cash",
            "notes": "GOOD LUCK",
            "media": null
      },
      {
            "id": "tx_hist_462",
            "date": "2026-08-12",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "BASWARAJ CHITAPUR",
            "amount": 300,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_463",
            "date": "2026-08-12",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "KARIYAPPA",
            "amount": 20000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_464",
            "date": "2026-08-12",
            "particularId": "part_3",
            "categoryId": "cat_30",
            "personName": "MEHBOOBSAAB",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_465",
            "date": "2026-08-12",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "NAGAMGOUDTI",
            "amount": 11730,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_466",
            "date": "2026-08-12",
            "particularId": "part_6",
            "categoryId": "cat_33",
            "personName": "TUR",
            "amount": 9000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_467",
            "date": "2026-08-12",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "RAJU TRACTOR",
            "media": null
      },
      {
            "id": "tx_hist_468",
            "date": "2026-08-12",
            "particularId": "part_7",
            "categoryId": "cat_6",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "KIA PETROL",
            "media": null
      },
      {
            "id": "tx_hist_469",
            "date": "2026-08-12",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "N/A",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "TUKARAM KUMBAR",
            "media": null
      },
      {
            "id": "tx_hist_470",
            "date": "2026-08-12",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_471",
            "date": "2026-08-12",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 272,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_454",
            "date": "2026-08-11",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "MAHESH KURKUNTA",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_455",
            "date": "2026-08-11",
            "particularId": "part_1",
            "categoryId": "cat_1",
            "personName": "NAGAPPA SALALLI",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_456",
            "date": "2026-08-11",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "CHANDAPPA DRIVER",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_457",
            "date": "2026-08-11",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "N/A",
            "amount": 15000,
            "paymentMode": "Cash",
            "notes": "HOONALLI MALLAPPA",
            "media": null
      },
      {
            "id": "tx_hist_458",
            "date": "2026-08-11",
            "particularId": "part_7",
            "categoryId": "cat_15",
            "personName": "N/A",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "MONTHLY EXPENCES",
            "media": null
      },
      {
            "id": "tx_hist_459",
            "date": "2026-08-11",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "N/A",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "DENTIST",
            "media": null
      },
      {
            "id": "tx_hist_460",
            "date": "2026-08-11",
            "particularId": "part_7",
            "categoryId": "cat_43",
            "personName": "SMPATIL",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_461",
            "date": "2026-08-11",
            "particularId": "part_7",
            "categoryId": "cat_43",
            "personName": "SMPATIL",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_446",
            "date": "2026-08-10",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 8000,
            "paymentMode": "Cash",
            "notes": "BMPAYIL",
            "media": null
      },
      {
            "id": "tx_hist_447",
            "date": "2026-08-10",
            "particularId": "part_1",
            "categoryId": "cat_31",
            "personName": "N/A",
            "amount": 700,
            "paymentMode": "Cash",
            "notes": "NURUG",
            "media": null
      },
      {
            "id": "tx_hist_448",
            "date": "2026-08-10",
            "particularId": "part_7",
            "categoryId": "cat_15",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "WORKERS",
            "media": null
      },
      {
            "id": "tx_hist_449",
            "date": "2026-08-10",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "JAGU HAMAL",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_450",
            "date": "2026-08-10",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "N/A",
            "amount": 1500,
            "paymentMode": "Cash",
            "notes": "SABANNA BYADER",
            "media": null
      },
      {
            "id": "tx_hist_451",
            "date": "2026-08-10",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "RASHI",
            "media": null
      },
      {
            "id": "tx_hist_452",
            "date": "2026-08-10",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "KARIYAPPA",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_453",
            "date": "2026-08-10",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "HAMALI",
            "amount": 1124,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_442",
            "date": "2026-08-09",
            "particularId": "part_1",
            "categoryId": "cat_23",
            "personName": "N/A",
            "amount": 8000,
            "paymentMode": "Cash",
            "notes": "CUTTIG MACHINE",
            "media": null
      },
      {
            "id": "tx_hist_443",
            "date": "2026-08-09",
            "particularId": "part_1",
            "categoryId": "cat_31",
            "personName": "N/A",
            "amount": 4000,
            "paymentMode": "Cash",
            "notes": "TARPAULIN",
            "media": null
      },
      {
            "id": "tx_hist_444",
            "date": "2026-08-09",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "BASWARAJ SHARNAIYA",
            "amount": 1150,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_445",
            "date": "2026-08-09",
            "particularId": "part_1",
            "categoryId": "cat_40",
            "personName": "N/A",
            "amount": 1500,
            "paymentMode": "Cash",
            "notes": "FOOD",
            "media": null
      },
      {
            "id": "tx_hist_434",
            "date": "2026-08-08",
            "particularId": "part_3",
            "categoryId": "cat_29",
            "personName": "N/A",
            "amount": 299,
            "paymentMode": "Cash",
            "notes": "SIM RECHARGE",
            "media": null
      },
      {
            "id": "tx_hist_435",
            "date": "2026-08-08",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 270,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_436",
            "date": "2026-08-08",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 1099,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_437",
            "date": "2026-08-08",
            "particularId": "part_1",
            "categoryId": "cat_31",
            "personName": "N/A",
            "amount": 15000,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_438",
            "date": "2026-08-08",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 5099,
            "paymentMode": "Online",
            "notes": "REEBOK SHOES",
            "media": null
      },
      {
            "id": "tx_hist_439",
            "date": "2026-08-08",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 805,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_440",
            "date": "2026-08-08",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_441",
            "date": "2026-08-08",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 1056,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_431",
            "date": "2026-08-07",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "JAGADEVI POST",
            "amount": 1000,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_432",
            "date": "2026-08-07",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 900,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_433",
            "date": "2026-08-07",
            "particularId": "part_3",
            "categoryId": "cat_42",
            "personName": "SHARNU POST",
            "amount": 1200,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_429",
            "date": "2026-08-06",
            "particularId": "part_7",
            "categoryId": "cat_15",
            "personName": "N/A",
            "amount": 6000,
            "paymentMode": "Cash",
            "notes": "MONTHLY EXPENSES",
            "media": null
      },
      {
            "id": "tx_hist_430",
            "date": "2026-08-06",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Online",
            "notes": "TVS",
            "media": null
      },
      {
            "id": "tx_hist_427",
            "date": "2026-08-05",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "ANIL PUJARI",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_428",
            "date": "2026-08-05",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "MEHBOOBSAAB",
            "amount": 12500,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_426",
            "date": "2026-08-04",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 4700,
            "paymentMode": "Cash",
            "notes": "TRACTOR",
            "media": null
      },
      {
            "id": "tx_hist_421",
            "date": "2026-08-02",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "MEHBOOBSAAB",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_422",
            "date": "2026-08-02",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "NAGU GIRMAL",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_423",
            "date": "2026-08-02",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "JAGADEVI POLICE PATIL",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_424",
            "date": "2026-08-02",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHANKREPPA JAMADAR",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_425",
            "date": "2026-08-02",
            "particularId": "part_3",
            "categoryId": "cat_24",
            "personName": "LIGHT BILL",
            "amount": 4730,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_417",
            "date": "2026-08-01",
            "particularId": "part_7",
            "categoryId": "cat_15",
            "personName": "N/A",
            "amount": 9561,
            "paymentMode": "Cash",
            "notes": "SHOPPING",
            "media": null
      },
      {
            "id": "tx_hist_418",
            "date": "2026-08-01",
            "particularId": "part_7",
            "categoryId": "cat_38",
            "personName": "N/A",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "HOTEL",
            "media": null
      },
      {
            "id": "tx_hist_419",
            "date": "2026-08-01",
            "particularId": "part_7",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 1800,
            "paymentMode": "Cash",
            "notes": "COMPUTER REPAIR",
            "media": null
      },
      {
            "id": "tx_hist_420",
            "date": "2026-08-01",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 100,
            "paymentMode": "Cash",
            "notes": "SPRAY",
            "media": null
      },
      {
            "id": "tx_hist_413",
            "date": "2026-07-30",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "BASWARAJ SHARNAIYA",
            "amount": 182341,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_414",
            "date": "2026-07-30",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "DANDAPPA",
            "amount": 78662,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_415",
            "date": "2026-07-30",
            "particularId": "part_3",
            "categoryId": "cat_37",
            "personName": "N/A",
            "amount": 3800,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_416",
            "date": "2026-07-30",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "BANGALORE TICKETS",
            "media": null
      },
      {
            "id": "tx_hist_412",
            "date": "2026-07-29",
            "particularId": "part_7",
            "categoryId": "cat_53",
            "personName": "N/A",
            "amount": 20000,
            "paymentMode": "Cash",
            "notes": "ADVOCATE GUDI HOLA",
            "media": null
      },
      {
            "id": "tx_hist_411",
            "date": "2026-07-28",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 1700,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_410",
            "date": "2026-07-27",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 615,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_409",
            "date": "2026-07-26",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 2250,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_408",
            "date": "2026-07-25",
            "particularId": "part_6",
            "categoryId": "cat_37",
            "personName": "N/A",
            "amount": 3500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_407",
            "date": "2026-07-24",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 1100,
            "paymentMode": "Cash",
            "notes": "KIA PETROL",
            "media": null
      },
      {
            "id": "tx_hist_406",
            "date": "2026-07-23",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "N/A",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "DENTIST",
            "media": null
      },
      {
            "id": "tx_hist_405",
            "date": "2026-07-22",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 2500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_404",
            "date": "2026-07-21",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 300,
            "paymentMode": "Cash",
            "notes": "TVS PETOL",
            "media": null
      },
      {
            "id": "tx_hist_403",
            "date": "2026-07-20",
            "particularId": "part_6",
            "categoryId": "cat_34",
            "personName": "HANMANTH RAO",
            "amount": 15000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_393",
            "date": "2026-07-19",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "N/A",
            "amount": 12550,
            "paymentMode": "Cash",
            "notes": "MALLIKARJUN SALLALLI",
            "media": null
      },
      {
            "id": "tx_hist_394",
            "date": "2026-07-19",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "MEHBOOBSAAB",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_395",
            "date": "2026-07-19",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHANKREPPA JAMADAR",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_396",
            "date": "2026-07-19",
            "particularId": "part_3",
            "categoryId": "cat_34",
            "personName": "JAGUSWAMY",
            "amount": 35000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_397",
            "date": "2026-07-19",
            "particularId": "part_1",
            "categoryId": "cat_11",
            "personName": "N/A",
            "amount": 3500,
            "paymentMode": "Cash",
            "notes": "19 ALL",
            "media": null
      },
      {
            "id": "tx_hist_398",
            "date": "2026-07-19",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 1300,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_399",
            "date": "2026-07-19",
            "particularId": "part_7",
            "categoryId": "cat_50",
            "personName": "N/A",
            "amount": 1100,
            "paymentMode": "Cash",
            "notes": "TVS SERVICING",
            "media": null
      },
      {
            "id": "tx_hist_400",
            "date": "2026-07-19",
            "particularId": "part_1",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 1300,
            "paymentMode": "Cash",
            "notes": "REPAIR",
            "media": null
      },
      {
            "id": "tx_hist_401",
            "date": "2026-07-19",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "HAMALI",
            "amount": 600,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_402",
            "date": "2026-07-19",
            "particularId": "part_3",
            "categoryId": "cat_30",
            "personName": "TUR",
            "amount": 4275,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_392",
            "date": "2026-07-18",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "CHANNU POLICE PATIL",
            "amount": 24934,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_391",
            "date": "2026-07-17",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "SHARNU POLICE PATIL",
            "amount": 35934,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_380",
            "date": "2026-07-16",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "N/A",
            "amount": 600,
            "paymentMode": "Cash",
            "notes": "XRAY",
            "media": null
      },
      {
            "id": "tx_hist_381",
            "date": "2026-07-16",
            "particularId": "part_6",
            "categoryId": "cat_19",
            "personName": "HANMANTH RAO",
            "amount": 4000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_382",
            "date": "2026-07-16",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "N/A",
            "amount": 200,
            "paymentMode": "Cash",
            "notes": "DENTIST",
            "media": null
      },
      {
            "id": "tx_hist_383",
            "date": "2026-07-16",
            "particularId": "part_1",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "TRACTOR",
            "media": null
      },
      {
            "id": "tx_hist_384",
            "date": "2026-07-16",
            "particularId": "part_7",
            "categoryId": "cat_9",
            "personName": "N/A",
            "amount": 33000,
            "paymentMode": "Cash",
            "notes": "AYUSH  TRIP",
            "media": null
      },
      {
            "id": "tx_hist_385",
            "date": "2026-07-16",
            "particularId": "part_7",
            "categoryId": "cat_43",
            "personName": "N/A",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "SMP BC",
            "media": null
      },
      {
            "id": "tx_hist_386",
            "date": "2026-07-16",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "YALLAPPA PUJARI",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_387",
            "date": "2026-07-16",
            "particularId": "part_6",
            "categoryId": "cat_19",
            "personName": "HANMANTH RAO",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "RAJANNA SHIRGOND",
            "media": null
      },
      {
            "id": "tx_hist_388",
            "date": "2026-07-16",
            "particularId": "part_7",
            "categoryId": "cat_15",
            "personName": "N/A",
            "amount": 600,
            "paymentMode": "Cash",
            "notes": "FRUITS GROCERIES",
            "media": null
      },
      {
            "id": "tx_hist_389",
            "date": "2026-07-16",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "BHEEMU DEBBI",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_390",
            "date": "2026-07-16",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "SHANKAPPA MALAGI",
            "amount": 31417,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_366",
            "date": "2026-07-15",
            "particularId": "part_7",
            "categoryId": "cat_31",
            "personName": "N/A",
            "amount": 2715,
            "paymentMode": "Cash",
            "notes": "STUDY CHSIR",
            "media": null
      },
      {
            "id": "tx_hist_367",
            "date": "2026-07-15",
            "particularId": "part_7",
            "categoryId": "cat_9",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "DANCE CLASS",
            "media": null
      },
      {
            "id": "tx_hist_368",
            "date": "2026-07-15",
            "particularId": "part_1",
            "categoryId": "cat_28",
            "personName": "N/A",
            "amount": 33211,
            "paymentMode": "Cash",
            "notes": "CROP INSHURANCE",
            "media": null
      },
      {
            "id": "tx_hist_369",
            "date": "2026-07-15",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_370",
            "date": "2026-07-15",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "KIA PETROL",
            "media": null
      },
      {
            "id": "tx_hist_371",
            "date": "2026-07-15",
            "particularId": "part_1",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 6000,
            "paymentMode": "Cash",
            "notes": "STONES FOR TOTA",
            "media": null
      },
      {
            "id": "tx_hist_372",
            "date": "2026-07-15",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "TRACTOR DIESEL",
            "media": null
      },
      {
            "id": "tx_hist_373",
            "date": "2026-07-15",
            "particularId": "part_1",
            "categoryId": "cat_40",
            "personName": "N/A",
            "amount": 300,
            "paymentMode": "Cash",
            "notes": "STONES FOR TOTA",
            "media": null
      },
      {
            "id": "tx_hist_374",
            "date": "2026-07-15",
            "particularId": "part_7",
            "categoryId": "cat_43",
            "personName": "AKANKSHA",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_375",
            "date": "2026-07-15",
            "particularId": "part_7",
            "categoryId": "cat_29",
            "personName": "N/A",
            "amount": 471,
            "paymentMode": "Cash",
            "notes": "JIO FIBER",
            "media": null
      },
      {
            "id": "tx_hist_376",
            "date": "2026-07-15",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "BMPATIL",
            "amount": 7989,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_377",
            "date": "2026-07-15",
            "particularId": "part_7",
            "categoryId": "cat_9",
            "personName": "N/A",
            "amount": 2500,
            "paymentMode": "Cash",
            "notes": "TUTION FEES",
            "media": null
      },
      {
            "id": "tx_hist_378",
            "date": "2026-07-15",
            "particularId": "part_5",
            "categoryId": "cat_36",
            "personName": "DEEPAK RAMDASI",
            "amount": 52000,
            "paymentMode": "Cash",
            "notes": "AUDIT",
            "media": null
      },
      {
            "id": "tx_hist_379",
            "date": "2026-07-15",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "RAJU MADIVAL",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_364",
            "date": "2026-07-12",
            "particularId": "part_6",
            "categoryId": "cat_19",
            "personName": "HANMANTH RAO",
            "amount": 137088,
            "paymentMode": "Cash",
            "notes": "TUR PATTI",
            "media": null
      },
      {
            "id": "tx_hist_365",
            "date": "2026-07-12",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 900,
            "paymentMode": "Cash",
            "notes": "UDUPI UPAHAR",
            "media": null
      },
      {
            "id": "tx_hist_356",
            "date": "2026-07-10",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "KALAPPA MADIVAL",
            "amount": 50000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_357",
            "date": "2026-07-10",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "NAGU GIRMAL",
            "amount": 6277,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_358",
            "date": "2026-07-10",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "NAGU GIRMAL",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_359",
            "date": "2026-07-10",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "RAJU MADIVAL",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_360",
            "date": "2026-07-10",
            "particularId": "part_3",
            "categoryId": "cat_27",
            "personName": "JHANGIR SAAB",
            "amount": 72000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_361",
            "date": "2026-07-10",
            "particularId": "part_3",
            "categoryId": "cat_37",
            "personName": "N/A",
            "amount": 3500,
            "paymentMode": "Cash",
            "notes": "GLB TO SEDM",
            "media": null
      },
      {
            "id": "tx_hist_362",
            "date": "2026-07-10",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "GUNDAPPA GIRMAL",
            "amount": 158532,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_363",
            "date": "2026-07-10",
            "particularId": "part_3",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "KIA PETROL",
            "media": null
      },
      {
            "id": "tx_hist_354",
            "date": "2026-07-09",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 300,
            "paymentMode": "Cash",
            "notes": "BREAK FAST",
            "media": null
      },
      {
            "id": "tx_hist_355",
            "date": "2026-07-09",
            "particularId": "part_7",
            "categoryId": "cat_14",
            "personName": "N/A",
            "amount": 600,
            "paymentMode": "Cash",
            "notes": "SWEETS TO SISTERS",
            "media": null
      },
      {
            "id": "tx_hist_350",
            "date": "2026-07-08",
            "particularId": "part_3",
            "categoryId": "cat_18",
            "personName": "N/A",
            "amount": 3840,
            "paymentMode": "Cash",
            "notes": "SHIVU KONK",
            "media": null
      },
      {
            "id": "tx_hist_351",
            "date": "2026-07-08",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_352",
            "date": "2026-07-08",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "SISTERS VISIT",
            "media": null
      },
      {
            "id": "tx_hist_353",
            "date": "2026-07-08",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 850,
            "paymentMode": "Cash",
            "notes": "SALOON",
            "media": null
      },
      {
            "id": "tx_hist_344",
            "date": "2026-07-06",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "CHANNU POLICE PATIL",
            "amount": 200000,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_345",
            "date": "2026-07-06",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 600,
            "paymentMode": "Online",
            "notes": "CHAT",
            "media": null
      },
      {
            "id": "tx_hist_346",
            "date": "2026-07-06",
            "particularId": "part_7",
            "categoryId": "cat_15",
            "personName": "N/A",
            "amount": 20000,
            "paymentMode": "Online",
            "notes": "MONTHLY EXPENCES",
            "media": null
      },
      {
            "id": "tx_hist_347",
            "date": "2026-07-06",
            "particularId": "part_7",
            "categoryId": "cat_15",
            "personName": "N/A",
            "amount": 11000,
            "paymentMode": "Online",
            "notes": "MONTHLY EXPENCES",
            "media": null
      },
      {
            "id": "tx_hist_348",
            "date": "2026-07-06",
            "particularId": "part_7",
            "categoryId": "cat_15",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "FRUITS",
            "media": null
      },
      {
            "id": "tx_hist_349",
            "date": "2026-07-06",
            "particularId": "part_7",
            "categoryId": "cat_36",
            "personName": "N/A",
            "amount": 50000,
            "paymentMode": "Cash",
            "notes": "SUBREGISTRAR",
            "media": null
      },
      {
            "id": "tx_hist_342",
            "date": "2026-07-04",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 2640,
            "paymentMode": "Cash",
            "notes": "CHAAKI",
            "media": null
      },
      {
            "id": "tx_hist_343",
            "date": "2026-07-04",
            "particularId": "part_3",
            "categoryId": "cat_31",
            "personName": "SUTLI",
            "amount": 206,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_341",
            "date": "2026-07-03",
            "particularId": "part_7",
            "categoryId": "cat_53",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Online",
            "notes": "MISELENIOUS",
            "media": null
      },
      {
            "id": "tx_hist_330",
            "date": "2026-07-02",
            "particularId": "part_1",
            "categoryId": "cat_31",
            "personName": "N/A",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "KARUNNI",
            "media": null
      },
      {
            "id": "tx_hist_331",
            "date": "2026-07-02",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "BMPATIL",
            "amount": 8000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_332",
            "date": "2026-07-02",
            "particularId": "part_7",
            "categoryId": "cat_50",
            "personName": "N/A",
            "amount": 1300,
            "paymentMode": "Cash",
            "notes": "BATTERY",
            "media": null
      },
      {
            "id": "tx_hist_333",
            "date": "2026-07-02",
            "particularId": "part_1",
            "categoryId": "cat_40",
            "personName": "N/A",
            "amount": 300,
            "paymentMode": "Cash",
            "notes": "OT",
            "media": null
      },
      {
            "id": "tx_hist_334",
            "date": "2026-07-02",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "JAGADEVI POLICE PATIL",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_335",
            "date": "2026-07-02",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Online",
            "notes": "KIA PETROL",
            "media": null
      },
      {
            "id": "tx_hist_336",
            "date": "2026-07-02",
            "particularId": "part_7",
            "categoryId": "cat_50",
            "personName": "N/A",
            "amount": 5500,
            "paymentMode": "Online",
            "notes": "BATTERY",
            "media": null
      },
      {
            "id": "tx_hist_337",
            "date": "2026-07-02",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "RAJU MADIVAL",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_338",
            "date": "2026-07-02",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHANKAPPA MALAGI",
            "amount": 2000,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_339",
            "date": "2026-07-02",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 276,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_340",
            "date": "2026-07-02",
            "particularId": "part_3",
            "categoryId": "cat_30",
            "personName": "TUR",
            "amount": 980,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_302",
            "date": "2026-06-25",
            "particularId": "part_7",
            "categoryId": "cat_3",
            "personName": "N/A",
            "amount": 4000,
            "paymentMode": "Cash",
            "notes": "SHOPPING",
            "media": null
      },
      {
            "id": "tx_hist_303",
            "date": "2026-06-25",
            "particularId": "part_7",
            "categoryId": "cat_38",
            "personName": "N/A",
            "amount": 3043,
            "paymentMode": "Cash",
            "notes": "RENU SUVI TICKETS",
            "media": null
      },
      {
            "id": "tx_hist_304",
            "date": "2026-06-25",
            "particularId": "part_6",
            "categoryId": "cat_19",
            "personName": "HANMANTH RAO",
            "amount": 60000,
            "paymentMode": "Cash",
            "notes": "ANAKAL ADVANCE",
            "media": null
      },
      {
            "id": "tx_hist_298",
            "date": "2026-06-24",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "N/A",
            "amount": 11600,
            "paymentMode": "Cash",
            "notes": "MOONG SADI",
            "media": null
      },
      {
            "id": "tx_hist_299",
            "date": "2026-06-24",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "DIESEL",
            "amount": 1500,
            "paymentMode": "Cash",
            "notes": "TOTA SOWING",
            "media": null
      },
      {
            "id": "tx_hist_300",
            "date": "2026-06-24",
            "particularId": "part_5",
            "categoryId": "cat_36",
            "personName": "N/A",
            "amount": 26700,
            "paymentMode": "Cash",
            "notes": "RELEASE DEED",
            "media": null
      },
      {
            "id": "tx_hist_301",
            "date": "2026-06-24",
            "particularId": "part_7",
            "categoryId": "cat_50",
            "personName": "INSURANCE",
            "amount": 16757,
            "paymentMode": "Cash",
            "notes": "KIA",
            "media": null
      },
      {
            "id": "tx_hist_319",
            "date": "2026-06-24",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "BAI",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_320",
            "date": "2026-06-24",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "JAGU HAMAL",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_321",
            "date": "2026-06-24",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "N/A",
            "amount": 1500,
            "paymentMode": "Cash",
            "notes": "SIDDU HAMAL",
            "media": null
      },
      {
            "id": "tx_hist_293",
            "date": "2026-06-23",
            "particularId": "part_3",
            "categoryId": "cat_34",
            "personName": "JAGUSWAMY",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_294",
            "date": "2026-06-23",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "BAI",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_295",
            "date": "2026-06-23",
            "particularId": "part_3",
            "categoryId": "cat_19",
            "personName": "N/A",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_296",
            "date": "2026-06-23",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_297",
            "date": "2026-06-23",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "JAHNNI",
            "media": null
      },
      {
            "id": "tx_hist_289",
            "date": "2026-06-22",
            "particularId": "part_7",
            "categoryId": "cat_15",
            "personName": "N/A",
            "amount": 400,
            "paymentMode": "Cash",
            "notes": "CYCLE REPAIR",
            "media": null
      },
      {
            "id": "tx_hist_290",
            "date": "2026-06-22",
            "particularId": "part_7",
            "categoryId": "cat_15",
            "personName": "N/A",
            "amount": 300,
            "paymentMode": "Cash",
            "notes": "COMPUTER REPAIR",
            "media": null
      },
      {
            "id": "tx_hist_291",
            "date": "2026-06-22",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "MUHARRAM",
            "media": null
      },
      {
            "id": "tx_hist_292",
            "date": "2026-06-22",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_286",
            "date": "2026-06-21",
            "particularId": "part_7",
            "categoryId": "cat_29",
            "personName": "N/A",
            "amount": 498,
            "paymentMode": "Cash",
            "notes": "NET FLIX,BMP RC",
            "media": null
      },
      {
            "id": "tx_hist_287",
            "date": "2026-06-21",
            "particularId": "part_7",
            "categoryId": "cat_15",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "MONTHLY EXPENCES",
            "media": null
      },
      {
            "id": "tx_hist_288",
            "date": "2026-06-21",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_283",
            "date": "2026-06-20",
            "particularId": "part_7",
            "categoryId": "cat_14",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "AYARI",
            "media": null
      },
      {
            "id": "tx_hist_284",
            "date": "2026-06-20",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_285",
            "date": "2026-06-20",
            "particularId": "part_6",
            "categoryId": "cat_8",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_318",
            "date": "2026-06-20",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 600,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_276",
            "date": "2026-06-19",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 3223,
            "paymentMode": "Cash",
            "notes": "SHOES",
            "media": null
      },
      {
            "id": "tx_hist_277",
            "date": "2026-06-19",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 230,
            "paymentMode": "Cash",
            "notes": "BIRIYANI",
            "media": null
      },
      {
            "id": "tx_hist_278",
            "date": "2026-06-19",
            "particularId": "part_7",
            "categoryId": "cat_29",
            "personName": "N/A",
            "amount": 100,
            "paymentMode": "Cash",
            "notes": "ASP AIRTEL",
            "media": null
      },
      {
            "id": "tx_hist_279",
            "date": "2026-06-19",
            "particularId": "part_5",
            "categoryId": "cat_53",
            "personName": "N/A",
            "amount": 4500,
            "paymentMode": "Cash",
            "notes": "KHATA GAZIPUR",
            "media": null
      },
      {
            "id": "tx_hist_280",
            "date": "2026-06-19",
            "particularId": "part_7",
            "categoryId": "cat_38",
            "personName": "N/A",
            "amount": 600,
            "paymentMode": "Cash",
            "notes": "FAST TAG",
            "media": null
      },
      {
            "id": "tx_hist_281",
            "date": "2026-06-19",
            "particularId": "part_7",
            "categoryId": "cat_29",
            "personName": "N/A",
            "amount": 199,
            "paymentMode": "Cash",
            "notes": "SMP AIRTEL",
            "media": null
      },
      {
            "id": "tx_hist_282",
            "date": "2026-06-19",
            "particularId": "part_1",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 200,
            "paymentMode": "Cash",
            "notes": "PUMPTURE",
            "media": null
      },
      {
            "id": "tx_hist_275",
            "date": "2026-06-18",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "MARTHAND PUJARI",
            "amount": 150000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_268",
            "date": "2026-06-17",
            "particularId": "part_6",
            "categoryId": "cat_34",
            "personName": "HANMANTH RAO",
            "amount": 30000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_269",
            "date": "2026-06-17",
            "particularId": "part_7",
            "categoryId": "cat_53",
            "personName": "ONLINE",
            "amount": 1100,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_270",
            "date": "2026-06-17",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 4000,
            "paymentMode": "Cash",
            "notes": "KIA PETROL",
            "media": null
      },
      {
            "id": "tx_hist_271",
            "date": "2026-06-17",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "UDAY KUMAR",
            "amount": 18761,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_272",
            "date": "2026-06-17",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "RAJU MADIVAL",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "ADVOCATE",
            "media": null
      },
      {
            "id": "tx_hist_273",
            "date": "2026-06-17",
            "particularId": "part_3",
            "categoryId": "cat_53",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "ADVOCATE",
            "media": null
      },
      {
            "id": "tx_hist_274",
            "date": "2026-06-17",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "DIESEL",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "SOWING",
            "media": null
      },
      {
            "id": "tx_hist_263",
            "date": "2026-06-15",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 400,
            "paymentMode": "Cash",
            "notes": "BASKIN ROBINS",
            "media": null
      },
      {
            "id": "tx_hist_264",
            "date": "2026-06-15",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "DIESEL",
            "amount": 8000,
            "paymentMode": "Cash",
            "notes": "SOWING",
            "media": null
      },
      {
            "id": "tx_hist_265",
            "date": "2026-06-15",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "N/A",
            "amount": 6400,
            "paymentMode": "Cash",
            "notes": "KOIL BALILIK",
            "media": null
      },
      {
            "id": "tx_hist_266",
            "date": "2026-06-15",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "BHEEMU (HUCH)",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_267",
            "date": "2026-06-15",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "DIESEL",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "SOWING",
            "media": null
      },
      {
            "id": "tx_hist_317",
            "date": "2026-06-15",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 210,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_258",
            "date": "2026-06-13",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "DIESEL",
            "amount": 3500,
            "paymentMode": "Cash",
            "notes": "SOWING",
            "media": null
      },
      {
            "id": "tx_hist_259",
            "date": "2026-06-13",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "TRACTOR DRIVER",
            "media": null
      },
      {
            "id": "tx_hist_260",
            "date": "2026-06-13",
            "particularId": "part_3",
            "categoryId": "cat_37",
            "personName": "N/A",
            "amount": 3500,
            "paymentMode": "Cash",
            "notes": "TUM TUM PINK BEEJA",
            "media": null
      },
      {
            "id": "tx_hist_261",
            "date": "2026-06-13",
            "particularId": "part_7",
            "categoryId": "cat_15",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "FRUITS",
            "media": null
      },
      {
            "id": "tx_hist_262",
            "date": "2026-06-13",
            "particularId": "part_3",
            "categoryId": "cat_18",
            "personName": "N/A",
            "amount": 180000,
            "paymentMode": "Cash",
            "notes": "SHOBA BEMBALGI",
            "media": null
      },
      {
            "id": "tx_hist_251",
            "date": "2026-06-12",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "DRIVER",
            "media": null
      },
      {
            "id": "tx_hist_252",
            "date": "2026-06-12",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "MONAPPA KAMBAR",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_253",
            "date": "2026-06-12",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "RAMALU HADPAD",
            "amount": 19700,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_254",
            "date": "2026-06-12",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "DIESEL",
            "amount": 4250,
            "paymentMode": "Cash",
            "notes": "SOWING",
            "media": null
      },
      {
            "id": "tx_hist_255",
            "date": "2026-06-12",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHANKAPPA MALAGI",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_256",
            "date": "2026-06-12",
            "particularId": "part_7",
            "categoryId": "cat_29",
            "personName": "N/A",
            "amount": 456,
            "paymentMode": "Cash",
            "notes": "JIO FIBER",
            "media": null
      },
      {
            "id": "tx_hist_257",
            "date": "2026-06-12",
            "particularId": "part_1",
            "categoryId": "cat_11",
            "personName": "N/A",
            "amount": 1150,
            "paymentMode": "Cash",
            "notes": "GOWCHO",
            "media": null
      },
      {
            "id": "tx_hist_316",
            "date": "2026-06-12",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 350,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_245",
            "date": "2026-06-11",
            "particularId": "part_7",
            "categoryId": "cat_15",
            "personName": "N/A",
            "amount": 12000,
            "paymentMode": "Cash",
            "notes": "MONTHLY EXPENCES",
            "media": null
      },
      {
            "id": "tx_hist_246",
            "date": "2026-06-11",
            "particularId": "part_7",
            "categoryId": "cat_43",
            "personName": "N/A",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "BASAWA",
            "media": null
      },
      {
            "id": "tx_hist_247",
            "date": "2026-06-11",
            "particularId": "part_7",
            "categoryId": "cat_43",
            "personName": "N/A",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "CARRET LANE",
            "media": null
      },
      {
            "id": "tx_hist_248",
            "date": "2026-06-11",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 2400,
            "paymentMode": "Cash",
            "notes": "SHOPPING",
            "media": null
      },
      {
            "id": "tx_hist_249",
            "date": "2026-06-11",
            "particularId": "part_6",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 15000,
            "paymentMode": "Cash",
            "notes": "LICENCE RENEWAL",
            "media": null
      },
      {
            "id": "tx_hist_250",
            "date": "2026-06-11",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "N/A",
            "amount": 6694,
            "paymentMode": "Cash",
            "notes": "BMP",
            "media": null
      },
      {
            "id": "tx_hist_315",
            "date": "2026-06-10",
            "particularId": "part_1",
            "categoryId": "cat_11",
            "personName": "N/A",
            "amount": 1200,
            "paymentMode": "Cash",
            "notes": "GOUCHO",
            "media": null
      },
      {
            "id": "tx_hist_235",
            "date": "2026-06-08",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHARNU POST",
            "amount": 20000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_236",
            "date": "2026-06-08",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "JAGU TENT HOUSE",
            "amount": 28800,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_237",
            "date": "2026-06-08",
            "particularId": "part_3",
            "categoryId": "cat_31",
            "personName": "MOUNESHWAR FERTILIZER",
            "amount": 100000,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_238",
            "date": "2026-06-08",
            "particularId": "part_7",
            "categoryId": "cat_53",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Online",
            "notes": "ADVOCATE",
            "media": null
      },
      {
            "id": "tx_hist_239",
            "date": "2026-06-08",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "RUDRAPPA KATTIMANI",
            "amount": 33600,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_240",
            "date": "2026-06-08",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHANKAPPA MALAGI",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_241",
            "date": "2026-06-08",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 1990,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_242",
            "date": "2026-06-08",
            "particularId": "part_1",
            "categoryId": "cat_34",
            "personName": "MALLAPPA BYADER",
            "amount": 150000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_243",
            "date": "2026-06-08",
            "particularId": "part_1",
            "categoryId": "cat_34",
            "personName": "JAGAPPA MARENNA",
            "amount": 100000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_244",
            "date": "2026-06-08",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHANKREPPA JAMADAR",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_311",
            "date": "2026-06-08",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 4030,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_312",
            "date": "2026-06-08",
            "particularId": "part_3",
            "categoryId": "cat_31",
            "personName": "MOUNESHWAR FERTILIZER",
            "amount": 100000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_313",
            "date": "2026-06-08",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 1996,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_314",
            "date": "2026-06-08",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHANKAPPA MALAGI",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_232",
            "date": "2026-06-06",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "BMPATIL",
            "amount": 6000,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_233",
            "date": "2026-06-06",
            "particularId": "part_6",
            "categoryId": "cat_19",
            "personName": "HANMANTH RAO",
            "amount": 35000,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_234",
            "date": "2026-06-06",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_309",
            "date": "2026-06-06",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_310",
            "date": "2026-06-06",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "UDAY KUMAR",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_230",
            "date": "2026-06-05",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_231",
            "date": "2026-06-05",
            "particularId": "part_5",
            "categoryId": "cat_51",
            "personName": "N/A",
            "amount": 16650,
            "paymentMode": "Online",
            "notes": "GAZIPUR HOUSE",
            "media": null
      },
      {
            "id": "tx_hist_308",
            "date": "2026-06-05",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 1580,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_226",
            "date": "2026-06-04",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "FOOD",
            "media": null
      },
      {
            "id": "tx_hist_227",
            "date": "2026-06-04",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SIDDAPPA BELKOTI",
            "amount": 20000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_228",
            "date": "2026-06-04",
            "particularId": "part_1",
            "categoryId": "cat_10",
            "personName": "N/A",
            "amount": 1500,
            "paymentMode": "Cash",
            "notes": "NURUG",
            "media": null
      },
      {
            "id": "tx_hist_229",
            "date": "2026-06-04",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 4500,
            "paymentMode": "Online",
            "notes": "SOWING",
            "media": null
      },
      {
            "id": "tx_hist_224",
            "date": "2026-06-03",
            "particularId": "part_7",
            "categoryId": "cat_5",
            "personName": "N/A",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "HARKUD SWAMY",
            "media": null
      },
      {
            "id": "tx_hist_225",
            "date": "2026-06-03",
            "particularId": "part_7",
            "categoryId": "cat_14",
            "personName": "N/A",
            "amount": 200,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_220",
            "date": "2026-06-02",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 4300,
            "paymentMode": "Cash",
            "notes": "DIESEL SOWING",
            "media": null
      },
      {
            "id": "tx_hist_221",
            "date": "2026-06-02",
            "particularId": "part_5",
            "categoryId": "cat_18",
            "personName": "N/A",
            "amount": 7500,
            "paymentMode": "Cash",
            "notes": "SNPATIL",
            "media": null
      },
      {
            "id": "tx_hist_222",
            "date": "2026-06-02",
            "particularId": "part_7",
            "categoryId": "cat_15",
            "personName": "N/A",
            "amount": 20000,
            "paymentMode": "Cash",
            "notes": "MONTHLY EXPENCES",
            "media": null
      },
      {
            "id": "tx_hist_223",
            "date": "2026-06-02",
            "particularId": "part_7",
            "categoryId": "cat_14",
            "personName": "N/A",
            "amount": 300,
            "paymentMode": "Cash",
            "notes": "BHARAT PRIDE",
            "media": null
      },
      {
            "id": "tx_hist_307",
            "date": "2026-06-02",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "UDAY KUMAR",
            "amount": 14300,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_218",
            "date": "2026-06-01",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 6500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_219",
            "date": "2026-06-01",
            "particularId": "part_1",
            "categoryId": "cat_34",
            "personName": "JAGAPPA MARENNA",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_305",
            "date": "2026-06-01",
            "particularId": "part_1",
            "categoryId": "cat_11",
            "personName": "N/A",
            "amount": 4500,
            "paymentMode": "Cash",
            "notes": "GOUCHO",
            "media": null
      },
      {
            "id": "tx_hist_306",
            "date": "2026-06-01",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "WHITE CEMENT",
            "media": null
      },
      {
            "id": "tx_hist_203",
            "date": "2026-05-30",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 14140,
            "paymentMode": "Cash",
            "notes": "ROOF MAINTANANCE",
            "media": null
      },
      {
            "id": "tx_hist_204",
            "date": "2026-05-30",
            "particularId": "part_6",
            "categoryId": "cat_53",
            "personName": "N/A",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "MADIVAL",
            "media": null
      },
      {
            "id": "tx_hist_205",
            "date": "2026-05-30",
            "particularId": "part_6",
            "categoryId": "cat_37",
            "personName": "N/A",
            "amount": 200,
            "paymentMode": "Cash",
            "notes": "DRIVER",
            "media": null
      },
      {
            "id": "tx_hist_206",
            "date": "2026-05-30",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 4000,
            "paymentMode": "Cash",
            "notes": "TOOR DAL",
            "media": null
      },
      {
            "id": "tx_hist_207",
            "date": "2026-05-30",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 1500,
            "paymentMode": "Cash",
            "notes": "ROOF MAINTANANCE",
            "media": null
      },
      {
            "id": "tx_hist_208",
            "date": "2026-05-30",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 700,
            "paymentMode": "Cash",
            "notes": "FOOD",
            "media": null
      },
      {
            "id": "tx_hist_209",
            "date": "2026-05-30",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "JAGU TENT HOUSE",
            "amount": 50000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_210",
            "date": "2026-05-30",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "NAGU GIRMAL",
            "amount": 12500,
            "paymentMode": "Cash",
            "notes": "MOONG BEEJA",
            "media": null
      },
      {
            "id": "tx_hist_211",
            "date": "2026-05-30",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "HASHANNA PUJARI",
            "amount": 80000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_212",
            "date": "2026-05-30",
            "particularId": "part_7",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 1200,
            "paymentMode": "Cash",
            "notes": "ROOF MAINTANANCE",
            "media": null
      },
      {
            "id": "tx_hist_213",
            "date": "2026-05-27",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "ANIL PUJARI",
            "amount": 50000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_214",
            "date": "2026-05-27",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "MEHBOOBSAAB",
            "amount": 15000,
            "paymentMode": "Cash",
            "notes": "DAP",
            "media": null
      },
      {
            "id": "tx_hist_215",
            "date": "2026-05-27",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "JAGU SHETTY",
            "amount": 3500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_194",
            "date": "2026-05-26",
            "particularId": "part_7",
            "categoryId": "cat_9",
            "personName": "N/A",
            "amount": 8450,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_195",
            "date": "2026-05-26",
            "particularId": "part_7",
            "categoryId": "cat_9",
            "personName": "N/A",
            "amount": 69000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_196",
            "date": "2026-05-26",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 300,
            "paymentMode": "Cash",
            "notes": "PETROL",
            "media": null
      },
      {
            "id": "tx_hist_197",
            "date": "2026-05-26",
            "particularId": "part_7",
            "categoryId": "cat_53",
            "personName": "N/A",
            "amount": 3200,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_198",
            "date": "2026-05-26",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "ROOF MAINTANANCE",
            "media": null
      },
      {
            "id": "tx_hist_199",
            "date": "2026-05-26",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "AKANKSHA",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_200",
            "date": "2026-05-26",
            "particularId": "part_2",
            "categoryId": "cat_31",
            "personName": "N/A",
            "amount": 80000,
            "paymentMode": "Cash",
            "notes": "PAKEERAPPA",
            "media": null
      },
      {
            "id": "tx_hist_201",
            "date": "2026-05-26",
            "particularId": "part_7",
            "categoryId": "cat_53",
            "personName": "N/A",
            "amount": 1350,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_202",
            "date": "2026-05-26",
            "particularId": "part_7",
            "categoryId": "cat_29",
            "personName": "N/A",
            "amount": 199,
            "paymentMode": "Cash",
            "notes": "ASP AIRTEL",
            "media": null
      },
      {
            "id": "tx_hist_192",
            "date": "2026-05-25",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "JAGU TENT HOUSE",
            "amount": 100317,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_193",
            "date": "2026-05-25",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "GUNDAPPA GIRMAL",
            "amount": 76000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_191",
            "date": "2026-05-24",
            "particularId": "part_7",
            "categoryId": "cat_43",
            "personName": "N/A",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "BASAVA",
            "media": null
      },
      {
            "id": "tx_hist_189",
            "date": "2026-05-23",
            "particularId": "part_7",
            "categoryId": "cat_3",
            "personName": "N/A",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "UDGIR",
            "media": null
      },
      {
            "id": "tx_hist_190",
            "date": "2026-05-23",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 7000,
            "paymentMode": "Cash",
            "notes": "ROOF MAINTANANCE",
            "media": null
      },
      {
            "id": "tx_hist_187",
            "date": "2026-05-22",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "BASWARAJ GIRMAL (GUNT)",
            "amount": 550000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_188",
            "date": "2026-05-22",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "BASWARAJ SHARNAIYA",
            "amount": 350000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_181",
            "date": "2026-05-21",
            "particularId": "part_1",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 5300,
            "paymentMode": "Cash",
            "notes": "RADIATOR",
            "media": null
      },
      {
            "id": "tx_hist_182",
            "date": "2026-05-21",
            "particularId": "part_6",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 8000,
            "paymentMode": "Cash",
            "notes": "LICENSE RENEWAL",
            "media": null
      },
      {
            "id": "tx_hist_183",
            "date": "2026-05-21",
            "particularId": "part_6",
            "categoryId": "cat_37",
            "personName": "N/A",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "CHANNU",
            "media": null
      },
      {
            "id": "tx_hist_184",
            "date": "2026-05-21",
            "particularId": "part_7",
            "categoryId": "cat_29",
            "personName": "N/A",
            "amount": 199,
            "paymentMode": "Cash",
            "notes": "RECHARGE",
            "media": null
      },
      {
            "id": "tx_hist_185",
            "date": "2026-05-21",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 378,
            "paymentMode": "Cash",
            "notes": "FOOD",
            "media": null
      },
      {
            "id": "tx_hist_186",
            "date": "2026-05-21",
            "particularId": "part_6",
            "categoryId": "cat_19",
            "personName": "HANMANTH RAO",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_216",
            "date": "2026-05-20",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "RAJU MADIVAL",
            "amount": 20000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_179",
            "date": "2026-05-19",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 750,
            "paymentMode": "Cash",
            "notes": "BREAKFAST",
            "media": null
      },
      {
            "id": "tx_hist_180",
            "date": "2026-05-19",
            "particularId": "part_1",
            "categoryId": "cat_34",
            "personName": "JAGAPPA MARENNA",
            "amount": 12000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_175",
            "date": "2026-05-18",
            "particularId": "part_1",
            "categoryId": "cat_34",
            "personName": "MALLAPPA BYADER",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_176",
            "date": "2026-05-18",
            "particularId": "part_1",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 300,
            "paymentMode": "Cash",
            "notes": "TRACTOR REPAIR",
            "media": null
      },
      {
            "id": "tx_hist_177",
            "date": "2026-05-18",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 19600,
            "paymentMode": "Cash",
            "notes": "ROOF MAINTANANCE",
            "media": null
      },
      {
            "id": "tx_hist_178",
            "date": "2026-05-18",
            "particularId": "part_3",
            "categoryId": "cat_22",
            "personName": "GUNDAPPA GIRMAL",
            "amount": 140000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_217",
            "date": "2026-05-18",
            "particularId": "part_3",
            "categoryId": "cat_31",
            "personName": "MOUNESHWAR FERTILIZER",
            "amount": 44900,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_169",
            "date": "2026-05-17",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "ROOF MAINTANANCE",
            "media": null
      },
      {
            "id": "tx_hist_170",
            "date": "2026-05-17",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "JAGU SHETTY",
            "amount": 16443,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_171",
            "date": "2026-05-17",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "AKSHAY SHETTY",
            "amount": 32871,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_172",
            "date": "2026-05-17",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "TIPPANNA  M",
            "amount": 87800,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_173",
            "date": "2026-05-17",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "MONAPPA KAMBAR",
            "amount": 900,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_174",
            "date": "2026-05-17",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 4000,
            "paymentMode": "Cash",
            "notes": "KIA PETROL",
            "media": null
      },
      {
            "id": "tx_hist_154",
            "date": "2026-05-16",
            "particularId": "part_6",
            "categoryId": "cat_37",
            "personName": "N/A",
            "amount": 3700,
            "paymentMode": "Cash",
            "notes": "SEDAM TRIP",
            "media": null
      },
      {
            "id": "tx_hist_167",
            "date": "2026-05-16",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 600,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_168",
            "date": "2026-05-16",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "N/A",
            "amount": 775,
            "paymentMode": "Cash",
            "notes": "PILES",
            "media": null
      },
      {
            "id": "tx_hist_153",
            "date": "2026-05-15",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "MARTHAND PUJARI",
            "amount": 194000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_164",
            "date": "2026-05-15",
            "particularId": "part_1",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 11500,
            "paymentMode": "Cash",
            "notes": "TRACTOR INSURANCE",
            "media": null
      },
      {
            "id": "tx_hist_165",
            "date": "2026-05-15",
            "particularId": "part_6",
            "categoryId": "cat_4",
            "personName": "N/A",
            "amount": 41500,
            "paymentMode": "Cash",
            "notes": "GAJRE PAYMENT",
            "media": null
      },
      {
            "id": "tx_hist_166",
            "date": "2026-05-15",
            "particularId": "part_6",
            "categoryId": "cat_1",
            "personName": "SIDDU GOWDA MARTUR",
            "amount": 300000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_152",
            "date": "2026-05-14",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "BASWARAJ DEVAR",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_156",
            "date": "2026-05-14",
            "particularId": "part_1",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 800,
            "paymentMode": "Cash",
            "notes": "CARPENTER",
            "media": null
      },
      {
            "id": "tx_hist_157",
            "date": "2026-05-14",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "MALLAPPA DEBBI",
            "amount": 50000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_158",
            "date": "2026-05-14",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "NAGAPPA SALALLI",
            "amount": 31000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_159",
            "date": "2026-05-14",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "KIA PETROL",
            "media": null
      },
      {
            "id": "tx_hist_160",
            "date": "2026-05-14",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "FOOD",
            "media": null
      },
      {
            "id": "tx_hist_161",
            "date": "2026-05-14",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "N/A",
            "amount": 350,
            "paymentMode": "Cash",
            "notes": "PILES",
            "media": null
      },
      {
            "id": "tx_hist_162",
            "date": "2026-05-14",
            "particularId": "part_7",
            "categoryId": "cat_53",
            "personName": "N/A",
            "amount": 835,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_163",
            "date": "2026-05-14",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "SANGAPPA KONK",
            "amount": 42500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_151",
            "date": "2026-05-13",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "BASWARAJ DEVAR",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_155",
            "date": "2026-05-13",
            "particularId": "part_3",
            "categoryId": "cat_19",
            "personName": "JAGUSWAMY",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_148",
            "date": "2026-05-12",
            "particularId": "part_1",
            "categoryId": "cat_34",
            "personName": "MALLAPPA BYADER",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_149",
            "date": "2026-05-12",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "PEERAPPA DEBBI KONK",
            "amount": 3600,
            "paymentMode": "Cash",
            "notes": "BALANCE PATTI",
            "media": null
      },
      {
            "id": "tx_hist_150",
            "date": "2026-05-12",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 1100,
            "paymentMode": "Cash",
            "notes": "MOTOR REPAI &OTHER",
            "media": null
      },
      {
            "id": "tx_hist_136",
            "date": "2026-05-11",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "BMPATIL",
            "amount": 8000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_137",
            "date": "2026-05-11",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "2ND TIME GALAY",
            "media": null
      },
      {
            "id": "tx_hist_138",
            "date": "2026-05-11",
            "particularId": "part_7",
            "categoryId": "cat_14",
            "personName": "N/A",
            "amount": 600,
            "paymentMode": "Cash",
            "notes": "AYARI",
            "media": null
      },
      {
            "id": "tx_hist_139",
            "date": "2026-05-11",
            "particularId": "part_7",
            "categoryId": "cat_38",
            "personName": "N/A",
            "amount": 4500,
            "paymentMode": "Cash",
            "notes": "UDGIR CAR RENT",
            "media": null
      },
      {
            "id": "tx_hist_140",
            "date": "2026-05-11",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "MEHBOOBSAAB",
            "amount": 15000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_141",
            "date": "2026-05-11",
            "particularId": "part_2",
            "categoryId": "cat_53",
            "personName": "N/A",
            "amount": 300,
            "paymentMode": "Cash",
            "notes": "PAKEERAPPA",
            "media": null
      },
      {
            "id": "tx_hist_142",
            "date": "2026-05-11",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 1500,
            "paymentMode": "Cash",
            "notes": "FAN REPAIRING",
            "media": null
      },
      {
            "id": "tx_hist_143",
            "date": "2026-05-11",
            "particularId": "part_7",
            "categoryId": "cat_5",
            "personName": "N/A",
            "amount": 2500,
            "paymentMode": "Cash",
            "notes": "BALAJI TEMPLE",
            "media": null
      },
      {
            "id": "tx_hist_144",
            "date": "2026-05-11",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "FOOD",
            "media": null
      },
      {
            "id": "tx_hist_145",
            "date": "2026-05-11",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "BASWARAJ DEVAR",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_146",
            "date": "2026-05-11",
            "particularId": "part_7",
            "categoryId": "cat_5",
            "personName": "N/A",
            "amount": 2500,
            "paymentMode": "Cash",
            "notes": "BALAJI TEMPLE",
            "media": null
      },
      {
            "id": "tx_hist_147",
            "date": "2026-05-11",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "SEDAM FOOD",
            "media": null
      },
      {
            "id": "tx_hist_129",
            "date": "2026-05-10",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "N/A",
            "amount": 5800,
            "paymentMode": "Cash",
            "notes": "ROOF PAINT",
            "media": null
      },
      {
            "id": "tx_hist_130",
            "date": "2026-05-10",
            "particularId": "part_6",
            "categoryId": "cat_37",
            "personName": "DIESEL",
            "amount": 4350,
            "paymentMode": "Cash",
            "notes": "TRACTOR SEDAM TRIP",
            "media": null
      },
      {
            "id": "tx_hist_131",
            "date": "2026-05-10",
            "particularId": "part_1",
            "categoryId": "cat_31",
            "personName": "N/A",
            "amount": 600,
            "paymentMode": "Cash",
            "notes": "GALAY EES",
            "media": null
      },
      {
            "id": "tx_hist_132",
            "date": "2026-05-10",
            "particularId": "part_3",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 650,
            "paymentMode": "Cash",
            "notes": "CAR SHADE",
            "media": null
      },
      {
            "id": "tx_hist_133",
            "date": "2026-05-10",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 750,
            "paymentMode": "Cash",
            "notes": "COCNUT WATER",
            "media": null
      },
      {
            "id": "tx_hist_134",
            "date": "2026-05-10",
            "particularId": "part_1",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 350,
            "paymentMode": "Cash",
            "notes": "DOG MEDICINE",
            "media": null
      },
      {
            "id": "tx_hist_135",
            "date": "2026-05-10",
            "particularId": "part_1",
            "categoryId": "cat_24",
            "personName": "N/A",
            "amount": 1500,
            "paymentMode": "Cash",
            "notes": "TBPUMP",
            "media": null
      },
      {
            "id": "tx_hist_125",
            "date": "2026-05-09",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 1200,
            "paymentMode": "Online",
            "notes": "SMP",
            "media": null
      },
      {
            "id": "tx_hist_126",
            "date": "2026-05-09",
            "particularId": "part_7",
            "categoryId": "cat_43",
            "personName": "ONLINE",
            "amount": 10000,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_127",
            "date": "2026-05-09",
            "particularId": "part_7",
            "categoryId": "cat_42",
            "personName": "ONLINE",
            "amount": 4000,
            "paymentMode": "Online",
            "notes": "AKANKSHA",
            "media": null
      },
      {
            "id": "tx_hist_128",
            "date": "2026-05-09",
            "particularId": "part_7",
            "categoryId": "cat_15",
            "personName": "ONLINE",
            "amount": 5000,
            "paymentMode": "Online",
            "notes": "LIGHT BILL",
            "media": null
      },
      {
            "id": "tx_hist_124",
            "date": "2026-05-08",
            "particularId": "part_7",
            "categoryId": "cat_14",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "RGPATIL",
            "media": null
      },
      {
            "id": "tx_hist_123",
            "date": "2026-05-07",
            "particularId": "part_6",
            "categoryId": "cat_19",
            "personName": "HANMANTH RAO",
            "amount": 6000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_116",
            "date": "2026-05-06",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Online",
            "notes": "SMP PILES MEDICINE",
            "media": null
      },
      {
            "id": "tx_hist_117",
            "date": "2026-05-06",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 8094,
            "paymentMode": "Online",
            "notes": "CC BILL PAYMENT",
            "media": null
      },
      {
            "id": "tx_hist_118",
            "date": "2026-05-06",
            "particularId": "part_7",
            "categoryId": "cat_29",
            "personName": "N/A",
            "amount": 349,
            "paymentMode": "Online",
            "notes": "AKANKSHA RECHARGE",
            "media": null
      },
      {
            "id": "tx_hist_119",
            "date": "2026-05-06",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "N/A",
            "amount": 7900,
            "paymentMode": "Online",
            "notes": "BMP MEDICINE",
            "media": null
      },
      {
            "id": "tx_hist_120",
            "date": "2026-05-06",
            "particularId": "part_7",
            "categoryId": "cat_18",
            "personName": "N/A",
            "amount": 7500,
            "paymentMode": "Online",
            "notes": "SNPATIL",
            "media": null
      },
      {
            "id": "tx_hist_121",
            "date": "2026-05-06",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Online",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_122",
            "date": "2026-05-06",
            "particularId": "part_5",
            "categoryId": "cat_22",
            "personName": "N/A",
            "amount": 96000,
            "paymentMode": "Online",
            "notes": "ICICI",
            "media": null
      },
      {
            "id": "tx_hist_110",
            "date": "2026-05-02",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "BANGLORE TRIP",
            "media": null
      },
      {
            "id": "tx_hist_111",
            "date": "2026-05-02",
            "particularId": "part_5",
            "categoryId": "cat_42",
            "personName": "N/A",
            "amount": 500000,
            "paymentMode": "Cash",
            "notes": "SATISH NAIK",
            "media": null
      },
      {
            "id": "tx_hist_112",
            "date": "2026-05-02",
            "particularId": "part_5",
            "categoryId": "cat_18",
            "personName": "N/A",
            "amount": 480000,
            "paymentMode": "Cash",
            "notes": "SATISH NAIK",
            "media": null
      },
      {
            "id": "tx_hist_113",
            "date": "2026-05-02",
            "particularId": "part_7",
            "categoryId": "cat_14",
            "personName": "N/A",
            "amount": 20000,
            "paymentMode": "Cash",
            "notes": "UDGIR AYARI",
            "media": null
      },
      {
            "id": "tx_hist_114",
            "date": "2026-05-02",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "UDGIR",
            "media": null
      },
      {
            "id": "tx_hist_115",
            "date": "2026-05-02",
            "particularId": "part_7",
            "categoryId": "cat_3",
            "personName": "N/A",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "PERSONAL UDGIR",
            "media": null
      },
      {
            "id": "tx_hist_105",
            "date": "2026-05-01",
            "particularId": "part_7",
            "categoryId": "cat_15",
            "personName": "N/A",
            "amount": 15000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_106",
            "date": "2026-05-01",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "ANIL PUJARI",
            "amount": 150000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_107",
            "date": "2026-05-01",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "JAGU SHETTY",
            "amount": 25900,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_108",
            "date": "2026-05-01",
            "particularId": "part_1",
            "categoryId": "cat_41",
            "personName": "N/A",
            "amount": 200000,
            "paymentMode": "Cash",
            "notes": "DANDER HOLA",
            "media": null
      },
      {
            "id": "tx_hist_109",
            "date": "2026-05-01",
            "particularId": "part_1",
            "categoryId": "cat_41",
            "personName": "KHYALAPPA",
            "amount": 60000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_100",
            "date": "2026-04-28",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 1300,
            "paymentMode": "Cash",
            "notes": "MANGO",
            "media": null
      },
      {
            "id": "tx_hist_101",
            "date": "2026-04-28",
            "particularId": "part_7",
            "categoryId": "cat_38",
            "personName": "N/A",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "AYUSH BANGLORE",
            "media": null
      },
      {
            "id": "tx_hist_102",
            "date": "2026-04-28",
            "particularId": "part_7",
            "categoryId": "cat_14",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "AYUSH FRIEND",
            "media": null
      },
      {
            "id": "tx_hist_103",
            "date": "2026-04-28",
            "particularId": "part_7",
            "categoryId": "cat_14",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "KASHAPPA MADIVAL",
            "media": null
      },
      {
            "id": "tx_hist_104",
            "date": "2026-04-28",
            "particularId": "part_7",
            "categoryId": "cat_15",
            "personName": "AKANKSHA",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_94",
            "date": "2026-04-27",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "DIESEL",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "KOIL BALILAK",
            "media": null
      },
      {
            "id": "tx_hist_95",
            "date": "2026-04-27",
            "particularId": "part_4",
            "categoryId": "cat_1",
            "personName": "NAGU GIRMAL",
            "amount": 14500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_96",
            "date": "2026-04-27",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "KARIYAPPA",
            "amount": 100000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_97",
            "date": "2026-04-27",
            "particularId": "part_3",
            "categoryId": "cat_45",
            "personName": "N/A",
            "amount": 22630,
            "paymentMode": "Cash",
            "notes": "MANU MADIVAL",
            "media": null
      },
      {
            "id": "tx_hist_98",
            "date": "2026-04-27",
            "particularId": "part_7",
            "categoryId": "cat_14",
            "personName": "N/A",
            "amount": 1500,
            "paymentMode": "Cash",
            "notes": "AYARI BMP",
            "media": null
      },
      {
            "id": "tx_hist_99",
            "date": "2026-04-27",
            "particularId": "part_1",
            "categoryId": "cat_23",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "JHANNI",
            "media": null
      },
      {
            "id": "tx_hist_91",
            "date": "2026-04-25",
            "particularId": "part_4",
            "categoryId": "cat_1",
            "personName": "NAGU GIRMAL",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_92",
            "date": "2026-04-25",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "BMPATIL",
            "amount": 300,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_93",
            "date": "2026-04-25",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 600,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_85",
            "date": "2026-04-22",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHANKREPPA PUJARI",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_86",
            "date": "2026-04-22",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 200,
            "paymentMode": "Cash",
            "notes": "TVS",
            "media": null
      },
      {
            "id": "tx_hist_87",
            "date": "2026-04-22",
            "particularId": "part_7",
            "categoryId": "cat_15",
            "personName": "N/A",
            "amount": 150,
            "paymentMode": "Cash",
            "notes": "ISTRI",
            "media": null
      },
      {
            "id": "tx_hist_88",
            "date": "2026-04-22",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 100,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_89",
            "date": "2026-04-22",
            "particularId": "part_6",
            "categoryId": "cat_19",
            "personName": "HANMANTH RAO",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "BARDAN",
            "media": null
      },
      {
            "id": "tx_hist_90",
            "date": "2026-04-22",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "MEHBOOBSAAB",
            "amount": 160000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_83",
            "date": "2026-04-21",
            "particularId": "part_1",
            "categoryId": "cat_34",
            "personName": "MALLAPPA BYADER",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_84",
            "date": "2026-04-21",
            "particularId": "part_1",
            "categoryId": "cat_34",
            "personName": "CHANDAPPA DRIVER",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_82",
            "date": "2026-04-20",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "STUTI",
            "amount": 8150,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_81",
            "date": "2026-04-19",
            "particularId": "part_7",
            "categoryId": "cat_3",
            "personName": "N/A",
            "amount": 21455,
            "paymentMode": "Cash",
            "notes": "MANGALSUREA",
            "media": null
      },
      {
            "id": "tx_hist_77",
            "date": "2026-04-17",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "N/A",
            "amount": 4000,
            "paymentMode": "Cash",
            "notes": "KIA PETROL",
            "media": null
      },
      {
            "id": "tx_hist_78",
            "date": "2026-04-17",
            "particularId": "part_7",
            "categoryId": "cat_43",
            "personName": "N/A",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_79",
            "date": "2026-04-17",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 750,
            "paymentMode": "Cash",
            "notes": "MANGO",
            "media": null
      },
      {
            "id": "tx_hist_80",
            "date": "2026-04-17",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 200,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_74",
            "date": "2026-04-16",
            "particularId": "part_4",
            "categoryId": "cat_1",
            "personName": "N/A",
            "amount": 21000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_75",
            "date": "2026-04-16",
            "particularId": "part_1",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 600,
            "paymentMode": "Cash",
            "notes": "UNLOADING",
            "media": null
      },
      {
            "id": "tx_hist_76",
            "date": "2026-04-16",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 200,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_71",
            "date": "2026-04-15",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 520,
            "paymentMode": "Cash",
            "notes": "FRUITS",
            "media": null
      },
      {
            "id": "tx_hist_72",
            "date": "2026-04-15",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 200,
            "paymentMode": "Cash",
            "notes": "TEA",
            "media": null
      },
      {
            "id": "tx_hist_73",
            "date": "2026-04-15",
            "particularId": "part_4",
            "categoryId": "cat_1",
            "personName": "N/A",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_66",
            "date": "2026-04-14",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "N/A",
            "amount": 700,
            "paymentMode": "Cash",
            "notes": "PILES",
            "media": null
      },
      {
            "id": "tx_hist_67",
            "date": "2026-04-14",
            "particularId": "part_7",
            "categoryId": "cat_38",
            "personName": "N/A",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "BANGLORE TICKET",
            "media": null
      },
      {
            "id": "tx_hist_68",
            "date": "2026-04-14",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "DIESEL",
            "amount": 2000,
            "paymentMode": "Cash",
            "notes": "BG HOLA",
            "media": null
      },
      {
            "id": "tx_hist_69",
            "date": "2026-04-14",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "DIESEL",
            "amount": 4000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_70",
            "date": "2026-04-14",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 510,
            "paymentMode": "Cash",
            "notes": "WADA PAV",
            "media": null
      },
      {
            "id": "tx_hist_61",
            "date": "2026-04-13",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "HASHANNA PUJARI",
            "amount": 120000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_62",
            "date": "2026-04-13",
            "particularId": "part_1",
            "categoryId": "cat_34",
            "personName": "MALLAPPA BYADER",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_63",
            "date": "2026-04-13",
            "particularId": "part_7",
            "categoryId": "cat_53",
            "personName": "N/A",
            "amount": 1700,
            "paymentMode": "Cash",
            "notes": "GUDI HOLA PANI",
            "media": null
      },
      {
            "id": "tx_hist_64",
            "date": "2026-04-13",
            "particularId": "part_4",
            "categoryId": "cat_1",
            "personName": "N/A",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_65",
            "date": "2026-04-13",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 200,
            "paymentMode": "Cash",
            "notes": "TEA",
            "media": null
      },
      {
            "id": "tx_hist_24",
            "date": "2026-04-11",
            "particularId": "part_7",
            "categoryId": "cat_14",
            "personName": "RAJU MADIVAL",
            "amount": 1100,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_25",
            "date": "2026-04-11",
            "particularId": "part_7",
            "categoryId": "cat_15",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "FRUITS",
            "media": null
      },
      {
            "id": "tx_hist_26",
            "date": "2026-04-11",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "CHANDAPPA DRIVER",
            "amount": 4000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_27",
            "date": "2026-04-11",
            "particularId": "part_7",
            "categoryId": "cat_13",
            "personName": "GPAY",
            "amount": 4000,
            "paymentMode": "Cash",
            "notes": "KIA",
            "media": null
      },
      {
            "id": "tx_hist_28",
            "date": "2026-04-11",
            "particularId": "part_7",
            "categoryId": "cat_29",
            "personName": "GPAY",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "JIO FIBER",
            "media": null
      },
      {
            "id": "tx_hist_29",
            "date": "2026-04-11",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 950,
            "paymentMode": "Cash",
            "notes": "BASKIN & ROBINS",
            "media": null
      },
      {
            "id": "tx_hist_30",
            "date": "2026-04-11",
            "particularId": "part_6",
            "categoryId": "cat_19",
            "personName": "HANMANTH RAO",
            "amount": 8000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_31",
            "date": "2026-04-11",
            "particularId": "part_6",
            "categoryId": "cat_19",
            "personName": "HANMANTH RAO",
            "amount": 175000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_58",
            "date": "2026-04-11",
            "particularId": "part_8",
            "categoryId": "cat_27",
            "personName": "N/A",
            "amount": 22854,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_59",
            "date": "2026-04-11",
            "particularId": "part_8",
            "categoryId": "cat_27",
            "personName": "N/A",
            "amount": 132618,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_60",
            "date": "2026-04-11",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 264,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_51",
            "date": "2026-04-10",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "RAJSHEKHER MANKAR",
            "amount": 209107,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_52",
            "date": "2026-04-10",
            "particularId": "part_3",
            "categoryId": "cat_48",
            "personName": "SHANKAPPA MALAGI",
            "amount": 151147,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_53",
            "date": "2026-04-10",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "DIESEL",
            "amount": 4000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_54",
            "date": "2026-04-10",
            "particularId": "part_3",
            "categoryId": "cat_48",
            "personName": "BASWARAJ DEVAR",
            "amount": 3210,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_55",
            "date": "2026-04-10",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "NAGAPPA SALALLI",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_56",
            "date": "2026-04-10",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "BHEEMU (HUCH)",
            "amount": 17168,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_57",
            "date": "2026-04-10",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 400,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_49",
            "date": "2026-04-09",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 480,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_50",
            "date": "2026-04-09",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "DIESEL",
            "amount": 1500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_18",
            "date": "2026-04-08",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 700,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_19",
            "date": "2026-04-08",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "RAJU MADIVAL",
            "amount": 200000,
            "paymentMode": "Cash",
            "notes": "ICICI TO HDFC",
            "media": null
      },
      {
            "id": "tx_hist_20",
            "date": "2026-04-08",
            "particularId": "part_7",
            "categoryId": "cat_38",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "FAST TAG",
            "media": null
      },
      {
            "id": "tx_hist_21",
            "date": "2026-04-08",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "GPAY",
            "amount": 6320,
            "paymentMode": "Cash",
            "notes": "BMPATIL",
            "media": null
      },
      {
            "id": "tx_hist_22",
            "date": "2026-04-08",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "N/A",
            "amount": 280,
            "paymentMode": "Cash",
            "notes": "ESCOT",
            "media": null
      },
      {
            "id": "tx_hist_23",
            "date": "2026-04-08",
            "particularId": "part_1",
            "categoryId": "cat_21",
            "personName": "N/A",
            "amount": 1700,
            "paymentMode": "Cash",
            "notes": "SHANKER",
            "media": null
      },
      {
            "id": "tx_hist_48",
            "date": "2026-04-08",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 150,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_45",
            "date": "2026-04-07",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "N/A",
            "amount": 20000,
            "paymentMode": "Cash",
            "notes": "MALLIKARJUN SALALI",
            "media": null
      },
      {
            "id": "tx_hist_46",
            "date": "2026-04-07",
            "particularId": "part_3",
            "categoryId": "cat_30",
            "personName": "TUR",
            "amount": 2240,
            "paymentMode": "Cash",
            "notes": "32",
            "media": null
      },
      {
            "id": "tx_hist_47",
            "date": "2026-04-07",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 421,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_15",
            "date": "2026-04-06",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "N/A",
            "amount": 9820,
            "paymentMode": "Cash",
            "notes": "SHARDABAI SWAMY",
            "media": null
      },
      {
            "id": "tx_hist_16",
            "date": "2026-04-06",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "RAJSHEKHER MANKAR",
            "amount": 10000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_17",
            "date": "2026-04-06",
            "particularId": "part_7",
            "categoryId": "cat_12",
            "personName": "N/A",
            "amount": 200,
            "paymentMode": "Cash",
            "notes": "BREAK FAST",
            "media": null
      },
      {
            "id": "tx_hist_44",
            "date": "2026-04-06",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 350,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_6",
            "date": "2026-04-04",
            "particularId": "part_7",
            "categoryId": "cat_15",
            "personName": "N/A",
            "amount": 600,
            "paymentMode": "Cash",
            "notes": "FRUITS",
            "media": null
      },
      {
            "id": "tx_hist_7",
            "date": "2026-04-04",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "RAJSHEKHER MANKAR",
            "amount": 29500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_8",
            "date": "2026-04-04",
            "particularId": "part_7",
            "categoryId": "cat_9",
            "personName": "N/A",
            "amount": 950,
            "paymentMode": "Cash",
            "notes": "BOOKS FROM BLOSOM",
            "media": null
      },
      {
            "id": "tx_hist_9",
            "date": "2026-04-04",
            "particularId": "part_7",
            "categoryId": "cat_51",
            "personName": "N/A",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "TRUST",
            "media": null
      },
      {
            "id": "tx_hist_10",
            "date": "2026-04-04",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "HASHANNA PUJARI",
            "amount": 12000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_11",
            "date": "2026-04-04",
            "particularId": "part_7",
            "categoryId": "cat_52",
            "personName": "NAGU GIRMAL",
            "amount": 20000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_12",
            "date": "2026-04-04",
            "particularId": "part_1",
            "categoryId": "cat_13",
            "personName": "DIESEL",
            "amount": 4500,
            "paymentMode": "Cash",
            "notes": "DANDER HOLA",
            "media": null
      },
      {
            "id": "tx_hist_13",
            "date": "2026-04-04",
            "particularId": "part_1",
            "categoryId": "cat_31",
            "personName": "N/A",
            "amount": 1200,
            "paymentMode": "Cash",
            "notes": "SEED BAGS",
            "media": null
      },
      {
            "id": "tx_hist_14",
            "date": "2026-04-04",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "HASHANNA PUJARI",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_39",
            "date": "2026-04-04",
            "particularId": "part_3",
            "categoryId": "cat_48",
            "personName": "N/A",
            "amount": 5500,
            "paymentMode": "Cash",
            "notes": "RADHABAI",
            "media": null
      },
      {
            "id": "tx_hist_40",
            "date": "2026-04-04",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "N/A",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "RADHABAI",
            "media": null
      },
      {
            "id": "tx_hist_41",
            "date": "2026-04-04",
            "particularId": "part_3",
            "categoryId": "cat_30",
            "personName": "TUR",
            "amount": 1512,
            "paymentMode": "Cash",
            "notes": "21",
            "media": null
      },
      {
            "id": "tx_hist_42",
            "date": "2026-04-04",
            "particularId": "part_3",
            "categoryId": "cat_53",
            "personName": "N/A",
            "amount": 1321,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_43",
            "date": "2026-04-04",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 310,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_36",
            "date": "2026-04-03",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "RAJSHEKHER MANKAR",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_37",
            "date": "2026-04-03",
            "particularId": "part_3",
            "categoryId": "cat_30",
            "personName": "TUR",
            "amount": 2442,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_38",
            "date": "2026-04-03",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_1",
            "date": "2026-04-01",
            "particularId": "part_1",
            "categoryId": "cat_1",
            "personName": "N/A",
            "amount": 31000,
            "paymentMode": "Cash",
            "notes": "DANDER HOLA",
            "media": null
      },
      {
            "id": "tx_hist_2",
            "date": "2026-04-01",
            "particularId": "part_7",
            "categoryId": "cat_25",
            "personName": "N/A",
            "amount": 200,
            "paymentMode": "Cash",
            "notes": "ESCOT",
            "media": null
      },
      {
            "id": "tx_hist_3",
            "date": "2026-04-01",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "ADV NASTA",
            "media": null
      },
      {
            "id": "tx_hist_4",
            "date": "2026-04-01",
            "particularId": "part_7",
            "categoryId": "cat_15",
            "personName": "AKANKSHA",
            "amount": 9000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_5",
            "date": "2026-04-01",
            "particularId": "part_7",
            "categoryId": "cat_26",
            "personName": "BMPATIL",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_32",
            "date": "2026-04-01",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "JAGU TENT HOUSE",
            "amount": 50000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_33",
            "date": "2026-04-01",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "MONAPPA KAMBAR",
            "amount": 1000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_34",
            "date": "2026-04-01",
            "particularId": "part_3",
            "categoryId": "cat_30",
            "personName": "TUR",
            "amount": 900,
            "paymentMode": "Cash",
            "notes": "12",
            "media": null
      },
      {
            "id": "tx_hist_35",
            "date": "2026-04-01",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_322",
            "date": "2026-01-06",
            "particularId": "part_3",
            "categoryId": "cat_17",
            "personName": "N/A",
            "amount": 144,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_323",
            "date": "2026-01-06",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHANKREPPA PUJARI",
            "amount": 100000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_324",
            "date": "2026-01-06",
            "particularId": "part_3",
            "categoryId": "cat_1",
            "personName": "SHANKREPPA JAMADAR",
            "amount": 5000,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_325",
            "date": "2026-01-06",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "NAGU GIRMAL",
            "amount": 500,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_326",
            "date": "2026-01-06",
            "particularId": "part_3",
            "categoryId": "cat_47",
            "personName": "BASWARAJ BHEEMRAO",
            "amount": 300,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_327",
            "date": "2026-01-06",
            "particularId": "part_7",
            "categoryId": "cat_35",
            "personName": "N/A",
            "amount": 400,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      },
      {
            "id": "tx_hist_328",
            "date": "2026-01-06",
            "particularId": "part_1",
            "categoryId": "cat_31",
            "personName": "N/A",
            "amount": 3000,
            "paymentMode": "Cash",
            "notes": "SPRAY MACHINE",
            "media": null
      },
      {
            "id": "tx_hist_329",
            "date": "2026-01-06",
            "particularId": "part_3",
            "categoryId": "cat_30",
            "personName": "TUR",
            "amount": 1944,
            "paymentMode": "Cash",
            "notes": "-",
            "media": null
      }
]
  };

  class Store {
    constructor() {
      this.state = this.loadState();
    }

            loadState() {
      try {
        let raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.master && Array.isArray(parsed.transactions)) {
            if (!parsed.schemaVersion || parsed.schemaVersion < 5) {
              parsed.schemaVersion = 5;
              parsed.master = JSON.parse(JSON.stringify(DEFAULT_INITIAL_STATE.master));
              parsed.transactions = JSON.parse(JSON.stringify(DEFAULT_INITIAL_STATE.transactions));
            }
            return parsed;
          }
        }
      } catch (err) {
        console.error('Error loading localStorage:', err);
      }
      return JSON.parse(JSON.stringify(DEFAULT_INITIAL_STATE));
    }

    saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
        this.syncWithGtcoLedger();
      } catch (err) {
        console.error('Error saving state to localStorage:', err);
      }
    }

    syncWithGtcoLedger() {
      try {
        if (!this.state || !Array.isArray(this.state.transactions)) return;

        const gtcoParticularIds = new Set(
          (this.state.master.particulars || [])
            .filter(p => (p.name || '').trim().toUpperCase() === 'GTCO' || p.id === 'part_3')
            .map(p => p.id)
        );
        if (gtcoParticularIds.size === 0) gtcoParticularIds.add('part_3');

        const catMap = {};
        (this.state.master.categories || []).forEach(c => {
          catMap[c.id] = (c.name || '').trim();
        });

        const gtcoTxList = this.state.transactions.filter(t => gtcoParticularIds.has(t.particularId));
        const feedItems = gtcoTxList.map(tx => ({
          id: tx.id,
          date: tx.date || new Date().toISOString().split('T')[0],
          particularId: tx.particularId,
          particularName: 'GTCO',
          categoryId: tx.categoryId || '',
          categoryName: catMap[tx.categoryId] || 'GENERAL',
          personName: (tx.personName || '').trim(),
          amount: Number(tx.amount) || 0,
          paymentMode: tx.paymentMode || 'Cash',
          notes: (tx.notes || '').trim(),
          paidStatus: tx.paidStatus === 'Paid' ? 'Paid' : 'Unpaid',
          paidNote: (tx.paidNote || '').trim()
        }));

        const feedPayload = {
          updatedAt: Date.now(),
          source: 'Paisabhai',
          items: feedItems
        };
        try {
          localStorage.setItem('paisabhai_gtco_feed_v1', JSON.stringify(feedPayload));
        } catch (e) { /* ignore quota */ }

        // Reconcile directly into GTCO_LEDGER_DATA_V5 in localStorage for instant same-browser sync
        let gtcoData = { farmers: [], advances: [], bills: [], expenses: [] };
        const rawGtco = localStorage.getItem('GTCO_LEDGER_DATA_V5');
        if (rawGtco) {
          try {
            const parsed = JSON.parse(rawGtco);
            if (parsed && typeof parsed === 'object') {
              gtcoData = parsed;
              if (!Array.isArray(gtcoData.farmers)) gtcoData.farmers = [];
              if (!Array.isArray(gtcoData.advances)) gtcoData.advances = [];
              if (!Array.isArray(gtcoData.bills)) gtcoData.bills = [];
              if (!Array.isArray(gtcoData.expenses)) gtcoData.expenses = [];
            }
          } catch (e) { /* ignore parse */ }
        }

        const activeAdvTxIds = new Set();
        const activeExpTxIds = new Set();
        const overheadKeywords = ['HAMALI', 'DUKAN', 'MAINTAIN', 'MAINTEN', 'RENT', 'INSHURANCE', 'INSURANCE', 'PHONE', 'SALARY', 'PATTI', 'BARDAN', 'GUTGI', 'DANA & TEMPLE', 'ELECTRICITY', 'LIGHT'];
        const advanceKeywords = ['ADVANCE', 'FERTILIZER', 'DAP', 'MEDICINE', 'PESTICIDE', 'SEED', 'LOAN', 'MACHINE', 'KULI', 'AGRICULTURE'];

        feedItems.forEach(item => {
          const catUpper = (item.categoryName || '').toUpperCase();
          const person = item.personName;
          const hasPerson = Boolean(person && person !== '-' && person.toUpperCase() !== 'N/A');
          const isOverhead = overheadKeywords.some(kw => catUpper.includes(kw));
          const isAdvance = advanceKeywords.some(kw => catUpper.includes(kw)) || (hasPerson && !isOverhead);
          const txDate = item.date || new Date().toISOString().split('T')[0];
          const txYear = txDate.split('-')[0] || String(new Date().getFullYear());
          const baseNote = item.notes && item.notes !== '-'
            ? `${item.notes} (${item.categoryName} · ${item.paymentMode})`
            : `${item.categoryName} via ${item.paymentMode}`;
          const noteText = item.paidStatus === 'Paid'
            ? `${baseNote} [${item.paidNote || 'Paid'}]`
            : baseNote;

          if (isAdvance && hasPerson) {
            activeAdvTxIds.add(item.id);
            let farmer = gtcoData.farmers.find(f => (f.name || '').trim().toLowerCase() === person.toLowerCase());
            if (!farmer) {
              farmer = {
                id: 'FARMER-PB-' + Math.abs(person.split('').reduce((acc, ch) => (acc << 5) - acc + ch.charCodeAt(0), 0)),
                name: person,
                phone: '',
                village: 'Neelahalli Mandi',
                notes: 'Synced from Paisabhai GTCO',
                createdAt: new Date().toISOString()
              };
              gtcoData.farmers.push(farmer);
            }

            const purpose = (catUpper.includes('FERTILIZER') || catUpper.includes('DAP') || catUpper.includes('MEDICINE') || catUpper.includes('PESTICIDE'))
              ? 'Fertilizer & Pesticide'
              : catUpper.includes('SEED')
                ? 'Seeds'
                : (catUpper.includes('MACHINE') || catUpper.includes('KULI'))
                  ? 'Harvesting'
                  : catUpper.includes('LOAN')
                    ? 'Loan Advance'
                    : 'Cultivation';

            const existingAdv = gtcoData.advances.find(a => a.paisabhaiTxId === item.id || a.id === `ADV-PB-${item.id}`);
            const isPbPaid = item.paidStatus === 'Paid';
            if (!existingAdv) {
              gtcoData.advances.push({
                id: `ADV-PB-${item.id}`,
                advanceNumber: `PB-${String(item.id).replace(/^tx_hist_|^tx_/, '')}`,
                farmerId: farmer.id,
                farmerName: farmer.name,
                date: txDate,
                year: txYear,
                originalAmount: item.amount,
                deductedAmount: isPbPaid ? item.amount : 0,
                unpaidBalance: isPbPaid ? 0 : item.amount,
                purpose: purpose,
                notes: noteText,
                sourceSheet: 'Paisabhai',
                status: isPbPaid ? 'PAID' : 'UNPAID',
                settlementMethod: isPbPaid ? 'paisabhai' : undefined,
                settledBillNo: isPbPaid ? (item.paidNote || 'Marked Paid in Paisabhai') : undefined,
                paisabhaiPaidStatus: item.paidStatus,
                deductionHistory: [],
                paisabhaiTxId: item.id
              });
            } else {
              const statusChangedInPb = existingAdv.paisabhaiPaidStatus !== undefined && existingAdv.paisabhaiPaidStatus !== item.paidStatus;
              if (!existingAdv.localEdited || statusChangedInPb) {
                existingAdv.farmerId = farmer.id;
                existingAdv.farmerName = farmer.name;
                existingAdv.date = txDate;
                existingAdv.year = txYear;
                existingAdv.originalAmount = item.amount;
                if (isPbPaid) {
                  existingAdv.deductedAmount = item.amount;
                  existingAdv.unpaidBalance = 0;
                  existingAdv.status = 'PAID';
                  existingAdv.settlementMethod = existingAdv.settlementMethod || 'paisabhai';
                  existingAdv.settledBillNo = existingAdv.settledBillNo || item.paidNote || 'Marked Paid in Paisabhai';
                } else if (statusChangedInPb || !existingAdv.localEdited) {
                  const deducted = statusChangedInPb ? 0 : (Number(existingAdv.deductedAmount) || 0);
                  existingAdv.deductedAmount = deducted;
                  existingAdv.unpaidBalance = Math.max(0, Math.round((item.amount - deducted) * 100) / 100);
                  existingAdv.status = existingAdv.unpaidBalance === 0 && item.amount > 0 ? 'PAID' : (deducted > 0 ? 'PARTIALLY PAID' : 'UNPAID');
                  if (statusChangedInPb) {
                    delete existingAdv.settlementMethod;
                    delete existingAdv.settledBillNo;
                  }
                }
                existingAdv.paisabhaiPaidStatus = item.paidStatus;
                if (!existingAdv.notesEdited) {
                  existingAdv.notes = noteText;
                }
              }
            }
          } else {
            activeExpTxIds.add(item.id);
            const expId = `EXP-PB-${item.id}`;
            const existingExp = gtcoData.expenses.find(ex => ex.paisabhaiTxId === item.id || ex.id === expId);
            if (!existingExp) {
              gtcoData.expenses.push({
                id: expId,
                date: txDate,
                year: txYear,
                category: item.categoryName || 'Mandi Expenses',
                partyName: hasPerson ? person : 'GTCO Mandi Expense',
                amount: item.amount,
                notes: noteText,
                sourceSheet: 'Paisabhai',
                paisabhaiTxId: item.id
              });
            } else {
              existingExp.date = txDate;
              existingExp.year = txYear;
              existingExp.category = item.categoryName || 'Mandi Expenses';
              existingExp.partyName = hasPerson ? person : 'GTCO Mandi Expense';
              existingExp.amount = item.amount;
              existingExp.notes = noteText;
            }
          }
        });

        // Remove legacy Excel-seeded entries & stale Paisabhai rows that were deleted or changed away from GTCO particular
        const isExcelSeed = (rec) => Boolean(
          rec && (
            rec.sourceSheet === '2026 Ledger' ||
            /^(ADV|BILL|EXP)-26-/i.test(String(rec.id || '')) ||
            /\[2026 Ledger Row/i.test(`${rec.notes || ''} ${rec.description || ''}`)
          )
        );
        gtcoData.advances = gtcoData.advances.filter(a => {
          if (isExcelSeed(a)) return false;
          if (!a.paisabhaiTxId) return true;
          if (activeAdvTxIds.has(a.paisabhaiTxId)) return true;
          return (Number(a.deductedAmount) || 0) > 0 || a.status === 'PAID';
        });
        gtcoData.bills = gtcoData.bills.filter(b => !isExcelSeed(b));
        gtcoData.expenses = gtcoData.expenses.filter(ex => !isExcelSeed(ex) && (!ex.paisabhaiTxId || activeExpTxIds.has(ex.paisabhaiTxId)));

        if (rawGtco) {
          localStorage.setItem('GTCO_LEDGER_DATA_V5', JSON.stringify(gtcoData));
        }

        // Notify open GTCO-LEDGER tabs immediately
        try {
          if (typeof BroadcastChannel !== 'undefined') {
            if (!this._gtcoChannel) this._gtcoChannel = new BroadcastChannel('paisabhai_gtco_sync_v1');
            this._gtcoChannel.postMessage({ type: 'PAISABHAI_GTCO_SYNC', payload: feedPayload });
          }
        } catch (e) { /* ignore */ }

        // Push to Firebase RTDB so GTCO-LEDGER receives updates across devices too
        if (typeof fetch === 'function' && typeof window !== 'undefined' && /^https?:/i.test(window.location.protocol) && !/^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname || '')) {
          if (this._gtcoCloudTimer) clearTimeout(this._gtcoCloudTimer);
          this._gtcoCloudTimer = setTimeout(() => {
            fetch('https://gtco-patil-sync-default-rtdb.asia-southeast1.firebasedatabase.app/gtco_sync/gtco-patil-main/paisabhai_gtco.json', {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(feedPayload)
            }).catch(() => {});
          }, 500);
        }
      } catch (err) {
        console.error('Error syncing Paisabhai to GTCO-LEDGER:', err);
      }
    }

    resetToCleanSlate() {
      this.state = {
        settings: { currency: '₹', appName: 'Paisabhai' },
        master: { particulars: [], categories: [], people: [] },
        transactions: []
      };
      this.saveState();
    }
  }

  const store = new Store();
  store.syncWithGtcoLedger();

  // Helper date formatters
  function getTodayDateString() {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function getYesterdayDateString() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function generateId(prefix = 'id') {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  }

  function compressImage(file, maxWidth = 1200, quality = 0.75) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          let width = img.width;
          let height = img.height;
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          resolve({
            name: file.name,
            type: 'image/jpeg',
            dataUrl: dataUrl
          });
        };
        img.onerror = () => reject(new Error('Failed to load image'));
        img.src = e.target.result;
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsDataURL(file);
    });
  }

  function formatCurrency(amount) {
    const curr = store.state.settings.currency || '₹';
    const num = Number(amount) || 0;
    return `${curr}${num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  // =========================================================================
  // 2. CORE APPLICATION CONTROLLER
  // =========================================================================

  class AppController {
    constructor() {
      this.activeTab = 'entry';
      this.sortField = 'date';
      this.sortOrder = 'desc'; // 'asc' or 'desc'
      this.pendingImport = null;
      this.isAuthenticated = false;
    }


    // =======================================================================
    // 0. AUTHENTICATION & ACCESS CONTROL
    // =======================================================================
    checkAuth() {
      const isAuth = localStorage.getItem(AUTH_CONFIG.storageKey) === 'true';
      this.isAuthenticated = isAuth;
      return isAuth;
    }

    showLoginView() {
      const loginView = document.getElementById('view-login');
      const appShell = document.getElementById('app-shell');
      if (loginView) loginView.classList.remove('hidden');
      if (appShell) appShell.classList.add('hidden');
      const errorEl = document.getElementById('login-error');
      if (errorEl) errorEl.classList.add('hidden');
      const usernameEl = document.getElementById('login-username');
      if (usernameEl) {
        usernameEl.value = '';
        setTimeout(() => usernameEl.focus(), 100);
      }
      const passEl = document.getElementById('login-password');
      if (passEl) passEl.value = '';
      if (window.lucide) lucide.createIcons();
    }

    togglePaidStatus(txId, status) {
      const tx = store.state.transactions.find(t => t.id === txId);
      if (!tx) return;
      tx.paidStatus = status === 'Paid' ? 'Paid' : 'Unpaid';
      tx.paidNote = tx.paidStatus === 'Paid' ? `Paid (${getTodayDateString()})` : '';
      store.saveState();
      this.applyFilters();
      this.showToast(
        tx.paidStatus === 'Paid' ? 'Marked as Paid & synced to GTCO Ledger' : 'Marked as Unpaid',
        tx.paidStatus === 'Paid' ? 'success' : 'info'
      );
    }

    showAppShell() {
      const loginView = document.getElementById('view-login');
      const appShell = document.getElementById('app-shell');
      if (loginView) loginView.classList.add('hidden');
      if (appShell) appShell.classList.remove('hidden');
      if (window.lucide) lucide.createIcons();
    }

    togglePaidStatus(txId, status) {
      const tx = store.state.transactions.find(t => t.id === txId);
      if (!tx) return;
      tx.paidStatus = status === 'Paid' ? 'Paid' : 'Unpaid';
      tx.paidNote = tx.paidStatus === 'Paid' ? `Paid (${getTodayDateString()})` : '';
      store.saveState();
      this.applyFilters();
      this.showToast(
        tx.paidStatus === 'Paid' ? 'Marked as Paid & synced to GTCO Ledger' : 'Marked as Unpaid',
        tx.paidStatus === 'Paid' ? 'success' : 'info'
      );
    }

    handleLogin(e) {
      if (e) e.preventDefault();
      const userEl = document.getElementById('login-username');
      const passEl = document.getElementById('login-password');
      const errEl = document.getElementById('login-error');
      const errText = document.getElementById('login-error-text');

      const user = userEl ? userEl.value.trim() : '';
      const pass = passEl ? passEl.value.trim() : '';

      // Normalize username: compare case-insensitively with AUTH_CONFIG.username
      if (user.toUpperCase() === AUTH_CONFIG.username.toUpperCase() && pass === AUTH_CONFIG.password) {
        localStorage.setItem(AUTH_CONFIG.storageKey, 'true');
        this.isAuthenticated = true;
        if (errEl) errEl.classList.add('hidden');
        this.showAppShell();
        this.syncFromGoogleSheet(true);
        this.showToast('Welcome, ' + AUTH_CONFIG.username + '! Ledger unlocked.', 'success');
      } else {
        if (errEl) {
          errEl.classList.remove('hidden');
          if (errText) errText.textContent = 'Invalid username or password. Please try again.';
        }
        if (passEl) {
          passEl.value = '';
          passEl.focus();
        }
        this.showToast('Authentication failed. Check username and password.', 'error');
      }
    }

    logout() {
      localStorage.removeItem(AUTH_CONFIG.storageKey);
      sessionStorage.removeItem(AUTH_CONFIG.storageKey);
      this.isAuthenticated = false;
      this.showLoginView();
      this.showToast('Ledger locked successfully.', 'info');
    }

    togglePasswordVisibility() {
      const passEl = document.getElementById('login-password');
      const eyeIcon = document.getElementById('eye-icon');
      if (!passEl) return;
      if (passEl.type === 'password') {
        passEl.type = 'text';
        if (eyeIcon) eyeIcon.setAttribute('data-lucide', 'eye-off');
      } else {
        passEl.type = 'password';
        if (eyeIcon) eyeIcon.setAttribute('data-lucide', 'eye');
      }
      if (window.lucide) lucide.createIcons();
    }

    togglePaidStatus(txId, status) {
      const tx = store.state.transactions.find(t => t.id === txId);
      if (!tx) return;
      tx.paidStatus = status === 'Paid' ? 'Paid' : 'Unpaid';
      tx.paidNote = tx.paidStatus === 'Paid' ? `Paid (${getTodayDateString()})` : '';
      store.saveState();
      this.applyFilters();
      this.showToast(
        tx.paidStatus === 'Paid' ? 'Marked as Paid & synced to GTCO Ledger' : 'Marked as Unpaid',
        tx.paidStatus === 'Paid' ? 'success' : 'info'
      );
    }

        init() {
      // Check authentication
      if (!this.checkAuth()) {
        this.showLoginView();
      } else {
        this.showAppShell();
        this.syncFromGoogleSheet(true);
      }

      // Set today's date default
      const dateEl = document.getElementById('tx-date');
      if (dateEl) dateEl.value = getTodayDateString();

      // Render currency
      this.updateCurrencyUI();

      // Populate dropdowns & lists
      this.renderMasterUI();
      this.populateEntryDropdowns();
      this.renderRecentEntries();
      this.populateLedgerFilterDropdowns();
      this.applyFilters();

      // Lucide Icons
      if (window.lucide) {
        lucide.createIcons();
      }

      // Handle keyboard shortcuts
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          this.closeModals();
        }
      });
    }

    // -----------------------------------------------------------------------
    // Navigation
    // -----------------------------------------------------------------------
    navigate(tabId) {
      this.activeTab = tabId;

      // Update Panel visibility
      document.querySelectorAll('.view-panel').forEach(p => p.classList.remove('active'));
      const activePanel = document.getElementById(`view-${tabId}`);
      if (activePanel) activePanel.classList.add('active');

      // Update Desktop Tabs
      document.querySelectorAll('.nav-tab').forEach(b => b.classList.remove('active'));
      const activeNavBtn = document.getElementById(`nav-btn-${tabId}`);
      if (activeNavBtn) activeNavBtn.classList.add('active');

      // Update Mobile Nav
      document.querySelectorAll('.mob-nav-tab').forEach(b => b.classList.remove('active'));
      const activeMobBtn = document.getElementById(`mob-nav-${tabId}`);
      if (activeMobBtn) activeMobBtn.classList.add('active');

      // Tab specific refresh
      if (tabId === 'ledger') {
        this.populateLedgerFilterDropdowns();
        this.applyFilters();
      } else if (tabId === 'master') {
        this.renderMasterUI();
      } else if (tabId === 'entry') {
        this.populateEntryDropdowns();
        this.renderRecentEntries();
      }

      if (window.lucide) lucide.createIcons();
    }

    togglePaidStatus(txId, status) {
      const tx = store.state.transactions.find(t => t.id === txId);
      if (!tx) return;
      tx.paidStatus = status === 'Paid' ? 'Paid' : 'Unpaid';
      tx.paidNote = tx.paidStatus === 'Paid' ? `Paid (${getTodayDateString()})` : '';
      store.saveState();
      this.applyFilters();
      this.showToast(
        tx.paidStatus === 'Paid' ? 'Marked as Paid & synced to GTCO Ledger' : 'Marked as Unpaid',
        tx.paidStatus === 'Paid' ? 'success' : 'info'
      );
    }

    // -----------------------------------------------------------------------
    // UI Helpers & Currency
    // -----------------------------------------------------------------------
    updateCurrencyUI() {
      const curr = store.state.settings.currency || '₹';
      document.getElementById('header-currency-symbol').textContent = curr;
      document.getElementById('form-currency-symbol').textContent = curr;
      document.querySelectorAll('.kpi-currency').forEach(el => el.textContent = curr);
    }

    setCurrency(curr) {
      if (!curr) return;
      store.state.settings.currency = curr.trim();
      store.saveState();
      this.updateCurrencyUI();
      this.applyFilters();
      this.renderRecentEntries();
      this.showToast(`Currency updated to ${store.state.settings.currency}`, 'success');
    }

    openSettingsModal() {
      document.getElementById('modal-settings').classList.remove('hidden');
      if (window.lucide) lucide.createIcons();
    }

    togglePaidStatus(txId, status) {
      const tx = store.state.transactions.find(t => t.id === txId);
      if (!tx) return;
      tx.paidStatus = status === 'Paid' ? 'Paid' : 'Unpaid';
      tx.paidNote = tx.paidStatus === 'Paid' ? `Paid (${getTodayDateString()})` : '';
      store.saveState();
      this.applyFilters();
      this.showToast(
        tx.paidStatus === 'Paid' ? 'Marked as Paid & synced to GTCO Ledger' : 'Marked as Unpaid',
        tx.paidStatus === 'Paid' ? 'success' : 'info'
      );
    }

    showToast(message, type = 'info') {
      const container = document.getElementById('toast-container');
      if (!container) return;

      const toast = document.createElement('div');
      const bgColors = {
        success: 'bg-emerald-800 text-white border-emerald-700',
        error: 'bg-rose-800 text-white border-rose-700',
        info: 'bg-slate-900 text-white border-slate-800'
      };

      toast.className = `toast pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-xl text-xs font-semibold border ${bgColors[type] || bgColors.info}`;
      toast.innerHTML = `<span>${message}</span>`;
      container.appendChild(toast);

      setTimeout(() => {
        toast.classList.add('toast-out');
        setTimeout(() => toast.remove(), 250);
      }, 3000);
    }

    closeModals() {
      document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.add('hidden'));
    }

    // =======================================================================
    // 3. MASTER TAB MANAGEMENT (PARTICULARS, CATEGORIES, PEOPLE)
    // =======================================================================

    renderMasterUI() {
      this.renderMasterParticulars();
      this.renderMasterCategories();
      this.renderMasterPeople();
      this.updateCountsBadge();
      if (window.lucide) lucide.createIcons();
    }

    togglePaidStatus(txId, status) {
      const tx = store.state.transactions.find(t => t.id === txId);
      if (!tx) return;
      tx.paidStatus = status === 'Paid' ? 'Paid' : 'Unpaid';
      tx.paidNote = tx.paidStatus === 'Paid' ? `Paid (${getTodayDateString()})` : '';
      store.saveState();
      this.applyFilters();
      this.showToast(
        tx.paidStatus === 'Paid' ? 'Marked as Paid & synced to GTCO Ledger' : 'Marked as Unpaid',
        tx.paidStatus === 'Paid' ? 'success' : 'info'
      );
    }

    updateCountsBadge() {
      const partCount = store.state.master.particulars.length;
      const catCount = store.state.master.categories.length;
      const peopleCount = store.state.master.people.length;
      const txCount = store.state.transactions.length;

      document.getElementById('badge-particulars-count').textContent = partCount;
      document.getElementById('badge-categories-count').textContent = catCount;
      document.getElementById('badge-people-count').textContent = peopleCount;
      document.getElementById('badge-tx-count').textContent = txCount;
    }

    // --- A. Particulars (Cost Centers / Accounts) ---
    renderMasterParticulars() {
      const listEl = document.getElementById('master-particulars-list');
      const categoryLinkedSelect = document.getElementById('new-category-linked-particular');
      const quickCatLinked = document.getElementById('quick-category-linked');

      if (!listEl) return;
      listEl.innerHTML = '';

      // Populate category linking options
      const particulars = [...store.state.master.particulars].sort((a, b) => (a.order || 0) - (b.order || 0));

      if (categoryLinkedSelect) {
        categoryLinkedSelect.innerHTML = '<option value="">Global (All Particulars)</option>';
        particulars.forEach(p => {
          categoryLinkedSelect.innerHTML += `<option value="${p.id}">${p.name}</option>`;
        });
      }

      if (quickCatLinked) {
        quickCatLinked.innerHTML = '<option value="">Global (All Particulars)</option>';
        particulars.forEach(p => {
          quickCatLinked.innerHTML += `<option value="${p.id}">${p.name}</option>`;
        });
      }

      if (particulars.length === 0) {
        listEl.innerHTML = `<li class="py-6 text-center text-xs text-slate-400 italic">No particulars defined yet. Add your first cost center or account above!</li>`;
        return;
      }

      particulars.forEach((part, index) => {
        const txCount = store.state.transactions.filter(t => t.particularId === part.id).length;
        const isActive = part.status === 'active';

        const li = document.createElement('li');
        li.className = 'flex items-center justify-between p-3 rounded-xl border border-slate-200/80 hover:border-slate-300 bg-white transition';
        li.innerHTML = `
          <div class="flex items-center gap-2.5 min-w-0">
            <button onclick="app.toggleParticularStatus('${part.id}')" title="Click to Toggle Active/Inactive"
              class="w-2.5 h-2.5 rounded-full ${isActive ? 'bg-emerald-500' : 'bg-slate-300'} flex-shrink-0 cursor-pointer">
            </button>
            <div class="truncate">
              <span class="text-xs font-bold text-slate-800 ${!isActive ? 'line-through text-slate-400' : ''}">${part.name}</span>
              <div class="flex items-center gap-1.5 text-[10px] text-slate-400">
                <span class="${isActive ? 'text-emerald-700' : 'text-slate-500'} font-semibold">${isActive ? 'Active' : 'Inactive'}</span>
                <span>•</span>
                <span>${txCount} txn${txCount === 1 ? '' : 's'}</span>
              </div>
            </div>
          </div>
          <div class="flex items-center gap-1 flex-shrink-0">
            <button onclick="app.moveParticularOrder('${part.id}', -1)" title="Move Up" class="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 ${index === 0 ? 'opacity-30 pointer-events-none' : ''}">
              <i data-lucide="chevron-up" class="w-3.5 h-3.5"></i>
            </button>
            <button onclick="app.moveParticularOrder('${part.id}', 1)" title="Move Down" class="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 ${index === particulars.length - 1 ? 'opacity-30 pointer-events-none' : ''}">
              <i data-lucide="chevron-down" class="w-3.5 h-3.5"></i>
            </button>
            <button onclick="app.promptEditParticular('${part.id}')" title="Rename" class="p-1 text-slate-400 hover:text-brand-600 rounded-lg hover:bg-slate-100">
              <i data-lucide="edit-2" class="w-3.5 h-3.5"></i>
            </button>
            <button onclick="app.deleteParticular('${part.id}')" title="Delete" class="p-1 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-100">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        `;
        listEl.appendChild(li);
      });
    }

    handleMasterAddParticular(e) {
      e.preventDefault();
      const input = document.getElementById('new-particular-name');
      const name = input.value.trim();
      if (!name) return;

      const newParticular = {
        id: generateId('part'),
        name: name,
        status: 'active',
        order: store.state.master.particulars.length + 1
      };

      store.state.master.particulars.push(newParticular);
      store.saveState();
      input.value = '';

      this.renderMasterUI();
      this.populateEntryDropdowns();
      this.populateLedgerFilterDropdowns();
      this.showToast(`Particular "${name}" created!`, 'success');
      if (window.lucide) lucide.createIcons();
    }

    togglePaidStatus(txId, status) {
      const tx = store.state.transactions.find(t => t.id === txId);
      if (!tx) return;
      tx.paidStatus = status === 'Paid' ? 'Paid' : 'Unpaid';
      tx.paidNote = tx.paidStatus === 'Paid' ? `Paid (${getTodayDateString()})` : '';
      store.saveState();
      this.applyFilters();
      this.showToast(
        tx.paidStatus === 'Paid' ? 'Marked as Paid & synced to GTCO Ledger' : 'Marked as Unpaid',
        tx.paidStatus === 'Paid' ? 'success' : 'info'
      );
    }

    toggleParticularStatus(id) {
      const part = store.state.master.particulars.find(p => p.id === id);
      if (part) {
        part.status = part.status === 'active' ? 'inactive' : 'active';
        store.saveState();
        this.renderMasterParticulars();
        this.populateEntryDropdowns();
        this.showToast(`"${part.name}" is now ${part.status}`, 'info');
        if (window.lucide) lucide.createIcons();
      }
    }

    moveParticularOrder(id, delta) {
      const list = store.state.master.particulars.sort((a, b) => (a.order || 0) - (b.order || 0));
      const idx = list.findIndex(p => p.id === id);
      if (idx < 0) return;
      const targetIdx = idx + delta;
      if (targetIdx < 0 || targetIdx >= list.length) return;

      const temp = list[idx].order;
      list[idx].order = list[targetIdx].order;
      list[targetIdx].order = temp;

      store.saveState();
      this.renderMasterParticulars();
      this.populateEntryDropdowns();
      if (window.lucide) lucide.createIcons();
    }

    togglePaidStatus(txId, status) {
      const tx = store.state.transactions.find(t => t.id === txId);
      if (!tx) return;
      tx.paidStatus = status === 'Paid' ? 'Paid' : 'Unpaid';
      tx.paidNote = tx.paidStatus === 'Paid' ? `Paid (${getTodayDateString()})` : '';
      store.saveState();
      this.applyFilters();
      this.showToast(
        tx.paidStatus === 'Paid' ? 'Marked as Paid & synced to GTCO Ledger' : 'Marked as Unpaid',
        tx.paidStatus === 'Paid' ? 'success' : 'info'
      );
    }

    promptEditParticular(id) {
      const part = store.state.master.particulars.find(p => p.id === id);
      if (!part) return;
      const newName = prompt('Enter new name for Particular:', part.name);
      if (newName && newName.trim() && newName.trim() !== part.name) {
        part.name = newName.trim();
        store.saveState();
        this.renderMasterUI();
        this.populateEntryDropdowns();
        this.populateLedgerFilterDropdowns();
        this.applyFilters();
        this.showToast('Particular renamed successfully', 'success');
      }
    }

    deleteParticular(id) {
      const part = store.state.master.particulars.find(p => p.id === id);
      if (!part) return;

      const txCount = store.state.transactions.filter(t => t.particularId === id).length;
      let msg = `Are you sure you want to delete Particular "${part.name}"?`;
      if (txCount > 0) {
        msg = `Warning: "${part.name}" is used in ${txCount} existing transactions. Deleting it will keep transactions but unassign this cost center. Proceed?`;
      }

      if (confirm(msg)) {
        store.state.master.particulars = store.state.master.particulars.filter(p => p.id !== id);
        // Clean linked categories
        store.state.master.categories.forEach(c => {
          if (c.linkedParticularId === id) c.linkedParticularId = null;
        });
        store.saveState();
        this.renderMasterUI();
        this.populateEntryDropdowns();
        this.populateLedgerFilterDropdowns();
        this.applyFilters();
        this.showToast(`Deleted "${part.name}"`, 'info');
      }
    }

    // --- B. Categories List ---
    renderMasterCategories() {
      const listEl = document.getElementById('master-categories-list');
      if (!listEl) return;
      listEl.innerHTML = '';

      const categories = store.state.master.categories;
      if (categories.length === 0) {
        listEl.innerHTML = `<li class="py-6 text-center text-xs text-slate-400 italic">No expense categories defined. Add your first category above!</li>`;
        return;
      }

      categories.forEach(cat => {
        const txCount = store.state.transactions.filter(t => t.categoryId === cat.id).length;
        let linkBadge = '<span class="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-semibold">Global (All)</span>';
        if (cat.linkedParticularId) {
          const linkedPart = store.state.master.particulars.find(p => p.id === cat.linkedParticularId);
          const partName = linkedPart ? linkedPart.name : 'Unknown';
          linkBadge = `<span class="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-semibold truncate max-w-[120px]">↳ ${partName}</span>`;
        }

        const li = document.createElement('li');
        li.className = 'flex items-center justify-between p-3 rounded-xl border border-slate-200/80 hover:border-slate-300 bg-white transition';
        li.innerHTML = `
          <div class="truncate mr-2">
            <span class="text-xs font-bold text-slate-800 block truncate">${cat.name}</span>
            <div class="flex items-center gap-1.5 mt-0.5">
              ${linkBadge}
              <span class="text-[10px] text-slate-400">• ${txCount} txn${txCount === 1 ? '' : 's'}</span>
            </div>
          </div>
          <div class="flex items-center gap-1 flex-shrink-0">
            <button onclick="app.promptEditCategory('${cat.id}')" title="Edit Category" class="p-1 text-slate-400 hover:text-blue-600 rounded-lg hover:bg-slate-100">
              <i data-lucide="edit-2" class="w-3.5 h-3.5"></i>
            </button>
            <button onclick="app.deleteCategory('${cat.id}')" title="Delete" class="p-1 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-100">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        `;
        listEl.appendChild(li);
      });
    }

    handleMasterAddCategory(e) {
      e.preventDefault();
      const input = document.getElementById('new-category-name');
      const linkedSelect = document.getElementById('new-category-linked-particular');
      const name = input.value.trim();
      if (!name) return;

      const linkedId = linkedSelect.value || null;

      const newCategory = {
        id: generateId('cat'),
        name: name,
        linkedParticularId: linkedId
      };

      store.state.master.categories.push(newCategory);
      store.saveState();
      input.value = '';

      this.renderMasterCategories();
      this.populateEntryDropdowns();
      this.updateCountsBadge();
      this.showToast(`Category "${name}" created!`, 'success');
      if (window.lucide) lucide.createIcons();
    }

    togglePaidStatus(txId, status) {
      const tx = store.state.transactions.find(t => t.id === txId);
      if (!tx) return;
      tx.paidStatus = status === 'Paid' ? 'Paid' : 'Unpaid';
      tx.paidNote = tx.paidStatus === 'Paid' ? `Paid (${getTodayDateString()})` : '';
      store.saveState();
      this.applyFilters();
      this.showToast(
        tx.paidStatus === 'Paid' ? 'Marked as Paid & synced to GTCO Ledger' : 'Marked as Unpaid',
        tx.paidStatus === 'Paid' ? 'success' : 'info'
      );
    }

    promptEditCategory(id) {
      const cat = store.state.master.categories.find(c => c.id === id);
      if (!cat) return;
      const newName = prompt('Enter new category name:', cat.name);
      if (newName && newName.trim() && newName.trim() !== cat.name) {
        cat.name = newName.trim();
        store.saveState();
        this.renderMasterCategories();
        this.populateEntryDropdowns();
        this.applyFilters();
        this.showToast('Category renamed', 'success');
      }
    }

    deleteCategory(id) {
      const cat = store.state.master.categories.find(c => c.id === id);
      if (!cat) return;

      const txCount = store.state.transactions.filter(t => t.categoryId === id).length;
      let msg = `Delete category "${cat.name}"?`;
      if (txCount > 0) {
        msg = `Warning: "${cat.name}" is used in ${txCount} transactions. Deleting it will leave transactions without a category. Proceed?`;
      }

      if (confirm(msg)) {
        store.state.master.categories = store.state.master.categories.filter(c => c.id !== id);
        store.saveState();
        this.renderMasterCategories();
        this.populateEntryDropdowns();
        this.applyFilters();
        this.updateCountsBadge();
        this.showToast(`Category deleted`, 'info');
      }
    }

    // --- C. People / Contacts Directory ---
    renderMasterPeople() {
      const listEl = document.getElementById('master-people-list');
      if (!listEl) return;
      listEl.innerHTML = '';

      const people = store.state.master.people;
      if (people.length === 0) {
        listEl.innerHTML = `<li class="py-6 text-center text-xs text-slate-400 italic">No people or vendors added. Register your recurring payees above!</li>`;
        return;
      }

      people.forEach(p => {
        const txCount = store.state.transactions.filter(t => (t.personName || '').toLowerCase() === p.name.toLowerCase()).length;
        const initial = p.name.charAt(0).toUpperCase();

        const li = document.createElement('li');
        li.className = 'flex items-center justify-between p-3 rounded-xl border border-slate-200/80 hover:border-slate-300 bg-white transition';
        li.innerHTML = `
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold flex-shrink-0">
              ${initial}
            </div>
            <div class="truncate">
              <span class="text-xs font-bold text-slate-800 block truncate">${p.name}</span>
              <div class="flex items-center gap-1.5 text-[10px] text-slate-400">
                ${p.roleTag ? `<span class="px-1.5 py-0.2 rounded bg-slate-100 text-slate-600 font-medium">${p.roleTag}</span>` : ''}
                ${p.phone ? `<span>📞 ${p.phone}</span>` : ''}
                <span>• ${txCount} txn${txCount === 1 ? '' : 's'}</span>
              </div>
            </div>
          </div>
          <div class="flex items-center gap-1 flex-shrink-0">
            <button onclick="app.promptEditPerson('${p.id}')" title="Edit Contact" class="p-1 text-slate-400 hover:text-indigo-600 rounded-lg hover:bg-slate-100">
              <i data-lucide="edit-2" class="w-3.5 h-3.5"></i>
            </button>
            <button onclick="app.deletePerson('${p.id}')" title="Delete" class="p-1 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-100">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        `;
        listEl.appendChild(li);
      });
    }

    handleMasterAddPerson(e) {
      e.preventDefault();
      const nameInput = document.getElementById('new-person-name');
      const roleInput = document.getElementById('new-person-role');
      const phoneInput = document.getElementById('new-person-phone');

      const name = nameInput.value.trim();
      if (!name) return;

      const newPerson = {
        id: generateId('p'),
        name: name,
        roleTag: roleInput.value.trim() || null,
        phone: phoneInput.value.trim() || null
      };

      store.state.master.people.push(newPerson);
      store.saveState();

      nameInput.value = '';
      roleInput.value = '';
      phoneInput.value = '';

      this.renderMasterPeople();
      this.updateCountsBadge();
      this.showToast(`Contact "${name}" registered!`, 'success');
      if (window.lucide) lucide.createIcons();
    }

    togglePaidStatus(txId, status) {
      const tx = store.state.transactions.find(t => t.id === txId);
      if (!tx) return;
      tx.paidStatus = status === 'Paid' ? 'Paid' : 'Unpaid';
      tx.paidNote = tx.paidStatus === 'Paid' ? `Paid (${getTodayDateString()})` : '';
      store.saveState();
      this.applyFilters();
      this.showToast(
        tx.paidStatus === 'Paid' ? 'Marked as Paid & synced to GTCO Ledger' : 'Marked as Unpaid',
        tx.paidStatus === 'Paid' ? 'success' : 'info'
      );
    }

    promptEditPerson(id) {
      const p = store.state.master.people.find(person => person.id === id);
      if (!p) return;
      const newName = prompt('Enter person/vendor name:', p.name);
      if (newName && newName.trim()) {
        const oldName = p.name;
        p.name = newName.trim();
        p.roleTag = prompt('Role tag (optional):', p.roleTag || '') || null;
        p.phone = prompt('Phone number (optional):', p.phone || '') || null;

        // Update corresponding transactions if name changed
        store.state.transactions.forEach(t => {
          if (t.personName === oldName) t.personName = p.name;
        });

        store.saveState();
        this.renderMasterPeople();
        this.applyFilters();
        this.showToast('Contact updated', 'success');
      }
    }

    deletePerson(id) {
      const p = store.state.master.people.find(person => person.id === id);
      if (!p) return;
      if (confirm(`Remove "${p.name}" from your Contacts Directory?`)) {
        store.state.master.people = store.state.master.people.filter(person => person.id !== id);
        store.saveState();
        this.renderMasterPeople();
        this.updateCountsBadge();
        this.showToast('Contact removed', 'info');
      }
    }

    // =======================================================================
    // 4. DAILY TRANSACTION ENTRY MODULE & INLINE QUICK ADDS
    // =======================================================================

    populateEntryDropdowns(selectedPartId = null, selectedCatId = null) {
      const partSelect = document.getElementById('tx-particular');
      const catSelect = document.getElementById('tx-category');
      const hint = document.getElementById('particular-hint');

      if (!partSelect || !catSelect) return;

      const currentPartVal = selectedPartId || partSelect.value;
      const activeParticulars = store.state.master.particulars.filter(p => p.status === 'active');

      // Populate Particular Select
      partSelect.innerHTML = '<option value="">-- Select Particular --</option>';
      activeParticulars.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = p.name;
        if (p.id === currentPartVal) opt.selected = true;
        partSelect.appendChild(opt);
      });

      if (activeParticulars.length === 0) {
        hint.classList.remove('hidden');
      } else {
        hint.classList.add('hidden');
      }

      // Populate Categories based on chosen particular (Dependent Dropdown)
      this.populateCategoryDropdown(partSelect.value, selectedCatId);
    }

    populateCategoryDropdown(particularId, selectedCatId = null) {
      const catSelect = document.getElementById('tx-category');
      if (!catSelect) return;

      const currentCatVal = selectedCatId || catSelect.value;
      catSelect.innerHTML = '<option value="">-- Select Category --</option>';

      // Categories are either Global (linkedParticularId is null) OR linked to this specific particularId
      const availableCategories = store.state.master.categories.filter(c => {
        return !c.linkedParticularId || (particularId && c.linkedParticularId === particularId);
      });

      availableCategories.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c.id;
        opt.textContent = c.name + (c.linkedParticularId ? ' (Linked)' : '');
        if (c.id === currentCatVal) opt.selected = true;
        catSelect.appendChild(opt);
      });
    }

    onParticularChange() {
      const partId = document.getElementById('tx-particular').value;
      this.populateCategoryDropdown(partId);
    }

    // --- Typeahead for Paid To Person ---
    onPersonInput(e) {
      const val = e.target.value.toLowerCase().trim();
      const listEl = document.getElementById('person-autocomplete-list');
      if (!listEl) return;

      const matches = store.state.master.people.filter(p => {
        return p.name.toLowerCase().includes(val) || (p.roleTag && p.roleTag.toLowerCase().includes(val));
      });

      if (matches.length === 0 || !val) {
        listEl.classList.add('hidden');
        return;
      }

      listEl.innerHTML = '';
      matches.slice(0, 6).forEach(m => {
        const div = document.createElement('div');
        div.className = 'px-3.5 py-2 hover:bg-slate-100 cursor-pointer flex items-center justify-between text-xs';
        div.innerHTML = `
          <span class="font-bold text-slate-800">${m.name}</span>
          ${m.roleTag ? `<span class="text-[10px] text-slate-500 bg-slate-200/60 px-1.5 py-0.5 rounded">${m.roleTag}</span>` : ''}
        `;
        div.onmousedown = () => {
          document.getElementById('tx-person').value = m.name;
          listEl.classList.add('hidden');
        };
        listEl.appendChild(div);
      });
      listEl.classList.remove('hidden');
    }

    showPersonDropdown() {
      const input = document.getElementById('tx-person');
      if (input.value.trim()) {
        this.onPersonInput({ target: input });
      }
    }

    hidePersonDropdownDelayed() {
      setTimeout(() => {
        const listEl = document.getElementById('person-autocomplete-list');
        if (listEl) listEl.classList.add('hidden');
      }, 200);
    }

    // --- Inline Quick Add Modals (Friction-Free Entry) ---
    openQuickAddParticular() {
      document.getElementById('quick-particular-name').value = '';
      document.getElementById('modal-quick-particular').classList.remove('hidden');
      setTimeout(() => document.getElementById('quick-particular-name').focus(), 50);
      if (window.lucide) lucide.createIcons();
    }

    togglePaidStatus(txId, status) {
      const tx = store.state.transactions.find(t => t.id === txId);
      if (!tx) return;
      tx.paidStatus = status === 'Paid' ? 'Paid' : 'Unpaid';
      tx.paidNote = tx.paidStatus === 'Paid' ? `Paid (${getTodayDateString()})` : '';
      store.saveState();
      this.applyFilters();
      this.showToast(
        tx.paidStatus === 'Paid' ? 'Marked as Paid & synced to GTCO Ledger' : 'Marked as Unpaid',
        tx.paidStatus === 'Paid' ? 'success' : 'info'
      );
    }

    handleQuickAddParticular(e) {
      e.preventDefault();
      const name = document.getElementById('quick-particular-name').value.trim();
      if (!name) return;

      const newPart = {
        id: generateId('part'),
        name: name,
        status: 'active',
        order: store.state.master.particulars.length + 1
      };

      store.state.master.particulars.push(newPart);
      store.saveState();

      this.closeModals();
      this.renderMasterParticulars();
      this.populateEntryDropdowns(newPart.id);
      this.populateLedgerFilterDropdowns();
      this.showToast(`Created & selected Particular "${name}"`, 'success');
    }

    openQuickAddCategory() {
      const currentPartId = document.getElementById('tx-particular').value;
      const select = document.getElementById('quick-category-linked');
      document.getElementById('quick-category-name').value = '';
      if (select && currentPartId) {
        select.value = currentPartId;
      }
      document.getElementById('modal-quick-category').classList.remove('hidden');
      setTimeout(() => document.getElementById('quick-category-name').focus(), 50);
      if (window.lucide) lucide.createIcons();
    }

    togglePaidStatus(txId, status) {
      const tx = store.state.transactions.find(t => t.id === txId);
      if (!tx) return;
      tx.paidStatus = status === 'Paid' ? 'Paid' : 'Unpaid';
      tx.paidNote = tx.paidStatus === 'Paid' ? `Paid (${getTodayDateString()})` : '';
      store.saveState();
      this.applyFilters();
      this.showToast(
        tx.paidStatus === 'Paid' ? 'Marked as Paid & synced to GTCO Ledger' : 'Marked as Unpaid',
        tx.paidStatus === 'Paid' ? 'success' : 'info'
      );
    }

    handleQuickAddCategory(e) {
      e.preventDefault();
      const name = document.getElementById('quick-category-name').value.trim();
      const linkedId = document.getElementById('quick-category-linked').value || null;
      if (!name) return;

      const newCat = {
        id: generateId('cat'),
        name: name,
        linkedParticularId: linkedId
      };

      store.state.master.categories.push(newCat);
      store.saveState();

      this.closeModals();
      this.renderMasterCategories();
      const partId = document.getElementById('tx-particular').value;
      this.populateCategoryDropdown(partId, newCat.id);
      this.showToast(`Created & selected Category "${name}"`, 'success');
    }

    openQuickAddPerson() {
      document.getElementById('quick-person-name').value = '';
      document.getElementById('quick-person-role').value = '';
      document.getElementById('quick-person-phone').value = '';
      document.getElementById('modal-quick-person').classList.remove('hidden');
      setTimeout(() => document.getElementById('quick-person-name').focus(), 50);
      if (window.lucide) lucide.createIcons();
    }

    togglePaidStatus(txId, status) {
      const tx = store.state.transactions.find(t => t.id === txId);
      if (!tx) return;
      tx.paidStatus = status === 'Paid' ? 'Paid' : 'Unpaid';
      tx.paidNote = tx.paidStatus === 'Paid' ? `Paid (${getTodayDateString()})` : '';
      store.saveState();
      this.applyFilters();
      this.showToast(
        tx.paidStatus === 'Paid' ? 'Marked as Paid & synced to GTCO Ledger' : 'Marked as Unpaid',
        tx.paidStatus === 'Paid' ? 'success' : 'info'
      );
    }

    handleQuickAddPerson(e) {
      e.preventDefault();
      const name = document.getElementById('quick-person-name').value.trim();
      const role = document.getElementById('quick-person-role').value.trim();
      const phone = document.getElementById('quick-person-phone').value.trim();
      if (!name) return;

      const newPerson = {
        id: generateId('p'),
        name: name,
        roleTag: role || null,
        phone: phone || null
      };

      store.state.master.people.push(newPerson);
      store.saveState();

      this.closeModals();
      this.renderMasterPeople();
      document.getElementById('tx-person').value = name;
      this.showToast(`Contact "${name}" registered & filled`, 'success');
    }


    // --- Device Media Attachment Handlers ---
    handleMediaSelect(event, context) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;

      if (!file.type.startsWith('image/')) {
        this.showToast('Please select an image (JPG, PNG, WebP, etc.)', 'error');
        event.target.value = '';
        return;
      }

      this.showToast('Processing media from device...', 'info');

      compressImage(file, 1200, 0.75)
        .then(compressed => {
          if (context === 'entry') {
            this.currentEntryMedia = compressed;
            this.updateMediaPreviewUI('entry');
          } else if (context === 'edit') {
            this.currentEditMedia = compressed;
            this.updateMediaPreviewUI('edit');
          }
          this.showToast(`Attached: "${file.name}"`, 'success');
        })
        .catch(err => {
          console.error('Media processing error:', err);
          this.showToast('Could not process selected media', 'error');
        })
        .finally(() => {
          event.target.value = '';
        });
    }

    updateMediaPreviewUI(context) {
      if (context === 'entry') {
        const container = document.getElementById('tx-media-preview-container');
        const img = document.getElementById('tx-media-preview-img');
        const nameEl = document.getElementById('tx-media-preview-name');
        if (container && img && nameEl) {
          if (this.currentEntryMedia) {
            img.src = this.currentEntryMedia.dataUrl;
            nameEl.textContent = this.currentEntryMedia.name;
            container.classList.remove('hidden');
          } else {
            img.src = '';
            nameEl.textContent = '';
            container.classList.add('hidden');
          }
        }
      } else if (context === 'edit') {
        const container = document.getElementById('edit-media-preview-container');
        const img = document.getElementById('edit-media-preview-img');
        const nameEl = document.getElementById('edit-media-preview-name');
        if (container && img && nameEl) {
          if (this.currentEditMedia) {
            img.src = this.currentEditMedia.dataUrl;
            nameEl.textContent = this.currentEditMedia.name;
            container.classList.remove('hidden');
          } else {
            img.src = '';
            nameEl.textContent = '';
            container.classList.add('hidden');
          }
        }
      }
      if (window.lucide) lucide.createIcons();
    }

    togglePaidStatus(txId, status) {
      const tx = store.state.transactions.find(t => t.id === txId);
      if (!tx) return;
      tx.paidStatus = status === 'Paid' ? 'Paid' : 'Unpaid';
      tx.paidNote = tx.paidStatus === 'Paid' ? `Paid (${getTodayDateString()})` : '';
      store.saveState();
      this.applyFilters();
      this.showToast(
        tx.paidStatus === 'Paid' ? 'Marked as Paid & synced to GTCO Ledger' : 'Marked as Unpaid',
        tx.paidStatus === 'Paid' ? 'success' : 'info'
      );
    }

    removeMedia(context) {
      if (context === 'entry') {
        this.currentEntryMedia = null;
        this.updateMediaPreviewUI('entry');
      } else if (context === 'edit') {
        this.currentEditMedia = null;
        this.updateMediaPreviewUI('edit');
      }
      this.showToast('Attached media removed', 'info');
    }

    previewCurrentMedia(context) {
      const media = context === 'entry' ? this.currentEntryMedia : this.currentEditMedia;
      if (!media) return;
      this.openMediaViewerModal(media.dataUrl, media.name, 'Preview from device');
    }

    viewTransactionMedia(txId) {
      const tx = store.state.transactions.find(t => t.id === txId);
      if (!tx || !tx.media) {
        this.showToast('No media attached to this transaction', 'info');
        return;
      }
      const part = store.state.master.particulars.find(p => p.id === tx.particularId);
      const subtitle = `${tx.date} • ${part ? part.name : 'Ledger'} • ${formatCurrency(tx.amount)} • ${tx.personName || ''}`;
      this.openMediaViewerModal(tx.media.dataUrl, tx.media.name || 'Receipt.jpg', subtitle);
    }

    openMediaViewerModal(dataUrl, name, subtitle = '') {
      const modal = document.getElementById('modal-media-viewer');
      const img = document.getElementById('media-viewer-img');
      const title = document.getElementById('media-viewer-title');
      const sub = document.getElementById('media-viewer-subtitle');
      const dl = document.getElementById('media-viewer-download');

      if (!modal || !img) return;

      img.src = dataUrl;
      title.textContent = name || 'Bill / Receipt';
      sub.textContent = subtitle;
      dl.href = dataUrl;
      dl.download = name || 'attached_bill.jpg';

      modal.classList.remove('hidden');
      if (window.lucide) lucide.createIcons();
    }

    togglePaidStatus(txId, status) {
      const tx = store.state.transactions.find(t => t.id === txId);
      if (!tx) return;
      tx.paidStatus = status === 'Paid' ? 'Paid' : 'Unpaid';
      tx.paidNote = tx.paidStatus === 'Paid' ? `Paid (${getTodayDateString()})` : '';
      store.saveState();
      this.applyFilters();
      this.showToast(
        tx.paidStatus === 'Paid' ? 'Marked as Paid & synced to GTCO Ledger' : 'Marked as Unpaid',
        tx.paidStatus === 'Paid' ? 'success' : 'info'
      );
    }

    // --- Save Transaction Submit ---
    handleTransactionSubmit(e) {
      e.preventDefault();

      const date = document.getElementById('tx-date').value;
      const particularId = document.getElementById('tx-particular').value;
      const categoryId = document.getElementById('tx-category').value;
      const personName = document.getElementById('tx-person').value.trim();
      const amount = parseFloat(document.getElementById('tx-amount').value);
      const notes = document.getElementById('tx-notes').value.trim();

      const modeRadio = document.querySelector('input[name="payment_mode"]:checked');
      const paymentMode = modeRadio ? modeRadio.value : 'Cash';

      if (!date || !particularId || !categoryId || isNaN(amount) || amount <= 0) {
        this.showToast('Please fill all mandatory fields correctly', 'error');
        return;
      }

      // Check if person entered is new -> auto add to People directory if desirable
      if (personName) {
        const exists = store.state.master.people.some(p => p.name.toLowerCase() === personName.toLowerCase());
        if (!exists) {
          store.state.master.people.push({
            id: generateId('p'),
            name: personName,
            roleTag: 'General Payee',
            phone: null
          });
          this.renderMasterPeople();
        }
      }

      const newTx = {
        id: generateId('tx'),
        date,
        particularId,
        categoryId,
        personName: personName || 'N/A',
        amount,
        paymentMode,
        notes: notes || '-',
        media: this.currentEntryMedia ? { ...this.currentEntryMedia } : null
      };

      store.state.transactions.unshift(newTx);
      store.saveState();

      // Feedback & UI Update
      this.showToast(`Saved transaction: ${formatCurrency(amount)}`, 'success');
      this.resetEntryForm(false); // keep date
      this.renderRecentEntries();
      this.updateCountsBadge();

      // Also refresh ledger if open
      this.applyFilters();
    }

    resetEntryForm(clearDate = true) {
      if (clearDate) {
        document.getElementById('tx-date').value = getTodayDateString();
      }
      document.getElementById('tx-amount').value = '';
      document.getElementById('tx-particular').value = '';
      document.getElementById('tx-category').innerHTML = '<option value="">-- Select Category --</option>';
      document.getElementById('tx-person').value = '';
      document.getElementById('tx-notes').value = '';
      this.currentEntryMedia = null;
      this.updateMediaPreviewUI('entry');

      const cashRadio = document.querySelector('input[name="payment_mode"][value="Cash"]');
      if (cashRadio) cashRadio.checked = true;
    }

    renderRecentEntries() {
      const container = document.getElementById('recent-entries-list');
      if (!container) return;
      container.innerHTML = '';

      const recent = store.state.transactions.slice(0, 4);
      if (recent.length === 0) {
        container.innerHTML = `<p class="text-xs text-slate-400 italic py-2">No transactions recorded yet.</p>`;
        return;
      }

      recent.forEach(tx => {
        const part = store.state.master.particulars.find(p => p.id === tx.particularId);
        const cat = store.state.master.categories.find(c => c.id === tx.categoryId);

        const div = document.createElement('div');
        div.className = 'flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 text-xs';
        div.innerHTML = `
          <div class="truncate mr-2">
            <div class="flex items-center gap-1.5">
              <span class="font-bold text-slate-800">${part ? part.name : 'Unknown'}</span>
              <span class="text-slate-400">•</span>
              <span class="text-slate-600">${cat ? cat.name : 'Unknown'}</span>
            </div>
            <div class="text-[11px] text-slate-400 mt-0.5 truncate">
              <span>${tx.date}</span> | <span>${tx.personName}</span> | <span>${tx.paymentMode}</span>${tx.media ? '<span class="text-emerald-700 font-bold inline-flex items-center gap-0.5 ml-1"><i data-lucide="paperclip" class="w-3 h-3"></i> Bill</span>' : ''}
            </div>
          </div>
          <span class="font-mono font-bold text-slate-900 flex-shrink-0">${formatCurrency(tx.amount)}</span>
        `;
        container.appendChild(div);
      });
    }

    // =======================================================================
    // 5. SPREADSHEET-LIKE LEDGER VIEW & ANALYTICS ENGINE
    // =======================================================================

    populateLedgerFilterDropdowns() {
      const partFilter = document.getElementById('filter-particular');
      const catFilter = document.getElementById('filter-category');
      const personFilter = document.getElementById('filter-person');

      if (partFilter) {
        const cur = partFilter.value;
        partFilter.innerHTML = '<option value="all">All Particulars</option>';
        store.state.master.particulars.forEach(p => {
          partFilter.innerHTML += `<option value="${p.id}" ${p.id === cur ? 'selected' : ''}>${p.name}</option>`;
        });
      }

      if (catFilter) {
        const curCat = catFilter.value;
        catFilter.innerHTML = '<option value="all">All Categories</option>';
        store.state.master.categories.forEach(c => {
          catFilter.innerHTML += `<option value="${c.id}" ${c.id === curCat ? 'selected' : ''}>${c.name}</option>`;
        });
      }


      if (personFilter) {
        const curPerson = personFilter.value;
        personFilter.innerHTML = '<option value="all">All Payees</option>';
        // Unique person names from master + transactions
        const names = new Set();
        store.state.master.people.forEach(p => names.add(p.name));
        store.state.transactions.forEach(t => { if (t.personName && t.personName !== 'N/A') names.add(t.personName); });

        Array.from(names).sort().forEach(name => {
          personFilter.innerHTML += `<option value="${name}" ${name === curPerson ? 'selected' : ''}>${name}</option>`;
        });
      }
    }

    onDatePresetChange() {
      const preset = document.getElementById('filter-date-preset').value;
      const customRow = document.getElementById('custom-date-row');
      if (preset === 'custom') {
        customRow.classList.remove('hidden');
        customRow.classList.add('grid');
      } else {
        customRow.classList.add('hidden');
        customRow.classList.remove('grid');
      }
      this.applyFilters();
    }

    clearSearch() {
      document.getElementById('ledger-search').value = '';
      document.getElementById('search-clear-btn').classList.add('hidden');
      this.applyFilters();
    }

    resetFilters() {
      document.getElementById('ledger-search').value = '';
      document.getElementById('filter-date-preset').value = 'all';
      document.getElementById('filter-particular').value = 'all';
      if (document.getElementById('filter-category')) document.getElementById('filter-category').value = 'all';
      document.getElementById('filter-person').value = 'all';
      document.getElementById('filter-mode').value = 'all';
      document.getElementById('custom-date-row').classList.add('hidden');
      this.applyFilters();
    }

    setSort(field) {
      if (this.sortField === field) {
        this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
      } else {
        this.sortField = field;
        this.sortOrder = (field === 'date' || field === 'amount') ? 'desc' : 'asc';
      }
      this.applyFilters();
    }

    applyFilters() {
      const query = (document.getElementById('ledger-search').value || '').toLowerCase().trim();
      const datePreset = document.getElementById('filter-date-preset').value;
      const partFilter = document.getElementById('filter-particular').value;
      const catFilter = document.getElementById('filter-category') ? document.getElementById('filter-category').value : 'all';
      const personFilter = document.getElementById('filter-person').value;
      const modeFilter = document.getElementById('filter-mode').value;

      const clearSearchBtn = document.getElementById('search-clear-btn');
      if (clearSearchBtn) {
        clearSearchBtn.classList.toggle('hidden', !query);
      }

      // Date Range Calculation
      let fromDate = null;
      let toDate = null;
      const todayStr = getTodayDateString();
      const yesterdayStr = getYesterdayDateString();

      if (datePreset === 'today') {
        fromDate = todayStr;
        toDate = todayStr;
      } else if (datePreset === 'yesterday') {
        fromDate = yesterdayStr;
        toDate = yesterdayStr;
      } else if (datePreset === 'this_month') {
        const now = new Date();
        const startOfMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`;
        fromDate = startOfMonth;
        toDate = todayStr;
      } else if (datePreset === 'last_month') {
        const now = new Date();
        const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);
        fromDate = `${lastMonthDate.getFullYear()}-${String(lastMonthDate.getMonth() + 1).padStart(2, '0')}-01`;
        toDate = `${lastMonthEnd.getFullYear()}-${String(lastMonthEnd.getMonth() + 1).padStart(2, '0')}-${String(lastMonthEnd.getDate()).padStart(2, '0')}`;
      } else if (datePreset === 'custom') {
        fromDate = document.getElementById('filter-date-from').value || null;
        toDate = document.getElementById('filter-date-to').value || null;
      }

      // Filter Evaluation
      const filtered = store.state.transactions.filter(tx => {
        // Particular Filter
        if (partFilter !== 'all' && tx.particularId !== partFilter) return false;

        // Category Filter
        if (catFilter !== 'all' && tx.categoryId !== catFilter) return false;

        // Person Filter
        if (personFilter !== 'all' && (tx.personName || '').toLowerCase() !== personFilter.toLowerCase()) return false;

        // Payment Mode Filter
        if (modeFilter !== 'all' && tx.paymentMode !== modeFilter) return false;

        // Date Range Filter
        if (fromDate && tx.date < fromDate) return false;
        if (toDate && tx.date > toDate) return false;

        // Global Search across Particular, Category, Payee, and Notes
        if (query) {
          const part = store.state.master.particulars.find(p => p.id === tx.particularId);
          const cat = store.state.master.categories.find(c => c.id === tx.categoryId);
          const partName = part ? part.name.toLowerCase() : '';
          const catName = cat ? cat.name.toLowerCase() : '';
          const person = (tx.personName || '').toLowerCase();
          const notes = (tx.notes || '').toLowerCase();
          const mode = (tx.paymentMode || '').toLowerCase();
          const amountStr = String(tx.amount);

          const matches = partName.includes(query) ||
            catName.includes(query) ||
            person.includes(query) ||
            notes.includes(query) ||
            mode.includes(query) ||
            amountStr.includes(query);

          if (!matches) return false;
        }

        return true;
      });

      // Sorting
      filtered.sort((a, b) => {
        let valA = a[this.sortField];
        let valB = b[this.sortField];

        if (this.sortField === 'amount') {
          valA = Number(valA);
          valB = Number(valB);
        }

        if (valA < valB) return this.sortOrder === 'asc' ? -1 : 1;
        if (valA > valB) return this.sortOrder === 'asc' ? 1 : -1;
        return 0;
      });

      // Render Table & Update KPIs
      this.renderLedgerTable(filtered);
      this.updateRunningSummaries(filtered);
    }

    renderLedgerTable(transactions) {
      const tbody = document.getElementById('ledger-table-body');
      const mobileContainer = document.getElementById('ledger-mobile-cards');
      const emptyState = document.getElementById('ledger-empty-state');
      const table = document.getElementById('ledger-table');
      const showingCount = document.getElementById('ledger-showing-count');
      const totalCount = document.getElementById('ledger-total-count');

      showingCount.textContent = transactions.length;
      totalCount.textContent = store.state.transactions.length;

      if (!tbody) return;
      tbody.innerHTML = '';
      if (mobileContainer) mobileContainer.innerHTML = '';

      if (transactions.length === 0) {
        table.classList.add('hidden');
        if (mobileContainer) mobileContainer.classList.add('hidden');
        emptyState.classList.remove('hidden');
        return;
      }

      table.classList.remove('hidden');
      if (mobileContainer) mobileContainer.classList.remove('hidden');
      emptyState.classList.add('hidden');

      transactions.forEach(tx => {
        const part = store.state.master.particulars.find(p => p.id === tx.particularId);
        const cat = store.state.master.categories.find(c => c.id === tx.categoryId);

        // Mode badge styling
        const modeBadgeClasses = {
          'Cash': 'bg-emerald-50 text-emerald-700 border-emerald-200',
          'UPI': 'bg-indigo-50 text-indigo-700 border-indigo-200',
          'Bank Transfer': 'bg-blue-50 text-blue-700 border-blue-200',
          'Cheque': 'bg-amber-50 text-amber-700 border-amber-200',
          'Credit/Udhar': 'bg-rose-50 text-rose-700 border-rose-200'
        };

        const tr = document.createElement('tr');
        tr.className = 'border-b border-slate-100 hover:bg-slate-50/80 text-xs transition';
        tr.innerHTML = `
          <td class="py-3 px-4 font-mono font-medium text-slate-600 whitespace-nowrap">${tx.date}</td>
          <td class="py-3 px-4 font-bold text-slate-800">${part ? part.name : '<span class="text-slate-400 italic">Unassigned</span>'}</td>
          <td class="py-3 px-4 text-slate-700">${cat ? cat.name : '<span class="text-slate-400 italic">Unassigned</span>'}</td>
          <td class="py-3 px-4 text-slate-700 font-medium">${tx.personName || '—'}</td>
          <td class="py-3 px-4 text-right font-mono font-bold text-slate-900 whitespace-nowrap">${formatCurrency(tx.amount)}</td>
          <td class="py-3 px-4 whitespace-nowrap">
            <span class="px-2 py-0.5 rounded-full border text-[10px] font-semibold ${modeBadgeClasses[tx.paymentMode] || 'bg-slate-100 text-slate-700'}">
              ${tx.paymentMode}
            </span>
          </td>
          <td class="py-3 px-4 text-slate-600 max-w-xs">
            <div class="flex items-center gap-2">
              <span class="truncate" title="${tx.notes || ''}">${tx.notes || '—'}</span>
              ${tx.media ? `
                <button type="button" onclick="app.viewTransactionMedia('${tx.id}')" title="View attached bill/media" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-[10px] font-bold transition flex-shrink-0 cursor-pointer shadow-2xs">
                  <i data-lucide="paperclip" class="w-3 h-3"></i>
                  <span>Media</span>
                </button>
              ` : ''}
            </div>
          </td>
          <td class="py-3 px-4 text-center whitespace-nowrap">
            <div class="inline-flex flex-col items-center">
              <select onchange="app.togglePaidStatus('${tx.id}', this.value)"
                class="px-2 py-1 rounded-lg border text-[11px] font-bold cursor-pointer transition ${tx.paidStatus === 'Paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-300' : 'bg-slate-50 text-slate-600 border-slate-200'}">
                <option value="Unpaid" ${tx.paidStatus !== 'Paid' ? 'selected' : ''}>Unpaid</option>
                <option value="Paid" ${tx.paidStatus === 'Paid' ? 'selected' : ''}>Paid</option>
              </select>
              ${tx.paidStatus === 'Paid' ? `<span class="text-[10px] font-semibold text-emerald-700 mt-1 leading-tight">${tx.paidNote || 'Paid'}</span>` : ''}
            </div>
          </td>
          <td class="py-3 px-4 text-center whitespace-nowrap">
            <div class="flex items-center justify-center gap-1">
              <button onclick="app.openEditTransactionModal('${tx.id}')" title="Edit Row" class="p-1.5 text-slate-400 hover:text-brand-600 rounded-lg hover:bg-slate-100 transition">
                <i data-lucide="edit-2" class="w-3.5 h-3.5"></i>
              </button>
              <button onclick="app.deleteTransaction('${tx.id}')" title="Delete Row" class="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-100 transition">
                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </td>
        `;
        tbody.appendChild(tr);

        if (mobileContainer) {
          const card = document.createElement('div');
          card.className = 'p-4 space-y-2.5 hover:bg-slate-50 transition';
          card.innerHTML = `
            <div class="flex items-start justify-between gap-2">
              <div>
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="font-mono text-[11px] font-semibold text-slate-500">${tx.date}</span>
                  <span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 text-[11px] font-bold">${part ? part.name : 'Unassigned'}</span>
                  <span class="px-2 py-0.5 rounded-md bg-brand-50 text-brand-700 text-[11px] font-semibold">${cat ? cat.name : 'Unassigned'}</span>
                </div>
                <div class="text-sm font-bold text-slate-900 mt-1">${tx.personName || '—'}</div>
              </div>
              <div class="text-right flex-shrink-0">
                <div class="font-mono font-extrabold text-base text-slate-900">${formatCurrency(tx.amount)}</div>
                <span class="inline-block mt-0.5 px-2 py-0.5 rounded-full border text-[10px] font-semibold ${modeBadgeClasses[tx.paymentMode] || 'bg-slate-100 text-slate-700'}">
                  ${tx.paymentMode}
                </span>
              </div>
            </div>
            ${tx.notes && tx.notes !== '-' ? `<p class="text-xs text-slate-600 bg-slate-50 rounded-lg px-2.5 py-1.5 border border-slate-100">${tx.notes}</p>` : ''}
            <div class="flex items-center justify-between gap-2 pt-1">
              <div class="flex flex-col items-start">
                <select onchange="app.togglePaidStatus('${tx.id}', this.value)"
                  class="px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer transition ${tx.paidStatus === 'Paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-300' : 'bg-slate-50 text-slate-600 border-slate-200'}">
                  <option value="Unpaid" ${tx.paidStatus !== 'Paid' ? 'selected' : ''}>Unpaid</option>
                  <option value="Paid" ${tx.paidStatus === 'Paid' ? 'selected' : ''}>Paid</option>
                </select>
                ${tx.paidStatus === 'Paid' ? `<span class="text-[10px] font-semibold text-emerald-700 mt-1">${tx.paidNote || 'Paid'}</span>` : ''}
              </div>
              <div class="flex items-center gap-1.5">
                ${tx.media ? `<button type="button" onclick="app.viewTransactionMedia('${tx.id}')" class="px-2.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-1"><i data-lucide="paperclip" class="w-3.5 h-3.5"></i> Media</button>` : ''}
                <button onclick="app.openEditTransactionModal('${tx.id}')" class="p-2 text-slate-500 hover:text-brand-600 rounded-lg bg-slate-100 hover:bg-slate-200 transition" title="Edit">
                  <i data-lucide="edit-2" class="w-4 h-4"></i>
                </button>
                <button onclick="app.deleteTransaction('${tx.id}')" class="p-2 text-slate-500 hover:text-rose-600 rounded-lg bg-slate-100 hover:bg-rose-50 transition" title="Delete">
                  <i data-lucide="trash-2" class="w-4 h-4"></i>
                </button>
              </div>
            </div>
          `;
          mobileContainer.appendChild(card);
        }
      });

      if (window.lucide) lucide.createIcons();
    }

    togglePaidStatus(txId, status) {
      const tx = store.state.transactions.find(t => t.id === txId);
      if (!tx) return;
      tx.paidStatus = status === 'Paid' ? 'Paid' : 'Unpaid';
      tx.paidNote = tx.paidStatus === 'Paid' ? `Paid (${getTodayDateString()})` : '';
      store.saveState();
      this.applyFilters();
      this.showToast(
        tx.paidStatus === 'Paid' ? 'Marked as Paid & synced to GTCO Ledger' : 'Marked as Unpaid',
        tx.paidStatus === 'Paid' ? 'success' : 'info'
      );
    }

    updateRunningSummaries(filteredTransactions) {
      let totalAmount = 0;
      let cashTotal = 0;
      let digitalTotal = 0;
      let creditTotal = 0;
      const partBreakdown = {};

      filteredTransactions.forEach(tx => {
        const amt = Number(tx.amount) || 0;
        totalAmount += amt;

        if (tx.paymentMode === 'Cash') {
          cashTotal += amt;
        } else if (tx.paymentMode === 'Credit/Udhar') {
          creditTotal += amt;
        } else {
          // UPI, Bank Transfer, Cheque
          digitalTotal += amt;
        }

        const partId = tx.particularId || 'unassigned';
        partBreakdown[partId] = (partBreakdown[partId] || 0) + amt;
      });

      // Update KPI Elements
      document.getElementById('kpi-total-amount').textContent = totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      document.getElementById('kpi-tx-count-label').textContent = `Across ${filteredTransactions.length} transaction${filteredTransactions.length === 1 ? '' : 's'}`;

      document.getElementById('kpi-cash-amount').textContent = formatCurrency(cashTotal);
      document.getElementById('kpi-digital-amount').textContent = formatCurrency(digitalTotal);
      document.getElementById('kpi-credit-amount').textContent = formatCurrency(creditTotal);

      // Render Particular Spending Breakdown Badges
      const breakdownEl = document.getElementById('kpi-particular-breakdown');
      if (breakdownEl) {
        breakdownEl.innerHTML = '';
        const keys = Object.keys(partBreakdown);
        if (keys.length === 0) {
          breakdownEl.innerHTML = `<span class="text-xs text-slate-400 italic">No expense data in active filter</span>`;
        } else {
          keys.forEach(pId => {
            const part = store.state.master.particulars.find(p => p.id === pId);
            const name = part ? part.name : 'Other / Unassigned';
            const spent = partBreakdown[pId];
            const badge = document.createElement('div');
            badge.className = 'px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200/80 text-xs flex items-center gap-2';
            badge.innerHTML = `
              <span class="font-bold text-slate-700">${name}:</span>
              <span class="font-mono font-bold text-brand-700">${formatCurrency(spent)}</span>
            `;
            breakdownEl.appendChild(badge);
          });
        }
      }
    }

    // --- Row Edit Modal Handlers ---
    openEditTransactionModal(id) {
      const tx = store.state.transactions.find(t => t.id === id);
      if (!tx) return;

      document.getElementById('edit-tx-id').value = tx.id;
      document.getElementById('edit-tx-date').value = tx.date;
      document.getElementById('edit-tx-amount').value = tx.amount;
      document.getElementById('edit-tx-person').value = tx.personName || '';
      document.getElementById('edit-tx-mode').value = tx.paymentMode || 'Cash';
      document.getElementById('edit-tx-notes').value = tx.notes || '';
      this.currentEditMedia = tx.media ? { ...tx.media } : null;
      this.updateMediaPreviewUI('edit');

      // Populate edit particular dropdown
      const partSelect = document.getElementById('edit-tx-particular');
      partSelect.innerHTML = '';
      store.state.master.particulars.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = p.name;
        if (p.id === tx.particularId) opt.selected = true;
        partSelect.appendChild(opt);
      });

      // Populate edit category dropdown
      this.populateEditCategoryDropdown(tx.particularId, tx.categoryId);

      document.getElementById('modal-edit-transaction').classList.remove('hidden');
      if (window.lucide) lucide.createIcons();
    }

    togglePaidStatus(txId, status) {
      const tx = store.state.transactions.find(t => t.id === txId);
      if (!tx) return;
      tx.paidStatus = status === 'Paid' ? 'Paid' : 'Unpaid';
      tx.paidNote = tx.paidStatus === 'Paid' ? `Paid (${getTodayDateString()})` : '';
      store.saveState();
      this.applyFilters();
      this.showToast(
        tx.paidStatus === 'Paid' ? 'Marked as Paid & synced to GTCO Ledger' : 'Marked as Unpaid',
        tx.paidStatus === 'Paid' ? 'success' : 'info'
      );
    }

    onEditParticularChange() {
      const partId = document.getElementById('edit-tx-particular').value;
      this.populateEditCategoryDropdown(partId);
    }

    populateEditCategoryDropdown(partId, selectedCatId = null) {
      const catSelect = document.getElementById('edit-tx-category');
      catSelect.innerHTML = '';
      const available = store.state.master.categories.filter(c => !c.linkedParticularId || c.linkedParticularId === partId);
      available.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c.id;
        opt.textContent = c.name;
        if (c.id === selectedCatId) opt.selected = true;
        catSelect.appendChild(opt);
      });
    }

    handleSaveEditedTransaction(e) {
      e.preventDefault();
      const id = document.getElementById('edit-tx-id').value;
      const tx = store.state.transactions.find(t => t.id === id);
      if (!tx) return;

      tx.date = document.getElementById('edit-tx-date').value;
      tx.amount = parseFloat(document.getElementById('edit-tx-amount').value);
      tx.particularId = document.getElementById('edit-tx-particular').value;
      tx.categoryId = document.getElementById('edit-tx-category').value;
      tx.personName = document.getElementById('edit-tx-person').value.trim() || 'N/A';
      tx.paymentMode = document.getElementById('edit-tx-mode').value;
      tx.notes = document.getElementById('edit-tx-notes').value.trim();
      tx.media = this.currentEditMedia ? { ...this.currentEditMedia } : null;

      store.saveState();
      this.closeModals();
      this.applyFilters();
      this.renderRecentEntries();
      this.showToast('Transaction updated successfully', 'success');
    }

    deleteTransaction(id) {
      const tx = store.state.transactions.find(t => t.id === id);
      if (!tx) return;
      if (confirm(`Delete transaction for ${formatCurrency(tx.amount)} on ${tx.date}?`)) {
        store.state.transactions = store.state.transactions.filter(t => t.id !== id);
        store.saveState();
        this.applyFilters();
        this.renderRecentEntries();
        this.updateCountsBadge();
        this.showToast('Transaction removed', 'info');
      }
    }

    // =======================================================================
    // 6. TWO-WAY SHEETJS EXCEL SYNCHRONIZATION
    // =======================================================================

    /**
     * 1-Click Export to Excel (.xlsx)
     * Generates 2 Sheets:
     *  Sheet 1: Ledger_Transactions
     *  Sheet 2: Master_Lookups
     */
    exportToExcel() {
      if (typeof XLSX === 'undefined') {
        this.showToast('SheetJS library is still loading. Please check your internet connection.', 'error');
        return;
      }

      try {
        const wb = XLSX.utils.book_new();

        // Sheet 1: Ledger_Transactions
        const txData = store.state.transactions.map(tx => {
          const part = store.state.master.particulars.find(p => p.id === tx.particularId);
          const cat = store.state.master.categories.find(c => c.id === tx.categoryId);
          return {
            'Date': tx.date,
            'Particular': part ? part.name : 'Unassigned',
            'Category': cat ? cat.name : 'Unassigned',
            'Paid To': tx.personName || '',
            'Amount': tx.amount,
            'Mode': tx.paymentMode,
            'Description': tx.notes || '',
            'Media_Attached': tx.media ? ('Yes - ' + tx.media.name) : 'No'
          };
        });

        const wsTransactions = XLSX.utils.json_to_sheet(txData);
        XLSX.utils.book_append_sheet(wb, wsTransactions, 'Ledger_Transactions');

        // Sheet 2: Master_Lookups
        const masterLookups = [];

        store.state.master.particulars.forEach(p => {
          masterLookups.push({
            'Type': 'Particular',
            'ID': p.id,
            'Name': p.name,
            'Status': p.status,
            'Linked_To': '',
            'Role_Tag': '',
            'Phone': ''
          });
        });

        store.state.master.categories.forEach(c => {
          const linkedPart = store.state.master.particulars.find(p => p.id === c.linkedParticularId);
          masterLookups.push({
            'Type': 'Category',
            'ID': c.id,
            'Name': c.name,
            'Status': 'active',
            'Linked_To': linkedPart ? linkedPart.name : 'Global',
            'Role_Tag': '',
            'Phone': ''
          });
        });

        store.state.master.people.forEach(person => {
          masterLookups.push({
            'Type': 'Person',
            'ID': person.id,
            'Name': person.name,
            'Status': 'active',
            'Linked_To': '',
            'Role_Tag': person.roleTag || '',
            'Phone': person.phone || ''
          });
        });

        const wsMaster = XLSX.utils.json_to_sheet(masterLookups);
        XLSX.utils.book_append_sheet(wb, wsMaster, 'Master_Lookups');

        // Generate Filename
        const fileName = `Paisabhai_Ledger_${getTodayDateString()}.xlsx`;
        XLSX.writeFile(wb, fileName);
        this.showToast(`Exported "${fileName}" successfully!`, 'success');

      } catch (err) {
        console.error('Export error:', err);
        this.showToast('Failed to export Excel file', 'error');
      }
    }

    /**
     * Import Excel / CSV with auto-detection of missing Master items
     */
    handleExcelImport(e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      if (typeof XLSX === 'undefined') {
        this.showToast('SheetJS library unavailable', 'error');
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = new Uint8Array(event.target.result);
          const workbook = XLSX.read(data, { type: 'array' });

          // Determine target sheet (Ledger_Transactions or first sheet)
          const sheetName = workbook.SheetNames.includes('Ledger_Transactions')
            ? 'Ledger_Transactions'
            : workbook.SheetNames[0];

          const sheet = workbook.Sheets[sheetName];
          const rows = XLSX.utils.sheet_to_json(sheet, { defval: '' });

          if (!rows || rows.length === 0) {
            this.showToast('No transaction data found in file', 'error');
            return;
          }

          // Check also for Master_Lookups sheet if present
          if (workbook.SheetNames.includes('Master_Lookups')) {
            const masterSheet = workbook.Sheets['Master_Lookups'];
            const masterRows = XLSX.utils.sheet_to_json(masterSheet, { defval: '' });
            this.syncMasterFromLookupSheet(masterRows);
          }

          this.processImportRows(rows);

        } catch (err) {
          console.error('Import parse error:', err);
          this.showToast('Failed to parse Excel file. Check format.', 'error');
        } finally {
          e.target.value = ''; // Reset input
        }
      };

      reader.readAsArrayBuffer(file);
    }

    syncMasterFromLookupSheet(masterRows) {
      masterRows.forEach(row => {
        const type = (row.Type || row.type || '').toLowerCase();
        const name = (row.Name || row.name || '').trim();
        if (!name) return;

        if (type === 'particular') {
          const exists = store.state.master.particulars.some(p => p.name.toLowerCase() === name.toLowerCase());
          if (!exists) {
            store.state.master.particulars.push({
              id: generateId('part'),
              name: name,
              status: row.Status || 'active',
              order: store.state.master.particulars.length + 1
            });
          }
        } else if (type === 'category') {
          const exists = store.state.master.categories.some(c => c.name.toLowerCase() === name.toLowerCase());
          if (!exists) {
            store.state.master.categories.push({
              id: generateId('cat'),
              name: name,
              linkedParticularId: null
            });
          }
        } else if (type === 'person') {
          const exists = store.state.master.people.some(p => p.name.toLowerCase() === name.toLowerCase());
          if (!exists) {
            store.state.master.people.push({
              id: generateId('p'),
              name: name,
              roleTag: row.Role_Tag || null,
              phone: row.Phone || null
            });
          }
        }
      });
      store.saveState();
    }

    processImportRows(rows) {
      const newParticularsSet = new Set();
      const newCategoriesSet = new Set();
      const newPeopleSet = new Set();
      const parsedTransactions = [];

      rows.forEach(row => {
        // Standard column name mapping (case-insensitive)
        const dateRaw = row.Date || row.date || getTodayDateString();
        const partName = (row.Particular || row.particular || row.Cost_Center || 'General').trim();
        const catName = (row.Category || row.category || 'Miscellaneous').trim();
        const personName = (row['Paid To'] || row.Paid_To || row.Person || row.person || '').trim();
        const amount = parseFloat(row.Amount || row.amount || 0);
        const mode = row.Mode || row.mode || row.Payment_Mode || 'Cash';
        const notes = row.Description || row.description || row.Notes || row.notes || '';

        if (!partName || isNaN(amount) || amount <= 0) return;

        // Auto-detect missing particulars
        const part = store.state.master.particulars.find(p => p.name.toLowerCase() === partName.toLowerCase());
        if (!part) newParticularsSet.add(partName);

        // Auto-detect missing categories
        const cat = store.state.master.categories.find(c => c.name.toLowerCase() === catName.toLowerCase());
        if (!cat) newCategoriesSet.add(catName);

        // Auto-detect missing contacts
        if (personName && personName !== 'N/A') {
          const person = store.state.master.people.find(p => p.name.toLowerCase() === personName.toLowerCase());
          if (!person) newPeopleSet.add(personName);
        }

        parsedTransactions.push({
          date: dateRaw,
          partName,
          catName,
          personName: personName || 'N/A',
          amount,
          paymentMode: mode,
          notes
        });
      });

      if (parsedTransactions.length === 0) {
        this.showToast('No valid transactions found in file', 'error');
        return;
      }

      // If unrecognized items exist, prompt the user with reconciliation modal
      if (newParticularsSet.size > 0 || newCategoriesSet.size > 0 || newPeopleSet.size > 0) {
        this.pendingImport = {
          transactions: parsedTransactions,
          newParticulars: Array.from(newParticularsSet),
          newCategories: Array.from(newCategoriesSet),
          newPeople: Array.from(newPeopleSet)
        };
        this.showImportReconciliationModal();
      } else {
        // Directly import
        this.commitImportTransactions(parsedTransactions);
      }
    }

    showImportReconciliationModal() {
      const modal = document.getElementById('modal-import-reconcile');
      const pList = document.getElementById('import-new-particulars-list');
      const cList = document.getElementById('import-new-categories-list');
      const peList = document.getElementById('import-new-people-list');
      const countEl = document.getElementById('import-pending-count');

      countEl.textContent = this.pendingImport.transactions.length;

      pList.innerHTML = this.pendingImport.newParticulars.map(p =>
        `<span class="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold">${p}</span>`
      ).join(' ') || '<span class="text-slate-400 italic">None</span>';

      cList.innerHTML = this.pendingImport.newCategories.map(c =>
        `<span class="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-semibold">${c}</span>`
      ).join(' ') || '<span class="text-slate-400 italic">None</span>';

      peList.innerHTML = this.pendingImport.newPeople.map(pe =>
        `<span class="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 font-semibold">${pe}</span>`
      ).join(' ') || '<span class="text-slate-400 italic">None</span>';

      modal.classList.remove('hidden');
      if (window.lucide) lucide.createIcons();
    }

    togglePaidStatus(txId, status) {
      const tx = store.state.transactions.find(t => t.id === txId);
      if (!tx) return;
      tx.paidStatus = status === 'Paid' ? 'Paid' : 'Unpaid';
      tx.paidNote = tx.paidStatus === 'Paid' ? `Paid (${getTodayDateString()})` : '';
      store.saveState();
      this.applyFilters();
      this.showToast(
        tx.paidStatus === 'Paid' ? 'Marked as Paid & synced to GTCO Ledger' : 'Marked as Unpaid',
        tx.paidStatus === 'Paid' ? 'success' : 'info'
      );
    }

    confirmImportWithAutoRegister() {
      if (!this.pendingImport) return;

      // Register new particulars
      this.pendingImport.newParticulars.forEach(name => {
        store.state.master.particulars.push({
          id: generateId('part'),
          name,
          status: 'active',
          order: store.state.master.particulars.length + 1
        });
      });

      // Register new categories
      this.pendingImport.newCategories.forEach(name => {
        store.state.master.categories.push({
          id: generateId('cat'),
          name,
          linkedParticularId: null
        });
      });

      // Register new contacts
      this.pendingImport.newPeople.forEach(name => {
        store.state.master.people.push({
          id: generateId('p'),
          name,
          roleTag: 'Imported Contact',
          phone: null
        });
      });

      const txs = this.pendingImport.transactions;
      this.pendingImport = null;
      this.closeModals();

      this.commitImportTransactions(txs);
      this.renderMasterUI();
      this.populateEntryDropdowns();
      this.populateLedgerFilterDropdowns();
    }

    cancelImport() {
      this.pendingImport = null;
      this.closeModals();
      this.showToast('Import cancelled', 'info');
    }

    async syncFromGoogleSheet(silent = false) {
      if (!GOOGLE_SHEET_CSV_URL || typeof fetch !== 'function' || !window.XLSX) {
        if (!silent) this.showToast('Sync unavailable offline.', 'error');
        return;
      }
      try {
        if (!silent) this.showToast('Syncing from Google Sheet...', 'info');
        const res = await fetch(`${GOOGLE_SHEET_CSV_URL}&t=${Date.now()}`);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const csvText = await res.text();
        const wb = XLSX.read(csvText, { type: 'string', raw: false });
        const sheet = wb.Sheets[wb.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, raw: false });
        if (!rows || rows.length < 2) {
          if (!silent) this.showToast('No rows found in Google Sheet.', 'info');
          return;
        }

        const partByName = {};
        store.state.master.particulars.forEach(p => { partByName[p.name.toUpperCase().trim()] = p; });
        const catByName = {};
        store.state.master.categories.forEach(c => { catByName[c.name.toUpperCase().trim()] = c; });
        const peopleSet = new Set((store.state.master.people || []).map(p => p.name.toUpperCase().trim()));

        // Preserve paidStatus/paidNote/media from existing transactions by signature
        const preservedMeta = new Map();
        store.state.transactions.forEach(t => {
          if (t.paidStatus === 'Paid' || t.media) {
            const p = (store.state.master.particulars.find(x => x.id === t.particularId)?.name || '').toUpperCase();
            const c = (store.state.master.categories.find(x => x.id === t.categoryId)?.name || '').toUpperCase();
            const key = `${t.date}|${p}|${c}|${(t.personName || 'N/A').toUpperCase()}|${Number(t.amount) || 0}`;
            preservedMeta.set(key, { paidStatus: t.paidStatus, paidNote: t.paidNote, media: t.media });
          }
        });

        let dateCol = 5, partCol = 6, catCol = 8, personCol = 9, modeCol = 10, noteCol = 11, amtCol = 12;
        let startRow = 1;
        for (let r = 0; r < Math.min(10, rows.length); r++) {
          const row = rows[r] || [];
          const upperRow = row.map(c => String(c || '').toUpperCase().trim());
          const dIdx = upperRow.indexOf('DATE');
          const pIdx = upperRow.indexOf('CATAGOIRY');
          const aIdx = upperRow.indexOf('AMOUNT');
          if (dIdx !== -1 && pIdx !== -1 && aIdx !== -1) {
            dateCol = dIdx;
            partCol = pIdx;
            catCol = upperRow.indexOf('PERTICULER') !== -1 ? upperRow.indexOf('PERTICULER') : pIdx + 2;
            personCol = upperRow.indexOf('TRANSACTION') !== -1 ? upperRow.indexOf('TRANSACTION') : catCol + 1;
            modeCol = personCol + 1;
            noteCol = upperRow.indexOf('DETAIL') !== -1 ? upperRow.indexOf('DETAIL') : personCol + 2;
            amtCol = aIdx;
            startRow = r + 1;
            break;
          }
        }

        let lastDate = getTodayDateString();
        const sheetTxs = [];

        for (let r = startRow; r < rows.length; r++) {
          const row = rows[r];
          if (!row || !row.length) continue;

          const rawDate = row[dateCol] ? String(row[dateCol]).trim() : '';
          if (rawDate && rawDate.toUpperCase() !== 'X') {
            const m = rawDate.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/);
            if (m) {
              let d = parseInt(m[1], 10);
              let mo = parseInt(m[2], 10);
              let y = parseInt(m[3], 10);
              if (y < 100) y += 2000;
              if (y === 2025 && mo === 9) y = 2026;
              if (mo > 12 && d <= 12) { const tmp = d; d = mo; mo = tmp; }
              lastDate = `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
            } else if (/^\d{4}-\d{2}-\d{2}$/.test(rawDate)) {
              lastDate = rawDate;
            }
          }

          const partVal = row[partCol] ? String(row[partCol]).trim() : '';
          const catVal = row[catCol] ? String(row[catCol]).trim() : '';
          const contactVal = row[personCol] ? String(row[personCol]).trim() : '';
          const modeVal = row[modeCol] ? String(row[modeCol]).trim() : '';
          const noteVal = row[noteCol] ? String(row[noteCol]).trim() : '';
          const amtVal = row[amtCol] ? String(row[amtCol]).replace(/,/g, '').trim() : '';

          if (!partVal || partVal.toUpperCase() === 'X' || partVal.toUpperCase() === 'CATAGOIRY') continue;
          const amt = parseFloat(amtVal);
          if (isNaN(amt) || amt <= 0) continue;

          const pName = partVal.toUpperCase();
          const cName = (catVal && catVal.toUpperCase() !== 'X') ? catVal.toUpperCase() : 'OTHERS';

          let part = partByName[pName];
          if (!part) {
            part = { id: generateId('part'), name: pName, status: 'active', order: store.state.master.particulars.length + 1 };
            store.state.master.particulars.push(part);
            partByName[pName] = part;
          }

          let cat = catByName[cName];
          if (!cat) {
            cat = { id: generateId('cat'), name: cName, linkedParticularId: null };
            store.state.master.categories.push(cat);
            catByName[cName] = cat;
          }

          let person = contactVal;
          let note = noteVal;
          if (!person || person.toUpperCase() === 'X' || person === '0') {
            if (noteVal && peopleSet.has(noteVal.toUpperCase().trim())) {
              person = noteVal.trim();
              note = '-';
            } else {
              person = 'N/A';
            }
          } else {
            const pUp = person.toUpperCase().trim();
            if (!peopleSet.has(pUp) && pUp !== 'N/A') {
              if (!store.state.master.people) store.state.master.people = [];
              store.state.master.people.push({ id: generateId('p'), name: pUp, roleTag: null, phone: null });
              peopleSet.add(pUp);
            }
          }

          if (!note || note.toUpperCase() === 'X' || note === '0') note = '-';

          let mode = 'Cash';
          if (modeVal && (modeVal.toUpperCase().includes('ON') || modeVal.toUpperCase().includes('GPAY') || modeVal.toUpperCase().includes('ONLINE'))) {
            mode = 'Online';
          }

          const metaKey = `${lastDate}|${pName}|${cName}|${(person || 'N/A').toUpperCase()}|${amt}`;
          const meta = preservedMeta.get(metaKey);

          sheetTxs.push({
            id: `tx_gs_${r}`,
            date: lastDate,
            particularId: part.id,
            categoryId: cat.id,
            personName: person,
            amount: amt,
            paymentMode: mode,
            notes: note,
            media: meta ? meta.media : null,
            paidStatus: meta ? meta.paidStatus : undefined,
            paidNote: meta ? meta.paidNote : undefined,
            source: 'gsheet'
          });
        }

        // Keep any manual in-app entries, replace sheet-synced/historical entries with exact Google Sheet state
        const manualTxs = store.state.transactions.filter(t => !String(t.id).startsWith('tx_hist_') && !String(t.id).startsWith('tx_gs_') && t.source !== 'gsheet');
        store.state.transactions = [...manualTxs, ...sheetTxs].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

        store.saveState();
        this.renderMasterUI();
        this.populateEntryDropdowns();
        this.populateLedgerFilterDropdowns();
        this.applyFilters();
        this.renderRecentEntries();
        this.updateCountsBadge();

        if (!silent) {
          this.showToast(`Synced ${sheetTxs.length} entries from Google Sheet!`, 'success');
        }
      } catch (err) {
        console.error('Google Sheet sync error:', err);
        if (!silent) this.showToast('Could not sync Google Sheet. Check internet/sharing.', 'error');
      }
    }

    clearAllTransactions() {
      if (!confirm('Clear all entries in Paisabhai? Your Master lists (Particulars, Categories, Contacts) will be kept so you can re-import from Excel cleanly.')) {
        return;
      }
      store.state.transactions = [];
      store.saveState();
      this.applyFilters();
      this.renderRecentEntries();
      this.updateCountsBadge();
      this.showToast('All entries cleared. Click Import Excel to load fresh entries.', 'info');
    }

    importMasterExcel(e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (!window.XLSX) {
        this.showToast('Excel library not loaded yet. Please try again.', 'error');
        e.target.value = '';
        return;
      }

      const reader = new FileReader();
      reader.onload = (evt) => {
        try {
          const data = new Uint8Array(evt.target.result);
          const wb = XLSX.read(data, { type: 'array', raw: false });
          const sheetName = wb.SheetNames.find(n => n.toUpperCase().includes('MASTER 26-27'))
            || wb.SheetNames.find(n => n.toUpperCase().includes('JUN 26'))
            || wb.SheetNames[0];
          const sheet = wb.Sheets[sheetName];
          const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, raw: false });

          // Build lookup maps
          const partById = {};
          const partByName = {};
          store.state.master.particulars.forEach(p => {
            partById[p.id] = p.name.toUpperCase().trim();
            partByName[p.name.toUpperCase().trim()] = p;
          });

          const catById = {};
          const catByName = {};
          store.state.master.categories.forEach(c => {
            catById[c.id] = c.name.toUpperCase().trim();
            catByName[c.name.toUpperCase().trim()] = c;
          });

          const peopleSet = new Set((store.state.master.people || []).map(p => p.name.toUpperCase().trim()));

          // Build multiset pool of existing transactions for deduplication & update matching
          const existingPool = store.state.transactions.map(t => ({
            tx: t,
            date: t.date,
            particular: partById[t.particularId] || '',
            category: catById[t.categoryId] || '',
            personName: (t.personName || 'N/A').toUpperCase().trim(),
            amount: Number(t.amount) || 0,
            used: false
          }));

          // Detect column offsets from header row
          let dateCol = 0, partCol = 1, catCol = 3, personCol = 4, modeCol = 5, noteCol = 6, amtCol = 7;
          let startRow = 1;
          for (let r = 0; r < Math.min(10, rows.length); r++) {
            const row = rows[r] || [];
            const upperRow = row.map(c => String(c || '').toUpperCase().trim());
            const dIdx = upperRow.indexOf('DATE');
            const pIdx = upperRow.indexOf('CATAGOIRY');
            const aIdx = upperRow.indexOf('AMOUNT');
            if (dIdx !== -1 && pIdx !== -1 && aIdx !== -1) {
              dateCol = dIdx;
              partCol = pIdx;
              catCol = upperRow.indexOf('PERTICULER') !== -1 ? upperRow.indexOf('PERTICULER') : pIdx + 2;
              personCol = upperRow.indexOf('TRANSACTION') !== -1 ? upperRow.indexOf('TRANSACTION') : catCol + 1;
              modeCol = personCol + 1;
              noteCol = upperRow.indexOf('DETAIL') !== -1 ? upperRow.indexOf('DETAIL') : personCol + 2;
              amtCol = aIdx;
              startRow = r + 1;
              break;
            }
          }

          let lastDate = getTodayDateString();
          let addedCount = 0;
          let updatedCount = 0;
          let skippedCount = 0;

          for (let r = startRow; r < rows.length; r++) {
            const row = rows[r];
            if (!row || !row.length) continue;

            const rawDate = row[dateCol] ? String(row[dateCol]).trim() : '';
            if (rawDate && rawDate.toUpperCase() !== 'X') {
              const m = rawDate.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/);
              if (m) {
                let d = parseInt(m[1], 10);
                let mo = parseInt(m[2], 10);
                let y = parseInt(m[3], 10);
                if (y < 100) y += 2000;
                if (y === 2025 && mo === 9) y = 2026;
                if (mo > 12 && d <= 12) { const tmp = d; d = mo; mo = tmp; }
                lastDate = `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
              } else if (/^\d{4}-\d{2}-\d{2}$/.test(rawDate)) {
                lastDate = rawDate;
              }
            }

            const partVal = row[partCol] ? String(row[partCol]).trim() : '';
            const catVal = row[catCol] ? String(row[catCol]).trim() : '';
            const contactVal = row[personCol] ? String(row[personCol]).trim() : '';
            const modeVal = row[modeCol] ? String(row[modeCol]).trim() : '';
            const noteVal = row[noteCol] ? String(row[noteCol]).trim() : '';
            const amtVal = row[amtCol] ? String(row[amtCol]).replace(/,/g, '').trim() : '';

            if (!partVal || partVal.toUpperCase() === 'X' || partVal.toUpperCase() === 'CATAGOIRY') continue;
            const amt = parseFloat(amtVal);
            if (isNaN(amt) || amt <= 0) continue;

            const pName = partVal.toUpperCase();
            const cName = (catVal && catVal.toUpperCase() !== 'X') ? catVal.toUpperCase() : 'OTHERS';

            let person = contactVal;
            let note = noteVal;
            if (!person || person.toUpperCase() === 'X' || person === '0') {
              if (noteVal && peopleSet.has(noteVal.toUpperCase().trim())) {
                person = noteVal.trim();
                note = '-';
              } else {
                person = 'N/A';
              }
            } else {
              const pUp = person.toUpperCase().trim();
              if (!peopleSet.has(pUp) && pUp !== 'N/A') {
                if (!store.state.master.people) store.state.master.people = [];
                store.state.master.people.push({ id: generateId('p'), name: pUp, roleTag: null, phone: null });
                peopleSet.add(pUp);
              }
            }

            if (!note || note.toUpperCase() === 'X' || note === '0') note = '-';

            let mode = 'Cash';
            if (modeVal && (modeVal.toUpperCase().includes('ON') || modeVal.toUpperCase().includes('GPAY') || modeVal.toUpperCase().includes('ONLINE'))) {
              mode = 'Online';
            }

            const personUpper = (person || 'N/A').toUpperCase().trim();

            // 1. Try exact match (date, particular, category, amount, personName)
            let matchIdx = existingPool.findIndex(item =>
              !item.used &&
              item.date === lastDate &&
              item.particular === pName &&
              item.category === cName &&
              item.personName === personUpper &&
              Math.abs(item.amount - amt) < 0.01
            );

            // 2. Fallback match (date, particular, category, amount) to catch edited Payee/Notes/Mode
            if (matchIdx === -1) {
              matchIdx = existingPool.findIndex(item =>
                !item.used &&
                item.date === lastDate &&
                item.particular === pName &&
                item.category === cName &&
                Math.abs(item.amount - amt) < 0.01
              );
            }

            if (matchIdx !== -1) {
              const matched = existingPool[matchIdx];
              matched.used = true;
              const existingTx = matched.tx;
              if (
                (existingTx.personName || 'N/A') !== person ||
                (existingTx.notes || '-') !== note ||
                (existingTx.paymentMode || 'Cash') !== mode
              ) {
                existingTx.personName = person;
                existingTx.notes = note;
                existingTx.paymentMode = mode;
                updatedCount++;
              } else {
                skippedCount++;
              }
              continue;
            }

            // Ensure Particular exists
            let part = partByName[pName];
            if (!part) {
              part = { id: generateId('part'), name: pName, status: 'active', order: store.state.master.particulars.length + 1 };
              store.state.master.particulars.push(part);
              partByName[pName] = part;
            }

            // Ensure Category exists
            let cat = catByName[cName];
            if (!cat) {
              cat = { id: generateId('cat'), name: cName, linkedParticularId: null };
              store.state.master.categories.push(cat);
              catByName[cName] = cat;
            }

            store.state.transactions.unshift({
              id: generateId('tx'),
              date: lastDate,
              particularId: part.id,
              categoryId: cat.id,
              personName: person,
              amount: amt,
              paymentMode: mode,
              notes: note,
              media: null
            });
            addedCount++;
          }

          if (addedCount > 0 || updatedCount > 0) {
            store.saveState();
            this.renderMasterUI();
            this.populateEntryDropdowns();
            this.populateLedgerFilterDropdowns();
            this.applyFilters();
            this.renderRecentEntries();
            this.updateCountsBadge();
          }

          this.showToast(`Excel Sync: ${addedCount} added, ${updatedCount} updated, ${skippedCount} unchanged.`, (addedCount > 0 || updatedCount > 0) ? 'success' : 'info');
        } catch (err) {
          console.error('Excel import error:', err);
          this.showToast('Failed to read Excel file. Check format.', 'error');
        } finally {
          e.target.value = '';
        }
      };
      reader.readAsArrayBuffer(file);
    }

    commitImportTransactions(rawTransactions) {
      let count = 0;
      rawTransactions.forEach(item => {
        // Find or fallback particularId
        let part = store.state.master.particulars.find(p => p.name.toLowerCase() === item.partName.toLowerCase());
        if (!part) {
          part = { id: generateId('part'), name: item.partName, status: 'active', order: store.state.master.particulars.length + 1 };
          store.state.master.particulars.push(part);
        }

        // Find or fallback categoryId
        let cat = store.state.master.categories.find(c => c.name.toLowerCase() === item.catName.toLowerCase());
        if (!cat) {
          cat = { id: generateId('cat'), name: item.catName, linkedParticularId: null };
          store.state.master.categories.push(cat);
        }

        store.state.transactions.unshift({
          id: generateId('tx'),
          date: item.date,
          particularId: part.id,
          categoryId: cat.id,
          personName: item.personName,
          amount: item.amount,
          paymentMode: item.paymentMode,
          notes: item.notes
        });
        count++;
      });

      store.saveState();
      this.applyFilters();
      this.renderRecentEntries();
      this.updateCountsBadge();
      this.showToast(`Successfully imported ${count} transactions!`, 'success');
    }

    // =======================================================================
    // 7. BACKUP, RESTORE & DATA RESET
    // =======================================================================

    downloadJsonBackup() {
      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(store.state, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute('href', dataStr);
      downloadAnchor.setAttribute('download', `Paisabhai_Backup_${getTodayDateString()}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      this.showToast('Backup JSON downloaded', 'success');
    }

    restoreJsonBackup(e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target.result);
          if (parsed && parsed.master && Array.isArray(parsed.transactions)) {
            store.state = parsed;
            store.saveState();
            this.init();
            this.showToast('Backup restored successfully!', 'success');
          } else {
            this.showToast('Invalid backup file structure', 'error');
          }
        } catch (err) {
          this.showToast('Error parsing JSON backup file', 'error');
        } finally {
          e.target.value = '';
        }
      };
      reader.readAsText(file);
    }

    confirmResetAllData() {
      const pass = prompt('Type "RESET" to wipe all data and start completely fresh:');
      if (pass === 'RESET') {
        store.resetToCleanSlate();
        this.init();
        this.showToast('All data has been reset to a clean slate.', 'info');
      }
    }
  }

  // Instantiate application on window load
  window.app = new AppController();
  window.addEventListener('DOMContentLoaded', () => {
    window.app.init();
  });

})();
