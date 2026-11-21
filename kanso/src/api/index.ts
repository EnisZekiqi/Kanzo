import { apiClient as apiUsers} from "./users";
import { apiClient as apiCompany} from "./company";
export const API = {
    users:apiUsers.users,
    auth:apiUsers.auth,
    companyMe:apiCompany.companyMe,
    companyMember:apiCompany.member
}