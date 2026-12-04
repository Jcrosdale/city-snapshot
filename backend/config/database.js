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
        id:
        name:
        state:
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 5
    {
        id:
        name:
        state:
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 6
    {
        id:
        name:
        state:
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 7
    {
        id:
        name:
        state:
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 8
    {
        id:
        name:
        state:
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 9
    {
        id:
        name:
        state:
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 10
    {
        id:
        name:
        state:
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 11
    {
        id:
        name:
        state:
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 12
    {
        id:
        name:
        state:
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 13
    {
        id:
        name:
        state:
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 14
    {
        id:
        name:
        state:
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 15
    {
        id:
        name:
        state:
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 16
    {
        id:
        name:
        state:
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 17
    {
        id:
        name:
        state:
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 18
    {
        id:
        name:
        state:
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 19
    {
        id:
        name:
        state:
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 20
    {
        id:
        name:
        state:
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 21
    {
        id:
        name:
        state:
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 22
    {
        id:
        name:
        state:
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 23
    {
        id:
        name:
        state:
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 24
    {
        id:
        name:
        state:
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }

    // 25
    {
        id:
        name:
        state:
        population:
        housing: {
            averageRent:
            medianHome:
        }
    }
]

module.exports = connectDB;