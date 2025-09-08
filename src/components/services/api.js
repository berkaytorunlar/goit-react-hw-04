import axios from "axios";

const ACCESS_KEY = "euWhDLl1XwbhPcGYCQUk8LE-vxhgkqDTwIVoziW3JCU";

const instance = axios.create({
  baseURL: "https://api.unsplash.com/",
  params: {
    client_id: ACCESS_KEY,
    per_page: 12,
  },
});

export const searchImages = async (query, page = 1) => {
  const response = await instance.get("search/photos", {
    params: { query, page },
  });
  return response.data;
};
