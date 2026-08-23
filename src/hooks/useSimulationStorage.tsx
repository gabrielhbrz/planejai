import type { SimulationFormData, SimulationRecord } from '@/data/simulation.ts';

const LOCAL_STORAGE_KEY = 'simulation-data';

export const useSimulationStorage = () => {
  const saveFormData = (formData: SimulationFormData) => {
    const id = crypto.randomUUID();
    const record: SimulationRecord = { ...formData, id, createdAt: new Date().toISOString() };

    const storage = localStorage.getItem(LOCAL_STORAGE_KEY);
    const saveData = storage ? (JSON.parse(storage) as SimulationRecord[]) : [];

    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([...saveData, record]));

    return id;
  };

  const getSimulations = (): SimulationRecord[] => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY);
    return storage ? (JSON.parse(storage) as SimulationRecord[]) : [];
  };

  const deleteSimulation = (id: string) => {
    const simulations = getSimulations().filter((record) => record.id !== id);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(simulations));
  };

  const getFormData = (id: string): SimulationRecord | null => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!storage) {
      return null;
    }

    const saveData = JSON.parse(storage) as SimulationRecord[];
    return saveData.find((record) => record.id === id) || null;
  };

  const updateSimulation = (id: string, data: SimulationRecord) => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY);
    const savedData = storage ? (JSON.parse(storage) as SimulationRecord[]) : [];

    const updated = savedData.map((record) => (record.id === id ? { ...data } : record));

    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
  };

  return { saveFormData, getFormData, updateSimulation, getSimulations, deleteSimulation };
};
