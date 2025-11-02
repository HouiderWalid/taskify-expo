import {ApiData} from "../../../composables/useFetchedData";

export const createTaskApi = (data: any, query: object = {}): ApiData => {
    return {method: 'POST', uri: 'task', data, query}
}

export const updateTaskApi = (taskId: any, data: any, query: object = {}): ApiData => {
    return {method: 'PUT', uri: 'task/' + taskId, data, query}
}

export const deleteTaskApi = (taskId: any, query: object = {}): ApiData => {
    return {method: 'DELETE', uri: 'task/' + taskId, query}
}

export const filteredTasksApi = (query: object = {}): ApiData => {
    return {method: 'GET', uri: 'task', query}
}

export const formProjectsApi = (): ApiData => {
    return {method: 'GET', uri: 'task/form/projects'}
}

export const formMembersApi = (): ApiData => {
    return {method: 'GET', uri: 'task/form/members'}
}