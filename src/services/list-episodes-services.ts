import { PodcastTransferModel } from "../models/podcast-transfer-model";
import { repositoryPodcast } from "../repositories/podcasts-repository";
import { statusCode } from "../utils/status-code";




export const serviceListEpisodes = async (): Promise<PodcastTransferModel> =>{

    let responseFormat: PodcastTransferModel = {
        statusCode: 0,
        body: [], 
    };

    const data =  await repositoryPodcast();

    responseFormat = {
        statusCode: data.length !== 0 ? statusCode.OK : statusCode.NoContent,
        body: data,
    };

   
    return responseFormat;
};