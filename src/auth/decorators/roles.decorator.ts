import { SetMetadata } from '@nestjs/common';
import { TypeRole } from '../../adherent/config/adherent.entity';

export const CLE_ROLES = 'roles_autorises';
export const AutoriserRoles = (...roles: TypeRole[]) => SetMetadata(CLE_ROLES, roles);