import axios from 'axios'
import React from 'react'
import { URL_SERVER_USERS } from '../constants/constants'

export const LoginUser = async (data: any) => {
    await axios.post(`${URL_SERVER_USERS}/api/v1/system/add_new_account`, { data })
}
