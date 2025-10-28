import { useLoaderData } from "react-router";
import { apipaths, get, put } from "../../util/http";
import ErrorMessage from "../../UI/ErrorMessage";

export default function SubscriptionHistoryPage(){
    const loaderData = useLoaderData()
    let subscriptions = []
    if(loaderData && loaderData.subscriptions) subscriptions = loaderData.subscriptions

    

    return(
        <>
            <table>
                <thead>
                    <tr>
                        <th>Allowance</th>
                        <th>Start Date</th>
                        <th>End Date</th>
                    </tr>
                </thead>
                <tbody>
                    {subscriptions.map((subscription, index)=>(
                        <tr key={index}>
                            <td>{subscription.allowance}</td>
                            <td>{new Date(subscription.startDate).toLocaleDateString()}</td>
                            <td>{new Date(subscription.endDate).toLocaleDateString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {(loaderData && loaderData.error ) && <ErrorMessage message={loaderData.error}/>}
        </>
    )

}

export async function loaderSubscriptionHistory({request, params}){

    try{
        const subscriptions = await get(apipaths.subscriptionForBusiness.general)
        return {subscriptions}
    }catch(err){
        return {error: err.message}
    }
}