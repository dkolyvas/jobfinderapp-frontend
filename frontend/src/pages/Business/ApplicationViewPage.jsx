import { useLoaderData, useNavigate } from "react-router"
import { apipaths, get, put } from "../../util/http"
import Button from "../../UI/Button"
import { useState, useEffect } from "react"
import ErrorMessage from "../../UI/ErrorMessage"

export default function ApplicationViewPage(){
    const loaderData = useLoaderData()
    
    const application = (loaderData && loaderData.application)?loaderData.application: undefined
    const applicant = (loaderData && loaderData.applicant)?loaderData.applicant: undefined
    const [error, setError] = useState()
    
    //const error = (loaderData && loaderData.error)? loaderData.error: undefined
    
    const [checkedStatus, setCheckedStatus] = useState()
    const [favoriteStatus, setFavoriteStatus] = useState()
   
    const navigate = useNavigate()

       useEffect(()=> {
            setCheckedStatus((application && application.checked)?"Checked":"Unchecked")
            setFavoriteStatus((application && application.approved) ? "Favorite": "Mark as Favorite")
            if(loaderData && loaderData.error) setError(loaderData.error)
        },[loaderData]
       )


    async function toggleChecked(){
        const oldStatus = checkedStatus
        setCheckedStatus('...')
        try{
            const result = await put(`${apipaths.application.checked}/${application.id}`)
            setCheckedStatus(result.checked?'Checked':'Unchecked')
        }catch(err){
            setError(err.message)
            setCheckedStatus(oldStatus)
        }
    }

    async function toggleFavorite(){
        const oldStatus = favoriteStatus
        setFavoriteStatus('...')
        try{
            const result = await put(`${apipaths.application.approved}/${application.id}`)
            setFavoriteStatus(result.approved?"Favorite":"Mark as favorite")
        }catch(err){
            setError(err.message)
            setFavoriteStatus(oldStatus)
        }
    }



    return (
        <>
        {(application && applicant) && <div className="text-left w-4/5 m-auto">
            <h2 className="text-xl font-bold">Application for {application.vacancyName}</h2>
            <p className="text-sm">Posted on <span className="font-bold"> {new Date(application.applicationDate).toLocaleDateString()}</span></p>
            {application.applicantAssessement &&<p className="text-sm">Assessement: 
                Sufficient: {application.applicantAssessement.isMatching?'Yes':'No'}, 
                Score: {Math.round(application.applicantAssessement.score)}</p>}
            <h2 className="text-lg font-bold">Name : {application.applicantName}</h2>
            <div className="flex flex-row items-start">
                <p className="m-3 font-semibold">Candidate's message: </p>
                <p className="m-3">{application.applicationText}</p>
            </div>
            <div>
                <h2 className="text-lg font-bold mb-3">About the candidate</h2>
                <p>Contact details:</p>
                <div className="ml-4 text-sm mb-3">
                    <p>Address: {applicant.address??'-'}</p>
                    <p>Phone number: {applicant.phone??'-'}</p>
                    <p>Email: {applicant.email??"-"}</p>
                </div>
                <div>
                    <h3 className="text-semibold">Education</h3>
                    <ul className="mb-2 ml-3 text-sm">
                        {applicant.skills.filter(s => s.sort == 0).map( s => (
                            <li> 
                                - {s.skillSubcategoryName} 
                                {s.skillLevelName && <span>Degree : {s.skillLevelName}</span>}
                                {s.dateFrom && <span> From {new Date(s.dateFrom).toLocaleDateString()} 
                                    To {s.dateTo?new Date(s.dateTo).toLocaleDateString():"-"}</span>}
                            </li>
                        ))}
                    </ul>
                    <h3 className="text-semibold">Professional Experience</h3>
                    <ul className="mb-2 ml-3 text-sm">
                        {applicant.skills.filter(s => s.sort == 1).map( s => (
                            <li> 
                                - {s.skillSubcategoryName} 
                                {s.skillLevelName && <span>Position : {s.skillLevelName}</span>}
                                {s.dateFrom && <span> From {new Date(s.dateFrom).toLocaleDateString} 
                                    To {s.dateTo?new Date(s.dateTo).toLocaleDateString():"-"}</span>}
                            </li>
                        ))}
                    </ul>
                    <h3 className="text-semibold">Other Skills</h3>
                    <ul className="mb-2 ml-3 text-sm">
                        {applicant.skills.filter(s => s.sort == 1).map( s => (
                            <li> 
                                - {s.skillSubcategoryName} 
                                {s.skillLevelName && <span>Level : {s.skillLevelName}</span>}
                            </li>
                        ))}
                    </ul>
                    <h3 className="text-semibold">Soft Skills</h3>
                    <ul className="mb-2 ml-3 text-sm">
                        {applicant.merits.map( m => (
                            <li> 
                                - {m.name}
                            </li>
                        ))}
                    </ul>
                    
                </div>
            </div>
            <div>
                <Button buttonType={(checkedStatus==='Checked')?"standard":"cancel"} type="button"
                    onClick={toggleChecked}>
                    {checkedStatus}
                </Button>
                <Button buttonType={(favoriteStatus==='Favorite')?"standard":"cancel"} type="button"
                    onClick={toggleFavorite}>
                    {favoriteStatus}
                </Button>
                <Button buttonType="standard-grey" type="button" onClick={()=>navigate('..')}>Return</Button>
            </div>
        </div>}
        {error && <ErrorMessage message={error}/>}
        </>
    )

}

export async function loaderApplicationView({request, params}){
    let returnData = {}
    let apiData
    try{
        apiData = await get(`${apipaths.application.businessApplication}/${params.id}`)
        returnData.application = apiData
        apiData = await get(`${apipaths.applicantBusiness}/${apiData.applicantId}`)
        returnData.applicant = apiData
    }catch(err){
        returnData.error = err.message
    }
    return returnData
}