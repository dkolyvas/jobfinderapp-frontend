import { redirect } from "react-router"

export function Logout(){
    localStorage.removeItem("token")
    redirect("/visitor")
}