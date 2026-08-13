import { type SimulationFormData, simulationFormSteps } from '@/data/simulation.ts';
import { useSimulationStorage } from '@/hooks/useSimulationStorage.tsx';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormStep } from './FormStep.tsx';
import { StepProgress } from './Progress.tsx';

export const SimulationForm = () => {
  const { saveFormData } = useSimulationStorage();
  const navigate = useNavigate();

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [formData, setFormData] = useState<SimulationFormData>({} as SimulationFormData);
  const totalSteps = simulationFormSteps.length;
  const currentStep = simulationFormSteps[currentStepIndex];

  const handleNextStep = (value: string) => {
    const updateFormData = { ...formData, [currentStep.id]: value };
    setFormData(updateFormData);

    if (currentStepIndex + 1 > totalSteps - 1) {
      const id = saveFormData(updateFormData);
      void navigate(`/resultado/${id}`);
      return;
    }

    setCurrentStepIndex((prev) => prev + 1);
  };

  const handlePreviousStep = () => {
    if (currentStepIndex === 0) {
      return;
    }

    setCurrentStepIndex((prev) => prev - 1);
  };

  return (
    <>
      <StepProgress currentStep={currentStepIndex + 1} totalSteps={totalSteps} />
      <FormStep
        key={currentStep.id}
        {...currentStep}
        onBack={handlePreviousStep}
        onNext={handleNextStep}
        hideBackButton={currentStepIndex === 0}
      />
    </>
  );
};
