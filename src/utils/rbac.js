const rolePermissions = {
  admin: {
    view: true,
    edit: true,
    delete: true,
    create: true,
  },
  analyst: {
    view: true,
    edit: true,
    delete: false,
    create: false,
  },
  viewer: {
    view: true,
    edit: false,
    delete: false,
    create: false,
  },
};

export const getPermissions = (role) => {
  return rolePermissions[role];
};

export const hasPermission = (role, action) => {
  return rolePermissions[role][action];
};
