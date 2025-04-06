import axios from "axios";
const Mars_Rover_API_URL =
  "https://api.nasa.gov/mars-photos/api/v1/rovers/curiosity/photos?";
const Apod_API_KEY = "EQrBFDR8aCgvaE2FiacbxLOWODe17zabTWs5mBkm";
export async function getMarsRover() {
  return axios
    .get(
      `${Mars_Rover_API_URL}sol=${Math.floor(Math.random() * 1001)}&page=${1}&api_key=${Apod_API_KEY}`,
    )
    .then((response) => {
      return response.data;
    })
    .catch((err) => {
      throw err;
    });
}
