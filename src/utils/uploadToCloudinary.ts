import axios from "axios"

export async function uploadToCloudinary(file:File):Promise<string |null>{
    const formData =new FormData()
    formData.append('file',file)
    formData.append('upload_preset',"my_preset")
    formData.append("cloud_name","dprooldtb")

    try{
        const response = await axios.post(
            'https://api.cloudinary.com/v1_1/dprooldtb/image/upload',formData
      )
        
      console.log("uploadToCloudinary :" + response.data.secure_url)
      return response.data.secure_url
      

    }catch(error){
         console.error('Upload failed:', error);
    return null;
    }
}