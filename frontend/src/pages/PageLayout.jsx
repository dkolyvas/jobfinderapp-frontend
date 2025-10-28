import { Outlet, useNavigate } from "react-router";
import NavBar from "../components/NavBar";
import AuthContextProvider, {authContext} from "../store/auth_context";
import { useContext, useEffect } from "react";
import { getUserDetails } from "../util/auth";

export default function Page1layout(){
    const {userDetails, setUser} = useContext(authContext)
    const navigate = useNavigate()
    const userTokenDetails = getUserDetails()
    if(userTokenDetails && !userDetails) setUser(userTokenDetails)
        else if(!userTokenDetails) setUser(undefined)

    // useEffect(()=>{
    //     if(userDetails){
    //         switch(userDetails.role){
    //         case "applicant":
    //             navigate("/applicant")
    //             break
    //         case "business":
    //             navigate("/business")
    //             break;
    //         case "internal":
    //             navigate("/internal")
    //             break;
    //         case "admin":
    //             navigate("/admin")
    //             break
    //         default:
    //             navigate("/visitor")
    //         }
    //     }else{
    //         navigate("/visitor") 
    //     }
    // },[userDetails])

    return(
       <div className="min-h-screen min-w-screen m-0 flex flex-col bg-violet-400">
            <NavBar/>
            <div className="p-3 min-w-fit min-h-fit">
                <Outlet/>
            </div>
        </div>
    )

}