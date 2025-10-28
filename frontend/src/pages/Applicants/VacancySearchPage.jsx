import { useActionData, useSubmit } from "react-router";
import { useContext, useEffect } from "react";
import { useState } from "react";
import { apipaths, post } from "../../util/http";
import VacancySearchForm from "../../components/Applicants/VacancySearchForm";
import Button from "../../UI/Button";
import VacancyList from "../../components/Common/VacancyList";
import ErrorMessage from "../../UI/ErrorMessage";
import { searchContext } from "../../store/search_context";

export default function VacancySearchPage(){
    const actionData = useActionData()
    const [vacancies, setVacancies] = useState([])
    const submit = useSubmit()

  //  const [searchCriteria, setSearchCriteria] = useState({})
    const {searchCriteria, setSearchCriteria} = useContext(searchContext)
    let showResults = false
    if(actionData && searchCriteria && searchCriteria.vacancy) showResults = true
    let error
    const [showSearch, setShowSearch]= useState(true)

    

    useEffect(()=>{
        if(actionData && actionData.vacancies){
            setVacancies(actionData.vacancies)
            if(showResults) setShowSearch(false)
        }
        if(searchCriteria && searchCriteria.vacancy && !actionData ){
            onSubmit(searchCriteria.vacancy)
            console.log("reloading page submit")
        }
    }, [actionData])

     

    function onSubmit(data){
        setSearchCriteria("vacancy",data)
        for(let skill of data.skills){
           // delete skill.skillSort
            if(skill.skillSubcategoryId == -1){
                delete skill.skillSubcategoryId
                
            }
            if(skill.skillLevelGrade == -1) delete skill.skillLevelGrade
            if(!skill.skillDuration) delete skill.skillDuration
        }
        if(data.jobSubcategory === "-1") delete data.jobSubcategory
        if(data.jobCategory === "-1") delete data.jobCategory
        //data.regions = data.regions.map(r => +r)
        // if(data.jobSubcategory !== "-1") delete data.jobCategory
        // else delete data.jobSubcategory
        // if(data.jobCategory === "-1") delete data.jobCategory
        console.log("submitting:")
        console.log(data)
        
        submit(data, {method:"POST", encType:"application/json"})
    }

    function toggleShowSearch(){
        setShowSearch(oldState => {
            const newState = !oldState
            return newState
        })
    }

    return (
        <>
            <div>
                {showSearch && (
                    <VacancySearchForm onSubmit={onSubmit}/>
                )}
                {showResults && (
                    <Button buttonType="standard" type="button" onClick={toggleShowSearch}>
                        {showSearch ?"Hide": "Show Search Form"}
                    </Button>
                )
                }
            </div>
            {showResults && (
                <div>
                    <h3>Search Results</h3>
                    <VacancyList vacancies={vacancies}/>
                    {actionData.error && <ErrorMessage message={actionData.error}/>}
                </div>
            )}
        </>
    )

}

export async function submitSearchVacancies({request, params}){
    try{
        const submitData = await request.json()
        const returnData = await post(apipaths.vacanciesSearch, submitData)
        console.log(returnData)
        return {vacancies: returnData}
    }catch(err){
        return {error: err.message}
    }
}