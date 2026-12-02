import api from "./api";
import { DEFAULT_CHARACTER } from "../constants/character";

const formatColor = (color) => {
    if (!color || color === "0" || typeof color !== "string") return "#ffffff";
    const clean = color.startsWith("#") ? color : `#${color}`;
    return clean.length === 7 ? clean : "#ffffff";
};

export const getCharacter = async () => {
    try {
        const response = await api.get("/api/player");
        return response.data;
    } catch (error) {
        console.error(
            "No se pudo obtener el personaje del server, usando fallback.",
        );
        return { ...DEFAULT_CHARACTER };
    }
};

export const updateAll = async (character) => {
    const response = await api.patch("/api/player/all", {
        skinColor: formatColor(character.skinColor),
        hairStyle: character.hairStyle || DEFAULT_CHARACTER.hairStyle,
        hairColor: formatColor(character.hairColor),
        eyeColor: formatColor(character.eyeColor),
        outfit: character.outfit || DEFAULT_CHARACTER.outfit,
        outfitColor: formatColor(character.outfitColor),
        accessory: character.accessory || DEFAULT_CHARACTER.accessory,
        ultimateSkill:
            character.ultimateSkill || DEFAULT_CHARACTER.ultimateSkill,
        ultimate_skill:
            character.ultimateSkill || DEFAULT_CHARACTER.ultimateSkill,
    });
    return response.data;
};

export const resetCharacter = async () => {
    const response = await api.post("/api/player/reset");
    return response.data;
};

export const useUltimateSkill = async () => {
    const response = await api.post("/api/player/use-ultimate");
    return response.data;
};

export const getRanking = async () => {
    try {
        const response = await api.get("/api/player/ranking");
        return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
        console.error("Error al obtener ranking:", error);
        return [];
    }
};

export const updateCombatStats = async (won) => {
    try {
        const result = won ? "true" : "false";
        const response = await api.post(
            `/api/player/combat-result/${result}`,
            {},
        );
        return response.data;
    } catch (error) {
        console.error("Error en Stats:", error.response?.data || error.message);
        throw error;
    }
};

export const getUltimateConfig = async () => {
    const response = await api.get("/api/player/ultimate-config");
    return response.data;
};

export const checkBackendHealth = async () => {
    await api.get("/api/health");
    return true;
};

export const getPlayerById = async (playerId) => {
    const response = await api.get(`/api/player/${playerId}/character`);
    return response.data;
};
