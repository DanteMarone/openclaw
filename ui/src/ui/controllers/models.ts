import type { GatewayBrowserClient } from "../gateway";
import type { ModelCatalogEntry } from "../types";

export type ModelsState = {
  client: GatewayBrowserClient | null;
  connected: boolean;
  modelCatalog: ModelCatalogEntry[];
  modelCatalogLoading: boolean;
};

export async function loadModels(state: ModelsState) {
  if (!state.client || !state.connected) return;
  if (state.modelCatalogLoading) return;
  state.modelCatalogLoading = true;
  try {
    const res = (await state.client.request("models.list", {})) as
      | { models?: ModelCatalogEntry[] }
      | undefined;
    if (res?.models) {
      state.modelCatalog = res.models;
    }
  } catch (err) {
    console.error("Failed to load models:", err);
  } finally {
    state.modelCatalogLoading = false;
  }
}
