import { redirect } from "react-router"
import { getUserDetails } from "../../util/auth"

export default function ApplicantsHomePage(){
    return (
        <p>Applicants'' page</p>
    )
}

export function loaderApplicantHome(){
    const user = getUserDetails()
    if(!user) return redirect("/visitors")
    if(!user.entityid) return redirect("register")
}