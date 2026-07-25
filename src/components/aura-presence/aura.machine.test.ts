import { describe, expect, it } from "vitest";
import { initialAuraState } from "./aura.constants";
import { auraMachineReducer } from "./aura.machine";

describe("Aura state machine", () => {
  it("moves from ambient presence to listening and thinking", () => {
    const listening = auraMachineReducer(initialAuraState, {
      type: "ACTIVATE",
    });
    expect(listening.mode).toBe("LISTENING");
    expect(listening.conversationOpen).toBe(true);

    const thinking = auraMachineReducer(listening, {
      type: "SUBMIT",
      message: { role: "user", content: "Quero organizar um processo." },
    });
    expect(thinking.mode).toBe("THINKING");
    expect(thinking.messages.at(-1)?.role).toBe("user");
  });

  it("keeps narrative updates from interrupting a conversation", () => {
    const listening = auraMachineReducer(initialAuraState, {
      type: "ACTIVATE",
    });
    const unchanged = auraMachineReducer(listening, {
      type: "NARRATIVE",
      mode: "GUIDING",
    });
    expect(unchanged).toBe(listening);
  });

  it("returns to an observing ambient state after closing", () => {
    const listening = auraMachineReducer(initialAuraState, {
      type: "ACTIVATE",
    });
    const resting = auraMachineReducer(listening, { type: "CLOSE" });
    const observing = auraMachineReducer(resting, { type: "REST" });
    expect(resting.mode).toBe("RESTING");
    expect(resting.conversationOpen).toBe(false);
    expect(observing.mode).toBe("OBSERVING");
  });
});
