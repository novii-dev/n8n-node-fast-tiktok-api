import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';

function getFixedCollectionParam(
	context: IExecuteFunctions,
	paramName: string,
	itemIndex: number,
	optionName: string,
	transformType: 'passthrough' | 'mapValues',
): Record<string, any> {
	const param = context.getNodeParameter(paramName, itemIndex, {}) as { [key: string]: any[] };
	if (!param?.[optionName]?.length) return {};

	let result = param[optionName];
	if (transformType === 'mapValues') {
		result = result.map((item: any) => item.value).filter((value: any) => value !== '');
	}
	return result.length ? { [paramName]: result } : {};
}

function getOptionalParam(context: IExecuteFunctions, paramName: string, itemIndex: number): Record<string, any> {
	const value = context.getNodeParameter(paramName, itemIndex);
	return value !== undefined && value !== null && value !== '' ? { [paramName]: value } : {};
}

export function buildActorInput(context: IExecuteFunctions, itemIndex: number): Record<string, any> {
	return {
		// 📊 What to scrape (type)
		type: context.getNodeParameter('type', itemIndex),
		// 🌍 Country (region)
		...getOptionalParam(context, 'region', itemIndex),
		// 🔎 Keyword (Search) (keyword)
		...getOptionalParam(context, 'keyword', itemIndex),
		// 🔗 URL (Hashtag, User, Sound, Comments) (url)
		...getOptionalParam(context, 'url', itemIndex),
		// 🔗 Video URLs or IDs (Videos) (urls)
		...getFixedCollectionParam(context, 'urls', itemIndex, 'values', 'mapValues'),
		// 🆔 User ID (User, optional) (userId)
		...getOptionalParam(context, 'userId', itemIndex),
		// 💯 Max results (limit)
		limit: context.getNodeParameter('limit', itemIndex),
		// ♾️ Scrape all results (isUnlimited)
		isUnlimited: context.getNodeParameter('isUnlimited', itemIndex),
		// Sort by (Search): 0 Relevance, 1 Most liked, 2 Most recent (sortType)
		sortType: context.getNodeParameter('sortType', itemIndex),
		// Publish date (Search) (publishTime)
		...getOptionalParam(context, 'publishTime', itemIndex),
		// Custom map function (customMapFunction)
		...getOptionalParam(context, 'customMapFunction', itemIndex),
		// Proxy URL (proxyUrl)
		...getOptionalParam(context, 'proxyUrl', itemIndex),
	};
}

const authenticationProperties: INodeProperties[] = [
	{
		displayName: 'Authentication',
		name: 'authentication',
		type: 'options',
		options: [
			{
				name: 'API Key',
				value: 'apifyApi',
			},
			{
				name: 'OAuth2',
				value: 'apifyOAuth2Api',
			},
		],
		default: 'apifyApi',
		description: 'Choose which authentication method to use',
	},
];

export const actorProperties: INodeProperties[] = [
  {
    "displayName": "📊 What to scrape",
    "name": "type",
    "description": "Pick a source, then fill in only the fields marked for it below.",
    "required": true,
    "default": "TREND",
    "type": "options",
    "options": [
      {
        "name": "Search by keyword",
        "value": "SEARCH"
      },
      {
        "name": "Trending videos",
        "value": "TREND"
      },
      {
        "name": "Hashtag (URL)",
        "value": "HASHTAG"
      },
      {
        "name": "User profile (URL)",
        "value": "USER"
      },
      {
        "name": "Sound (URL)",
        "value": "MUSIC"
      },
      {
        "name": "Videos (URLs or IDs)",
        "value": "VIDEO"
      },
      {
        "name": "Comments of a video (URL)",
        "value": "COMMENT"
      }
    ]
  },
  {
    "displayName": "🌍 Country",
    "name": "region",
    "description": "Country to scrape from. Used by Search and Trending videos.",
    "required": false,
    "default": "GB",
    "type": "options",
    "options": [
      {
        "name": "None",
        "value": ""
      },
      {
        "name": "United Kingdom",
        "value": "GB"
      },
      {
        "name": "Afghanistan",
        "value": "AF"
      },
      {
        "name": "Albania",
        "value": "AL"
      },
      {
        "name": "Algeria",
        "value": "DZ"
      },
      {
        "name": "American Samoa",
        "value": "AS"
      },
      {
        "name": "Andorra",
        "value": "AD"
      },
      {
        "name": "Angola",
        "value": "AO"
      },
      {
        "name": "Anguilla",
        "value": "AI"
      },
      {
        "name": "Antarctica",
        "value": "AQ"
      },
      {
        "name": "Antigua and Barbuda",
        "value": "AG"
      },
      {
        "name": "Argentina",
        "value": "AR"
      },
      {
        "name": "Armenia",
        "value": "AM"
      },
      {
        "name": "Aruba",
        "value": "AW"
      },
      {
        "name": "Australia",
        "value": "AU"
      },
      {
        "name": "Austria",
        "value": "AT"
      },
      {
        "name": "Azerbaijan",
        "value": "AZ"
      },
      {
        "name": "Bahamas",
        "value": "BS"
      },
      {
        "name": "Bahrain",
        "value": "BH"
      },
      {
        "name": "Bangladesh",
        "value": "BD"
      },
      {
        "name": "Barbados",
        "value": "BB"
      },
      {
        "name": "Belarus",
        "value": "BY"
      },
      {
        "name": "Belgium",
        "value": "BE"
      },
      {
        "name": "Belize",
        "value": "BZ"
      },
      {
        "name": "Benin",
        "value": "BJ"
      },
      {
        "name": "Bermuda",
        "value": "BM"
      },
      {
        "name": "Bhutan",
        "value": "BT"
      },
      {
        "name": "Bolivia",
        "value": "BO"
      },
      {
        "name": "Bonaire",
        "value": "BQ"
      },
      {
        "name": "Bosnia and Herzegovina",
        "value": "BA"
      },
      {
        "name": "Botswana",
        "value": "BW"
      },
      {
        "name": "Bouvet Island",
        "value": "BV"
      },
      {
        "name": "Brazil",
        "value": "BR"
      },
      {
        "name": "British Indian Ocean Territory",
        "value": "IO"
      },
      {
        "name": "British Virgin Islands",
        "value": "VG"
      },
      {
        "name": "Brunei",
        "value": "BN"
      },
      {
        "name": "Bulgaria",
        "value": "BG"
      },
      {
        "name": "Burkina Faso",
        "value": "BF"
      },
      {
        "name": "Burundi",
        "value": "BI"
      },
      {
        "name": "Cambodia",
        "value": "KH"
      },
      {
        "name": "Cameroon",
        "value": "CM"
      },
      {
        "name": "Canada",
        "value": "CA"
      },
      {
        "name": "Cape Verde",
        "value": "CV"
      },
      {
        "name": "Cayman Islands",
        "value": "KY"
      },
      {
        "name": "Central African Republic",
        "value": "CF"
      },
      {
        "name": "Chile",
        "value": "CL"
      },
      {
        "name": "China",
        "value": "CN"
      },
      {
        "name": "Christmas Island",
        "value": "CX"
      },
      {
        "name": "Cocos [Keeling] Islands",
        "value": "CC"
      },
      {
        "name": "Colombia",
        "value": "CO"
      },
      {
        "name": "Comoros",
        "value": "KM"
      },
      {
        "name": "Cook Islands",
        "value": "CK"
      },
      {
        "name": "Costa Rica",
        "value": "CR"
      },
      {
        "name": "Croatia",
        "value": "HR"
      },
      {
        "name": "Cuba",
        "value": "CU"
      },
      {
        "name": "Curacao",
        "value": "CW"
      },
      {
        "name": "Cyprus",
        "value": "CY"
      },
      {
        "name": "Czech Republic",
        "value": "CZ"
      },
      {
        "name": "Democratic Republic of the Congo",
        "value": "CD"
      },
      {
        "name": "Denmark",
        "value": "DK"
      },
      {
        "name": "Djibouti",
        "value": "DJ"
      },
      {
        "name": "Dominica",
        "value": "DM"
      },
      {
        "name": "Dominican Republic",
        "value": "DO"
      },
      {
        "name": "East Timor",
        "value": "TL"
      },
      {
        "name": "Ecuador",
        "value": "EC"
      },
      {
        "name": "Egypt",
        "value": "EG"
      },
      {
        "name": "El Salvador",
        "value": "SV"
      },
      {
        "name": "Equatorial Guinea",
        "value": "GQ"
      },
      {
        "name": "Eritrea",
        "value": "ER"
      },
      {
        "name": "Estonia",
        "value": "EE"
      },
      {
        "name": "Ethiopia",
        "value": "ET"
      },
      {
        "name": "Falkland Islands",
        "value": "FK"
      },
      {
        "name": "Faroe Islands",
        "value": "FO"
      },
      {
        "name": "Fiji",
        "value": "FJ"
      },
      {
        "name": "Finland",
        "value": "FI"
      },
      {
        "name": "France",
        "value": "FR"
      },
      {
        "name": "French Guiana",
        "value": "GF"
      },
      {
        "name": "French Polynesia",
        "value": "PF"
      },
      {
        "name": "French Southern Territories",
        "value": "TF"
      },
      {
        "name": "Gabon",
        "value": "GA"
      },
      {
        "name": "Gambia",
        "value": "GM"
      },
      {
        "name": "Georgia",
        "value": "GE"
      },
      {
        "name": "Germany",
        "value": "DE"
      },
      {
        "name": "Ghana",
        "value": "GH"
      },
      {
        "name": "Gibraltar",
        "value": "GI"
      },
      {
        "name": "Greece",
        "value": "GR"
      },
      {
        "name": "Greenland",
        "value": "GL"
      },
      {
        "name": "Grenada",
        "value": "GD"
      },
      {
        "name": "Guadeloupe",
        "value": "GP"
      },
      {
        "name": "Guam",
        "value": "GU"
      },
      {
        "name": "Guatemala",
        "value": "GT"
      },
      {
        "name": "Guernsey",
        "value": "GG"
      },
      {
        "name": "Guinea",
        "value": "GN"
      },
      {
        "name": "Guinea-Bissau",
        "value": "GW"
      },
      {
        "name": "Guyana",
        "value": "GY"
      },
      {
        "name": "Haiti",
        "value": "HT"
      },
      {
        "name": "Heard Island and McDonald Islands",
        "value": "HM"
      },
      {
        "name": "Honduras",
        "value": "HN"
      },
      {
        "name": "Hong Kong",
        "value": "HK"
      },
      {
        "name": "Hungary",
        "value": "HU"
      },
      {
        "name": "Iceland",
        "value": "IS"
      },
      {
        "name": "India",
        "value": "IN"
      },
      {
        "name": "Indonesia",
        "value": "ID"
      },
      {
        "name": "Iran",
        "value": "IR"
      },
      {
        "name": "Iraq",
        "value": "IQ"
      },
      {
        "name": "Ireland",
        "value": "IE"
      },
      {
        "name": "Isle of Man",
        "value": "IM"
      },
      {
        "name": "Israel",
        "value": "IL"
      },
      {
        "name": "Italy",
        "value": "IT"
      },
      {
        "name": "Ivory Coast",
        "value": "CI"
      },
      {
        "name": "Jamaica",
        "value": "JM"
      },
      {
        "name": "Japan",
        "value": "JP"
      },
      {
        "name": "Jersey",
        "value": "JE"
      },
      {
        "name": "Jordan",
        "value": "JO"
      },
      {
        "name": "Kazakhstan",
        "value": "KZ"
      },
      {
        "name": "Kenya",
        "value": "KE"
      },
      {
        "name": "Kiribati",
        "value": "KI"
      },
      {
        "name": "Kosovo",
        "value": "XK"
      },
      {
        "name": "Kuwait",
        "value": "KW"
      },
      {
        "name": "Kyrgyzstan",
        "value": "KG"
      },
      {
        "name": "Laos",
        "value": "LA"
      },
      {
        "name": "Latvia",
        "value": "LV"
      },
      {
        "name": "Lebanon",
        "value": "LB"
      },
      {
        "name": "Lesotho",
        "value": "LS"
      },
      {
        "name": "Liberia",
        "value": "LR"
      },
      {
        "name": "Libya",
        "value": "LY"
      },
      {
        "name": "Liechtenstein",
        "value": "LI"
      },
      {
        "name": "Lithuania",
        "value": "LT"
      },
      {
        "name": "Luxembourg",
        "value": "LU"
      },
      {
        "name": "Macao",
        "value": "MO"
      },
      {
        "name": "Madagascar",
        "value": "MG"
      },
      {
        "name": "Malawi",
        "value": "MW"
      },
      {
        "name": "Malaysia",
        "value": "MY"
      },
      {
        "name": "Maldives",
        "value": "MV"
      },
      {
        "name": "Mali",
        "value": "ML"
      },
      {
        "name": "Malta",
        "value": "MT"
      },
      {
        "name": "Marshall Islands",
        "value": "MH"
      },
      {
        "name": "Martinique",
        "value": "MQ"
      },
      {
        "name": "Mauritania",
        "value": "MR"
      },
      {
        "name": "Mauritius",
        "value": "MU"
      },
      {
        "name": "Mayotte",
        "value": "YT"
      },
      {
        "name": "Mexico",
        "value": "MX"
      },
      {
        "name": "Micronesia",
        "value": "FM"
      },
      {
        "name": "Moldova",
        "value": "MD"
      },
      {
        "name": "Monaco",
        "value": "MC"
      },
      {
        "name": "Mongolia",
        "value": "MN"
      },
      {
        "name": "Montenegro",
        "value": "ME"
      },
      {
        "name": "Montserrat",
        "value": "MS"
      },
      {
        "name": "Morocco",
        "value": "MA"
      },
      {
        "name": "Mozambique",
        "value": "MZ"
      },
      {
        "name": "Myanmar [Burma]",
        "value": "MM"
      },
      {
        "name": "Namibia",
        "value": "NA"
      },
      {
        "name": "Nauru",
        "value": "NR"
      },
      {
        "name": "Nepal",
        "value": "NP"
      },
      {
        "name": "Netherlands",
        "value": "NL"
      },
      {
        "name": "New Caledonia",
        "value": "NC"
      },
      {
        "name": "New Zealand",
        "value": "NZ"
      },
      {
        "name": "Nicaragua",
        "value": "NI"
      },
      {
        "name": "Niger",
        "value": "NE"
      },
      {
        "name": "Nigeria",
        "value": "NG"
      },
      {
        "name": "Niue",
        "value": "NU"
      },
      {
        "name": "Norfolk Island",
        "value": "NF"
      },
      {
        "name": "North Korea",
        "value": "KP"
      },
      {
        "name": "North Macedonia",
        "value": "MK"
      },
      {
        "name": "Northern Mariana Islands",
        "value": "MP"
      },
      {
        "name": "Norway",
        "value": "NO"
      },
      {
        "name": "Oman",
        "value": "OM"
      },
      {
        "name": "Pakistan",
        "value": "PK"
      },
      {
        "name": "Palau",
        "value": "PW"
      },
      {
        "name": "Palestine",
        "value": "PS"
      },
      {
        "name": "Panama",
        "value": "PA"
      },
      {
        "name": "Papua New Guinea",
        "value": "PG"
      },
      {
        "name": "Paraguay",
        "value": "PY"
      },
      {
        "name": "Peru",
        "value": "PE"
      },
      {
        "name": "Philippines",
        "value": "PH"
      },
      {
        "name": "Pitcairn Islands",
        "value": "PN"
      },
      {
        "name": "Poland",
        "value": "PL"
      },
      {
        "name": "Portugal",
        "value": "PT"
      },
      {
        "name": "Puerto Rico",
        "value": "PR"
      },
      {
        "name": "Qatar",
        "value": "QA"
      },
      {
        "name": "Republic of the Congo",
        "value": "CG"
      },
      {
        "name": "Romania",
        "value": "RO"
      },
      {
        "name": "Russia",
        "value": "RU"
      },
      {
        "name": "Rwanda",
        "value": "RW"
      },
      {
        "name": "Réunion",
        "value": "RE"
      },
      {
        "name": "Saint Barthélemy",
        "value": "BL"
      },
      {
        "name": "Saint Helena",
        "value": "SH"
      },
      {
        "name": "Saint Kitts and Nevis",
        "value": "KN"
      },
      {
        "name": "Saint Lucia",
        "value": "LC"
      },
      {
        "name": "Saint Martin",
        "value": "MF"
      },
      {
        "name": "Saint Pierre and Miquelon",
        "value": "PM"
      },
      {
        "name": "Saint Vincent and the Grenadines",
        "value": "VC"
      },
      {
        "name": "Samoa",
        "value": "WS"
      },
      {
        "name": "San Marino",
        "value": "SM"
      },
      {
        "name": "Saudi Arabia",
        "value": "SA"
      },
      {
        "name": "Senegal",
        "value": "SN"
      },
      {
        "name": "Serbia",
        "value": "RS"
      },
      {
        "name": "Seychelles",
        "value": "SC"
      },
      {
        "name": "Sierra Leone",
        "value": "SL"
      },
      {
        "name": "Singapore",
        "value": "SG"
      },
      {
        "name": "Sint Maarten",
        "value": "SX"
      },
      {
        "name": "Slovakia",
        "value": "SK"
      },
      {
        "name": "Slovenia",
        "value": "SI"
      },
      {
        "name": "Solomon Islands",
        "value": "SB"
      },
      {
        "name": "Somalia",
        "value": "SO"
      },
      {
        "name": "South Africa",
        "value": "ZA"
      },
      {
        "name": "South Georgia and the South Sandwich Islands",
        "value": "GS"
      },
      {
        "name": "South Korea",
        "value": "KR"
      },
      {
        "name": "South Sudan",
        "value": "SS"
      },
      {
        "name": "Spain",
        "value": "ES"
      },
      {
        "name": "Sri Lanka",
        "value": "LK"
      },
      {
        "name": "Sudan",
        "value": "SD"
      },
      {
        "name": "Suriname",
        "value": "SR"
      },
      {
        "name": "Svalbard and Jan Mayen",
        "value": "SJ"
      },
      {
        "name": "Swaziland",
        "value": "SZ"
      },
      {
        "name": "Sweden",
        "value": "SE"
      },
      {
        "name": "Switzerland",
        "value": "CH"
      },
      {
        "name": "Syria",
        "value": "SY"
      },
      {
        "name": "São Tomé and Príncipe",
        "value": "ST"
      },
      {
        "name": "Taiwan",
        "value": "TW"
      },
      {
        "name": "Tajikistan",
        "value": "TJ"
      },
      {
        "name": "Tanzania",
        "value": "TZ"
      },
      {
        "name": "Thailand",
        "value": "TH"
      },
      {
        "name": "Togo",
        "value": "TG"
      },
      {
        "name": "Tokelau",
        "value": "TK"
      },
      {
        "name": "Tonga",
        "value": "TO"
      },
      {
        "name": "Trinidad and Tobago",
        "value": "TT"
      },
      {
        "name": "Tunisia",
        "value": "TN"
      },
      {
        "name": "Turkey",
        "value": "TR"
      },
      {
        "name": "Turkmenistan",
        "value": "TM"
      },
      {
        "name": "Turks and Caicos Islands",
        "value": "TC"
      },
      {
        "name": "Tuvalu",
        "value": "TV"
      },
      {
        "name": "U.S. Minor Outlying Islands",
        "value": "UM"
      },
      {
        "name": "U.S. Virgin Islands",
        "value": "VI"
      },
      {
        "name": "Uganda",
        "value": "UG"
      },
      {
        "name": "Ukraine",
        "value": "UA"
      },
      {
        "name": "United Arab Emirates",
        "value": "AE"
      },
      {
        "name": "United States",
        "value": "US"
      },
      {
        "name": "Uruguay",
        "value": "UY"
      },
      {
        "name": "Uzbekistan",
        "value": "UZ"
      },
      {
        "name": "Vanuatu",
        "value": "VU"
      },
      {
        "name": "Vatican City",
        "value": "VA"
      },
      {
        "name": "Venezuela",
        "value": "VE"
      },
      {
        "name": "Vietnam",
        "value": "VN"
      },
      {
        "name": "Wallis and Futuna",
        "value": "WF"
      },
      {
        "name": "Western Sahara",
        "value": "EH"
      },
      {
        "name": "Yemen",
        "value": "YE"
      },
      {
        "name": "Zambia",
        "value": "ZM"
      },
      {
        "name": "Zimbabwe",
        "value": "ZW"
      },
      {
        "name": "Åland",
        "value": "AX"
      }
    ]
  },
  {
    "displayName": "🔎 Keyword (Search)",
    "name": "keyword",
    "description": "Search keyword. Spaces are fine, e.g. funny cats.",
    "required": false,
    "default": "viral",
    "type": "string"
  },
  {
    "displayName": "🔗 URL (Hashtag, User, Sound, Comments)",
    "name": "url",
    "description": "TikTok URL matching the type you picked, e.g. https://www.tiktok.com/tag/viral, https://www.tiktok.com/@nike or https://www.tiktok.com/music/Love-You-So-6728562975734515713. For Comments, a video URL or ID.",
    "required": false,
    "default": "",
    "type": "string"
  },
  {
    "displayName": "🔗 Video URLs or IDs (Videos)",
    "name": "urls",
    "description": "One per line, e.g. https://www.tiktok.com/@seuamigopitbull/video/7137451371405561093 or 7137451371405561093.",
    "required": false,
    "default": {},
    "type": "fixedCollection",
    "typeOptions": {
      "multipleValues": true
    },
    "options": [
      {
        "name": "values",
        "displayName": "Values",
        "values": [
          {
            "displayName": "Value",
            "name": "value",
            "type": "string",
            "default": "",
            "placeholder": "https://www.tiktok.com/@seuamigopitbull/video/7137451371405561093"
          }
        ]
      }
    ]
  },
  {
    "displayName": "🆔 User ID (User, optional)",
    "name": "userId",
    "description": "Numeric TikTok user ID. If set, it is used instead of the URL.",
    "required": false,
    "default": "",
    "type": "string"
  },
  {
    "displayName": "💯 Max results",
    "name": "limit",
    "description": "The scraper stops once it has at least this many results, so you may get a few more.",
    "required": true,
    "default": 20,
    "type": "number",
    "typeOptions": {}
  },
  {
    "displayName": "♾️ Scrape all results",
    "name": "isUnlimited",
    "description": "Scrape as many results as TikTok returns, ignoring the limit. Slower, because the scraper has to get past TikTok's captcha.",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Sort by (Search): 0 Relevance, 1 Most liked, 2 Most recent",
    "name": "sortType",
    "description": "0 = Relevance, 1 = Most liked, 2 = Most recent.",
    "required": false,
    "default": 0,
    "type": "number",
    "typeOptions": {
      "minValue": 0,
      "maxValue": 2
    }
  },
  {
    "displayName": "Publish date (Search)",
    "name": "publishTime",
    "description": "Only videos published within this period.",
    "required": false,
    "default": "ALL_TIME",
    "type": "options",
    "options": [
      {
        "name": "All time",
        "value": "ALL_TIME"
      },
      {
        "name": "Yesterday",
        "value": "YESTERDAY"
      },
      {
        "name": "This week",
        "value": "WEEK"
      },
      {
        "name": "This month",
        "value": "MONTH"
      },
      {
        "name": "Last 3 months",
        "value": "THREE_MONTH"
      },
      {
        "name": "Last 6 months",
        "value": "SIX_MONTH"
      }
    ]
  },
  {
    "displayName": "Custom map function",
    "name": "customMapFunction",
    "description": "JavaScript function that receives each result and returns the object to save. Use it to add, rename or remove fields. It is not meant for filtering: dropping items this way can get runs blocked.",
    "required": false,
    "default": "",
    "placeholder": "(object) => { return {...object} }",
    "type": "string",
    "typeOptions": {
      "rows": 5
    }
  },
  {
    "displayName": "Proxy URL",
    "name": "proxyUrl",
    "description": "Optional. Use it when TikTok only shows content to visitors from a specific country (e.g. TREND for some regions, or region-restricted videos). Format: http://username:password@host:port (http, https, socks4 or socks5). Supported providers: Bright Data, Oxylabs, Decodo (Smartproxy), IPRoyal, Webshare, SOAX. Set the proxy country to match the target region.",
    "required": false,
    "default": "",
    "type": "string"
  }
];

export const properties: INodeProperties[] = [...actorProperties, ...authenticationProperties];
