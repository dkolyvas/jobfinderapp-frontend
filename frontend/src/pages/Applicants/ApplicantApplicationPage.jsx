import { useLoaderData } from "react-router";
import { apipaths, get } from "../../util/http";
import Button from "../../UI/Button";
import Modal from "../../UI/Modal"
import ApplicationForm from "../../components/Applicants/ApplicationForm";
import ErrorMessage from "../../UI/ErrorMessage";
import { useState } from "react";

export default function ApplicantApplicationPage(){
    const loaderData = useLoaderData();
    const applications = (loaderData && loaderData.applications)?loaderData.applications:[]
    const error = (loaderData && loaderData.error)?loaderData.error:undefined
    const [applicationView, setApplicationView] = useState({show: false, id: undefined, vacancyId: undefined})

    function showApplication(id, vacancyId){
        setApplicationView({show: true, id, vacancyId})
    }

    function hideApplication(){
        setApplicationView({show: false, id: undefined, vacancyId: undefined})
    }

    return (
        <div>
            <h2 className="text-xl font-bold mb-3">My Applications</h2>
            <table className="mx-3 text-left text-sm bg-stone-50 table-fixed w-4/5" >
                <thead>
                    <tr>
                        <th className="px-2 w-1/4">Vacancy Title</th>
                        <th className="px-2 w-1/4">Business Name</th>
                        <th className = "px-2 w-1/4">Posted on</th>
                        <th className="w-1/4"></th>
                    </tr>
                </thead>
                <tbody>
                    {applications.map(appl =>(
                        <tr key={`a${appl.id}`}>
                            <td className="px-2">{appl.vacancyName}</td>
                            <td className="px-2">{appl.businessName}</td>
                            <td className="px-2">{new Date(appl.applicationDate).toLocaleDateString()}</td>
                            <td className="px-2">
                                <Button buttonType="min-standard" type="button" onClick={()=>showApplication(appl.id, appl.vacancyId)}>Show</Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <Modal openDialog={applicationView.show}>
                <ApplicationForm applicationId={applicationView.id} vacancyId={applicationView.vacancyId} 
                    closeDialog={hideApplication}/>
            </Modal>
            {error && <ErrorMessage message={err}/>}
        </div>
    )

}

export async function loaderApplicationsApplicant({request, params}){
    try{
        const apiData = await get(apipaths.application.generalForApplicant)
        return {applications: apiData}
    }catch(err){
        return {error: err.message}
    }
}