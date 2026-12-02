import { create } from "zustand";
import { EventBus } from "../game/EventBus";
import { getCharacter, updateAll, resetCharacter } from "../service/playerApi";
import { DEFAULT_CHARACTER } from "../constants/character";

const useCharacterStore = create((set, get) => ({
    character: null,
    isLoading: false,
    isSaving: false,
    error: null,

    fetchCharacter: async () => {
        if (get().isLoading) return;
        set({ isLoading: true, error: null });
        try {
            const data = await getCharacter();
            if (!data) throw new Error("No data received");

            const mappedData = {
                ...data,
                ultimateSkill:
                    data.ultimate_skill ||
                    data.ultimateSkill ||
                    DEFAULT_CHARACTER.ultimateSkill,
            };

            set({ character: mappedData, isLoading: false });
            EventBus.emit("character-data-updated", mappedData);
        } catch (error) {
            console.error("Fetch Character Error:", error);
            set({
                isLoading: false,
                error: "Error cargando personaje",
                character: null,
            });
        }
    },

    saveAttribute: async (attributeName, apiFunction, params) => {
        set({ isSaving: true, error: null });
        try {
            const data = await apiFunction(...params);
            set({ character: data, isSaving: false });
            EventBus.emit("character-data-updated", data);
            return data;
        } catch (error) {
            set({
                isSaving: false,
                error: `Error al guardar ${attributeName}`,
            });
            throw error;
        }
    },

    setField: (field, value) => {
        set((state) => ({
            character: state.character
                ? { ...state.character, [field]: value }
                : { ...DEFAULT_CHARACTER, [field]: value },
        }));

        const updatedChar = get().character;
        if (updatedChar) {
            EventBus.emit("character-data-updated", updatedChar);
        }
    },

    saveAll: async () => {
        const currentChar = get().character;
        if (!currentChar) return;
        const dataToSave = {
            ...currentChar,
            ultimate_skill: currentChar.ultimateSkill,
        };

        try {
            const updatedData = await get().saveAttribute(
                "personaje completo",
                updateAll,
                [dataToSave],
            );

            if (updatedData) {
                const fixedData = {
                    ...updatedData,
                    ultimateSkill:
                        updatedData.ultimate_skill ||
                        updatedData.ultimateSkill ||
                        currentChar.ultimateSkill,
                };
                set({ character: fixedData });
                EventBus.emit("character-data-updated", fixedData);
            }
            return updatedData;
        } catch (error) {
            console.error("Error en saveAll:", error);
        }
    },

    reset: async () => {
        set({ isSaving: true, error: null });
        try {
            const data = await resetCharacter();
            set({ character: data, isSaving: false });
            EventBus.emit("character-data-updated", data);
            return true;
        } catch (error) {
            set({ isSaving: false, error: "Error reseteando personaje" });
            return false;
        }
    },

    clearError: () => set({ error: null }),
    clearCharacter: () =>
        set({
            character: null,
            error: null,
            isLoading: false,
            isSaving: false,
        }),
}));

export default useCharacterStore;
