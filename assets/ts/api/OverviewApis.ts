import {ApiData} from "../../../composables/useFetchedData";

export const projectsCountApi = (): ApiData => {
    return {method: 'GET', uri: 'overview/projects_count'}
}

export const last7DaysTasksCountApi = (): ApiData => {
    return {method: 'GET', uri: 'overview/last_7days_tasks_count'}
}

export const last7DaysTasksDoneCountApi = (): ApiData => {
    return {method: 'GET', uri: 'overview/last_7days_tasks_done_count'}
}

export const chartTasksCountApi = (): ApiData => {
    return {method: 'GET', uri: 'overview/chart_tasks_count'}
}

export const chartTasksDoneCountApi = (): ApiData => {
    return {method: 'GET', uri: 'overview/chart_tasks_done_count'}
}