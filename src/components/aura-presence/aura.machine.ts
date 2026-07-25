import { conversationalAuraModes, initialAuraState } from "./aura.constants";
import type { AuraMachineEvent, AuraMachineState } from "./aura.types";

export function auraMachineReducer(
  state: AuraMachineState,
  event: AuraMachineEvent,
): AuraMachineState {
  switch (event.type) {
    case "NARRATIVE":
      if (state.conversationOpen || conversationalAuraModes.has(state.mode)) {
        return state;
      }
      return {
        ...state,
        mode: event.mode,
        status: `Aura em estado ${event.mode.toLowerCase()}.`,
      };
    case "ACTIVATE":
      return {
        ...state,
        mode: "LISTENING",
        conversationOpen: true,
        status: "Aura está ouvindo.",
      };
    case "SUBMIT":
      return {
        ...state,
        mode: "THINKING",
        conversationOpen: true,
        messages: [...state.messages, event.message],
        status: "Aura está interpretando e conectando informações.",
      };
    case "RESOLVE":
      return {
        ...state,
        mode: "RESPONDING",
        messages: [...state.messages, event.message],
        status: "Aura organizou uma resposta.",
      };
    case "FAIL":
      return {
        ...state,
        mode: "HANDOFF",
        messages: [...state.messages, event.message],
        status: "Aura preparou um caminho para atendimento humano.",
      };
    case "HANDOFF":
      return {
        ...state,
        mode: "HANDOFF",
        status: "Caminho para atendimento humano ativo.",
      };
    case "CLOSE":
      return {
        ...state,
        mode: "RESTING",
        conversationOpen: false,
        status: "Aura retornou ao ambiente.",
      };
    case "REST":
      return {
        ...state,
        mode: "OBSERVING",
        status: "Aura acompanha a experiência.",
      };
    case "RESTORE":
      return {
        ...initialAuraState,
        mode: "OBSERVING",
        messages:
          event.messages.length > 0
            ? event.messages.slice(-12)
            : initialAuraState.messages,
      };
    default:
      return state;
  }
}
