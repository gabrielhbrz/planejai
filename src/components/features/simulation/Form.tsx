import { StepProgress } from './Progress.tsx';

export const SimulationForm = () => {
  return (
    <>
      <StepProgress currentStep={1} totalSteps={6} />
    </>
  );
};
