# 🌦️ Weather Report – Weather Forecast Application

## 📌 Project Overview

The **Weather Report** is a simple and user-friendly web application that allows users to check the current weather conditions of any city around the world.

The application fetches real-time weather information using the **WeatherAPI** and displays important weather details in an attractive and responsive interface.

## ✨ Features

- 🔍 Search weather information by city name.
- 🌡️ Display current temperature in Celsius.
- ☁️ Show weather conditions with weather icons.
- 💧 Display humidity levels.
- 💨 Display wind speed in km/h.
- 🌡️ Show feels-like temperature.
- ☀️ Display UV index.
- 🌍 Show city and country details.
- ⏰ Display the last updated time.
- ⌨️ Search weather using the Enter key.
- 🏙️ Automatically display London's weather when the application opens.
- ⚠️ Display error messages for invalid city names.

## 🛠️ Technologies Used

- **HTML5** – Structure of the application.
- **CSS3** – Styling, layout, gradients and responsive design.
- **JavaScript** – Application logic and API integration.
- **WeatherAPI** – Fetching real-time weather information.

## 📂 Project Structure

```text
Weather-Report/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## ⚙️ How to Run the Project

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_LINK
   ```

2. Open the project folder.

3. Get an API key from [WeatherAPI](https://www.weatherapi.com/).

4. Add your API key in `script.js`:

   ```javascript
   const API_KEY = "YOUR_API_KEY";
   ```

5. Open `index.html` in your web browser.

6. Enter a city name and click **Get Weather**.

7. View the current weather information.

## 🌐 API Integration

This project uses the WeatherAPI Current Weather endpoint:

```text
https://api.weatherapi.com/v1/current.json
```

The API provides the following information:

- Location details
- Temperature
- Weather condition
- Weather icon
- Humidity
- Wind speed
- Feels-like temperature
- UV index
- Last updated time

## 🎨 User Interface

The application includes:
- A modern gradient background.
- A glassmorphism-style weather card.
- A simple city search bar.
- Weather information displayed in individual cards.
- A responsive layout for smaller screens.

## 🚀 Future Enhancements

- Add a 7-day weather forecast.
- Add location-based weather detection.
- Add temperature unit conversion (Celsius/Fahrenheit).
- Add weather animations.
- Improve the user interface with additional weather details.

## 👩‍💻 Author

**Shivani**

## 📄 License

This project is created for learning and educational purposes.

---

⭐ If you find this project useful, consider giving the repository a star!
