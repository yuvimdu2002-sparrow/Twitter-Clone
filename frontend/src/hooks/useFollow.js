import { toast } from "react-hot-toast";
import { baseUrl } from "../constant/url";
import { useQueryClient , useMutation } from "@tanstack/react-query";


const useFollow = ()=>{
    const queryclient=  useQueryClient()

    const {mutate: follow, isPending, variables} = useMutation({
        mutationFn: async (userId)=>{
            try{
                const res = await fetch(`${baseUrl}/api/users/follow/${userId}`,{
                    method: "POST",
                    credentials: "include",
                    headers:{
                        "Content-Type": "application/json"
                    }
                })
                const data = await res.json()
                if(!res.ok){
                    throw new Error( data.error || "SOmenthing went wrong")
                }
                return data
            }catch(error){
                throw error
            }
        },
        onSuccess: ()=>{
            Promise.all([
                queryclient.invalidateQueries(["suggestedUsers"]),
                queryclient.invalidateQueries(["authUser"])
            ])
           
        },
        onError: (error)=>{
            toast.error("error.message")
        }
    })
    return {follow, isPending, variables}
}

export default useFollow