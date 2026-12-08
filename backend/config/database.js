import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.DB_STRING, {

        });

        console.log(`MongoDB Connected: ${connectDB.connection.host}`);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

const cities = [
    // 1
    {
        id: "miami-fl",
        name: "Miami",
        state: "Florida",
        population: 489000,
        housing: {
            averageRent: 2244,
            medianHome: 584741,
        },
        employment: {
            rate: "65.0%",
            medianIncome: 71368
        }
    },
    // 2
    {
        id: "nyc-ny",
        name: "New York",
        state: "New York",
        population: 8804190,
        housing: {
            averageRent: 4227,
            medianHome: 827886,
        },
        employment: {
            rate: "59.4%",
            medianIncome: 83778
        }
    },

    // 3
    {
        id: "la-ca",
        name: "Los Angeles",
        state: "California",
        population: 3898747,
        housing: {
            averageRent: 2192,
            medianHome: 926192
        },
        employment: {
            rate: "62.4",
            medianIncome: 83226
        }
    },

    // 4
    {
        id: "sf-ca",
        name: "San Francisco",
        state: "California",
        population: 826079,
        housing: {
            averageRent: 3603,
            medianHome: 1483668
        },
         employment: {
            rate: "64.0%",
            medianIncome: 141519
        }
    },

    // 5
    {
        id: "las-vegas-nv",
        name: "Las Vegas",
        state: "Nevada",
        population: 679817,
        housing: {
            averageRent: 1245,
            medianHome: 413873
        },
        employment: {
            rate: "61.8%",
            medianIncome: 84288
        }
    },

    // 6
    {
        id: "chicago-il",
        name: "Chicago",
        state: "Illinois",
        population: 2746388,
        housing: {
            averageRent: 2058,
            medianHome: 336918
        },
        employment: {
            rate: "63.6%",
            medianIncome: 82429
        }
    },

    // 7
    {
        id: "boston-ma",
        name: "Boston",
        state: "Massachusetts",
        population: 675647,
        housing: {
            averageRent: 3534,
            medianHome: 772405
        },
        employment: {
            rate: "66.6%",
            medianIncome: 101797
        }
        
    },

    // 8
    {
        id: "atl-ga",
        name: "Atlanta",
        state: "Georgia",
        population: 498715,
        housing: {
            averageRent: 1635,
            medianHome: 377969
        },
        employment: {
            rate: "68.1%",
            medianIncome: 92217
        }
    },

    // 9
    {
        id: "orleans-la",
        name: "New Orleans",
        state: "Louisiana",
        population: 362154,
        housing: {
            averageRent: 1269,
            medianHome: 242495
        },
        employment: {
            rate: "60.8%",
            medianIncome: 66464
        }
    },

    // 10
    {
        id: "seattle-wa",
        name: "Seattle",
        state: "Washington",
        population: 784777,
        housing: {
            averageRent: 2083,
            medianHome: 818393
        },
        employment: {
            rate: "69.7%",
            medianIncome: 122809
        }
    },

    // 11
    {
        id: "denver-co",
        name: "Denver",
        state: "Colorado",
        population: 740613,
        housing: {
            averageRent: 1597,
            medianHome: 517745
        },
        employment: {
            rate: "70.6%",
            medianIncome: 94718
        }
    },

    // 12
    {
        id: "austin-tx",
        name: "Austin",
        state: "Texas",
        population: 1002632,
        housing: {
            averageRent: 1411,
            medianHome: 488880
        },
        employment: {
            rate: "71.9%",
            medianIncome: 93706
        }
    },

    // 13
    {
        id: "dallas",
        name: "Dallas",
        state: "Texas",
        population: 1329491,
        housing: {
            averageRent: 1400,
            medianHome: 302485
        },
        employment: {
            rate: "65.5%",
            medianIncome: 73383
        }
    },

    // 14
    {
        id: "honolulu-hi",
        name: "Honolulu",
        state: "Hawaii",
        population: 988703,
        housing: {
            averageRent: 1760,
            medianHome: 780799
        },
        employment: {
            rate: "57.4%",
            medianIncome: 106195
        }
    },

    // 15
    {
        id: "anchorage-ak",
        name: "Anchorage",
        state: "Alaska",
        population: 291247,
        housing: {
            averageRent: 1365,
            medianHome: 419377
        },
        employment: {
            rate: "60.7%",
            medianIncome: 103284
        }
    },

    // 16
    {
        id: "sandiego-ca",
        name: "San Diego",
        state: "California",
        population: 1406106,
        housing: {
            averageRent: 2424,
            medianHome: 980476
        },
        employment: {
            rate: "60.3%",
            medianIncome: 113912
        }
    },

    // 17
    {
        id: "portland-or",
        name: "Portland",
        state: "Oregon",
        population: 635109,
        housing: {
            averageRent: 1524,
            medianHome: 518803
        },
        employment: {
            rate: "65.4%",
            medianIncome: 84916
        }
    },

    // 18
    {
        id: "dc-md",
        name: "Washington D.C",
        state: "Maryland",
        population: 693645,
        housing: {
            averageRent: 2302,
            medianHome: 566709
        },
        employment: {
            rate: "65.1%",
            medianIncome: 109505
        }
    },

    // 19
    {
        id: "philadelphia-pa",
        name: "Philadelphia",
        state: "Pennsylvania",
        population: 1574281,
        housing: {
            averageRent: 1767,
            medianHome: 230400
        },
        employment: {
            rate: "63.6%",
            medianIncome: 67398
        }
    },

    // 20
    {
        id: "detroit-mi",
        name: "Detroit",
        state: "Michigan",
        population: 649095,
        housing: {
            averageRent: 1126,
            medianHome: 74983
        },
        employment: {
            rate: "49.7%",
            medianIncome: 40888
        }
    },

    // 21
    {
        id: "nashville-tn",
        name: "Nashville",
        state: "Tennessee",
        population: 721074,
        housing: {
            averageRent: 1667,
            medianHome: 423527
        },
        employment: {
            rate: "72.2%",
            medianIncome: 84335
        }
    },

    // 22
    {
        id: "pittsburgh-pa",
        name: "Pittsburgh",
        state: "Pennsylvania",
        population: 302971,
        housing: {
            averageRent: 1429,
            medianHome: 233435
        },
        employment: {
            rate: "63.4%",
            medianIncome: 63695
        }
    },

    // 23
    {
        id: "orlando-fl",
        name: "Orlando",
        state: "Florida",
        population: 319758,
        housing: {
            averageRent: 1568,
            medianHome: 370483
        },
        employment: {
            rate: "72.2%",
            medianIncome: 72336
        }
    },

    // 24
    {
        id: "jacksonville-fl",
        name: "Jacksonville",
        state: "Florida",
        population: 1017689,
        housing: {
            averageRent: 1303,
            medianHome: 283673
        },
        employment: {
            rate: "60.5%",
            medianIncome: 73336
        }
    },

    // 25
    {
        id: "richmond-va",
        name: "Richmond",
        state: "Virginia",
        population: 237257,
        housing: {
            averageRent: 1426,
            medianHome: 359807
        },
        employment: {
            rate: "69.8%",
            medianIncome: 76249
        }
    },

    // 26
    {
        id: "houston-tx",
        name: "Houston",
        state: "Texas",
        population: 2304580,
        housing: {
            averageRent: 1172,
            medianHome: 257990
        },
        employment: {
            rate: "63.7%",
            medianIncome: 69942
        }
    }
]

export const findById = id => {
    return cities.find(city => city.id === id);
};

export default cities;