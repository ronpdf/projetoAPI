import { IncomingMessage } from "http";
import { repositoryPodcast } from "../repositories/podcasts-repository"
import { PodcastTransferModel } from "../models/podcast-transfer-model";
import { statusCode } from "../utils/status-code";

export const  serviceFilterEpisodes = async (
    podcastName:string | undefined 
):Promise<PodcastTransferModel>=>{

    let responseFormat: PodcastTransferModel = {
        statusCode: 0,
        body: [], 
    };

    const queryString = podcastName?.split("?p=")[1] || "";

    const data = await repositoryPodcast(queryString);


    responseFormat = {
        statusCode: data.length !== 0 ? statusCode.OK : statusCode.NoContent,
        body: data,
    };


    //opeador ternario
    //responseFormat.statusCode = data.length !== 0 ? statusCode.OK : statusCode.NoContent;

    // if(data.length !== 0){
    //     responseFormat.statusCode = statusCode.OK;
    // }else{
    //     responseFormat.statusCode = statusCode.NoContent;
    // }
    //responseFormat.body = data;

    return responseFormat;
}