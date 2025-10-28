import { useContext } from "react"
import { authContext } from "../store/auth_context"
import {NavLink} from "react-router-dom"
import Button from "../UI/Button"

export default function NavBar(){
    const {userDetails} = useContext(authContext)
    let leftLinks =[]
    let rightLinks =[]
    if(!userDetails){
        leftLinks = [
            {text: "Home", to: ""},
            {text: "Search Vacancies", to: "/visitor/vacancies"},
            {text: "About us- Contact", to: ""}
        ],
        rightLinks = [
            {text: "Login", to: "/visitor/login" },
            {text: "Register", to: "visitor/register" }
        ]
    }else{
        rightLinks = [
            {text: userDetails.username, to: undefined },
            {text: "Logout", to: "/logout" }
        ]
        if(userDetails.role === "applicant"){
            leftLinks = [
                {text: "Home", to: ""},
                {text: "Search Vacancies", to: "/applicant/vacancies"},
                {text: "My Applications", to:"/applicant/applications"},
                {text: "My Profile", to:"/applicant/update"},
                {text: "About us- Contact", to: ""}
                
            ]
        }else if(userDetails.role === "business"){
            leftLinks = [
                {text: "Home", to: ""},
                {text: "My Vacancies", to: "business/vacancies"},
                {text: "Applications", to: "business/applications"},
                {text: "Manage Subscription", to: "business/subscription"},
                {text:"My Profile", to: "business/update"},
                {text: "About us- Contact", to: ""}
            ]
        }
        else if(userDetails.role === "internal"){
            leftLinks = [
                {text: "Home", to: ""},
                {text: "Businesses", to: ""},
                {text:"Applicants", to:""},
                {text: "Parameters", to: "internal/parameters"}
                
            ]
        }
        else if(userDetails.role === "admin"){
            leftLinks = [
                {text: "Home", to: ""},
                {text: "Manage Users", to: ""}
            ]
        }
    }
    const cssStyle = {color: 'oklch(97% 0.001 106.424)'}
    return(
        <nav className="p-3 w-full h-16 bg-violet-900 text-start flex flex-row justify-between" style={cssStyle}>
            <div>
                <ul className="flex flex-row">
                    {leftLinks.map((item, index)=>(
                        <li key={index}>
                            <NavLink className="mx-2 text-stone-50" style={cssStyle} to={item.to}>{item.text}</NavLink>
                        </li>
                    ))}
                </ul>
                
            </div>
            <div>
                <ul className="flex flex-row">
                    {rightLinks.map((item, index)=>(
                        <li key={index}>
                            <NavLink className="mx-2 text-stone-50" style={cssStyle} to={item.to}>{item.text}</NavLink>
                        </li>
                        
                    ))}
                </ul>
            </div>
        </nav>
    )
}