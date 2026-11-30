const routesHandler = state => state.routesData;
const workflowHandler = state => state.workflow;
const showCurrentTag = state => state.currentTag._name;
const projectsHandler = state => state.projects;
const pastProjectsHandler = state => state.pastProjects;
const currentViewStatus = state => state.isPhoneView;
const navCurrentStatus = state => state.showNav;
const sectionoffsets = state => state.sectionsOffsets;

export {routesHandler, workflowHandler, showCurrentTag, projectsHandler, pastProjectsHandler, currentViewStatus, navCurrentStatus, sectionoffsets};