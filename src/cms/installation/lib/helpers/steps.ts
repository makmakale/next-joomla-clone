import { RemoveSteps, SetupSteps } from 'joomla/cms/installation';

export const isValidSetupStep = (step?: string | unknown) =>
    step ? Object.values(SetupSteps).includes(step as SetupSteps) : false;

export const isValidRemoveStep = (step?: string | unknown) =>
    step ? Object.values(RemoveSteps).includes(step as RemoveSteps) : false;
