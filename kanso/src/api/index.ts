import { apiClient as apiUsers} from "./users";
import { apiClient as apiCompany} from "./company";
import {apiClient as apiSettings} from "./settings"
import {apiClient as apiTasks} from './tasks'
import {apiClient as apiTeam} from './team'
import {apiClient as apiNotification} from './notifications'

export const API = {
    users:apiUsers.users,
    auth:apiUsers.auth,
    companyMe:apiCompany.companyMe,
    companyMember:apiCompany.member,
    settings:apiSettings.user,
    settingsAdmin:apiSettings.admin,
    task:apiTasks.tasks,
    team:apiTeam.team,
    notification:apiNotification.notifications,
}