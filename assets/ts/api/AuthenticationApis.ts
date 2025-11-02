import {ApiData} from "../../../composables/useFetchedData";
import User from "../models/User";

export const getSignUpApi = (data: any): ApiData => {
    return {method: 'POST', uri: 'sign_up', data}
}

export const getSignInApi = (data?: any): ApiData => {
    return {method: 'POST', uri: 'sign_in', data}
}

export const getAuthUserApi = (): ApiData => {
    return {method: 'GET', uri: 'auth_user', model: User}
}

export const getLogoutApi = (): ApiData => {
    return {method: 'PATCH', uri: 'logout'}
}