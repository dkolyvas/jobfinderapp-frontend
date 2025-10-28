import { useLoaderData, useNavigate } from "react-router";
import { apipaths, get, put } from "../../util/http";
import Button from "../../UI/Button";
import ErrorMessage from "../../UI/ErrorMessage";
import { useEffect, useState } from "react";
import VacancyList from "../../components/Common/VacancyList";

export default function VacancyListPage(){
    const loaderData = useLoaderData()
    const navigate = useNavigate()
    const [vacancies, setVacancies] = useState([])
    const [error, setError] = useState()

    useEffect(()=>{
        if(loaderData && loaderData.vacancies){
            setVacancies(loaderData.vacancies)
        }
        if(loaderData && loaderData.error){
            setError(loaderData.error)
        }
    },[loaderData])

    async function disactivateVacancy(vacancyId){
        try{
            const returnData = await put(`${apipaths.disactivateVacancyBusiness}/${vacancyId}`)
            setVacancies(oldState =>{
                let newState = [...oldState]
                for(let vacancy of newState){
                    let applicationCount = {...vacancy.applicationCount}
                    vacancy.applicationCount = applicationCount
                }
                const index = newState.findIndex(v =>v.id == vacancyId)
                newState[index].active = false
                return newState
            })
        }catch(err){
            setError(err.message)
        }
    }

    function viewVacancy(id){
        navigate(`edit/${id}`)
    }

    

    

    return (
        <div>
            <h3>Posted Vacancies</h3>
            <div>
                <Button buttonType="standard" type="button" onClick={()=>{navigate("add")}}>Add new</Button>
            </div>
            <VacancyList vacancies={vacancies} onView={viewVacancy} onDisactivate={disactivateVacancy}/>
            {/* <table>
                <thead
                    <tr>
                        <th>Title</th>
                        <th>Job Type</th>
                        <th>PublicationDate</th>
                        <th>Active</th>
                        <th>Application Count</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {vacancies.map((vacancy)=>(
                        <tr key={`v${vacancy.id}`} className={!vacancy.active?"text-rose-900":""}>
                            <td>{vacancy.title}</td>
                            <td>{vacancy.skillSubcategoryName}</td>
                            <td>{vacancy.publicationDate && new Date( vacancy.publicationDate).toLocaleDateString()}</td>
                            <td>{vacancy.active?"Yes":"No"}</td>
                            <td>
                                {vacancy.applicationCount?`${vacancy.applicationCount.totalCount} (${vacancy.applicationCount.uncheckedCount} unchecked)`:""}
                            </td>
                            <td>
                                <Button buttonType="min" type="button" onClick={()=>{navigate(`edit/${vacancy.id}`)}}>View/Edit</Button>
                                <Button buttonType="min" type="button">Applications</Button>
                                {vacancy.active && <Button buttonType="min-cancel" type="button"  onClick={()=>{disactivateVacancy(vacancy.id)}}>Disactivate</Button>}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table> */}
            
            {error && <ErrorMessage message={error}/>}
        </div>
    )
    
}


export async function loaderVacanciesForBusiness({request, params}){
    try{
        const data = await get(apipaths.vacanciesForBusinessUser)
        return {vacancies: data}
    }catch(err){
        return {error: err.message}
    }
}