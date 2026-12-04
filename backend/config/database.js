const mongoose = require('mongoose');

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
        }
    }

    // 3
    {
        id: "la-ca",
        name: "Los Angeles",
        state: "California",
        population: 3898747,
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 4
    {
        id: "sf-ca",
        name: "San Francisco",
        state: "California",
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 5
    {
        id: "las-vegas-nv",
        name: "Las Vegas",
        state: Nevada,
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 6
    {
        id: "chicago-il",
        name: "Chicago",
        state: "Illinois",
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 7
    {
        id: "boston-ma",
        name: "Boston",
        state: "Massachusetts",
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 8
    {
        id: "atl-ga",
        name: "Atlanta",
        state: "Georgia",
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 9
    {
        id: "orleans-la",
        name: "New Orleans",
        state: "Louisiana",
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 10
    {
        id: "seattle-wa",
        name: "Seattle",
        state: "Washington",
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 11
    {
        id: "denver-co",
        name: "Denver",
        state: "Colorado",
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 12
    {
        id: "austin-tx"
        name: "Austin",
        state: "Texas",
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 13
    {
        id: "dallas",
        name: "Dallas",
        state: "Texas",
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 14
    {
        id: "honolulu-hi",
        name: "Honolulu",
        state: "Hawaii",
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 15
    {
        id: "anchorage-al",
        name: "Anchorage",
        state: "Alaska",
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 16
    {
        id: "sandiego-ca",
        name: "San Diego",
        state: "California",
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 17
    {
        id: "portland-or",
        name: "Portland",
        state: "Oregon",
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 18
    {
        id: "dc-md",
        name: "Washington D.C",
        state: "Maryland",
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 19
    {
        id: "philadelphia-pa",
        name: "Philadelphia",
        state: "Pennsylvania",
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 20
    {
        id: "detroit-mi",
        name: "Detroit",
        state: "Michigan",
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 21
    {
        id: "nashville-tn",
        name: "Nashville",
        state: "Tennessee",
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 22
    {
        id: "pittsburgh-pa",
        name: "Pittsburgh",
        state: "Pennsylvania",
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 23
    {
        id: "orlando-fl",
        name: "Orlando",
        state: "Florida",
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 24
    {
        id: "jacksonville-fl",
        name: "Jacksonville",
        state: "Florida",
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 25
    {
        id: "richmond-va",
        name: "Richmond",
        state: "Virginia",
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 26
    {
        id: "houston-tx",
        name: "Houston",
        state: "Texas",
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }
]

module.exports = connectDB;