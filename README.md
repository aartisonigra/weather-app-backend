# Weather App Backend

This is the backend of a Weather App built with **Node.js**, **Express**, and **PostgreSQL**.  
It provides CRUD functionality for weather data and optional API integration for YouTube and Google Maps links.  

---

## Features

### 1. CRUD Operations

- **Create**: POST `/weather/`  
  Add a new weather entry with location, start date, end date, and temperature.

    <img width="1911" height="1073" alt="image" src="https://github.com/user-attachments/assets/bc4cbdd2-0ff4-4968-a97e-89016fdc5c3c" />


- **Read**: GET `/weather/`  
  Get all weather entries from the database.
  <img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/0d5a0908-7aea-4efc-942d-d91e84c0a330" />


- **Update**: PUT `/weather/:id`  
  Update an existing weather entry.
  <img width="1835" height="1057" alt="image" src="https://github.com/user-attachments/assets/e0480eba-0a44-44dc-ae0a-23fc6973449a" />


- **Delete**: DELETE `/weather/:id`  
  Delete a weather entry by ID.
  <img width="1901" height="1077" alt="image" src="https://github.com/user-attachments/assets/94997651-c2ec-4cca-b0f5-fff88da509aa" />


### 2. API Integrations

- **YouTube Search**: GET `/weather/youtube/:location`  
  Returns a YouTube search URL for the given location.
  <img width="1913" height="1079" alt="image" src="https://github.com/user-attachments/assets/b3f08769-5640-4575-be16-3343760e363a" />


- **Google Maps**: GET `/weather/map/:location`  
  Returns a Google Maps search URL for the given location.
  <img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/a8eff9e8-3841-4bec-84ac-777e145583fe" />


- **Explore**: GET `/weather/explore/:location`  
  Returns both YouTube and Google Maps URLs for a location.  
<img width="1914" height="1057" alt="image" src="https://github.com/user-attachments/assets/a3e38f5c-abb9-4d40-8cab-746561ee9a58" />

### 3. Export Data

- **Export weather data** in different formats: JSON, CSV, XML, PDF, Markdown  
  GET `/weather/export?format=json`
  <img width="1914" height="1055" alt="image" src="https://github.com/user-attachments/assets/3d19e085-30d8-4ba8-a0f2-e4ed86a711dc" />

  GET `/weather/export?format=csv`
  <img width="1916" height="1079" alt="image" src="https://github.com/user-attachments/assets/fbeab066-3322-44c4-bad8-8f0cba824b03" />

  GET `/weather/export?format=pdf`
  <img width="1893" height="1079" alt="image" src="https://github.com/user-attachments/assets/8c187978-5237-4c3c-96cd-52b51fdd463e" />

  GET `/weather/export?format=md`
  <img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/0b7fad2b-e22f-4ec4-bdea-85aa0bec8b62" />


---

##DATABSES

<img width="1305" height="952" alt="image" src="https://github.com/user-attachments/assets/d67d4420-55b0-4923-b8cb-39d6e8703da5" />
<img width="1431" height="919" alt="image" src="https://github.com/user-attachments/assets/a9c4d7df-b0cd-44a5-b177-1fed613a0808" />
<img width="1618" height="1034" alt="image" src="https://github.com/user-attachments/assets/4633b03e-206b-4939-9ba9-3f316b6d0b7a" />
<img width="750" height="916" alt="image" src="https://github.com/user-attachments/assets/7ce5607f-2a1f-4c6a-af12-1b91e6efcf2c" />
<img width="878" height="896" alt="image" src="https://github.com/user-attachments/assets/d5c97f72-17ad-45be-b1af-7fd68ee17e06" />

----




## Installation

1. Clone the repository:
```bash
git clone https://github.com/aartisonigra/weather-app-backend.git
