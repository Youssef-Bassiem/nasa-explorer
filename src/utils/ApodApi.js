import axios from "axios";
const Apod_API_URL = "https://api.nasa.gov/planetary/apod?";
const Apod_API_KEY = "EQrBFDR8aCgvaE2FiacbxLOWODe17zabTWs5mBkm";
export async function getApod() {
  return axios
    .get(`${Apod_API_URL}api_key=${Apod_API_KEY}`)
    .then((response) => {
      return response.data;
    })
    .catch((err) => {
      throw err;
    });
}
