import { APIRequestContext, APIResponse } from '@playwright/test';

export class ApiHelper{
readonly request: APIRequestContext;

constructor(request: APIRequestContext){
    this.request = request;
}
async get(endpoint: string): Promise<APIResponse> {
    return await this.request.get(endpoint);
}
}