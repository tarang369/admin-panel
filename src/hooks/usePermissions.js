import { useMemo } from 'react';
import { useAdminStore } from '../stores/adminStore';
import { getPermissions } from '../utils/rbac';

export const usePermissions = () => {
  const user = useAdminStore((state) => state.user);

  return useMemo(() => {
    if (!user) {
      return {
        view: false,
        edit: false,
        delete: false,
        create: false,
      };
    }
    return getPermissions(user.role);
  }, [user]);
};
