import { useContext } from "react"
import { authContext } from "../../store/auth_context"
import Button from "../../UI/Button"
import { useNavigate } from "react-router"

export default function VacancyList({vacancies, onView, onDisactivate}){
    const {userDetails} = useContext(authContext)
    const userType = (userDetails && userDetails.role)?userDetails.role:undefined
    const navigate = useNavigate()
    console.log(userType)

    function onView(vacancyId){
        
        const queryParam = (userType === "applicant")?"?loggedin=true":""
        if(userType === "business"){
            navigate(`edit/${vacancyId}`)            
        }
        else{
            navigate(`${vacancyId}${queryParam}`)
        }
    }

    return(
        <table className="bg-stone-50 mx-auto">
            <thead>
                <tr>
                    
                    <th className="px-3">Title</th>
                    <th className="px-3">Job Type</th>
                    <th className="px-3">PublicationDate</th>
                    {userType==="business" &&<th className="px-3">Active</th>}
                    {userType==="business" &&<th className="px-3">Application Count</th>}
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {vacancies.map((vacancy)=>(
                    <tr key={`v${vacancy.id}`} className={!vacancy.active?"text-rose-900":""}>
                        {userType!== "business" && <td className="px-3">{vacancy.businessName}</td> }
                        <td className="px-3">{vacancy.title}</td>
                        <td className="px-3">{vacancy.skillSubcategoryName}</td>
                        <td className="px-3">{vacancy.publicationDate && new Date( vacancy.publicationDate).toLocaleDateString()}</td>
                        {userType=== "business" && (<td className="px-3">
                            {vacancy.active?"Yes":"No"}
                        </td>)}
                        {userType=== "business" && (<td className="px-3">
                            {vacancy.applicationCount?`${vacancy.applicationCount.totalCount} (${vacancy.applicationCount.uncheckedCount} unchecked)`:""}
                        </td>)}
                        <td className="px-3">
                           {userType === "business"&& (<>
                                <Button buttonType="min" type="button" onClick={()=>{onView(vacancy.id)}}>View/Edit</Button>
                                <Button buttonType="min" type="button">Applications</Button>
                                {vacancy.active && <Button buttonType="min-cancel" type="button"  onClick={()=>onDisactivate(vacancy.id)}>Disactivate</Button>}
                            </>)}
                            {(userType !== "business") && (
                                <Button buttonType="min" type="button" onClick={()=>{onView(vacancy.id)}}>Details</Button>
                            )}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}