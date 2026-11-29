require('dotenv').config();
const prompt = require('prompt-sync')();
const fs = require('fs');

let city = prompt('Enter the name of the city to know the weather: ');

// const fs = require('fs').promises;

// const writeFilePro = async (filePath, data) => {
//     try {
//         await fs.writeFile(filePath, data, 'utf8');
//         return `File written successfully to ${filePath}`;
//     } catch (err) {
//         throw err;
//     }
// };



const weather = async () => {
      try {
        // Use the variable from the .env file
        const apiKey = process.env.WEATHER_API_KEY;
        const res = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`);
        const data = await res.json();
        console.log(data);
    } catch (error) {
        console.error("Error fetching weather:", error);
    }
}

(async () => {
    await weather();
})();
