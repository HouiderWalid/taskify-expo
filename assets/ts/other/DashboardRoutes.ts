type Route = {
  NAME: string;
  PATH: string;
  ICON: string;
  DASHBOARD?: boolean;
};
export default class DashboardRoutes {

  static OVERVIEW = {
    NAME: 'overview',
    PATH: '/overview',
    ICON: 'menu',
    DASHBOARD: true,
  };

  static TASKS = {
    NAME: 'tasks',
    PATH: '/tasks',
    ICON: 'document',
    DASHBOARD: true,
  };

  static PROJECTS = {
    NAME: 'projects',
    PATH: '/projects',
    ICON: 'folder',
    DASHBOARD: true,
  };

  static USERS = {
    NAME: 'users',
    PATH: '/users',
    ICON: 'person-sharp',
    DASHBOARD: true,
  };

  static SETTINGS = {
    NAME: 'settings',
    PATH: '/settings',
    ICON: 'settings',
    DASHBOARD: true,
  };

  static NOT_PERMITTED = {
    NAME: 'not-permitted',
    PATH: '/not-permitted',
    ICON: '',
  };

  static getAllRoutes() {
    return [
      this.OVERVIEW,
      this.PROJECTS,
      this.TASKS,
      this.USERS,
      this.SETTINGS,
      this.NOT_PERMITTED,
    ];
  }

  static getAllDashboardRoutes() {
    return this.getAllRoutes().filter((route: Route) => route.DASHBOARD);
  }

  static getAllRoutesNames() {
    return this.getAllRoutes().map((route) => route.NAME);
  }

  static getAllRoutesPaths() {
    return this.getAllRoutes().map((route) => route.PATH);
  }
}
