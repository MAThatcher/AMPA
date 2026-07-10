var DONT_KNOW = "Don't know";

var TRANSFORM_MAP = {
	"permit": {
		"Yes": 0,
		"No": 10
	},
	"age": {
		"Before 1980": 5,
		"1980-1990": 4,
		"1990-2000": 3,
		"2000-2010": 2,
		"2010-2017": 1,
		"2017 to Present": 0,
		[DONT_KNOW]: 5
	},
	"prox": {
		"Under 50ft": 10,
		"50-100ft": 7,
		"100-150ft": 2,
		"150-200ft": 1,
		[DONT_KNOW]: 10
	},
	"comp": {
		"Yes": 0,
		"No": 10
	},
	"cond": {
		"Good": 1,
		"Moderate": 3,
		"Poor": 5,
		"Failing": 7,
		[DONT_KNOW]: 7
	},
	"soil": {
		"Zone-4": 5,
		"Zone-3": 2,
		"Zone-2": 1,
		"Zone-1": 5,
		[DONT_KNOW]: 5
	},
	"slope": {
		"0-5%": 1,
		"5-10%": 2,
		"10-15%": 3,
		"15-20%": 4,
		"20-30%": 5,
		[DONT_KNOW]: 5
	}
};

function transform(item, value) {
	var itemMap = TRANSFORM_MAP[item];
	if (itemMap && itemMap.hasOwnProperty(value)) {
		return itemMap[value];
	}
	return 0;
}