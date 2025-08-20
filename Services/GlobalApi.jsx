import axios from "axios"

const axiosClient = axios.create({
  baseURL: "https://imagify-admin-3zvh.onrender.com/api",
  headers: {
    Authorization: "Bearer " + process.env.EXPO_PUBLIC_STRAPI_API_KEY,
  },
})

const GetUserInfo = (email) => axiosClient.get("user-lists?filters[userEmail][$eq]=" + encodeURIComponent(email))
const CreateNewUser = (data) => axiosClient.post("/user-lists", { data: data })
const GetAllUsers = () => axiosClient.get('/user-lists?pagination[page]=1&pagination[pageSize]=100')
const GetAllGeneratedImages = () => axiosClient.get('/ai-generated-images?pagination[page]=1&pagination[pageSize]=100')
const GetUserGeneratedImages = (email) => axiosClient.get(`/ai-generated-images?filters[userEmail][$eq]=${encodeURIComponent(email)}&pagination[page]=1&pagination[pageSize]=100`)
const GetFeaturedCategoryList = () => axiosClient.get("/ai-models?filters[isFeatured][$eq]=true&populate=*")
const GetAiModel = (type) => axiosClient.get("/ai-models?filters[" + type + "][$eq]=true&populate=*")
const AddAiImageRecord = (data) => axiosClient.post("/ai-generated-images", { data: data })

const aiGenerateImage = (data) =>
  axios.post("https://imagify-server-h0wy.onrender.com/aimodel", {
    aiModelName: data.aiModelName || "black-forest-labs/FLUX.1-dev",
    inputPrompt: data.inputPrompt,
    defaultPrompt: data.defaultPrompt,
    apiKey: data.apiKey || process.env.HF_TOKEN1,
    cloudName: data.cloudName || process.env.CLOUDINARY_NAME,
    cloudApiKey: data.cloudApiKey || process.env.CLOUDINARY_KEY,
    cloudApiSecret: data.cloudApiSecret || process.env.CLOUDINARY_SECRET,
  })

const UpdateUser = (id, data) => axiosClient.put(`/user-lists/${id}`, { data })

export default {
  GetUserInfo,
  CreateNewUser,
  GetAllUsers,
  GetAllGeneratedImages,
  GetUserGeneratedImages,
  UpdateUser,
  GetFeaturedCategoryList,
  GetAiModel,
  aiGenerateImage,
  AddAiImageRecord,
}
