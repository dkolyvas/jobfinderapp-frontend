import { useLoaderData } from "react-router";
import { apipaths, get } from "../../util/http";
import { useContext, useState } from "react";
import { authContext } from "../../store/auth_context";
import ErrorMessage from '../../UI/ErrorMessage'
import Button from "../../UI/Button"
import Modal from "../../UI/Modal"
import ApplicationForm from "../../components/Applicants/ApplicationForm";



export default function VacancyViewPage(){
    const loaderData = useLoaderData();
    console.log(loaderData)
    const {userDetails} = useContext(authContext)
    const userType = (userDetails && userDetails.role) ? userDetails.role :undefined
    const vacancy = (loaderData && loaderData.vacancy)?loaderData.vacancy : undefined
    const [showApplication, setShowApplication] = useState(false)
    const assessement = (loaderData && loaderData.assessement) ? loaderData.assessement : undefined
    const applicationId = (loaderData && loaderData.applicationId)?loaderData.applicationId: undefined
    let skills;
    if(vacancy) {
        skills = {
        education : vacancy.skills.filter((skill) => skill.skillSort === 0),
        experience : vacancy.skills.filter((skill) => skill.skillSort === 1),
        other: vacancy.skills.filter((skill)=> skill.skillSort === 2)
        }
    }

    function toggleShowApplication(){
        setShowApplication(oldState =>{
            let newState = !oldState
            return newState
        })
    }

    return (
        <>
        {vacancy && (
            
            <div className="text-left p-3 my-3">
                <h1 className="my-2">{vacancy.title}</h1>
                <p className="my-2 text-lg font-bold">Posted by {vacancy.businessName}</p>
                <p className="my-2">Job type: {vacancy.skillSubcategoryName}</p>
                <p className="my-2">Address : {vacancy.address}, {`(${vacancy.regionName})`}</p>
                <p className="my-2">Posted on {new Date(vacancy.publicationDate).toLocaleDateString()}</p>
                <h3 className="mt-4 text-lg font-bold">About the job: </h3>
                <p className="my-2">{vacancy.description}</p>
                {vacancy.skills.length >0 && <h3 className="mt-4 mb-2 text-lg font-bold">Skills demanded</h3>}
                {skills.education.length > 0 && (
                    <>
                    <h3 className="my-2 font-bold">Education</h3>
                    <ul>
                        {skills.education.map((skill, index)=>(
                            <li key={`s${skill.id}`}> -
                                {skill.skillSubcategoryName??skill.skillCategoryName??"-"} 
                                {skill.skillLevelId && `, Minimum level : ${skill.skillLevelName}`}
                                 {skill.required ?" (Required)":" (Desired)" }
                            </li>
                        ))}
                    </ul>
                    </>
                )}
                {skills.experience.length >0 && (
                    <>
                    <h3 className="my-2 font-bold">Professional Experience</h3>
                    <ul>
                        {skills.experience.map((skill, index)=>(
                            <li key={`s${skill.id}`}> -
                                {skill.skillSubcategoryName??skill.skillCategoryName??"-"} 
                                {skill.skillLevelId && `, Minimum level : ${skill.skillLevelName}`}
                                {skill.duration && `, Minimum duration:  ${skill.duration} months`}
                                 {skill.required ?" (Required)":" (Desired)" }
                            </li>
                        ))}
                    </ul>
                    </>
                )}
                {skills.other.length > 0 && (
                    <>
                    <h3 className="my-2 font-bold">Other skills</h3>
                    <ul>
                        {skills.other.map((skill, index)=>(
                            <li key={`s${skill.id}`}> - 
                                {skill.skillSubcategoryName??skill.skillCategoryName??"-"} 
                                {skill.skillLevelId && `, Minimum level : ${skill.skillLevelName}`}
                                 {skill.required ?" (Required)":" (Desired)" }
                            </li>
                        ))}
                    </ul>
                    </>
                )}
                {vacancy.merits.length > 0 &&(<>
                 <h3 className="mt-4 mb-2 text-lg font-bold">Soft skills required:</h3>
                 <ul>
                    {vacancy.merits.map((item, index)=>(
                        <li key={`m${item.id}`}>
                            - {item.name}
                        </li>
                    ))}
                 </ul>
                 </>)}
            
            </div>

            
        ) }
        {assessement && (
            <div>
               <p> You {!assessement.isMatching && "don't"} meet the requirements for this post</p>
               <p> Your overall score:<span className="font-bold"> {Math.round(assessement.score)}</span></p>
            </div>
        )}
        {applicationId && (
            <div>
                {applicationId >=0 && <p>You have already applied for this job</p>}
                
                    {!showApplication && <Button buttonType="submit" type="button" onClick={toggleShowApplication}>{applicationId >=0?"Edit Application":"Apply now"}</Button>}
                    <Modal openDialog={showApplication}>
                        <ApplicationForm applicationId={applicationId>=0?applicationId:undefined} vacancyId={vacancy.id} closeDialog={toggleShowApplication}/>
                    </Modal>
                
            </div>
        )}
        {(loaderData && loaderData.error) && <ErrorMessage message={loaderData.error}/>}

        </>
    )


}

export async function loaderVacancyApplicant({request, params}){
    const searchParams = new URL(request.url).searchParams;
    const isLoggedIn = searchParams.get("loggedin")?true:false;
    let returnData = {}
    let apiData = {}
    try{
        apiData = await get(`${apipaths.vacanciesGeneral}/${params.id}`)
        returnData.vacancy = apiData
        if(isLoggedIn){
            const assessement = await get(`${apipaths.application.assessApplicant}/${params.id}`)
            const existingApplicationId = await get(`${apipaths.application.checkAlreadyExists}/${params.id}`)
            returnData.assessement = assessement;
            returnData.applicationId = existingApplicationId;
        }
        
        return returnData
    }catch(err){
        return {error: err.message}
    }

}