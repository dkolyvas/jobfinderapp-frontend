import { redirect } from "react-router"
import { getUserDetails } from "../../util/auth"

export default function BusinessHomePage(){
    return (
        <p>Businesses' page</p>
    )
}

export function loaderBusinessHome(){
    const userDetails = getUserDetails()
    if(!userDetails) return redirect("/visitors")
    if(!userDetails.entityid) return redirect("register")
}