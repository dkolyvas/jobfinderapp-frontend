import { redirect } from "react-router"
import { getUserDetails } from "../util/auth"

export default function LoadingPage(){
    return (
        <p>Redirecting...</p>
    )
}

export function loaderInitial(){
    const user = getUserDetails()
    if(user){
        switch(user.role){
        case "applicant":
            return redirect("/applicant")
        case "business":
            return redirect("/business")
        case "internal":
            return redirect("/internal")
        case "admin":
            return redirect("/admin")
        default:
            return redirect("/visitor")
        }
    }else{
        return redirect("/visitor") 
    }
}