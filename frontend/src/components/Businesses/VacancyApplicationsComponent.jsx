import { useContext, useState, useEffect } from "react";
import { searchContext } from "../../store/search_context";
import { apipaths, get } from "../../util/http";
import VacancyApplicationList from "./VacancyApplicationsList";

export default function VacancyApplicationsComponent({vacancy}){
    const {searchCriteria, setSearchCriteria, resetSearchCriteria} = useContext(searchContext)
    const [applications, setApplications] = useState([])
    const [error, setError] = useState()

    const isSelected = searchCriteria && searchCriteria.selectedVacancy && searchCriteria.selectedVacancy == vacancy.id

    function toggleShowApplications(){
        if(isSelected){
            resetSearchCriteria("selectedVacancy")
        }else{
            setSearchCriteria("selectedVacancy", vacancy.id)
        }
    }
    

    useEffect(() =>{
      async function getApplications(){

            if(isSelected){
                try{
                    const apiApplications = await get(`${apipaths.application.businessApplicationListForVacancy}/${vacancy.id}`)
                    setApplications(apiApplications)
                }
                catch(err){
                    setError(err.message)
                }
            }
            
        }
        getApplications()
    }, [searchCriteria])

    

    return(
        <div className="bg-stone-100 text-stone-800 w-8/12 mx-auto my-2 border border-stone-800">
            <p>
                {vacancy.title} in {vacancy.regionName} on {new Date(vacancy.publicationDate).toLocaleDateString()}: Total: {vacancy.applicationCount.totalCount}, Unchecked: {vacancy.applicationCount.uncheckedCount}
                <button className="bg-transparent border hover:border-stone-800" onClick={toggleShowApplications}>{isSelected?"-":"+"}</button>
            </p>
            {isSelected && <VacancyApplicationList applications={applications}/> }

        </div>
    )
}