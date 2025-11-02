import {ApiData} from "../../../composables/useFetchedData";

export const createProjectApi = (data: any, query: object = {}): ApiData => {
    return {method: 'POST', uri: 'project', data, query}
}

export const updateProjectApi = (projectId: any, data: any, query: object = {}): ApiData => {
    return {method: 'PUT', uri: 'project/' + projectId, data, query}
}

export const deleteProjectApi = (projectId: any, query: object = {}): ApiData => {
    return {method: 'DELETE', uri: 'project/' + projectId, query}
}

export const filteredProjectsApi = (query: object = {}): ApiData => {
    return {method: 'GET', uri: 'project', query}
}